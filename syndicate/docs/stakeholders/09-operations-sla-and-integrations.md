# 09 · Production Operations, SLA & Integrations

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** SREs, DevOps, Broker & Ecosystem Integrators

---

## 1. Deployment & Runtime Topology

- **Dedicated Always-On Compute Production Hosting:** All frontend assets, documentation portals (`/docs/`, `/docs/stakeholders/`, `/address.book`), REST/SSE/WebSocket APIs, MCP endpoints, and autonomous execution workers run exclusively on Dedicated Always-On Compute backed by **15 Managed Runtime Secrets** and Blaze Cloud Firestore.
- **Frontend Delivery:** Static production bundle built via Vite 8 (`dist/`) with PWA service-worker optimization and automatic inclusion of `/docs/`, `/docs/stakeholders/`, and canonical `/address.book`, served directly by `syndicate-dispatch` (`https://syndicate.artifactvirtual.com`).
- **Always-On Primary Backend Services (`min-instances=1`, unthrottled CPU):**
  - **`syndicate-dispatch`:** Runs the unified Express 4 server + static SPA, detached Autonomy Cockpit (`cockpit.html`), **Unified Asset Management & Goal Engine** (`asset_management_mandate` 15m pipeline), **Agentic Command**, **Cthulu v6 Quant Studio**, **Binance Agentic Wallet & Dust Keepers**, 7-stage Gantt pipelines (`mt5_execution_dispatch`, `binance_autonomous_execution`, `firestore_health_sync`), **Primary Backend MCP `2025-06-18` / `2025-03-26` API (`91` tools / `9` resources) + Health Probes + OAuth 2.1 DCR**, Dual-Bot Discord AutoMod sweeps, Live Base Mainnet Radicals & Multi-Chain Treasury RPC telemetry (`/api/web3/radicals`, `/api/web3/asset-management`, `/api/stakeholders/treasury`), and Live Subsystem Diagnostics.
  - **`syndicate-mt5-runner`:** Single-instance Always-On Linux + WineHQ + `Xvfb` service (`min=1`, `max=1`) executing `SyndicateDeskEA_v2.mq5` (`MQL5/Files` local bridge) with headless `metaeditor64.exe` auto-compilation, two-way 30s active watchdog command polling (`/api/desk/mt5/commands`), and 24/7 runner-driven heartbeat sweeps.
- **FSI Always-Synced Firestore Data Warehouse (`src/server/firestoreWarehouse.ts`):** Continuously synchronizes all **12 domains** (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) + `manifest` into `system_warehouse/{domainId}` (`syndicate-b`) using SHA-256 deduplication, `<820 KB` 3-tier compaction, cold-start union merge, graceful `SIGTERM` flushing, and brief `90s–2m` Blaze recovery cooldowns.
- **Bandwidth & Continuity Controls:** Automatic client `document.hidden` polling pauses and local browser IndexedDB caching protect client bandwidth and UI responsiveness.
- **Dual Version Authority (`/VERSION` + `/syndrome/VERSION`):** Single-source SemVer synchronization via `scripts/sync-version.mjs` (`npm run version:sync` & `prebuild`) keeps **SYNDICATE (`v4.7.4`)** and **SYNDROME (`v2.4.4`)** cleanly decoupled across `package.json`, `src/lib/version.ts`, `syndrome/version.ts`, `README.md`, main technical docs, this Stakeholder Data Room, and standalone SYNDROME docs (`/syndrome/docs/`).

### Live Four-Surface Production Topology (`syndicate-b` / `asia-east1` + IPFS Edge · Verified `2026-12-23`)

