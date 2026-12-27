# Autonomous Scheduler, Agents & Regression Watchdog

Technical specification of the Delta agents (Storefront and Workspace), the scheduled job runner, the append-only commit graph, and the five-domain regression watchdog.

---

## 1. Agent Separation

ZeroDrop runs two distinct agent pipelines with non-overlapping privileges:

| Agent | Deployment Surface | Endpoint | Auth Requirement | Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Delta Lite** | Public Storefront (Vercel) + Store preview | `POST /api/store/agent` | Unauthenticated | FAQ responses (`lib/faqKnowledgeBase.ts`), product discovery, wallet onboarding help |
| **Delta Sales** | Public Storefront (Vercel) + Store preview | `POST /api/store/agent` | Wallet cookie `s` | Live catalog queries, variant comparison, cart/checkout initiation, buyer order status lookup |
| **Delta Workspace** | Owner Workspace (Cloud Run only) | `POST /api/admin/agent` | Dual-Gate `requireAdmin()` | Inventory mutations, pricing updates, wholesale sync, site configuration edits, business audits, commit rollbacks |

---

## 2. Storefront Agent Upgrade Flow

1. `components/StorefrontAgentBubble.tsx` and `components/LandingFaqChatBubble.tsx` mount their floating button and chat panel through `createPortal(..., document.body)` at `z-index: 1000` so parent container `overflow` or transform contexts do not clip the widget.
2. When `WalletContext` reports no authenticated wallet session, `StorefrontAgentBubble` renders `LandingFaqChatBubble` (**Delta Lite**).
3. Once wallet authentication succeeds (`s` cookie verified), the same widget upgrades in-place to `StorefrontSalesAgentInner` (**Delta Sales**) without disappearing or unmounting the floating trigger.
4. Assistant messages in both modes render via `components/RichMarkdown.tsx` (headings, bold/italic, inline code, fenced code blocks, lists, blockquotes, and tables).

### LLM Provider Routing (`lib/storefrontAgent.ts`, `lib/agentCore.ts`)
- Primary provider: OpenRouter (`OPENROUTER_API_KEY`, `OPENROUTER_BASE_URL` defaulting to `https://openrouter.ai/api/v1`, `OPENROUTER_MODEL` defaulting to `openrouter/auto`).
- Fallback provider: Gemini (`GEMINI_API_KEY`) when OpenRouter credentials are absent or fail.

---

## 3. Workspace Operations Agent (`lib/agentCore.ts`)

- **Tool execution**: Parses structured tool calls from the model response and executes bounded handlers against PostgreSQL (`products`, `keys`, `orders`, `wholesale_suppliers`, `admin_settings`, `business_*`) and local workspace files (`agent-workspace/`).
- **Session & memory persistence**: Stores transcripts in `agent_messages` (PostgreSQL) and `/agent_sessions/{sessionId}/messages` (Firestore), and stores cross-session operator notes in `agent_memory`.
- **Commit graph (`lib/commitGraph.ts`)**: Every state-mutating tool invocation writes an append-only commit record to `agent_commits` (and `/commit_nodes` in Firestore) containing actor identity, tool names, before/after snapshots, and timestamp. Rollbacks never delete or mutate prior commits; they execute a compensating mutation and append a new commit referencing `rollbackOf`.

---

## 4. Autonomous Cron Scheduler (`/api/cron/agent`)

Invoked externally (e.g., Google Cloud Scheduler) with header `Authorization: Bearer <CRON_SECRET>`:
1. Queries `agent_schedules` for enabled rows whose `next_run_at <= now()`.
2. Inserts a `running` row into `agent_jobs`, executes the scheduled task (e.g., wholesale price check, stock threshold check, business audit generation), and records final status, output summary, and latency.
3. Calls `release()` (`lib/core.ts`) to expire `pending` orders older than 30 minutes and return their reserved keys to `available`.
4. Calls `runSilentRegressionSweep('cron')` to verify system invariants.

---

## 5. Five-Domain Regression Watchdog (`lib/regressionWatchdog.ts`)

Executes on server boot, on periodic interval, via cron (`trigger: 'cron'`), or on demand (`trigger: 'manual'`):

| Domain | Verification Logic | Failure Condition |
| :--- | :--- | :--- |
| `vault_crypto` | Seals a random plaintext with `seal()`, decrypts with `open()`, asserts round-trip equality, and verifies bit-flipped ciphertext throws | Round-trip mismatch or tampered ciphertext accepted |
| `copy_invariants` | Scans 8 storefront files (`COPY_GUARD_FILES`) and landing config for forbidden placeholder/regression text | Prohibited string found |
| `catalog_divergence` | Compares DB `products` prices and image URLs against live CSV pricelists (`lib/catalogPricelist.ts`) and `resolveCanonicalListingImage()` | Price drift or stale/stub image detected |
| `mirror_divergence` | Computes SHA-256 digests of 32 shared files (`MONITORED_MIRROR_FILES`) in `/` and `/vercel-storefront/` | Missing mirror file or hash mismatch |
| `deployment_separation` | Verifies 13 forbidden admin paths do not exist in `/vercel-storefront/`, validates `/deployment-architecture.json`, `/.aistudio/deployment-separation-index.json`, and `/vercel-storefront/DEPLOYMENT_BOUNDARY.json`, checks root `package.json` `scripts.dev` for `STOREFRONT_PREVIEW=1`/`VERCEL=1`, checks root `app/page.tsx` defaults to `mode="workspace"`, and checks `/` for `*.zip`, `*.apk`, `*.aab` | Any forbidden path, invalid manifest, misconfigured root dev/entry, or root binary archive |

Each sweep produces a `RegressionSnapshot` with `overallStatus`, `newRegressions`, `resolvedRegressions`, and `fingerprint`, persisted to `system_events` when status degrades or changes.
