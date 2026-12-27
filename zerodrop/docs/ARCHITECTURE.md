# System Architecture

ZeroDrop is a Next.js 15 (App Router, React 19, TypeScript) application backed by Neon PostgreSQL, Base EVM RPC nodes, and Firebase (Auth + Firestore). It is split into two independently deployed applications that share a PostgreSQL database and synchronize common storefront code via a verified mirror directory.

---

## 1. Dual-Deployment Topology

```text
+--------------------------------------------+      +--------------------------------------------+
|   OWNER WORKSPACE (Google Cloud Run)       |      |   PUBLIC STOREFRONT (Vercel)               |
|   Source: /                                |      |   Source: /vercel-storefront/              |
|                                            |      |                                            |
|   Routes:                                  |      |   Routes:                                  |
|     /            -> Workspace Console      |      |     /            -> Public Landing Page    |
|     /business    -> Business HQ            |      |     /store       -> Grouped Marketplace    |
|     /api/admin/* -> Admin & Agent APIs     |      |     /store/[sku] -> Listing Detail         |
|     /api/cron/*  -> Autonomous Scheduler   |      |     /checkout    -> Cart & Settlement      |
|     /api/mcp     -> MCP JSON-RPC           |      |     /api/store/* -> Delta Lite / Sales     |
|                                            |      |     /api/order   -> Reservation & Reveal   |
|   Auth: Dual-Gate (Firebase Google +       |      |                                            |
|         STORE_WALLET EIP-191 signature)    |      |   Auth: Customer Wallet EIP-191 ('s')      |
+---------------------+----------------------+      +---------------------+----------------------+
                      |                                                   |
                      | Neon Serverless SQL (HTTP)                        | Neon Serverless SQL (HTTP)
                      v                                                   v
        +-------------------------------------------------------------------------------+
        |                     Neon PostgreSQL (Shared State Store)                      |
        |  products | keys (AES-256-GCM) | orders | admin_settings | audit_logs         |
        |  wholesale_suppliers | agent_commits | agent_schedules | agent_jobs           |
        |  agent_messages | agent_memory | business_audits | business_tasks | notes     |
        +-------------------------------------------------------------------------------+
                      |                                                   |
                      | Admin Workspace Only                              | Settlement & Verification
                      v                                                   v
        +-----------------------------+                     +-----------------------------+
        | Firebase Auth & Firestore   |                     | Base (8453) / Sepolia(84532)|
        | /admins, /workspace_configs |                     | ZeroDropStore / USDC ERC-20 |
        | /commit_nodes, /sessions    |                     | Coinbase Commerce / Stripe  |
        +-----------------------------+                     +-----------------------------+
```

### Runtime Target Detection (`lib/deployTarget.ts`)

Host and environment detection governs whether admin APIs are reachable:
- `isVercelStorefront()`: evaluates to `true` when `VERCEL === '1'`, `VERCEL_ENV` is set, `STOREFRONT_PREVIEW === '1'`, or the request host matches a public Vercel storefront domain.
- `isStrictPublicVercelHost()`: returns `true` on real Vercel deployments (`VERCEL === '1' || Boolean(VERCEL_ENV)`). When `true`, `requireAdmin()` in `lib/core.ts` returns HTTP `404` and records a `security` event (`admin_route_blocked_on_public_storefront`).
- Root `/app/page.tsx` always renders `<StoreClient mode="workspace" />` unless built inside `/vercel-storefront/`.

---

## 2. Application Layers

### 2.1 Server Core (`lib/core.ts`)
Central module imported by API routes and Server Components:
- **Environment sanitization (`getCleanEnv`, `hasConfiguredEnv`, `hydrateMalformedEnvFromLocal`)**: strips surrounding quotes, inline comments, and placeholder values before reading `process.env`.
- **Database client (`q`, `ensureSchema`, `getNormalizedDatabaseUrl`)**: wraps `@neondatabase/serverless` HTTP queries and executes idempotent schema creation once per process lifetime (`globalThis.__zdSchemaPromise`).
- **Cryptography (`seal`, `open`)**: AES-256-GCM authenticated encryption using `VAULT_KEY` (64 hex chars, or HMAC-SHA256 fallback key derivation).
- **Session cookies (`setCookie`, `getCookie`, `getSessionState`)**: HMAC-SHA256 signed `HttpOnly; Secure` cookies (`s` for wallet address, `fa` for verified Google email, `n` for login nonce).
- **Authorization & CSRF (`requireAdmin`, `checkOrigin`)**: validates Dual-Gate credentials and compares `Origin`/`Referer` headers against `Host`/`X-Forwarded-Host` while rejecting `Sec-Fetch-Site: cross-site`.
- **Error wrapper (`handle`)**: catches uncaught route exceptions, classifies HTTP status codes (`classifyErrorAndRemediation`), logs to `system_events`, and returns a structured `{ error, errorCode, eventId }` JSON payload.

### 2.2 Catalog & Pricing Pipeline
1. **Source feeds (`lib/wholesale.ts`, `catalog/*.csv`)**: Live wholesale inventory is fetched from FoxReload (`https://public-api.foxreload.com`) and optional secondary suppliers (BulkEpin, Reloadly, GameCore, CodesWholesale).
2. **Pricelist overlay (`lib/catalogPricelist.ts`)**: Reads CSV pricelists and computes retail USDC units (`1e6` precision) with a default `+12%` markup and `$0.99` minimum.
3. **Deduplication & grouping (`lib/catalogDedupe.ts`, `lib/catalogGrouping.ts`)**: Normalizes duplicate SKU titles and groups variants sharing a brand/product family into carousel groups (`MarketplaceGroupCard.tsx`) so `/store` renders one card slot per product family with horizontal variant navigation.
4. **Caching (`lib/catalogCache.ts`, `lib/clientCache.ts`)**: In-memory server TTL cache plus browser-side stale-while-revalidate caching to reduce Neon query load on high-traffic storefront reads.

