# Changelog

All notable changes to **SYNDICATE** (by Artifact Virtual / AV) from initial creation through the current release are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses Semantic Versioning aligned with `package.json`.

---

## [Unreleased] - 2026-12-24

### Added
- **Global Edge Workers (`syndicate-proxy` & `syndrome-ipfs-edge`)**: Deployed `syndicate-proxy` (Cloudflare Workers with Static Assets) fronting `https://syndicate.artifactvirtual.com` globally with zero server secrets (`/api/*` + `/.well-known/*` → `asia-east1` `syndicate-dispatch`, `/radicals-api/*` → `us-central1` `syndicate-radicals-us`). Instant rollback via `proxied: false` on `CNAME ghs.googlehosted.com`.
- **SYNDROME DNSLink & IPFS Edge Mirror**: Created `_dnslink.syndrome.artifactvirtual.com` TXT (`v2.4.7`, `bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`) and deployed `syndrome-ipfs-edge` on 1st-level `https://syndrome-ipfs.artifactvirtual.com` for free Universal SSL, leaving `https://syndrome.artifactvirtual.com` untouched on Cloud Run `asia-east1`.
- **US Scale-to-Zero Mirrors (`us-central1`)**: Deployed `syndicate-radicals-us` and hardened `syndicate-web-us` (`rev 00002-fgv`) with zero trading/admin secrets.

### Security
- Upgraded direct `ws` dependency to `8.23.4` to resolve a high-severity memory-exhaustion advisory.
- Added dotfile/traversal guards (`403`/`400`) and HSTS / `X-Frame-Options: DENY` / `Permissions-Policy` headers across `us-edge/server-web-us.mjs`, `us-edge/cloudflare-worker/worker.ts`, and `syndrome/edge-worker/worker.ts`.
- Verified `401` auth enforcement across all protected autonomy, Binance, MT5, and MCP routes on both regional origins and Cloudflare edge Workers.
- Documented external follow-ups in `walkthrough.md` (delete `Temp.txt`, rotate previously pasted Cloudflare Global API Key, enable Pinata MFA, track transitive WalletConnect `ws@7.5.14`).

### Fixed
- **Canonical `address.book` Full Verification (Base Block `74553255`)**: Verified 23/23 EIP-55 EVM addresses, 15/15 Base Mainnet activation & LP transactions, live role checks (`RadicalPresence.isAttestor(0x21B2...15fF)=true`, `isOrganizer(0xDD3D...bCC0)=true`, `SupportBadge.voucherSigner()=0x21B2...15fF`, `SpendModule.guardian()=0x2b44...9102` EIP-7702 delegated 23B smart EOA), Treasury balances (`85,000,000` liquid ISO12 + `15,000,000` in active V3 LP `#6990602` + `1,000,000` ISO14), Solana/BTC checks, and all live URLs.
- **Documentation Integrity**: Corrected 6 wrong Base Mainnet contract addresses in `README.md`, fixed stale CIDs (`bafybeif7dq...` in `syndrome/edge-worker/worker.ts`, `bafybeicvly...` in `syndrome/docs/DEPLOYMENT_AND_IPFS.md`), fixed out-of-order entries in `syndrome/docs/CHANGELOG.md`, aligned `v4.8.1` / `v2.4.8` versions and `26` Secret Manager count, and updated `local-deploy/*`, `us-edge/*`, and `docs/radicals/README.md`.
- **Cloudflare Assets Routing**: Disabled `html_handling` auto-redirects on `syndicate-proxy` so `/`, `/cockpit`, `/hud`, and SPA routes return `HTTP 200` with zero `307` loops.
- **IPFS Health**: Confirmed Pinata `5/5` healthy releases (`v2.4.7` on `FRA1`+`NYC1`) and live serving via `ipfs.filebase.io` (`HTTP 200`).

---

## [4.9.1] - 2026-12-26

### Fixed
- **Ci**: Deterministic open-session pipeline tests, 100% green test suite & remove legacy src/radicals duplicate

---

## [4.9.0] - 2026-12-24

### Added
- **Syndrome-docs**: Auto-updating native-theme docs & audit portals, v1.0.0 audits, 2026 legal/licenses & docs archive

---

## [4.8.2] - 2026-12-24

### Changed
- Add platform master booklet to documentation index

---

## [4.8.1] - 2026-12-23

### Changed
- Update README.md

---

## [4.8.0] - 2026-12-22

### Added
- Update asset management state, chart nodes, and cockpit config

---

## [4.7.4] - 2026-12-22

### Fixed
- **Syndrome**: Replace dead pay.walletconnect.com 404s with EIP-681/Solana Pay + direct wagmi execution & live Coinbase/Onramper on-ramp

---

## [4.7.3] - 2026-12-22

### Fixed
- **Ci**: Guard Cloudflare Worker deploy inside bash env check instead of step if

---

## [4.7.2] - 2026-12-22

### Fixed
- **Ci**: Autostash rebase in SYNDROME IPFS release workflow

---

## [4.7.1] - 2026-12-22

### Fixed
- **Ci**: Upgrade IPFS workflow to Node 22 and sync live Pinata CID in address.book

---

## [4.7.0] - 2026-12-22

### Added
- **Syndrome**: Integrate full suite of UI components and update release metadata

---

## [4.6.0] - 2026-12-22

### Added
- Update API and build assets for radicals distribution

---

## [4.5.0] - 2026-12-21

### Added
- **Ci**: Add GitHub Actions workflow for IPFS release and CID verification

---

## [4.4.0] - 2026-12-21

### Added
- Update application version and optimize memory constraints

---

## [4.3.0] - 2026-12-21

### Added
- **Defi**: Add ISO12 OHLCV cache and update swap quote aggregator endpoint

---

## [4.2.0] - 2026-12-21

### Added
- **Binance**: Add agentic wallet diagnostics and gas rescue tools

---

## [4.1.0] - 2026-12-20

### Added
- **Syndrome**: Name the standalone air-gapped Radicals DeFi OS dApp **SYNDROME** (while keeping SYNDICATE as the parent protocol and Radicals as the token ecosystem) and integrate WebLLM/WebGPU local AI dependencies

---

## [4.0.0] - 2026-12-19

