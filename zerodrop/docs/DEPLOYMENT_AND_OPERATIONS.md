# Deployment & Operations

Operational reference for environment configuration, Cloud Run and Vercel deployments, cron scheduling, and runtime diagnostics.

---

## 1. Environment Variables

`lib/core.ts` (`getCleanEnv`) strips outer quotes, inline `#` comments, and placeholder strings (`...`, `YOUR_*`, `replace*`, `placeholder*`) before validating values.

### Core & Database (Both Deployments)

| Variable | Format / Validation | Required On | Purpose |
| :--- | :--- | :--- | :--- |
| `DATABASE_URL` | `postgresql://...` (`neon`) | Cloud Run, Vercel | Shared Neon PostgreSQL database URI (`getNormalizedDatabaseUrl()` strips accidental `DATABASE_URL=` or `psql` prefixes) |
| `VAULT_KEY` | 64 hex chars (32 bytes) | Cloud Run, Vercel | AES-256-GCM key for activation codes and supplier secrets; must be identical on both deployments |
| `SESSION_SECRET` | High-entropy string (32+ bytes) | Cloud Run, Vercel | HMAC-SHA256 signing key for `s`, `fa`, and `n` session cookies |
| `CHAIN` | `base`, `8453`, `base-mainnet`, `sepolia`, `84532`, `base-sepolia` | Cloud Run, Vercel | Target EVM chain (defaults to `base` if omitted) |
| `BASE_RPC` | `https://...` | Cloud Run, Vercel | JSON-RPC endpoint for `viem` transaction verification |
| `STORE_WALLET` | `0x` + 40 hex chars | Cloud Run, Vercel | Treasury EVM address and Owner Workspace Dual-Gate wallet address |
| `STORE_ADDRESS` | `0x` + 40 hex chars | Optional (Both) | `ZeroDropStore` contract address; when set, settlement uses `contract` mode instead of `direct_erc20` |

### Wallet & Payments

| Variable | Format / Validation | Required On | Purpose |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` | 32 hex chars | Cloud Run, Vercel | WalletConnect Cloud v2 Project ID |
| `NEXT_PUBLIC_WALLETCONNECT_PAY_ID` | String | Optional (Both) | Client-exposed WalletConnect Pay merchant ID |
| `WALLETCONNECT_PAY_ID` | String | Optional (Both) | Server-side WalletConnect Pay merchant ID |
| `COINBASE_API_KEY` | String | Optional (Both) | Coinbase Commerce `X-CC-Api-Key` for `/api/commerce/charge` |
| `COINBASE_WEBHOOK_SECRET` | String | Optional (Both) | HMAC-SHA256 secret for `X-CC-Webhook-Signature` on `/api/commerce/webhook` (fallback alias: `COINBASE_COMMERCE_WEBHOOK_SECRET`) |
| `STRIPE_SECRET_KEY` | `sk_...` | Optional (Both) | Stripe API secret for `/api/checkout/fiat` |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Optional (Both) | Stripe webhook verification secret |

### LLM & Agents

| Variable | Format / Validation | Required On | Purpose |
| :--- | :--- | :--- | :--- |
| `OPENROUTER_API_KEY` | `sk-or-...` | Cloud Run, Vercel | Primary LLM provider for Delta Workspace and Delta Storefront agents |
| `OPENROUTER_BASE_URL` | URL (default `https://openrouter.ai/api/v1`) | Optional (Both) | OpenRouter API base URL |
| `OPENROUTER_MODEL` | Model slug (default `openrouter/auto`) | Optional (Both) | Default model identifier |
| `GEMINI_API_KEY` | String | Optional (Both) | Fallback/secondary LLM API key |

### Cloud Run Owner Workspace Only (Do NOT set on Vercel)