### 2.3 Order & Fulfillment State Machine
1. **Reserve (`POST /api/order`, `POST /api/commerce/charge`, `POST /api/checkout/fiat`)**:
   - Calls `release()` to expire any `pending` order older than 30 minutes and return its key to `available`.
   - Atomically locks one available key row via `SELECT id FROM keys WHERE sku = $2 AND status = 'available' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED`, inserts an `orders` row (`status = 'pending'`), and updates `keys.status = 'reserved'`.
2. **Settle**:
   - **On-chain USDC (`PATCH /api/order`)**: Fetches transaction receipt via `viem` `createPublicClient` on Base (`8453`) or Base Sepolia (`84532`), verifies receipt `status === 'success'`, checks either `ZeroDropStore` `Purchased` event logs or direct USDC `Transfer(from, to, value)` logs matching exact `amount_usdc` and `recipient`, and enforces unique `tx_hash`.
   - **Coinbase Commerce (`POST /api/commerce/webhook`)**: Verifies `X-CC-Webhook-Signature` via `HMAC-SHA256` (`COINBASE_WEBHOOK_SECRET`), matches `orderId` + `chargeId`, transitions `pending -> delivered` on `charge:confirmed`/`charge:resolved` or `pending -> expired` on `charge:failed`/`charge:expired`.
   - **Stripe (`POST /api/checkout/fiat`)**: Verifies webhook signature (`STRIPE_WEBHOOK_SECRET`) and fulfills on `checkout.session.completed`.
3. **Reveal (`GET /api/order?id=...`)**:
   - Confirms caller `s` cookie matches `orders.buyer` and `orders.status === 'delivered'`.
   - Decrypts `keys.encrypted_key` using `open()` and returns plaintext only in the authenticated response body (never cached).
   - Optionally triggers non-blocking post-fulfillment integrations (`emitOrderFulfilledIntegrations`: Meta CAPI, n8n webhook, SBT receipt mint).

### 2.4 Dual Agent Architecture
- **Storefront Agent (`components/StorefrontAgentBubble.tsx`, `components/LandingFaqChatBubble.tsx`, `lib/storefrontAgent.ts`, `/api/store/agent`)**:
  - Mounted via React portal to `document.body` (`z-index: 1000`) to avoid stacking-context clipping by page sections.
  - Pre-authentication: renders **Delta Lite** (public FAQ and catalog guidance grounded in `lib/faqKnowledgeBase.ts`).
  - Post-wallet authentication: transitions in-place to **Delta Sales** with cart, live catalog lookup, and checkout assistance.
  - Formats assistant markdown replies via `components/RichMarkdown.tsx`.
- **Admin Workspace Agent (`components/AgentChatBubble.tsx`, `lib/agentCore.ts`, `/api/admin/agent`)**:
  - Accessible exclusively behind `requireAdmin()` on Cloud Run.
  - Executes structured tools against inventory, pricing, wholesale sync, landing page configuration, audit logs, and commit-graph rollbacks.
  - All mutations append an immutable record to `agent_commits` (PostgreSQL) and `/commit_nodes` (Firestore).

### 2.5 Mirror Synchronization & Watchdog (`lib/regressionWatchdog.ts`)
Runs automatically on server boot, on interval, via `/api/cron/agent`, or manually from the Workspace Diagnostics tab. Evaluates 5 domains:
1. `vault_crypto`: AES-256-GCM round-trip seal/open and tamper rejection.
2. `copy_invariants`: Static scan of 8 storefront files against prohibited placeholder/regression strings.
3. `catalog_divergence`: Compares live DB pricing and imagery against CSV pricelists and canonical media paths.
4. `mirror_divergence`: Compares SHA-256 hashes of 32 shared files between `/` and `/vercel-storefront/`.
5. `deployment_separation`: Verifies absence of 13 admin paths in `/vercel-storefront/`, validates separation JSON manifests, checks `package.json` `scripts.dev` and `app/page.tsx`, and rejects root `.zip`/`.apk`/`.aab` files.

---

## 3. Repository Layout

```text
/
├── app/                          # Cloud Run Workspace Next.js App Router
│   ├── page.tsx                  # Workspace entry (StoreClient mode="workspace")
│   ├── store/                    # Storefront preview routes
│   ├── checkout/                 # Checkout route
│   ├── business/                 # Business HQ route
│   └── api/                      # Public + Admin + Cron + MCP API routes
├── components/                   # Shared + Workspace-only React components
├── lib/                          # Core server/client libraries
├── catalog/                      # FoxReload live CSV pricelists
├── contracts/                    # Solidity source (ZeroDropStore.sol)
├── vercel-storefront/            # Isolated Vercel deployment root (zero admin code)
├── mobile-builds/                # Capacitor Android configs & local APK output dir
├── docs/                         # Technical documentation
├── .aistudio/                    # Separation contract & index for AI tooling
├── deployment-architecture.json  # Canonical topology manifest
├── firestore.rules               # Firestore security rules (Workspace only)
└── Dockerfile                    # Cloud Run production container definition
```