| Surface / Service | Role | Active Revision / Release | Endpoint / Domain | Live Verification |
|---|---|---|---|---|
| **`syndicate-dispatch`** | Public SYNDICATE SPA + Express API + Admin Cockpit + Docs (`/docs/`, `/docs/stakeholders/`) | `syndicate-dispatch-00149-g8m` | `https://syndicate.artifactvirtual.com` · `https://syndicate-dispatch-kb2wvxgj5q-de.a.run.app` | HTTP `200`, `status: ok`, Deterministic Session Engine, Error Ledger & `MT5_RUNNER_URL` wired |
| **`syndicate-mt5-runner`** | Always-On Linux/Wine MetaTrader 5 Execution Engine (linked to `syndicate-dispatch`) | `syndicate-mt5-runner-00033-2fv` | `https://syndicate-mt5-runner-kb2wvxgj5q-de.a.run.app` | HTTP `200`, `LIVE`, `xvfbAlive: true`, `terminalAlive: true`, polling dispatch every `5s` (`200 OK`) |
| **`syndicate-radicals`** | Air-Gapped SYNDROME API Server (`/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`, `/docs/`) | `syndicate-radicals-00006-zrp` | `https://syndicate-radicals-kb2wvxgj5q-de.a.run.app` | HTTP `200`, serves live RPC/API endpoints and fallback static bundle |
| **SYNDROME IPFS + Edge Worker** | Decentralized Static Hosting for SYNDROME 6-Chain DeFi OS + `/docs/` | `SYNDROME v2.4.4` (`syndrome-ipfs-release.json`) | `https://syndrome.artifactvirtual.com` (`_dnslink.syndrome.artifactvirtual.com`) | Live TLS + Pinata CID `bafybeicvlyfwucm2x4g6cgkzgj6dwy4yhpc3muepeniscftgto4kuey5y4` served via `syndrome-ipfs-edge` Cloudflare Worker |

- **SYNDROME dApp Verification Notes:** All Base Mainnet core contracts (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `$RAD SBT`, `SyndicateSupportBadge`, V3 AMM LP `#6990602` & `SwapRouter02` quoting) are live and simulated before broadcast via `simulateContract()` + `waitForTransactionReceipt()`. `RadicalsFlashVault` (ERC-3156, 9 bps) is pre-wired with simulation (`POST /api/radicals/v1/flash/simulate`) in **Treasury Preview** mode until `RADICALS_FLASH_VAULT_ADDRESS` is set post-deployment.

---

## 2. CI/CD & Release Governance

- **Automated Verification (`ci.yml`):** Every push/PR runs `npm ci`, dual-product version validation (`npm run version:check`), TypeScript verification (`npm run lint`), Firestore RLS linting (`npx eslint firestore.rules`), automated test suites (`npm test`, including SYNDROME air-gap boundary assertions), and full production builds (`npm run build` + `npm run build:radicals`).
- **Dual-Product Release, GitHub Tagging & Discord Wire (`changelog-discord.yml` + `syndrome-ipfs-release.yml`):** Detects changed paths (`syndrome/` vs SYNDICATE platform), independently bumps and synchronizes `/VERSION` (`vX.Y.Z`) and `/syndrome/VERSION` (`syndrome-vX.Y.Z`), publishes independent GitHub Releases and Discord embeds, and pins SYNDROME production builds (including `/docs/`) to IPFS + Cloudflare DNSLink.
- **Scheduled Cyanide Automation (`cyanide-cron.yml` & Always-On Compute):** Continuous intraday orchestration (`asset_management_mandate`, `signals_engine`, `mt5_execution_dispatch`, `binance_autonomous_execution`, `firestore_health_sync`, `daily_trade_setup`, `baw_sndc8_keeper`, `baw_iso12_keeper`) executes 24/7 on Primary Backend compute under deterministic session gates and error-ledger circuit breakers.

---

## 3. Institutional Integrations