### Added
- **Unified Asset Management & Goal Engine (`src/server/assetManagementEngine.ts`):**
  - Cross-venue **5-Sleeve NAV & Growth Mandate Engine** unifying MT5 Forex/Commodities, Binance Spot/USDT-M Futures, Binance Agentic Wallet (W3W) + isolated on-chain Desk sleeves, Sovereign Treasury Vault (strictly read-only telemetry), and Protocol Token Operations (`$SNDC8` & `ISO12`).
  - **Aggressive Alpha** fast-catalyst-rotation posture paired with a live **World-Data Opportunity Radar** scoring 530+ OHLCV symbols, Polymarket prediction markets, NOAA hazards, macro news wire, DexScreener/GeckoTerminal liquidity, and Base Mainnet V3 AMM `WETH/ISO12` pool depth.
  - **Profit-Recycling Waterfall:** Routes realized Desk trading profits across configurable Desk Compounding, Own-Token Buyback (`$SNDC8`/`ISO12`), Liquidity Depth, and Sovereign Treasury Reserve allocations.
  - **Guardrailed Own-Token Operations & Hard `ISO14` Governance Lock:** Supports profit-funded buybacks, LP fee harvesting/rebalancing plans, capped opportunistic spot ops on `$SNDC8` and `ISO12` (`DRY_RUN` default with per-trade USD, daily USD, slippage, and liquidity guards), permissionless Base Mainnet `RevenueRouter.distribute()` sweeps (`0x8D54…B8F`), and an immutable hard lock blocking all automated trading on governance-only `ISO14` (`0x188C…9929`).
- **Cockpit `Asset Desk`, Main App Radicals Mandate Panel & Cyanide Goal Injection:**
  - Added full operator **Asset Desk** view inside the detached Cockpit (`src/cockpit/components/AssetManagementView.tsx`) plus `asset_management_mandate` 15-minute pipeline and 7 authenticated `/api/autonomy/asset-management*` routes.
  - Added sanitized public `GET /api/web3/asset-management`, Radicals **Asset Management Mandate Panel** (`src/radicals/AssetMandatePanel.tsx`), and compact Mandate Pulse inside **The Desk** sidebar card (`src/components/DeskTelemetrySidebarCard.tsx`).
  - Wired `buildAgentMandateContext()` into Cyanide AI RAG (`server.ts`) and Cockpit Agentic Command (`src/server/agent/cockpitAgentRuntime.ts`, +5 asset management tools).
- **12-Domain FSI Warehouse & 91-Tool / 9-Resource MCP Expansion:**
  - Added 12th FSI Warehouse domain (`asset_management`) across `src/server/firestoreWarehouse.ts` and deployed `firestore.rules`.
  - Added Binance Agentic Wallet (`baw`) autonomous micro-flow Dust Keepers for Solana `$SNDC8` (`baw_sndc8_keeper`) and Base `ISO12` (`baw_iso12_keeper`) backed by cron pipelines and MCP tools (`syndicate_baw_sndc8_keeper`, `syndicate_baw_iso12_keeper`, `syndicate_baw_unwrap_base_weth`, `syndicate_baw_status`).
  - Added MCP Asset Management & BAW tools (`91` total: `36 read / 67 ops / 89 trade`) with a streamlined minimal OAuth Token Exchange gate and 9th live MCP resource (`syndicate://asset-management/mandate`), verified with full `assetManagementEngine`, `cockpitHawkTasksReplicaMcp`, and `mcpServer` test suites.
- **Base Mainnet Radicals Suite (`8/8` Verified), V3 AMM LP `#6990602`, `/address.book` & Full Whitepapers:**
  - Published canonical [`/address.book`](./address.book) (19/19 EIP-55 Base Mainnet addresses, Solana `$SNDC8`, Treasury vaults, and V3 AMM `WETH/ISO12` 1% Pool `0xB008…A68C` / Treasury LP NFT `#6990602` holding `15,000,000 ISO12`).
  - Published 3 standalone institutional whitepapers (`docs/whitepapers/01-individual-token-whitepapers.md`, `02-protocol-flywheel-whitepaper.md`, `03-treasury-system-whitepaper.md`) and synchronized `/docs/` and `/docs/stakeholders/` portals on the Primary Backend (`syndicate.artifactvirtual.com`).

---

## [3.13.0] - 2026-12-19

### Added
- **Contracts**: Update SyndicateSupportBadge with safety checks and ownership transfer

---

## [3.12.0] - 2026-12-19

### Added
- **Desk**: Add global cross-correlation matrix and update risk guardrails

---

## [3.11.0] - 2026-12-18

### Added
- **Server**: Update global rate limits and optimize tile proxying

---

## [3.10.0] - 2026-12-18

### Added
- **Ci**: Add cloud run deployment step and update mt5 runner config

---

## [3.9.0] - 2026-12-17

### Added
- Integrate hardhat smart contracts and update dependencies

---

## [3.8.2] - 2026-12-16

### Fixed
- **Mt5-runner**: Streamline wine packages and update cloud run wiring

---

## [3.8.1] - 2026-12-15

### Fixed
- **Mt5-runner**: Pin Wine version and enable debug logs

---

## [3.8.0] - 2026-12-15

### Added
- Update API build and MT5 runner configuration

---

## [3.7.0] - 2026-12-15

### Added
- **Firestore**: Add local replica sync and outbox failover mechanism

---

## [3.6.0] - 2026-12-15

### Added
- **Cyanide 30s 5-Stage Active MT5 Position Watchdog (`src/server/mt5PositionWatchdog.ts`):** Continuously monitors open MT5 positions and pending limit orders across Stage 1 early breakeven locks (`+0.75R–1.0R`), Stage 2 micro-lot-safe partial harvests (`+1.25R / TP1`) with `+0.25R` SL locks, Stage 3 catalyst-adaptive ATR Chandelier trailing stops, Stage 4 regime-flip / CHOCH / opposing Polymarket-NOAA-News shock tightening or exits, and Stage 5 time-decay stop tightening plus stale pending limit auto-cancellation.
- **Multi-Symbol Correlation Portfolio & Dynamic Hedging (`src/server/quant/correlationPortfolio.ts`):** Replaces rigid single-bucket locks with signed cross-asset correlation tracking, hedge risk credits for offsetting long/short pairs (mixed Market & Limit staging via `POST /api/desk/execution/scan-all`), small-account free-margin & micro-lot affordability checks, and `0.35x–1.35x` regime/conviction/drawdown/catalyst risk scaling.
- **Drawdown Halt Toggle & Aggressive Trading Mode (`enableDailyDrawdownHalt`, `aggressiveTradingMode`):** Adds operator toggles in **Cockpit → MT5 Execution** and MCP `syndicate_update_mt5_guardrails` alongside direct MT5 position command queues (`POST /api/desk/execution/positions/:ticket/action`, `POST /api/desk/execution/watchdog/run`).
- **Industry-Standard MCP Connector Health & OAuth 2.1 Registration (`src/server/mcp/mcpServer.ts`):** Exposes `/api/mcp/health`, `/api/mcp/healthz`, `/api/mcp/livez`, and `/api/mcp/readyz` probes alongside RFC 7591 dynamic client registration (`/api/mcp/oauth/register`) and RFC 8414 / PKCE discovery for seamless standard MCP OAuth 2.1 client pairing.

### Fixed
- **Firestore Blaze Plan Self-Healing Persistence & Bridge Sync:** Eliminates multi-hour local lockout retention after billing/tier upgrades by using brief, non-blocking write cooldowns that preserve live real-time listeners and reads continuously alongside authoritative Primary Backend ↔ Edge Desk balance/equity replication.

---

## [3.5.0] - 2026-12-15

