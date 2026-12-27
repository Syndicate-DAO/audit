# Database Schema & Encrypted Vault

ZeroDrop persists transactional commerce state, encrypted digital keys, wholesale suppliers, and agent telemetry in Neon PostgreSQL (`@neondatabase/serverless`), and persists Owner Workspace operational documents in Firebase Firestore.

---

## 1. PostgreSQL Bootstrapping (`ensureSchema` in `lib/core.ts`)

Schema initialization runs lazily and idempotently once per Node.js process via `globalThis.__zdSchemaPromise`:
1. Fast-path check queries `information_schema.tables` for the 15 core tables, verifies `admin_settings (id = 1)` exists, verifies `products` is populated, and verifies the `orders_payment_provider_check` constraint includes `'stripe'`.
2. If any check is absent, executes `CREATE EXTENSION IF NOT EXISTS pgcrypto`, creates the `set_updated_at()` trigger function, creates all tables/columns/indexes/constraints via `IF NOT EXISTS` DDL, and seeds default records.

---

## 2. Core Tables

### `products`
Catalog master table.

| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `sku` | `text` | `PRIMARY KEY` |
| `title` | `text` | `NOT NULL` |
| `description` | `text` | `NOT NULL DEFAULT ''` |
| `category` | `text` | `NOT NULL DEFAULT 'Game Top-Ups'` |
| `price` | `bigint` | `NOT NULL CHECK (price > 0)` — micro-USDC (`1 USD = 1_000_000`) |
| `img` | `text` | Relative media path or URL |
| `is_active` | `boolean` | `NOT NULL DEFAULT true` |
| `sort_order` | `integer` | `NOT NULL DEFAULT 0` |
| `metadata` | `jsonb` | `NOT NULL DEFAULT '{}'` (supplier ID, wholesale cost, region, specs) |
| `created_at` / `updated_at` | `timestamptz` | Auto-updated via `trg_products_updated_at` |

### `keys`
Encrypted digital activation key inventory.

| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `bigserial` | `PRIMARY KEY` |
| `sku` | `text` | `REFERENCES products(sku) ON DELETE CASCADE` |
| `encrypted_key` | `text` | `NOT NULL` — AES-256-GCM ciphertext (`seal()`) |
| `status` | `text` | `'available'`, `'reserved'`, or `'sold'` |
| `reserved_at` | `timestamptz` | Set on reservation; cleared on expiry release |
| `sold_at` | `timestamptz` | Set upon confirmed payment |
| `created_at` | `timestamptz` | `DEFAULT now()` |

### `orders`
Order lifecycle and settlement records.

| Column | Type | Constraints / Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `buyer` | `text` | `NOT NULL` — lowercase EVM address |
| `sku` | `text` | `REFERENCES products(sku)` |
| `key_id` | `bigint` | `REFERENCES keys(id)` |
| `amount_usdc` | `bigint` | `NOT NULL` — micro-USDC locked at reservation |
| `chain_id` | `integer` | `8453` (Base) or `84532` (Base Sepolia) |
| `payment_provider` | `text` | `'direct_usdc'`, `'contract'`, `'coinbase'`, `'stripe'`, `'walletconnect_pay'` |
| `charge_id` | `text` | External Coinbase Commerce charge ID or Stripe session ID |
| `tx_hash` | `text` | Unique on-chain tx hash or external settlement reference (`cc:<chargeId>`) |
| `status` | `text` | `'pending'`, `'delivered'`, `'expired'`, `'refunded'` |
| `created_at` / `delivered_at` | `timestamptz` | Lifecycle timestamps |

### Operational & Agent Tables