| Integration Surface | Protocol / Format | Security Mechanism | Primary Consumers |
|---|---|---|---|
| **Primary Backend MCP API & Health** | MCP `2025-06-18` / `2025-03-26` Streamable HTTP (`/api/mcp`), SSE (`/api/mcp/sse`), Health (`/api/mcp/health*`), OAuth 2.1 RFC 7591 | Primary Backend native (`syndicate-dispatch`), salted `scrypt` `syn_mcp_*` tokens, token-bound sessions, optional Layer 2 OpenRouter Sentinel | Standard MCP OAuth 2.1 Clients, Streamable HTTP Agents, Operator CLI & Automation |
| **The Desk MT5 Execution (`v4.7.4`)** | 14-Column MT5 Pipe (`GET /api/desk/mt5/signals`), 30s Watchdog Queue (`/api/desk/mt5/commands`), Deterministic Session/Hawk Rollover Defense, Error Ledger (`/api/desk/health/ledger`) | Rotatable versioned `syn_mt5_<v>` HMAC tokens + SSRF-guarded `HMAC-SHA256` webhooks + Venue Circuit Breaker + DD-Halt controls | **The Desk** Headless Wine Runner & Live Telemetry Drawer |
| **Inner Circle & Counsel MT5 Mirror EA** | `SyndicateCyanideMirror_MT5.mq5` (`GET /api/bridge/cyanide/ea`, `GET /api/bridge/cyanide/signals?format=mt`), MT4, Pine v5, Webhooks | Rotatable `syn_desk_*` member tokens, `60 req/min` rate limit, read-only mirror (zero Desk telemetry access), `InpAutoExecute=false` safe default | Inner Circle & Counsel Members (one-click Profile top-right download) |
| **Cyanide Binance Autonomy & Cthulu v6** | Spot (`api.binance.com`) & USDT-M Futures (`fapi.binance.com`), Cthulu v6 9-Mode Quant Lab, Agentic Wallet & Dust Keepers | Ed25519 asymmetric order signing (`BINANCE_ED25519_PRIVATE_KEY`), withdrawals disabled, SL/TP1-BE/TP2/ATR protection sweeps & kill switch | Automated Crypto Execution Desk |
| **Unified Asset Management & Goal Engine (`v4.7.4`)** | 5-Sleeve NAV, World-Data Opportunity Radar, Profit-Recycling Waterfall, `/api/web3/asset-management`, `/api/autonomy/asset-management/*`, 6 MCP tools | Isolated Desk sleeve keys + Agentic Wallet, `DRY_RUN` own-token default, independent Treasury vault read-only, immutable hard `ISO14` Governance Lock | Cockpit `Asset Desk`, Main App Radicals/Desk Mandate Pulse, Cyanide AI & MCP |
| **SYNDROME Standalone DeFi OS (`v2.4.4`)** | IPFS + Cloudflare DNSLink/Worker (`https://syndrome.artifactvirtual.com`), `/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`, `/docs/` | Zero `src/` coupling, client-side `simulateContract()` wallet signing, local WebGPU AI (`$RAD SBT` gated), dual-key MCP auth | Multi-Chain DeFi Users, `$SNDC8`/`ISO12`/`ISO14` Holders & AI Agents |
| **Base Mainnet Radicals & V3 AMM** | Multi-RPC Base (`8453`), Ethereum, BNB, Solana & BTC telemetry (`/api/web3/radicals`, `/api/stakeholders/treasury`) | Read-only public RPC indexing; independent Treasury EOA air-gapped from Primary Backend compute; Hot Signer isolated for voucher minting only | Radicals UI, SYNDROME dApp, Investor Data Room & On-Chain Auditors |
| **Signed Service Bridge** | HTTPS JSON (`POST /api/autonomy/bridge/ingest`) | Domain-separated `HMAC-SHA256`, `±120s` window, raw SHA-256 & single-use nonce cache | Authenticated Primary Backend worker & runner sync |
| **Developer API (`/api/v2/*`)** | REST JSON, SSE Streams (`/api/feed/stream`), NDJSON | Scoped `syn_live_*` keys backed by `$2/mo` pass verification | Quant scripts & external dashboards |
| **Real-Time Comms & Discord** | WebSocket (`/ws/comms`) + Discord REST / Ed25519 Interactions (SYNDICATE + Cyanide bots) | Verified session auth, Ed25519 signature verification & raw-body checks | Desk operators, research pods & Discord channels |

---

## 4. Operational Continuity & Target SLAs

- **Zero-Loss Restart Continuity:** FSI 12-domain write-through persistence (`system_warehouse/{domainId}`, including `asset_management`), graceful `SIGTERM` flushing, and always-on (`min-instances=1`, unthrottled CPU) compute guarantee zero community, billing, comms, quant, asset-mandate, or execution-config data loss across deployments.
- **Client Graceful Degradation:** Because market caches (`syndicate_v3` IndexedDB) and 96D semantic indexes persist locally in the browser alongside Firestore's `persistentMultipleTabManager` (with non-blocking 90s write-recovery), operators retain analytical chart history and workspace notebooks even during intermittent network disruptions.
- **Incident Response:** P0 cryptographic/auth incidents mandate immediate secret rotation, session/MCP token revocation, Binance/MT5 emergency disarm/flatten if needed, and root-cause post-mortem publication inside `/docs/` and stakeholder advisories within 48 hours.