### Added
- **Agentic Command Workspace & Cthulu v6 Quant Studio Backtesting (`src/cockpit/components/AgenticCommandView.tsx`, `src/cockpit/components/QuantLabView.tsx`):** Introduces the unified Agentic Command hub and `syndicate_quant_run_backtest` MCP/Quant Studio engine with 9 ensemble weighting modes (`equal`, `performance`, `sharpe`, `win_rate`, `profit_factor`, `adaptive`, `inverse_volatility`, `softmax`, `argmax`) and ML price predictions.

---

## [3.4.0] - 2026-12-15

### Added
- **News, Polymarket & NOAA Live Catalyst Fusion & MT5 Guardrail Tuning (`src/server/quant/catalystFusion.ts`):** Integrates live macro news, Polymarket odds, and NOAA hazard telemetry into Cyanide's multi-symbol ranking, hedge selection, and MT5 execution guardrails.

---

## [3.3.1] - 2026-12-14

### Changed
- **App**: Update desk telemetry, navigation order, and entry mode

---

## [3.3.0] - 2026-12-14

### Added
- **Cockpit**: Update documentation, telemetry store, and PWA configurations

---

## [3.2.0] - 2026-12-14

### Added
- **Skills**: Add binance agentic wallet skill and reference docs

---

## [3.1.1] - 2026-12-14

### Fixed
- **Mt5**: Correct freeze level symbol and improve error logging

---

## [3.1.0] - 2026-12-14

### Added
- **Mt5**: Increase max spread limit and add retry throttling

---

## [3.0.0] - 2026-12-13

### Added
- **24/7 Headless Linux + Wine MetaTrader 5 Runner (`mt5-runner/`, `RUNNER_VERSION = 3.0.0-mt5-runner`)**: Full single-instance Headless Gen2 Debian Bookworm + WineHQ + `Xvfb` container (`min=1`, `max=1`, `--no-cpu-throttling`) running `metaeditor64.exe` headless EA compilation (`0 errors, 0 warnings`), `terminal64.exe` crash-bounded watchdog, sanitized UTF-16LE `YYYYMMDD.log` MT5/EA journal streaming, and `/healthz`, `/readyz`, `/status`, `/restart` HTTP controls.
- **Local `MQL5/Files` Bridge & EA v2.00 Live Sync (`supervisor.mjs`, `mt5DeskEaGenerator.ts`, `GET /api/desk/mt5/ea-source`)**: Exchanges 14-column signals (`syndicate_signals.txt`), fill/rejection acknowledgements (`syndicate_acks.jsonl`), and full account/deal telemetry (`syndicate_telemetry.json`) locally with the Wine terminal to eliminate Wine `WebRequest` TLS bottlenecks.
- **Restart-Proof Cloud Persistence & Browser-Closed 24/7 Scheduling (`src/server/deskTelemetryStore.ts`, `src/autonomy/engine.ts`, `src/server/deskExecutionRoutes.ts`)**: Persists and hydrates non-secret `desk_config/primary` (`armingMode`, `tokenVersion`, `mt5RunnerUrl`, risk/TP guardrails), `desk_execution_audit/primary`, and `autonomy_control/primary` via GCP Service Account OAuth Bearer tokens; enforces single-flight `ensureDeskHydrated()` cold-start loading across all MT5/Cockpit routes; adds `DESK_ARMING_MODE` env override; and wires 60s-throttled `notifyRunnerHeartbeat()` evaluation triggers onto authenticated MT5 runner signal polls so scheduled setups dispatch reliably even with zero browsers open.
- **Institutional `v3.0.0` Release Notes & Rollback Playbook (`docs/RELEASE_NOTES_v3.0.0.md`)**: Documents the complete three-tier production architecture (Public Edge ↔ `syndicate-dispatch` ↔ `syndicate-mt5-runner`), Secret Manager lifecycle scripts, and Artifact Registry `:v3.0.0-stable` image tagging commands.

### Changed
- **Full Documentation & Version Alignment (`v3.0.0`)**: Bumped `/VERSION` and `RUNNER_VERSION` to `3.0.0`, updated `README.md`, `CHANGELOG.md`, `docs/CHANGELOG.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/GUIDES.md`, `docs/TIPS_AND_TRICKS.md`, `docs/index.html`, `docs/gitbook-docs.yaml`, and `src/server/docsCorpus.ts`.
- **Cross-Deployment Bridge Sync**: Extended `ingestReplicatedDeskBridgeData()` and Primary Backend ↔ Edge HMAC bridge pushes to replicate authoritative `armingMode` (`LIVE`/`DRY_RUN`), open positions, closed deal history, and execution audit logs live onto the public portal.

### Fixed
- **MQL5 `PushDeskTelemetry()` String Truncation**: Replaced fixed-buffer `StringFormat` assembly in `SyndicateDeskEA_v2.mq5` (`v2.00`) with direct string concatenation so full closed-deal arrays and equity telemetry serialize without truncation.
- **Container Secret Manager & Cross-Project Lookup Collisions (`mt5-runner/update-secrets.sh`)**: Clears conflicting plaintext `AUTONOMY_BRIDGE_SECRET` env vars (`--remove-env-vars`) prior to binding Secret Manager references and handles cross-project `syndicate-dispatch` discovery cleanly.

---

## [2.13.0] - 2026-12-13

### Added
- **Cockpit**: Update execution guardrails and toast positioning

---

## [2.12.0] - 2026-12-13

### Added
- **Mt5**: Add local file bridge and enhance configuration options

---

## [2.11.0] - 2026-12-13

### Added
- **Mt5-runner**: Enhance MT5 installation reliability and path handling

---

## [2.10.1] - 2026-12-13

### Fixed
- **Runner**: Handle cross-project dispatch service lookups in scripts

---

## [2.10.0] - 2026-12-13

### Added
- **Mt5**: Improve cloud run secret management and add restart script

---

## [2.9.0] - 2026-12-13

### Added
- **Analysis**: Add XAU short trade setup and market snapshots

---

## [2.8.0] - 2026-12-13