| Variable | Purpose |
| :--- | :--- |
| `ADMIN_EMAIL` | Additional owner email allowlist entry alongside hardcoded primary admin emails |
| `ADMIN_TOKEN` | Legacy/automation token check where applicable |
| `CRON_SECRET` | Bearer token required by `/api/cron/agent` |
| `MCP_API_KEY` | Bearer token required by `/api/mcp` |
| `SBT_CONTRACT_ADDRESS` | On-chain Soulbound receipt contract address |
| `SBT_MINTER_PRIVATE_KEY` | Private key for server-side SBT receipt minting |
| `META_ACCESS_TOKEN`, `META_PIXEL_ID`, `META_TEST_EVENT_CODE` | Meta Conversions API order events |
| `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET` | Outbound fulfillment webhook |
| `FOXRELOAD_API_KEY`, `FOXRELOAD_PARTNER_TOKEN` | Environment-level fallback credentials for FoxReload wholesale API (also accepts `FOXXR_API_KEY`, `FOXRELOAD_TOKEN`) |
| `BULKEPIN_API_KEY`, `GAMECORE_API_KEY` | Secondary wholesale provider API keys |
| `RELOADLY_CLIENT_ID`, `RELOADLY_CLIENT_SECRET` | Reloadly OAuth client credentials |
| `CODESWHOLESALE_CLIENT_ID`, `CODESWHOLESALE_CLIENT_SECRET` | CodesWholesale OAuth client credentials |
| `WHOLESALE_DIGITAL_KEY_API_KEY` | Generic digital key supplier key |

---

## 2. Google Cloud Run Deployment (Owner Workspace)

1. Source directory: repository root (`/`).
2. Container definition: `/Dockerfile` (Node 20 multi-stage build producing standalone Next.js output listening on port `3000` / `$PORT`).
3. Required Cloud Run secrets: Core + Wallet + LLM + Workspace-only variables listed above.
4. Build-time client variable note: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` is inlined by Next.js during build AND also read dynamically via `/api/config` at runtime so runtime Cloud Run secret updates take effect without requiring a container rebuild.
5. First boot behavior: `ensureSchema()` creates all 15+ PostgreSQL tables, constraints, triggers, and default settings idempotently.

---

## 3. Vercel Deployment (Public Storefront)

1. Source directory: `/vercel-storefront/`.
2. Configure **Root Directory** = `vercel-storefront` in Vercel Project Settings.
3. Configure only Core, Wallet, Payment, and Storefront LLM environment variables. Never add Firebase Admin credentials, `CRON_SECRET`, `MCP_API_KEY`, `SBT_MINTER_PRIVATE_KEY`, or wholesale supplier secrets to Vercel.
4. Ensure `VAULT_KEY` matches Cloud Run byte-for-byte.
5. Deploy after verifying `mirror_divergence` and `deployment_separation` pass.

---

## 4. Scheduled Execution (Cloud Scheduler / Cron)

Configure an external scheduler (Google Cloud Scheduler or cron runner) to call the Cloud Run Workspace:

```http
POST https://<cloud-run-workspace-host>/api/cron/agent
Authorization: Bearer <CRON_SECRET>
```

Each invocation executes due entries in `agent_schedules`, records job runs in `agent_jobs`, releases expired key reservations (`release()`), and triggers `runSilentRegressionSweep('cron')`.

---

## 5. Diagnostics & Common Failure Modes

| Symptom | Root Cause | Resolution |
| :--- | :--- | :--- |
| `Vault decryption failed` on order reveal or supplier sync | `VAULT_KEY` differs between Cloud Run and Vercel, or `VAULT_KEY` was rotated after rows were sealed | Align `VAULT_KEY` across both deployments; for FoxReload, set `FOXRELOAD_API_KEY` in Cloud Run secrets (used automatically as decryption fallback by `lib/wholesale.ts`) or re-save credentials in Workspace > Wholesale |
| `/api/admin/*` returns `404` | Request hit a Vercel host (`isStrictPublicVercelHost() === true`) | Route admin requests to the Cloud Run Workspace URL |
| `/api/admin/*` returns `401` | Missing `s` (wallet) or `fa` (verified Google) cookie | Complete both Dual-Gate sign-in steps in Workspace |
| `/api/order` returns `409 Sold out or unavailable` | Zero `keys` rows with `status = 'available'` for the SKU (all sold or reserved within 30 min) | Restock keys via Workspace Vault or trigger wholesale sync |
| WalletConnect modal fails to open | `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` missing or not 32 hex chars | Verify `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` in secrets and confirm `/api/config` returns `wcProjectId` |
| `deployment_separation` watchdog check fails | Forbidden admin file inside `/vercel-storefront/`, archive in `/`, or `STOREFRONT_PREVIEW=1` in root `package.json` | Inspect `divergences` array from `runSilentRegressionSweep('manual')` and remove the offending artifact |