| Table | Purpose |
| :--- | :--- |
| `admin_settings` | Singleton row (`id = 1`) storing store name, landing config overrides, markup percent, and runtime feature flags |
| `audit_logs` | Append-only event log (`event_type`, `actor`, `payload jsonb`, `created_at`) for order fulfillment, key ingestion, and admin mutations |
| `wholesale_suppliers` | Registered supplier adapters (`provider_code`, `base_url`, `credentials_encrypted`, `enabled`, `last_sync_at`) |
| `trending_catalog` | Candidate trending SKUs discovered during wholesale/catalog scans |
| `agent_commits` | Immutable ledger of Workspace agent mutations with diff payloads and rollback pointers |
| `agent_schedules` | Cron/interval definitions executed by `/api/cron/agent` |
| `agent_jobs` | Individual execution records (status, output, latency, errors) for scheduled runs |
| `agent_messages` | Persisted chat transcripts for agent sessions |
| `agent_memory` | Key-value / structured operational memory used across Workspace agent runs |
| `business_audits` | Saved financial, inventory, and pricing audit reports |
| `business_tasks` | Operational task items tracked in Business HQ (`/business`) |
| `business_notes` | Internal operator notes in Business HQ |
| `system_events` | Structured error, security, and watchdog telemetry created by `lib/systemEvents.ts` |

---

## 3. Concurrency & Key Reservation Semantics

To prevent overselling under concurrent buyers targeting the same SKU, all reservation paths (`/api/order`, `/api/commerce/charge`, `/api/checkout/fiat`) execute a single CTE transaction:

```sql
WITH k AS (
  SELECT id FROM keys
  WHERE sku = $2 AND status = 'available'
  ORDER BY id
  LIMIT 1
  FOR UPDATE SKIP LOCKED
),
p AS (
  SELECT title, price FROM products
  WHERE sku = $2 AND COALESCE(is_active, true) = true
),
o AS (
  INSERT INTO orders (buyer, sku, key_id, amount_usdc, chain_id, payment_provider)
  SELECT $1, $2, k.id, p.price, $3, $4 FROM k, p
  RETURNING id, key_id, amount_usdc
),
u AS (
  UPDATE keys SET status = 'reserved', reserved_at = now()
  WHERE id IN (SELECT id FROM k)
  RETURNING id
)
SELECT o.id, o.key_id, o.amount_usdc AS price, (SELECT title FROM p) AS title FROM o;
```

- `FOR UPDATE SKIP LOCKED` ensures parallel transactions lock disjoint key rows without blocking.
- If no `available` key exists, the CTE returns zero rows and the API responds with HTTP `409`.
- **Reservation TTL**: `release()` (`lib/core.ts`) runs before reservations and on cron sweeps, marking `pending` orders older than 30 minutes as `expired` and resetting their `keys.status` back to `available`.

---

## 4. AES-256-GCM Vault Format

Implemented in `lib/core.ts`:

```text
Plaintext (UTF-8)
      |
      v  AES-256-GCM (key = 32-byte VAULT_KEY, iv = 12 random bytes)
[ iv (12 bytes) | authTag (16 bytes) | ciphertext (N bytes) ]
      |
      v  base64 encode
Stored in keys.encrypted_key or wholesale_suppliers.credentials_encrypted
```

- **Minimum valid decoded length**: `28` bytes (`12 + 16`). Shorter payloads are rejected immediately in `open()`.
- **Key consistency**: Both Cloud Run and Vercel must share the exact same `VAULT_KEY` environment variable. Rotating `VAULT_KEY` without re-encrypting existing rows renders previously sealed ciphertexts undecryptable.
- **Wholesale credential fallback**: In `lib/wholesale.ts`, `decryptCredentials()` catches decryption errors when reading `wholesale_suppliers.credentials_encrypted` and falls back to `getEnvCredentialsForProvider()` (for example `FOXRELOAD_API_KEY` / `FOXRELOAD_PARTNER_TOKEN`) so supplier sync remains operational even if a row was sealed under a prior key.

---

## 5. Firestore Collections (Workspace Only)

Used exclusively by the Cloud Run Owner Workspace (`lib/firebase.ts`, `firestore.rules`):
- `/admins/{adminUid}` — Verified owner metadata (`email`, `walletAddress`, `role`).
- `/workspace_configs/{configId}` — Workspace UI and agent configuration.
- `/landing_configs/{configId}` — Public landing configuration snapshots synced to Postgres.
- `/commit_nodes/{commitId}` — Append-only workspace commit graph entries.
- `/workspace_files/{fileId}` — Workspace agent artifacts and notes.
- `/agent_sessions/{sessionId}` and `/agent_sessions/{sessionId}/messages/{messageId}` — Owner agent sessions and immutable message logs.