### Added
- **Execution-Grade Cyanide Trade Setup Engine v2 (`src/server/tradeSetupEngine.ts`)**: Upgrades Cyanide desk trade setups from prose briefs into deterministic `syndicate.trade_setup.v2` execution packets derived from real historical OHLCV candles (`ATR-14`, `EMA-20/50`, `RSI-14`, 20-bar swings). Enforces strict directional stop/target geometry, minimum R:R (`>= 1.5`), quote freshness (`<= 5 min`), conviction floors (`>= 65`), symbol allowlists, and explicit `NO_TRADE` abstention when market structure fails validation.
- **Primary Backend `mt5_execution_dispatch` Pipeline & Cockpit Wire-Format Monitor (`src/autonomy/engine.ts`, `src/cockpit/components/DeskExecutionView.tsx`)**: Manages Cyanide trade execution scheduling, validation, and dispatch centrally from the Primary Backend Autonomy Control Plane. Adds the dedicated **`MT5 Execution`** Cockpit tab with live `verifyAndFormatExecutionPayloads()` auditing (round-tripping the 14-column pipe record and `syndicate.trade_setup.v2` JSON + HMAC headers), pass/fail monitoring KPIs, one-click `Test Pipeline Dispatch` dry/live validation, and dispatch audit history.
- **MetaTrader 5 Expert Advisor v2.0 & Outbound Execution Webhooks (`src/server/mt5DeskEaGenerator.ts`, `src/server/deskExecutionRoutes.ts`)**: Generates pre-wired `SyndicateDeskEA_v2.mq5` (polling `GET /api/desk/mt5/signals?format=mt5_pipe`, acknowledging via `POST /api/desk/mt5/ack`, pushing live equity/positions/deals via `POST /api/desk/mt5/telemetry`) with dynamic equity-% risk lot sizing from stop distance, TP1 partial close (`50%`) + stop-loss-to-breakeven trailing, `GlobalVariable` signal deduplication, spread/daily-drawdown circuit breakers, and TradingView alert templates alongside SSRF-guarded HMAC-SHA256 outbound execution webhooks.
- **Proprietary Desk Account & Trade Telemetry Sidebar + Stats Drawer (`src/components/DeskTelemetrySidebarCard.tsx`, `src/components/DeskTelemetryDrawer.tsx`, `src/server/deskTelemetryStore.ts`)**: Surfaces SYNDICATE's own proprietary desk account metrics in the main platform sidebar (Balance, Equity, Open PnL, Win Rate, Profit Factor, Drawdown, EA heartbeat) with a full-height slide-over Analytics Drawer featuring equity/drawdown curve, statistical ratios (`Win Rate`, `Profit Factor`, `Expectancy`, `Avg Win/Loss`, `Sharpe`, `Sortino`, `Max/Current DD`, `Streaks`), per-asset breakdown, open positions, recent deals, and recent Cyanide setups—strictly separated from user accounts.
- **Primary Backend ↔ Edge Desk Telemetry Replication & Firestore Execution Schemas (`src/autonomy/intelligenceBridge.ts`, `firebase-blueprint.json`, `firestore.rules`)**: Extends the zero-trust HMAC bridge to replicate proprietary `deskTelemetry` snapshots and `executionAudit` logs across nodes (`desk_telemetry_sync` SSE event) and deploys ESLint-verified Firestore RLS rules for `/desk_telemetry/{docId}`, `/desk_telemetry/{docId}/equity_points/{bucketId}`, `/desk_trades/{dealId}`, and `/desk_execution_setups/{setupId}`.
- **Dedicated `v2.8.0` Release Notes & Automated GitHub Release Tagging (`docs/RELEASE_NOTES_v2.8.0.md`, `.github/workflows/changelog-discord.yml`, `.github/workflows/ci.yml`)**: Adds institutional `v2.8.0` release notes indexed in `/docs/` and HNSW+BM25+TF-IDF search, upgrades GitHub Actions to sync `README.md` + all manifests on manual or automatic bumps, auto-create/update GitHub Releases (`vX.Y.Z`), and enforce `npm run version:check` + `npx eslint firestore.rules` in CI.

### Changed
- **Root Version Synchronization (`scripts/sync-version.mjs`, `.env.example`)**: Extended `sync-version.mjs` to synchronize `README.md` subtitle badges and stakeholder chapters `11` & `12` (previously missed), advanced calendar headers to `v2026.12`, and documented `DESK_EXECUTION_SECRET`, `DESK_EXECUTION_WEBHOOK_URL`, `VERCEL_KEEPWARM_URL`, `SYNDICATE_BRIDGE_TARGET_URL`, and `DISCORD_AUTOMATION_ENABLED` in `.env.example`.
- **Full Documentation & Stakeholder Data Room Alignment**: Updated `README.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/GUIDES.md`, `docs/TIPS_AND_TRICKS.md`, `docs/PRIVACY.md`, `docs/TERMS.md`, and `docs/stakeholders/*` to `v2.8.0`, including proprietary desk telemetry privacy disclosures and MT5 EA v2.0 deployment playbooks.

### Fixed
- **Release Workflow Manifest & Docs Sync Gaps**: Fixed `.github/workflows/changelog-discord.yml` omitting `README.md` from staged release commits and skipping manifest/docs sync when `VERSION` or `CHANGELOG.md` was updated manually, and corrected stale `v2.5.0` headers in `docs/stakeholders/11-protocol-whitepapers.md` and `12-protocol-flywheel-and-value-accrual.md`.

---

## [2.7.0] - 2026-12-03

### Added
- **Zero-Trust HMAC-SHA256 Cross-Deployment Live State Bridge (`src/autonomy/intelligenceBridge.ts`, `POST /api/autonomy/bridge/ingest`, `POST /api/autonomy/vercel-bridge/sync`)**: Authenticates Primary Backend -> Edge delta synchronization using domain-separated key derivation (`SHA-256`), signed raw-body digests (`X-Syndicate-Bridge-Sha256`), `±120s` timestamp skew bounds (`X-Syndicate-Bridge-Ts`), and a bounded single-use nonce replay cache (`X-Syndicate-Bridge-Nonce`). Updates quotes, `ChartNode` setups + trendlines, Desk feed briefs, and Knowledge Base headlines without increasing serverless cold-start load.
- **Autonomous `ChartNode` Setup Synthesis & Live Main-App SSE (`src/autonomy/engine.ts`, `src/App.tsx`, `src/cockpit/firebaseCockpit.ts`)**: Generates schema-validated `cn_auto_*` candlestick setup nodes (`buildAutonomyChartNodes`) during `signals_engine`, `daily_trade_setup`, and `cyanide_briefs` runs; broadcasts live `chart_node_upsert` and `quotes_sync` frames on `/api/feed/stream`; and enables verified operators to mirror live posts and chart setups directly into Firestore (`/chart_nodes`, `/community_posts`).
- **AI Gateway Intelligence Injection (`buildCyanidePromptAugmentation`, `completeWithConfiguredProvider`)**: Grounds scheduled `generateRichModeratorReport` and `generateAutomatedTradeIdeaPost` posts in Cockpit System Prompts, Pinned Memories, and recent Deterministic World Journal entries while routing inference through the verified multi-provider Gateway pool.
- **Browser Favicon Suite & Rich Social OpenGraph Cards (`public/favicon.ico`, `public/og-card.jpg`, `index.html`, `cockpit.html`, `vite.config.ts`, `server.ts`)**: Added authentic multi-size `.ico`/PNG favicons across both portals, a custom `1376×768` OpenGraph banner, Twitter/X `summary_large_image` tags, `WebApplication` JSON-LD, and build + request-time dynamic HTTPS canonical origin injection (`resolveRequestPublicOrigin`, `injectCanonicalOriginMeta`).

