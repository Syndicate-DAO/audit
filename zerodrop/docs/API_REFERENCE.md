# API Reference

HTTP API surface for ZeroDrop. All routes wrap execution in `handle()` (`lib/core.ts`), returning `{ error, errorCode, eventId }` JSON payloads on uncaught exceptions.

---

## 1. Public & Storefront Endpoints (Cloud Run + Vercel)

### `GET /api/config`
Returns public runtime configuration for client hydration without exposing server secrets.
- **Auth**: Public
- **Response (`200`)**: `{ chainId, chainName, usdcAddress, settlementMode, settlementRecipient, wcProjectId, wcPayId, coinbaseEnabled, stripeEnabled }`

### `GET /api/catalog`
Returns active storefront products with live available key counts, CSV pricelist overrides, canonical images, and deduplicated variant metadata.
- **Auth**: Public
- **Query Params**: Optional category/search filters (`category`, `q`, `sku`).
- **Response (`200`)**: `{ products: CatalogProduct[], categories: string[], updatedAt: string }`

### `GET /api/auth`
Issues a cryptographic login nonce and sets signed cookie `n`.
- **Auth**: Public
- **Response (`200`)**: `{ nonce: string, message: string, session: SessionState }`

### `POST /api/auth`
Verifies an EIP-191 `personal_sign` signature against the nonce cookie `n` and sets signed wallet cookie `s`.
- **Auth**: Public (requires valid `n` cookie)
- **Body**: `{ address: string, signature: string, message: string }`
- **Response (`200`)**: `{ ok: true, address: string, isWalletAdmin: boolean }`
- **Errors**: `400` malformed payload, `401` nonce mismatch or invalid signature.

### `DELETE /api/auth`
Clears wallet (`s`), nonce (`n`), and admin (`fa`) session cookies.
- **Auth**: Public
- **Response (`200`)**: `{ ok: true }`

### `POST /api/order`
Reserves an available key row via `FOR UPDATE SKIP LOCKED` and creates a `pending` order.
- **Auth**: Wallet cookie `s` + `checkOrigin()`
- **Body**: `{ sku: string }`
- **Response (`200`)**: `{ id, sku, price, recipient, mode, chainId, usdc, expiresInSec: 1800 }`
- **Errors**: `401` unauthenticated, `403` invalid origin, `409` sold out, `503` settlement target or DB not configured.

### `PATCH /api/order`
Verifies an on-chain Base/Base Sepolia USDC transaction receipt (`viem`) and marks the order `delivered` and key `sold`.
- **Auth**: Wallet cookie `s` + `checkOrigin()`
- **Body**: `{ orderId: string, txHash: string }`
- **Response (`200`)**: `{ ok: true, orderId, status: 'delivered', txHash, key: string }`
- **Errors**: `400` invalid tx hash or mismatched amount/recipient, `404` order not found, `409` duplicate `txHash` or expired order.

### `GET /api/order`
Lists the authenticated buyer's orders, or decrypts and returns the activation key for a specific `delivered` order owned by `s`.
- **Auth**: Wallet cookie `s`
- **Query Params**: Optional `id=<orderId>`
- **Response (`200`)**: Order list or `{ order, key }` (for `status === 'delivered'`).

### `POST /api/commerce/charge`
Reserves a key and creates a Coinbase Commerce fixed-price USD charge (`https://api.commerce.coinbase.com/charges`). Releases the key immediately if upstream charge creation fails.
- **Auth**: Wallet cookie `s` + `checkOrigin()`
- **Body**: `{ sku: string }`
- **Response (`200`)**: `{ orderId, chargeId, hostedUrl, amountUsd }`
- **Errors**: `401`, `403`, `409` sold out, `503` `COINBASE_API_KEY` missing.

