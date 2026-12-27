# SYNDICATE

> **Institutional Macro Intelligence, Agentic Desk Execution, Unified Asset Management & Multi-Chain Protocol Platform** (`v4.9.1`)  <br>
> https://syndicate.artifactvirtual.com

SYNDICATE is a unified quantitative macro workspace, autonomous multi-venue asset management desk, and Base Mainnet / Solana Web3 protocol suite combining real-time cross-asset charting, 3D/2D geopolitical chokepoint & orbital satellite reconnaissance, a client-side 96-dimensional semantic vector engine, real-time Desk Comms, 24/7 autonomous MT5 Forex + Binance Spot/Futures + on-chain token operations, and **Cyanide AI** (autonomous desk co-pilot with inline candlestick charts, cross-asset signal cards, and live Goal Engine mandate awareness).

---

## Live Protocol & Infrastructure Snapshot (`v4.9.1`)

> **SYNDICATE Version:** `v4.8.1` (`/VERSION`) · **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **IPFS Release:** `v2.4.7` (`/syndrome-ipfs-release.json`)  
> **Quick Links:** [SYNDICATE Docs](/docs/) · [Stakeholder Data Room](/docs/stakeholders/) · [SYNDROME Docs](./syndrome/docs/README.md) ([Live ↗](https://syndrome.artifactvirtual.com/docs/)) · [IPFS Mirror ↗](https://syndrome-ipfs.artifactvirtual.com) · [Canonical Address Book](./address.book)

- **Hosting & Runtime (Hybrid Cloudflare Workers Global Edge + Multi-Region Cloud Run + IPFS):**
  - **SYNDICATE Global Edge (`https://syndicate.artifactvirtual.com` — Cloudflare Worker `syndicate-proxy`):** Serves the static React 19 SPA (`/`, `/cockpit`, `/hud`, `/docs/`, `/address.book`) globally with zero server secrets, proxying `/api/*` & `/.well-known/*` to `asia-east1` `syndicate-dispatch` and `/radicals-api/*` to `us-central1` `syndicate-radicals-us`. Instant rollback by toggling `proxied: false` on `CNAME ghs.googlehosted.com`.
  - **SYNDICATE Dispatch Admin Cockpit (`https://syndicate-dispatch-kb2wvxgj5q-de.a.run.app` · `asia-east1`):** Authoritative backend & admin-only Operator Cockpit (`cockpit.html`, strict Google OAuth `AUTONOMY_ALLOWED_EMAILS`), managing Hawk Position Manager, Persistent Error Ledger & Venue Circuit Breakers, Binance Autonomy, Quant Lab, 91-tool MCP `2025-06-18` server, and MT5 execution controls.
  - **`syndicate-mt5-runner`** (`asia-east1`, `min=1`, `max=1`): Always-on headless Linux + WineHQ + `Xvfb` MetaTrader 5 terminal running `SyndicateDeskEA_v2.mq5`, linked bidirectionally to `syndicate-dispatch` (`MT5_RUNNER_URL` + `MT5_RUNNER_SECRET`). Kept strictly in `asia-east1` alongside `syndicate-dispatch`.
  - **SYNDROME Standalone DeFi OS (`syndicate-radicals` · `https://syndrome.artifactvirtual.com` · `asia-east1`):** Primary air-gapped 6-Chain DeFi OS dApp for the **Radicals** token ecosystem (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`), independently versioned (`v2.4.8`), running on an isolated service account with zero SYNDICATE secrets.
  - **SYNDROME IPFS Edge (`https://syndrome-ipfs.artifactvirtual.com` — Cloudflare Worker `syndrome-ipfs-edge`):** Resolves `_dnslink.syndrome.artifactvirtual.com` (`v2.4.7`, `bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`) across Pinata (`FRA1`+`NYC1`) and `ipfs.filebase.io` (1st-level subdomain for free Universal SSL).
  - **US Scale-to-Zero Public Mirrors (`us-central1`):** `syndicate-radicals-us` (`https://syndicate-radicals-us-91872922075.us-central1.run.app`) and hardened `syndicate-web-us` (`https://syndicate-web-us-91872922075.us-central1.run.app`) — zero trading or admin secrets.
  - **26 Managed Secrets** in Google Cloud Secret Manager (`syndicate-b`, 25/25 active synced); autonomous Treasury keys remain strictly air-gapped from all servers and edge hosts.
- **Canonical Multi-Chain Protocol & Live Liquidity ([`/address.book`](./address.book) — Verified Base block `74553255`):**
  - **Autonomous Treasury EOA (EVM & BNB — Single Autonomous EOA, Zero Multisig):** `0x88dB13685836D44964Ce0595E75cA045CF931312` (`85M liquid ISO12` + `15M ISO12` in active V3 LP `#6990602` + `1M ISO14`)
  - **Solana Treasury (`mainnet-beta`):** `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`
  - **Bitcoin Native SegWit (`BIP-84`) / Taproot (`BIP-86`):** `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh` / `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`
  - **`$SNDC8` (Solana SPL / Meteora):** `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`
  - **Base Mainnet (`8453`) `8/8` Verified & `12/12` Wired Contracts:** `ISO12` (`0x793De540a2559940BC702D3D43D7C82c80cb189E`), `StakingRewards` (`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`), `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`), `ISO14` (`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` — strictly governance-only), `Consensus` (`0x7Ba82e759064D14156f8C86A273F2e109A64C481`), `SpendModule` (`0x06A67B91F7c0df9AfBD023773947886C2EB68062`), `RadicalPresence` (`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`), `SyndicateSupportBadge` (`0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27`)
  - **Live Uniswap V3 Liquidity (`WETH/ISO12` `1.00%` Pool):** `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` — Treasury-owned active two-sided concentrated **LP NFT `#6990602`** (tick `156351`, `liquidity=6026681056698766047288`)

---

## Core Architecture & Modules

| Module | Primary Views / Files | Capabilities |
| :--- | :--- | :--- |
| **Public Gate & Split-Hero** | `src/components/SocialLanding.tsx`, `src/components/HeroGlobeDemo.tsx` | Live MapLibre 3D geopolitical globe powered by active flashpoints, orbital satellites, 3D flights, Solar Terminator shading, 96D Edge Engine vicinity/similarity overlays, scrolling ticker marquee, 3-card Radicals showcase, and multi-provider Auth gate. |
| **01 · Desk** | `src/App.tsx`, `src/components/DashboardChart.tsx`, `src/components/DeskSetupsView.tsx`, `src/components/DeskTelemetrySidebarCard.tsx`, `src/components/SyndicateCommsPanel.tsx` | Split Desk layout: Multi-asset candlestick terminal (`lightweight-charts`) alongside `Feed` (live SSE stream with bottom composer), 5 real-OHLCV **Setups** Canvas blueprints, **The Desk** live MT5 + Asset Management Mandate Pulse sidebar card, and WebSocket **Comms** (DMs, groups, contacts, referral invites). |
| **02 · Flashpoint** | `src/components/GlobalIntelligenceView.tsx`, `src/lib/orbitalSatelliteLayer.ts`, `src/lib/airborneFlightLayer.ts` | 3D/2D geopolitical globe tracking chokepoints, silicon corridors, conflicts, live USGS/NASA FIRMS/EONET hazards, SGP4 orbital satellites, 3D airborne ADS-B flights, T-24h kinematic playback, Solar Terminator, subsea cables, node focus dimming, zoom-scaled **Price Effects** (`FX: SMART/ALL/OFF`), and 96D **Agent Recon**. |
| **03 · Workspace** | `src/components/WorkspaceView.tsx`, `src/components/PineStudio.tsx`, `src/components/MarkdownJournalSuite.tsx`, `src/components/MacroCalendarView.tsx` | Six-tab studio: Dual Chart Comparator, Git-backed Markdown Journal (`branch`, `commit`, `rollback`), Macro Calendar, Portfolio Monte-Carlo (`P90–P10`), AI Macro Matrix, and Pine Script v5 Studio. |
| **04 · Ledger** | `src/components/WalletView.tsx`, `src/components/MultiplayerBrowserModal.tsx`, `src/server/browser/playwrightEngine.ts` | Non-custodial EVM + Solana wallet inspector, God-Eye real-time whale stream, on-chain explorer, and live Playwright / HTTP virtual browser extraction. |
| **05 · Radicals & SYNDROME DeFi OS** | `syndrome/*`, `syndrome/docs/*`, `src/components/SyndicateRadicalsPortal.tsx` | **Radicals** protocol tokens (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`) and the standalone air-gapped **SYNDROME** 6-Chain DeFi OS dApp (`v2.4.8`, `https://syndrome.artifactvirtual.com` + IPFS edge `https://syndrome-ipfs.artifactvirtual.com`), featuring 6-chain swap aggregation, V3 AMM LP `#6990602`, Token Studio, Flash Flywheel, WebGPU local Cyanide AI, and IPFS + Cloudflare Edge Worker delivery. |
| **06 · Cyanide AI** | `src/components/AiAssistantDrawer.tsx`, `src/components/FloatingMiniChatWindow.tsx`, `src/components/WelcomeTutorialOverlay.tsx`, `src/server/cyanideEngine.ts` | Voice + text desk agent with Three.js 3D audio-reactive State Orb, hybrid HNSW + BM25 + TF-IDF RAG over vectorized docs & live intel, live **Goal Engine Mandate** context injection, inline ```` ```chart ```` and ```` ```signal ```` cards, BYOK support, and replayable onboarding tutorial. |
| **07 · Support, Billing & NFT Badges** | `src/components/SupportView.tsx`, `src/components/MultiProviderCheckoutModal.tsx`, `src/components/SubscriptionBadgeStudio.tsx`, `src/server/paymentGateway.ts`, `src/server/treasuryConfig.ts`, `contracts/SyndicateSupportBadge.sol` | 12 global, regional (SadaPay, NayaPay, Safepay), Patreon, and canonical multi-chain treasury rails (`EVM/BNB`, `SOL`, `BTC SegWit/Taproot`) with QR invoice URIs & HTML receipts, `$2/mo` API Pass, Counsel & Inner Circle MT4/MT5/TV bridge, and verified Base Mainnet ERC-721 + EIP-2981 Support Badges. |
| **08 · Handheld HUD** | `src/server/hudGenerator.ts`, `src/components/HudDownloadModal.tsx` (`/hud`, `/api/hud/download`) | Token-only console deployable to PC/Mac (`.html`), Android (`.apk`), and iOS (`.mobileconfig` profile) with strict CSP, memory-only Bearer auth, Firestore-synced Haptic Sensitivity, live Market Tape, Alerts wire, hybrid docs search, and Cyanide NDJSON streaming. |
| **09 · Autonomy Cockpit & Agentic Command** | `cockpit.html`, `src/cockpit/*`, `src/autonomy/*`, `src/server/agent/cockpitAgentRuntime.ts` | Detached Primary Backend operator console (strict Google OAuth allowlist, single-use SSE), **Agentic Command** orchestration with live mandate injection + 5 Asset Management tools, 7-stage Gantt pipelines (incl. `asset_management_mandate` & `mt5_execution_dispatch`), Dual-Bot Discord AutoMod ops, 8-provider Cyanide AI Gateway + Deterministic World Journal, Similarity IndexDB telemetry, and Live Subsystem Diagnostics. |
| **10 · The Desk MT5 Execution, 30s Active Watchdog & Member Mirror EA** | `src/server/tradeSetupEngine.ts`, `src/server/mt5PositionWatchdog.ts`, `src/server/quant/correlationPortfolio.ts`, `src/server/quant/catalystFusion.ts`, `src/server/deskTelemetryStore.ts`, `src/server/mt5DeskEaGenerator.ts`, `src/server/mt5MemberMirrorEaGenerator.ts`, `mt5-runner/*` | Execution-grade OHLCV/ATR Cyanide setup engine (`syndicate.trade_setup.v2`), **30s 5-Stage Active Position Watchdog**, **Correlation Portfolio & Hedge Engine** (`0.35x–1.35x` balance-adaptive sizing + global cross-correlation matrix), operator **DD-Halt** & **Aggressive Mode** toggles, Headless Wine MT5 Runner (`mt5-runner/`), `SyndicateDeskEA_v2.mq5`, Member Copy-Mirror EA (`SyndicateCyanideMirror_MT5.mq5`), and **The Desk** sidebar drawer. |
| **11 · Primary Backend MCP API Service, Health Probes & OAuth 2.1 Discovery** | `src/server/mcp/mcpServer.ts`, `src/server/mcp/authAndSentinel.ts`, `src/cockpit/components/McpHubView.tsx` | Full **Model Context Protocol (MCP `2025-06-18` / `2025-03-26`)** server running natively on the Primary Backend via Streamable HTTP (`/api/mcp`), legacy SSE (`/api/mcp/sse`), health probes (`/api/mcp/health`, `/healthz`, `/livez`, `/readyz`), and OAuth 2.1 + PKCE + RFC 7591 dynamic client registration. Exposes **91 live backend tools** (`36 read / 67 ops / 89 trade`), **9 `syndicate://*` resources** (incl. `syndicate://asset-management/mandate`), and **3 operator prompts**. |
| **12 · FSI Always-Synced 12-Domain Firestore Data Warehouse** | `src/server/firestoreWarehouse.ts`, `scripts/ensure-cloudrun-always-on.sh`, `firestore.rules`, `src/cockpit/components/WarehouseStatusPanel.tsx` | Hands-free **12-domain + manifest** Firestore persistence warehouse (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) with 2.5s debounced write-through, SHA-256 deduplication, `<820 KB` compaction, cold-start hydration, graceful `SIGTERM` flush, and `--min-instances=1` always-on compute enforcement. |
| **13 · Cyanide Binance Autonomy & Quant Studio Cthulu v6** | `src/server/binanceEngine.ts`, `src/server/binanceAutonomy.ts`, `src/server/binanceAgenticWallet.ts`, `src/server/quant/*`, `src/cockpit/components/BinanceDeskView.tsx`, `src/cockpit/components/QuantLabView.tsx` | Ed25519 cryptographically authenticated Spot & USDT-M Futures autonomous trading engine wired into the **Quant Lab Cthulu v6** 12+ strategy consensus & backtesting studio (9 weighting modes, walk-forward replay, ML price prediction, News/Polymarket/NOAA catalyst fusion), automated protection sweeps, kill switch/flatten, and Binance Agentic Wallet CLI integration with Solana `$SNDC8` & Base `ISO12` Ultra-Dust Keepers. |
| **14 · Unified Asset Management & Goal Engine (`v4.0.0`)** | `src/server/assetManagementEngine.ts`, `src/cockpit/components/AssetManagementView.tsx`, `src/radicals/AssetMandatePanel.tsx` | Cross-venue **5-Sleeve NAV & Growth Mandate Engine** unifying MT5 Forex/Commodities, Binance Spot/USDT-M Futures, Agentic Wallet (W3W), Sovereign Treasury Vault (read-only), and Protocol Token Operations (`$SNDC8` / `ISO12`). Features **Aggressive Alpha** fast catalyst rotation, live **World-Data Opportunity Radar** (530+ OHLCV, Polymarket, NOAA, News, DexScreener/GeckoTerminal, Uniswap V3 LP `#6990602`), **Profit-Recycling Waterfall** (Compound / Protocol Buyback / Liquidity / Treasury Reserve), guardrailed own-token buybacks & capped spot ops (`DRY_RUN` default), permissionless Base `RevenueRouter.distribute()` sweeps, and an **immutable hard `ISO14` Governance Lock** blocking all automated trading on `ISO14`. |

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4 + custom `v2.css` (`sx-`) design tokens, Lucide icons, Motion, TradingView `lightweight-charts`, `maplibre-gl` (3D globe), `three` (WebGL ThinkingOrb & EntityMap3D), `dexie` (IndexedDB `syndicate_v3` & 96D `vectorStore`), `marked` + `dompurify`.
- **Search & Vector Retrieval**: Isomorphic hybrid engine (`src/lib/hybridSearch.ts`) combining multi-layer **HNSW** (96D dense embeddings), **Okapi BM25**, and **Sublinear TF-IDF** via Reciprocal Rank Fusion (RRF), indexing vectorized documentation (`/api/docs/corpus`, `/api/docs/search`), live wire, community feed, and chart nodes with L1 Dexie + L2 Cloud Firestore persistence.
- **Backend & MCP**: Node.js 20+ + Express (`server.ts`), WebSockets (`ws` for `/ws/comms` & `/api/browser/*`), Primary Backend **MCP `2025-06-18` / `2025-03-26`** Streamable HTTP / SSE / OAuth 2.1 + PKCE + RFC 7591 server (`91` tools, `9` resources, `3` prompts), `@google/genai` SDK (multi-key rotation & cooldown), Playwright (`playwright-core`) / SSRF-hardened HTTP extraction, 530+ OHLCV symbol universe (`src/server/symbolUniverse.ts`).
- **Execution, Asset Management & NFT Badges**: Unified 5-Sleeve Asset Management & Goal Engine (`src/server/assetManagementEngine.ts`), 12-provider payment pipeline (`src/server/paymentGateway.ts`), `$2/mo` Developer API paywall, Counsel/Inner Circle **Cyanide MT5 Mirror EA**, **The Desk** MT5 EA v2.0 + 30s Active Watchdog + Correlation Hedging + Cthulu v6 Quant Lab + Catalyst Fusion, **Cyanide Binance Spot & USDT-M Futures Autonomy**, and verified Base Mainnet ERC-721 + EIP-2981 Support Badges (`contracts/SyndicateSupportBadge.sol`).
- **Web3 & Smart Contracts**: Hardhat + Foundry verified Base Mainnet (`8453`) Radicals suite (`8/8` contracts), `wagmi` + `viem` + `ethers`, multi-provider Infura + public RPC failover (`src/server/rpcConfig.ts`), Uniswap V3 `WETH/ISO12` LP `#6990602`, and Solana SPL `$SNDC8` telemetry via Jupiter, DexScreener, GeckoTerminal, and Solana RPC.
- **Auth & Persistence**: Firebase Authentication (Google SSO + Email Link) + ESLint-verified Firestore (`firestore.rules`, `12-domain + manifest` FSI `system_warehouse/{domainId}`, `desk_telemetry`/`desk_trades`/`desk_execution_setups`, L1 Dexie <-> L2 Firestore sync), strict Owner / InnerCircle / Counsel / Admin RBAC, Resend OTP, Google reCAPTCHA Enterprise, HMAC `syn.*` / `syn_mt5_*` / `syn_desk_*` / scrypt `syn_mcp_*` tokens, and anti-replay SIWE/Solana wallet login.
- **Dedicated Compute Automation**: Always-on (`min-instances=1`, `--no-cpu-throttling`) dedicated container services (`syndicate-dispatch`, `syndicate-mt5-runner`), automated SemVer changelog & GitHub Release + Discord wire (`.github/workflows/changelog-discord.yml`), dual-bot Discord integration (`/api/discord/interactions`), and scheduled Cyanide cycles (`.github/workflows/cyanide-cron.yml`).

---

## Quickstart

### 1. Prerequisites
- **Node.js** `>= 20.x` (or **Bun**) and `npm`

### 2. Environment Configuration
Copy `.env.example` to `.env` and populate secrets as needed (production runs on 26 Google Cloud Secret Manager secrets in project `syndicate-b`):
```bash
cp .env.example .env
```
Key variable groups (all documented in `.env.example` and [docs/API.md](./docs/API.md)):
- **Runtime & Security**: `PORT=3000`, `APP_URL`, `SESSION_SECRET`, `API_KEY_SECRET`, `OWNER_EMAILS`, `DISCORD_OWNER_IDS`, `COUNSEL_EMAILS`, `INNER_CIRCLE_EMAILS`, `ADMIN_EMAILS`
- **AI Inference & Quotas**: `GEMINI_API_KEY` / `GEMINI_API_KEYS` (or `OPENROUTER_API_KEY`, `OPENAI_API_KEY`), `AI_USER_DAILY_REQUESTS`, `AI_USER_DAILY_TOKENS`, `AI_ANON_DAILY_REQUESTS`, `AI_BYOK_USER_DAILY_REQUESTS`
- **Firebase & Auth**: `VITE_FIREBASE_*`, `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_ID`, `GOOGLE_CLIENT_ID`, `VITE_GOOGLE_CLIENT_ID`, `RESEND_API_KEY`, `RECAPTCHA_SITE_KEY`, `RECAPTCHA_API_KEY`
- **Primary Backend Autonomy, Discord & MT5 Execution**: `DISCORD_WEBHOOK_URL`, `DISCORD_BOT_TOKEN`, `DISCORD_SYNDICATE_BOT_TOKEN`, `CYANIDE_DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID`, `DISCORD_PUBLIC_KEY`, `DISCORD_GUILD_ID`, `CRON_SECRET`, `AUTONOMY_ALLOWED_EMAILS`, `AUTONOMY_BRIDGE_SECRET`, `DESK_EXECUTION_SECRET`, `DESK_EXECUTION_WEBHOOK_URL`, `MT5_RUNNER_URL`, `MT5_RUNNER_SECRET`
- **Primary Backend MCP API & Security Sentinel**: `MCP_MASTER_TOKEN`, `MCP_SENTINEL_OPENROUTER_API_KEY`, `MCP_SENTINEL_MODEL`
- **Cyanide Binance Autonomy & Asset Management**: `BINANCE_API_KEY`, `BINANCE_ED25519_PRIVATE_KEY` (or `BINANCE_API_SECRET`), `BINANCE_BASE_URL`, `BINANCE_FUTURES_BASE_URL`, `BINANCE_AUTONOMY_ARMED`, `BINANCE_DRY_RUN`, `DESK_BASE_EXECUTION_PRIVATE_KEY` (isolated Base ops sleeve, optional), `DESK_SOLANA_EXECUTION_PRIVATE_KEY` (isolated Solana ops sleeve, optional)
- **Web3, Base Mainnet Radicals & Payments**: `INFURA_API_KEY`, `INFURA_API_KEY_SECRET`, `TREASURY_EOA_ADDRESS`, `ISO12_ADDRESS`, `ISO14_ADDRESS`, `SYN_MINT`, `BADGE_CONTRACT_ADDRESS`, `BADGE_SIGNER_PRIVATE_KEY`, `PADDLE_*`, `LEMONSQUEEZY_*`, `STRIPE_*`, `PAYPAL_*`, `NOWPAYMENTS_*`, `COINBASE_COMMERCE_*`

### 3. Install, Sync Version, Validate & Run
```bash
npm install
npm run version:sync
npm run validate
npm run dev
npm run lint
npm test
npm run build
```

> **Dual-Product Versioning (`/VERSION` & `/syndrome/VERSION`):** SYNDICATE (`/VERSION`, currently `v4.8.1`) and SYNDROME (`/syndrome/VERSION`, currently `v2.4.8`) are independently versioned and synchronized by `scripts/sync-version.mjs` (`npm run version:sync` / `prebuild`) across `package.json`, `package-lock.json`, `src/lib/version.ts`, `syndrome/version.ts`, `README.md`, `docs/`, `docs/stakeholders/`, and `syndrome/docs/`.

---

## Repository Layout

```text
├── VERSION                    # Canonical release version synced by scripts/sync-version.mjs
├── address.book               # Canonical multi-chain address book (20/20 EVM EIP-55 + Solana + BTC + LP #6990602)
├── server.ts                  # Unified Express server, auth gates, AI streaming, market, Web3 & feed APIs
├── index.html                 # Public app shell entry point with multi-size favicons & OpenGraph/Twitter meta
├── cockpit.html               # Detached Autonomy Cockpit entry point (Primary Backend operator UI)
├── public/                    # Static assets served cleanly (favicon.ico, og-card.jpg, PWA icons, token logos)
├── vite.config.ts             # Vite build, canonical origin meta injector & copyDocsToDist plugin
├── contracts/                 # Base Mainnet Radicals & SyndicateSupportBadge.sol (8/8 Etherscan V2 verified)
├── .github/workflows/         # CI gates, Primary Backend deployment, auto-changelog Discord announcer & Cyanide cron
├── firebase-blueprint.json    # Firestore collection schemas (incl. 12-domain FSI warehouse & vectorized docs)
├── firestore.rules            # ESLint-verified Firestore security & owner/admin rules
├── mt5-runner/                # Always-on Gen2 Linux + Wine MT5 terminal, Xvfb & Local File Bridge
├── scripts/                   # sync-version, validate-env, deploy & always-on compute scripts
├── tests/                     # assetManagementEngine, mcpServer, firestoreWarehouse, binanceAutonomy, versionSync, security & HUD suites
├── src/
│   ├── App.tsx                # Authenticated terminal shell, live SSE chart/quote sync & sidebar links
│   ├── autonomy/              # Primary Backend Control Plane engine, AI Gateway, Diagnostics & HMAC Signed Bridge
│   ├── cockpit/               # Detached Obsidian Cockpit React SPA (Asset Desk, Agentic Command, Hawk + Error/Session Panel, Quant Lab, Binance, MT5, MCP Hub, FSI Warehouse)
│   ├── components/            # Desk, The Desk Telemetry (+ Mandate Pulse), Flashpoint, Workspace, Ledger, Support, Badge Studio, Settings
│   ├── lib/                   # hybridSearch (HNSW+BM25+TF-IDF), vectorStore (96D L1+L2), satellite/flight layers, firebase, version
│   └── server/                # assetManagementEngine, errorLedger, quant/sessionTimeEngine, mcp/* (91 tools / 9 resources), firestoreWarehouse (12 domains), binance*, quant/*, mt5*, rpcConfig, paymentGateway, hudGenerator
├── syndrome/                  # Air-Gapped SYNDROME 6-Chain DeFi OS dApp (independent /syndrome/VERSION, UI suites, WebGPU Cyanide, Express API/MCP, Edge Worker & standalone syndrome/docs/)
├── docs/                      # Minimalist interactive HTML docs reader + vectorized Markdown specs + detached Stakeholder Data Room (/docs/stakeholders/)
│   ├── index.html             # Minimalist docs portal powered by live HNSW + BM25 + TF-IDF search
│   ├── FEATURES.md            # Exhaustive module & subsystem specifications (incl. Module 15 Asset Management)
│   ├── ARCHITECTURE.md        # Primary Backend topology, 5-Sleeve Goal Engine, MT5 Wine Runner, FSI Warehouse & Base Radicals
│   ├── API.md                 # Full REST, NDJSON, WebSocket, Asset Management, MCP, Payments, Badges & HUD reference
│   ├── GUIDES.md              # Operator playbooks (Primary Backend, Cockpit, Headless MT5, Binance, Asset Desk, Discord)
│   ├── TIPS_AND_TRICKS.md     # Surgical feature combinations & cross-module operator workflows
│   ├── whitepapers/           # Institutional whitepapers: Token Specs, Protocol Flywheel & Autonomous Treasury System
│   ├── radicals/              # Base Mainnet smart-contract specs, audit report, deployment checklist & security model
│   ├── stakeholders/          # Detached Investor & Partner Data Room (/docs/stakeholders/)
│   ├── CHANGELOG.md           # Synced release history for /docs/ viewer
│   ├── PRIVACY.md & TERMS.md  # Data sovereignty & institutional legal disclosures
│   └── audit/                 # Fresh 2026-12-24 security audits (SYNDICATE .md + SYNDROME .pdf)
└── CHANGELOG.md               # Canonical repository changelog
```

---

## Documentation & Whitepapers Index

Interactive minimalist documentation portal available at `/docs/` and institutional investor portal at `/docs/stakeholders/`:

- **[address.book](./address.book)**: Canonical multi-chain address book covering all 8/8 verified Base Mainnet contracts, Uniswap V3 `WETH/ISO12` Pool & LP NFT `#6990602`, `$SNDC8` Solana SPL, Treasury vaults, and deployment hashes
- **[CHANGELOG.md](./CHANGELOG.md)**: Complete chronological history through `v4.9.1` (`2026-12-24`)
- **[docs/whitepapers/01-individual-token-whitepapers.md](./docs/whitepapers/01-individual-token-whitepapers.md)**: Standalone technical whitepapers for `$SNDC8`, `ISO12`, `ISO14`, and `$RAD` SBT
- **[docs/whitepapers/02-protocol-flywheel-whitepaper.md](./docs/whitepapers/02-protocol-flywheel-whitepaper.md)**: Closed-loop multi-chain value accrual, `RevenueRouter` (`USDC` `50/50` Vault/Treasury; `ISO12` `50/50` Treasury/Burn) splits, and Desk profit-recycling flywheel
- **[docs/whitepapers/03-treasury-system-whitepaper.md](./docs/whitepapers/03-treasury-system-whitepaper.md)**: Autonomous Treasury EOA, 5-role security isolation, 48h timelocked `SpendModule`, and dedicated always-on compute architecture
- **[docs/FEATURES.md](./docs/FEATURES.md)**: Module-by-module platform specifications including **Unified Asset Management & Goal Engine**, Cockpit, MT5 Execution, Binance Autonomy, MCP & FSI Warehouse
- **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)**: Primary Backend always-on topology, 5-Sleeve Asset Management architecture, 12-domain FSI Warehouse, MT5 Wine Runner, and Base Mainnet Radicals
- **[docs/API.md](./docs/API.md)**: Complete HTTP, NDJSON, WebSocket, Asset Management, Desk Execution, MCP `2025-06-18`, Payments, ERC-721 Badges, HUD & env specs
- **[docs/GUIDES.md](./docs/GUIDES.md)** & **[docs/TIPS_AND_TRICKS.md](./docs/TIPS_AND_TRICKS.md)**: Step-by-step operator playbooks & surgical cross-module workflows
- **[docs/radicals/README.md](./docs/radicals/README.md)**: Base Mainnet smart-contract engineering guide, security posture & Foundry audit summary · **[Safe 2-of-3 Migration Runbook](./docs/radicals/SAFE_MULTISIG_MIGRATION.md)**
- **[docs/stakeholders/](./docs/stakeholders/README.md)**: Institutional Stakeholder & Investor Data Room
- **[docs/PRIVACY.md](./docs/PRIVACY.md)** & **[docs/TERMS.md](./docs/TERMS.md)**: Privacy policy & legal risk disclosures

---

## License & Notice

© 2026 **Syndicate** · Artifact Virtual (AV). All Rights Reserved.