### Changed
- **Cockpit Cloud Bridge Telemetry (`src/cockpit/components/CloudBridgeView.tsx`)**: Added one-click manual signed-sync trigger alongside a 4-tile live bridge status card (signature readiness, sequence counter, accepted entity tallies, and last response).
- **Exhaustive Documentation & Version Synchronization**: Audited and aligned `README.md`, `CHANGELOG.md`, `docs/CHANGELOG.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/API.md`, `docs/GUIDES.md`, `docs/TIPS_AND_TRICKS.md`, `docs/PRIVACY.md`, `docs/TERMS.md`, and `docs/stakeholders/*` cleanly to `v2.7.0`.

---

## [2.6.0] - 2026-12-03

### Added
- **Detached Autonomy Control Plane & Private Cockpit (`cockpit.html`, `src/autonomy/*`, `src/cockpit/*`)**: Introduced a separate Primary Backend operator control plane gated behind strict server-verified Google OAuth (`AUTONOMY_ALLOWED_EMAILS`), single-use SSE tickets, and 7-stage Gantt live pipeline orchestration.
- **Dual-Bot Discord Server Ops & AutoMod (`src/autonomy/discordOps.ts`)**: Added SYNDICATE + Cyanide dual-bot topology verification, one-click guild channel/role/webhook architecture deployment, AutoMod preset management, per-channel slowmode controls, and duplicate hygiene sweeps.
- **Granular Radial Analytics & Cross-System Similarity IndexDB (`src/cockpit/similarityDb.ts`, `GET /api/autonomy/analytics`)**: Built a client-side Similarity IndexDB mapping cross-system correlations between market swings, intel wire events, pipelines, and logs alongside calibrated radial observability gauges.
- **Live Diagnostics, Plain-Language Log Explainer & Cloud Remediation (`src/autonomy/diagnostics.ts`, `POST /api/autonomy/troubleshoot/action`)**: Added subsystem health probes, actionable log explanations with `gcloud` guidance, and 8 strictly allowlisted remediation actions (clock restart, queue flush, schedule reset, `.env.local` reload, Firestore reprobe, market/KB refresh, Discord bot recovery, graceful container restart).
- **8-Provider Cyanide AI Gateway & Deterministic World Journal (`src/autonomy/aiGateway.ts`)**: Added preconfigured HTTPS support and live model discovery for Anthropic, OpenAI, Gemini, Grok, Qwen, HuggingFace, Ollama Cloud, and OpenRouter, prompt/memory governance, and a Deterministic World Journal preventing trigram linguistic repetition across consecutive updates.
- **Vercel Serverless Keep-Warm Heartbeat & Syndicate UI Polish**: Added an SSRF-validated periodic heartbeat (`PATCH /api/autonomy/vercel-keepwarm`, `POST /api/autonomy/vercel-keepwarm/ping`) and overhauled Cockpit layout/iconography to match SYNDICATE's responsive obsidian theme.

---

## [2.5.1] - 2026-11-29

### Fixed
- **Config**: Prioritize static firebase config

---

## [2.5.0] - 2026-11-29

### Added
- **Multi-Chain Canonical Treasury & Invoice Receipt Flow**: Unified treasury addresses (`EVM/BNB`: `0x88dB13685836D44964Ce0595E75cA045CF931312`, `SOL`: `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`, `BTC SegWit`: `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh`, `BTC Taproot`: `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`), native/ERC-20/SOL/BTC verification, persistent invoices (`GET /api/payments/invoices`, `/api/payments/invoices/:id`), dynamic QR payment URIs, and downloadable HTML receipts (`src/lib/invoiceReceipt.ts`).
- **Real-Time Orbital Satellites, 3D Flights, Hazards & Solar Terminator**: Added SGP4 TLE satellite propagation (`GET /api/intelligence/satellites`, `/satellites/orbit`), elevated 3D airborne ADS-B tracks (`GET /api/intelligence/flights`), live USGS/NASA FIRMS/EONET hazard telemetry (`GET /api/intelligence/hazards`), live Solar Terminator GeoJSON shading, subsea cable overlays, node focus dimming on Flashpoint selection, and an upgraded Landing `HeroGlobeDemo` powered by live flashpoints and the 96D Edge Engine.
- **Root Version Synchronizer (`/VERSION`) & First-Login Welcome Tutorial**: Added `/VERSION` + `scripts/sync-version.mjs` (`npm run version:sync`) to propagate releases globally across manifests and docs; added a detached glassmorphic first-login interactive onboarding tutorial (`WelcomeTutorialOverlay.tsx`) matching Cyanide's floating overlay styling with Settings Profile replay.
- **Tips & Tricks Surgical Playbooks (`/docs/#tips`) & Stream Broadcasting**: Added dedicated `Tips & Tricks` sidebar workflows in `/docs/` indexed by HNSW + BM25 + TF-IDF (`src/server/docsCorpus.ts`), live SSE Desk Feed streaming (`GET /api/feed/stream`), Discord stream broadcasting (`/api/discord/broadcast-all`, `/api/discord/purge-duplicates`), multi-platform HUD exports (`.html`, `.apk`, iOS `.mobileconfig`) with Firestore-synced Haptic Sensitivity, and security audit baseline docs (`docs/audit/`).