### `POST /api/commerce/webhook`
Processes Coinbase Commerce lifecycle webhooks (`charge:confirmed`, `charge:resolved`, `charge:failed`, `charge:expired`).
- **Auth**: `HMAC-SHA256` verification of raw body against `X-CC-Webhook-Signature` using `COINBASE_WEBHOOK_SECRET`.
- **Response (`200`)**: `{ received: true }`
- **Errors**: `401` invalid signature, `503` webhook secret not configured.

### `POST /api/checkout/fiat`
Creates a Stripe Checkout session for card/fiat payment (and processes Stripe fulfillment webhooks when `Stripe-Signature` is present).
- **Auth**: Wallet cookie `s` + `checkOrigin()` (session creation) or `Stripe-Signature` (webhook).

### `POST /api/store/agent`
Storefront Delta agent endpoint.
- **Auth**:
  - Without `s` cookie: operates in **Delta Lite** mode (FAQ and catalog guidance only; no order/checkout mutations).
  - With `s` cookie: operates in **Delta Sales** mode (live catalog search, variant comparison, buyer order status, and checkout initiation).
- **Body**: `{ messages: { role: 'user' | 'assistant', content: string }[], context?: { sku?: string, path?: string } }`
- **Response (`200`)**: `{ reply: string, mode: 'lite' | 'sales', actions?: AgentAction[] }`

---

## 2. Owner Workspace Endpoints (Cloud Run Only)

All routes in this section are absent from `/vercel-storefront/` and return HTTP `404` if invoked on a Vercel host.

### `POST /api/auth/firebase`
Verifies a Firebase Google ID token, checks `email_verified === true` and allowlisted admin email, and issues signed `fa` cookie.
- **Auth**: Valid Firebase ID token in request body + `checkOrigin()`
- **Response (`200`)**: `{ ok: true, email: string, role: AdminRole }`

### `GET / POST / PATCH / DELETE /api/admin/products` (and `/api/admin/keys`)
Product catalog CRUD, bulk activation key ingestion (encrypted via `seal()` before insertion), and stock count queries.
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / PATCH /api/admin/orders`
Order inspection, status filtering, manual release/refund overrides, and audit trail lookup.
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST / PATCH /api/admin/wholesale`
Manages `wholesale_suppliers` entries (encrypting API keys via `seal()`), triggers FoxReload/multi-supplier catalog pulls, syncs CSV pricelists, and reports credential health.
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST /api/admin/agent`
Executes the Workspace Delta operations agent (`lib/agentCore.ts`) with tool calling, session persistence (`agent_messages`), and commit graph logging (`agent_commits`).
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST /api/admin/commits`
Reads immutable `agent_commits` history and performs rollback operations (which append a new compensating commit node).
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST /api/admin/diagnostics` (and `/api/admin/telemetry`)
Runs `runSilentRegressionSweep('manual')`, queries `system_events`, and checks environment variable configuration status (`hasConfiguredEnv`) without exposing secret values.
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST / PATCH /api/admin/business`
Manages Business HQ entities (`business_audits`, `business_tasks`, `business_notes`) and financial margin rollups.
- **Auth**: Dual-Gate `requireAdmin()`

### `GET / POST / PATCH /api/admin/site`
Reads and updates `admin_settings` (landing copy configuration, theme/background slides, default markup percentage).
- **Auth**: Dual-Gate `requireAdmin()`

---

## 3. Machine-to-Machine Endpoints (Cloud Run Only)

### `POST /api/cron/agent`
Executes due schedules in `agent_schedules`, runs `release()` to reclaim expired key locks, and runs `runSilentRegressionSweep('cron')`.
- **Auth**: `Authorization: Bearer <CRON_SECRET>`
- **Response (`200`)**: `{ ok: true, executedJobs: number, watchdogStatus: 'pass' | 'warn' | 'fail' }`

### `POST /api/mcp`
Model Context Protocol JSON-RPC 2.0 endpoint exposing workspace read/automation tools to external MCP clients.
- **Auth**: `Authorization: Bearer <MCP_API_KEY>`