### Changed
- **Checkout Modal & Unified Holographic Support Badges**: Streamlined `MultiProviderCheckoutModal.tsx` with a grouped `Select Network` dropdown (`EVM Networks`, `Solana & Bitcoin`), clean action buttons without redundant amounts, unified holographic ERC-721 badge card rendering in `SubscriptionBadgeStudio.tsx`, and moved the Desk Feed new-post composer beneath the main intelligence stream.
- **Documentation & Spec Sync**: Updated all documentation (`README.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, `docs/GUIDES.md`, `docs/API.md`, `docs/TIPS_AND_TRICKS.md`, `docs/PRIVACY.md`, `docs/TERMS.md`) and `/docs/` reader to `v2.5.0`.

### Fixed
- Resolved `/api/payments/catalog` blank-screen checkout crash (`supportedAssets` array guard) and unified modal z-index stacking across `AuthModal`, `WalletConnectModal`, `HudDownloadModal`, and `MultiProviderCheckoutModal`.
- **Firebase Row-Level Security (RLS) & Offline-First Firestore Sync**: Hardened `firestore.rules` with per-user voter key isolation (`isOwnVoterMutation()`), `±1` vote/bookmark delta bounds (`isValidVoteDelta()`, `isValidBookmarkDelta()`), verified owner rules, and ESLint (`@firebase/eslint-plugin-security-rules`) validation; enabled `experimentalAutoDetectLongPolling: true`, replaced pre-write `getDoc()` calls in preference/session sync with offline-safe `setDoc(..., { merge: true })`, and synchronized all Firebase, Google OAuth, and AI quota env vars across Vercel `production` and `preview`.
- **Full Security, Penetration, Polling & Accessibility Hardening**: Blocked voice-agent BYOK SSRF via `assertSafeExternalUrl` + `redirect: 'manual'`, enforced server-authoritative voting on `/api/feed/vote` and `/api/chart-nodes/vote`, replaced unlimited BYOK quota bypass with bounded rolling caps + `strictCustomKey: true` isolation, locked down project-scoped CORS and `/ws/comms` + `/ws/browser` WebSocket origins, gated `/api/calendar/fetch-media` and voice `PUBLISH_POST` behind authentication, added single-use SHA-256 wallet signature replay protection, paused hidden-tab background polling across views, and added keyboard accessibility (`role`, `tabIndex`, `Enter`/`Space`, `Escape`, skip-to-content landmarks).

---

## [2.4.1] - 2026-11-28

### Changed
- Secure api access and improve authentication flow

---

## [2.4.0] - 2026-11-28

### Added
- **Multi-Provider Payment Gateway & Recurring Direct Crypto Treasury**: Added 12 payment rails across global cards and non-US regions (Paddle, Lemon Squeezy, Stripe, PayPal, Square, SadaPay, NayaPay, Safepay, NOWPayments, Coinbase Commerce, Patreon, and Direct EVM Treasury USDC/USDT across 6 chains) with cryptographic webhook verification, on-chain ERC-20 receipt settlement, 72-hour grace periods, and automated recurring crypto renewals.
- **ERC-721 Support Badges & Subscription Management**: Added thematic obsidian collector badges for Backer, Patron, Counsel, Inner Circle, and Developer API Pass with Retina PNG/SVG downloads, HTML/Markdown embeds, EIP-712 anti-replay mint vouchers (`contracts/SyndicateSupportBadge.sol`), EIP-2981 5% treasury royalties, ERC-721 metadata endpoints, on-chain holder verification, and unified subscription cancellation & removal controls.
- **Downloadable Handheld HUD (`syndicate-hud.html`)**: Added a compact, zero-storage standalone HTML handheld console (`/hud` and `/api/hud/download`) featuring strict Content-Security-Policy, memory-only Bearer authentication, Sign-In modal (Password / OTP / Token), live Market Tape, Alerts & Intel notifications, and full Cyanide agentic execution.
- **Vectorized Docs Corpus & Hybrid HNSW + Okapi BM25 + TF-IDF Search**: Ingested all platform documentation into 96D dense vectors backed by Firestore + Dexie L1 persistence and upgraded both client and `/api/v2/rag/*` + `/api/docs/search` retrieval to Reciprocal Rank Fusion across HNSW, Okapi BM25, and sublinear TF-IDF.
- **$2/mo Developer API Pass, Desk Execution Bridge & 530+ OHLCV Symbol Universe**: Launched the universal $2/month scoped API key paywall, MetaTrader 4/5 EAs + TradingView Pine Script + HMAC-SHA256 webhooks for Counsel & Inner Circle, and customizable navbar tracking across 530+ forex, crypto, commodity, index, equity, and rate symbols.
- **Strict OwnerID, Counsel & Inner Circle RBAC**: Enforced immutable Owner privileges alongside Counsel (Cyanide access) and Inner Circle (consolidated Syndicate × Cyanide access) clearance tiers across web and Discord.

### Changed
- **Minimalist Docs Site & Sidebar Integration**: Redesigned `/docs/` into a calm, fast minimalist reader powered by live hybrid HNSW + BM25 + TF-IDF search, linked directly from the sidebar next to X alongside a borderless Support heart icon and one-click Download HUD console icon.
- **Founder's Support Page Polish**: Refined the Founder's Note copy, `/support` subtitle, and signature on the Support & Patronage page.
- **Discord Push Changelog Announcements**: Upgraded automated push changelog embeds with Release Desk headers, SemVer badges, commit/branch references, and quick links to Terminal, Docs, Handheld HUD, and Support.

### Fixed
- Fixed main chart Idea modal opening with blank vertical whitespace above the form across mobile, tablet, and desktop by portaling to `document.body`, resetting scroll position on open/tab switch, and locking background scroll.
- Hardened Firestore rules to validate `'doc'` vector records strictly while blocking malformed or oversized embeddings.

---

## [2.2.0] - 2026-11-28

### Added
- **Relentless Firestore Persistence for Cyanide Memory & Sessions**:
  - Provisioned a dedicated Firestore database with hardened, schema-validated security rules (`firestore.rules` and `firebase-blueprint.json`), pairing instant local Dexie L1 cache with automatic cross-device L2 Firestore sync for Cyanide's 96D vectors (`cyanide_vectors`), chat sessions (`cyanide_sessions`), and operator preferences (`operator_preferences`).
- **Vercel Hobby Cyanide 4H Cron Automation**:
  - Added secret-protected `POST /api/cron/cyanide` and public `GET /api/cron/status` endpoints, CLI trigger (`npm run cron:cyanide`) with cold-start retry handling, and a 4-hour GitHub Actions scheduler (`.github/workflows/cyanide-cron.yml`) with optional Discord brief dispatch.
- **Automated Push-to-Changelog & Discord Release Pipeline**:
  - Upgraded the SemVer release automation (`scripts/changelog-discord.mjs`, `/api/changelog/*`, and `.github/workflows/changelog-discord.yml`) so every `main` push automatically inspects new commits, excludes internal chores, bumps `package.json`, `CHANGELOG.md`, and `docs/CHANGELOG.md`, and announces the release to Discord.
- **Discord Bot Integration Readiness**:
  - Added server-side Discord Bot configuration (`DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID`, `DISCORD_PUBLIC_KEY`, and channel routing env vars) with dual Discord Webhook and Bot REST API fallback delivery for announcements.

### Changed
- **Firestore Security & Query Hardening**: Enforced owner-scoped subcollection access, server-managed admin allowlist verification, and static `timestamp > 0` query gates across public feed and chart node listeners.

### Fixed
- Eliminated duplicate `dryRun` spread overrides in Cyanide cron status payloads and enforced minimum-length timing-safe secret verification across automation routes.
- Added automated release loop guards and empty-diff checks so chore-only pushes never trigger noisy changelog bumps or duplicate Discord alerts.

---

## [2.1.0] - 2026-11-24

### Added
- **Live `$SNDC8` Terminal & Pump.fun-Parity Market View (`src/radicals/Syn.tsx`)**:
  - Dedicated live view for Solana SPL token `$SNDC8` (`3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`) featuring dotted-grid micro-price SVG chart with hover crosshair Inspection, `1D` / `1W` / `1M` / `All` timeframe selector, Market Stats toggle drawer, `more` / `less` expandable metadata drawer, and `Markets` / `Activity` / `Pools` / `Trade` sub-tabs.
  - Added multi-source live market & OHLCV pipeline in `src/server/web3/index.ts`: Jupiter Data API (`datapi.jup.ag/v1/assets/search`, `v1/pools`, `v1/txs`, `v2/charts`), Jupiter Price v3 (`lite-api.jup.ag/price/v3`), Solana RPC `getTokenSupply` + `getAccountInfo`, DexScreener, and GeckoTerminal, protected by server-side TTL caches and automatic 429 rate-limit backoff cooldowns.
- **Inline Chart & Cross-Asset Signal Cards in Cyanide AI (`src/components/RichContentRenderer.tsx`, `src/server/cyanideEngine.ts`)**:
  - Cyanide now renders interactive OHLCV candlestick widgets (```` ```chart ```` fenced blocks) and multi-asset signal impact cards (```` ```signal ```` fenced blocks) directly inside chat responses (`AiAssistantDrawer` and `FloatingMiniChatWindow`).
  - Added explicit **Minimal Navigation Policy**: Cyanide answers analytical questions inline without forcibly switching active application tabs unless the user explicitly asks to navigate or inspect a globe coordinate.
- **In-App 3D Globe Price Effects Overlays (`src/components/GlobalIntelligenceView.tsx`)**:
  - Added zoom-responsive **Price Effects** cards directly on major Flashpoint globe nodes with a toolbar toggle (`FX: SMART | ALL | OFF`), synchronized with event impact direction (`confirming` vs `diverging`) across `XAU`, `WTI`, `DXY`, `NVDA`, `SPX`, `BTC`, `EURUSD`, and `VIX`.
- **Referral Attribution System (`src/server/memberRegistry.ts`, `server.ts`, `src/components/SyndicateCommsPanel.tsx`)**:
  - Every authenticated member receives a deterministic 8-character referral code (`GET /api/referrals/me`) and shareable invite link (`/?ref=CODE`), with post-auth attribution claiming (`POST /api/referrals/claim`).
- **Comprehensive Documentation & Changelog Portal (`docs/API.md`, `CHANGELOG.md`, `docs/CHANGELOG.md`, `README.md`)**:
  - Added full REST/NDJSON/WebSocket API Reference (`docs/API.md`), complete chronological `CHANGELOG.md`, expanded repository `README.md`, and integrated both into the `/docs/` HTML documentation portal.

### Changed
- **Radicals Showcase & Header Refinements (`src/radicals/RadicalsPage.tsx`, `src/components/SocialLanding.tsx`, `src/v2.css`)**:
  - Simplified landing page Radicals section to 3 minimal flashcards (`$SNDC8 · Solana DLMM`, `x12 · Value`, `x14 · Consensus`) with `Reach & discovery` copy and live `View` CTA for `$SNDC8`.
  - Streamlined Radicals page header tabs to `Overview | SYN | x12 | x14`, detached the `X` close button from the navbar container, and removed redundant header Connect Wallet clutter.
  - Centered the landing page footer with navigation links, separated copyright notice below, and stacked both **Syndicate** and **Artifact Virtual (AV)** brand marks together cleanly.
- **`Syn.tsx` & Tailwind v4 Button Cascade Fixes (`src/radicals/Syn.tsx`, `src/index.css`, `src/v2.css`)**:
  - Removed the second and third redundant copy buttons on the `$SNDC8` page, keeping a single mint copy action in the top banner toolbar.
  - Wrapped legacy element `button` / `input` / `select` / `textarea` resets in `src/index.css` inside `@layer base` (and `button.on` inside `@layer components`, plus scoped sidebar `nav.space-y-1 button`) so Tailwind horizontal padding and border utilities (`px-3.5`, `px-4`, `bg-transparent`, `border-0`, `rounded-full`) apply reliably without CSS specificity overrides.
  - Simplified `Show more` / `Show less` labels on `Syn.tsx` to `more` / `less`.
- **Landing Hero 3D Globe Auto-Cycling (`src/components/HeroGlobeDemo.tsx`, `src/components/SocialLanding.tsx`)**:
  - Disabled accidental scroll-wheel zoom hijack (`scrollZoom.disable()`) so page scrolling over the globe remains smooth.
  - Updated auto-rotate camera & scenario cycling to step continuously through all active geopolitical nodes instead of snapping back to index `0`, keeping HUD ticker reaction cards synchronized.
- **Documentation Corrections Across All Markdown Specs**:
  - Updated `$SNDC8` mint references from placeholder `72s3...pump` to production mint `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`.
  - Updated Comms documentation to reflect live Desk stream placement (`Feed | Setups | Comms`), WebSocket `/ws/comms`, Google-account directory search, DMs, group threads, and persistent contacts.
  - Corrected Cyanide endpoint (`/api/ai/voice-agent`), `CyanideAction` union types, and `ADMIN_EMAILS` environment resolution.

### Fixed
- Resolved `$SNDC8` price feed outage caused by deprecated `frontend-api-v3.pump.fun` (404), empty DexScreener pair arrays, and unthrottled GeckoTerminal (429) responses by promoting Jupiter Data API v1/v2 + Price v3 + Solana RPC with TTL caching.
- Fixed horizontal button padding clipping on `$SNDC8` sub-navigation (`Star`, `Markets`, `Activity`, `Pools`, `Trade`), timeframe selector (`1D`, `1W`, `1M`, `All`), and footer `Swap` CTA caused by unlayered element rules overriding Tailwind v4 utilities.

### Removed
- Removed deprecated standalone Foundry/Solidity sandbox directory (`contracts/x12`, `contracts/x14`, `contracts/engage`, `contracts/install.sh`); on-chain interactions use verified runtime ABI bindings (`src/radicals/abi.ts`) and configured contract addresses.

---

## [2.0.0] - 2026-11-21

### Added
- **SYNDICATE v2.0 Design System & Public Split-Hero Landing (`src/v2.css`, `src/components/SocialLanding.tsx`, `src/components/HeroGlobeDemo.tsx`)**:
  - Introduced the `sx-` dark pearl & obsidian design tokens, scroll-hiding sticky navbar, split MapLibre GL 3D geopolitical globe hero with synchronized asset-impact HUD, live scrolling macro marquee, 3-post rich-markdown teaser feed, Event Pressure divergence bar view, and auth lock gate.
- **Radicals Token Suite (`src/radicals/*`, `src/components/SwapPanel.tsx`)**:
  - Launched 4-tab Radicals module: `Overview` (Isotope atomic physics diagrams + Treasury Safe balance), `SYN` (Solana), `ValueSuite` (`x12` ERC-4626-style Revenue Vault, V2/V3 Swap router, LP manager), and `Consensus` (`x14` half-life conviction voting & Safe spend proposal builder).
- **Institutional API v2 & Multi-Mode AI (`src/server/v2/index.ts`, `src/server/v2/llm.ts`, `src/lib/v2api.ts`)**:
  - Added versioned `/api/v2/*` REST API covering normalized markets, geopolitical events & expected vs observed effect alignment, maritime/aviation corridors, vessel/flight telemetry, SSE streams, runtime RAG ingestion/querying, and 8 specialized AI analysis modes (`/api/v2/ai/:mode`).
  - Implemented multi-key Gemini rotation (`GEMINI_API_KEY`..`5`, `GEMINI_API_KEYS`) with per-key 15-minute cooldown tracking and serverless timeout budgets.
- **Real-Time Desk Comms Engine (`src/server/commsEngine.ts`, `src/components/SyndicateCommsPanel.tsx`)**:
  - Replaced static channel mockups with a live WebSocket (`/ws/comms`) and REST (`/api/comms/*`) messaging engine supporting presence heartbeats, Google-account member discovery (`/api/comms/members/search`), direct messages, multi-member group rooms, and personal contact lists.
- **Pre-Auth Fraud Defense, Resend Email Verification & reCAPTCHA Enterprise (`src/server/security.ts`, `src/components/RecaptchaEnterprise.tsx`, `src/components/AuthModal.tsx`)**:
  - Added adaptive pre-auth risk scoring (HTTP/TLS header & UA claim consistency, client fingerprint & `/24`/`/48` subnet velocity, single-use SHA-256 Proof-of-Work challenges, `dv1.*` trusted-device partitioned cookies).
  - Added HMAC-SHA256 `syn.*` signed session tokens, salted `scrypt` password hashing, timing-safe 6-digit email OTP verification via Resend (`RESEND_API_KEY`), Firebase ID token RS256 certificate verification, and SIWE / Solana wallet signature verification (`/api/web3/auth/*`).
  - Added automated security unit suite (`tests/security.test.ts` runnable via `npm test`).
- **Vercel Serverless Bundle & Static Docs Routing (`vite.config.ts`, `vercel.json`, `docs/index.html`)**:
  - Configured `esbuild` server bundling (`api/index.js`), automatic `/docs` copy into `dist/docs`, and standalone interactive 3-column HTML documentation portal (`docs/index.html`).

### Changed
- Consolidated AI usage metering under `consumeAiQuota()` (`AI_USER_DAILY_REQUESTS`, `AI_USER_DAILY_TOKENS`, `AI_ANON_DAILY_REQUESTS`, `AI_ANON_DAILY_TOKENS`) and SSRF external-URL protection (`assertSafeExternalUrl` + `isPrivateOrReservedIp`) across all backend fetch & browser routes.
- Promoted **Comms** from Workspace into the main Desk stream alongside **Feed** and **Setups**.

---

## [1.5.0] - 2026-11-12

### Added
- **Desk Real-OHLCV Tactical Setups & Adverse Exit Engine (`src/components/DeskSetupsView.tsx`)**:
  - Implemented 5 live HTML5 Canvas charts computed from real market candles: Structural Pivot Projection (ATR-14 + 20-EMA), Scenario A/B Cut Paths, Orderflow Absorption & 10-bin Volume-by-Price POC + 32-bar CVD, Volatility-Normalized Execution Envelope, and the 4-Stage `"If Market Goes Against Us"` Exit Strategy chart.
- **Agent Recon 96D Overlay (`src/components/GlobalIntelligenceView.tsx`, `src/lib/vectorStore.ts`)**:
  - Added on-demand `RECON_MAP_TOOL` (`DROP_PIN`, `ADD_NODE`, `VICINITY_SCAN`, `SIMILARITY_CHAIN`, `FULL_RECON_SWEEP`) combining browser `IndexedDB` cosine retrieval, Haversine geodesic distance decay, and cross-silo contagion chaining.
- **God-Eye Whale Espionage & Virtual Browser (`src/components/WalletView.tsx`, `src/components/MultiplayerBrowserModal.tsx`, `src/server/browser/playwrightEngine.ts`)**:
  - Added real-time multi-chain whale stream (`/api/web3/wallet-stream`), block/address/tx explorer (`/api/web3/explorer/*`), headless Chromium Playwright session streaming + HTTP virtual extraction fallback (`/api/browser/*`).
- **3D WebGL Thinking Orb & Voice Pipeline (`src/components/orb/*`, `src/components/LiveDictationButton.tsx`, `src/utils/voiceEffects.ts`)**:
  - Added procedural Three.js `ThinkingOrb` driven by real-time audio amplitude and agent execution telemetry, plus Web Speech / Whisper STT & Gemini / browser TTS synthesis.

---

## [1.0.0] - 2026-10-18

### Added
- **Cyanide Autonomous Desk Co-Pilot (`src/server/cyanideEngine.ts`, `src/components/AiAssistantDrawer.tsx`, `src/components/FloatingMiniChatWindow.tsx`, `src/components/FloatingAiBubble.tsx`)**:
  - Implemented NDJSON streaming tool-execution pipeline (`/api/ai/voice-agent`), workspace context grounding (`buildAgentAppContext`), BYOK Gemini / OpenRouter routing, and transparent floating mini-chat mode.
- **Workspace Studio (`src/components/WorkspaceView.tsx`)**:
  - Added 6-tab quantitative research hub: Dual Chart Comparator, Git-Backed Markdown Journal (`MarkdownJournalSuite.tsx` with `branch`, `commit`, `checkout`, `rollback`), Macro Calendar with AI briefing cache (`MacroCalendarView.tsx`), Portfolio Analytics & Monte-Carlo (`PortfolioAnalyticsView.tsx` + `PortfolioWalletTracker.tsx`), AI Macro Matrix (`4` sub-tabs × `3` bull/base/bear scenarios), and Pine Script v5 Studio (`PineStudio.tsx`).
- **Geopolitical Flashpoint Engine (`src/components/EntityMap3D.tsx`, `src/lib/maritimeAndAviationRoutes.ts`)**:
  - Added global maritime chokepoints, subsea cables/foundry hubs, conflict zones, USGS live seismic wire telemetry, maritime/aviation corridors, and `T-24h` to `Live` temporal offset simulation.

---

## [0.5.0] - 2026-09-25

### Added
- **Client-Side 96D Vector Engine (`src/lib/vectorStore.ts`)**:
  - Built deterministic 96-dimensional L2-normalized semantic + asset/event hashing and `IndexedDB` persistence for zero-latency client RAG indexing.
- **Multi-User Feed, Collaborative Chart Nodes & Firebase Persistence (`src/lib/firebase.ts`, `firestore.rules`, `firebase-blueprint.json`)**:
  - Added Firestore-backed user profiles, wallet configs, journal entries, community posts, and collaborative chart nodes synced alongside Express JSON fallbacks (`community_feed.json`, `chart_nodes.json`, `knowledge_base.json`).

---

## [0.1.0] - 2026-08-30

### Added
- **Initial Platform Foundation (`server.ts`, `src/App.tsx`, `src/components/DashboardChart.tsx`, `src/lib/marketDataCache.ts`)**:
  - Bootstrapped Vite + React + Express TypeScript server on port 3000 with TradingView `lightweight-charts` candlestick charting, Dexie `IndexedDB` client cache (`syndicate_v3`), and multi-tier upstream OHLCV/quote failover across Yahoo Finance, Stooq, Binance, Coinbase, Kraken, and the European Central Bank.
  - Established 6-month multi-platform launch playbook and brand kit under `marketing/`.
