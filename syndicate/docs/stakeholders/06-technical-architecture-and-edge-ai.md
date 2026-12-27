# 06 · Technical Architecture & 96D Edge Engine

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** Technical Due-Diligence Teams, Systems Architects

---

## 1. Full-Stack Topology

SYNDICATE runs on a decoupled hybrid-edge and **Dedicated Always-On Compute** architecture, separating latency-sensitive client analytics from always-on backend execution and on-chain Base Mainnet settlement:

```text
[ Browser / Android APK / Desktop HUD ]                [ SYNDROME 6-Chain DeFi OS (v2.4.4) ]
   ├─ React 19 + TypeScript + Tailwind CSS v4 SPA         ├─ Standalone Air-Gapped SPA (/syndrome/)
   ├─ Local 96D HNSW + Okapi BM25 + TF-IDF (Dexie L1)     ├─ Hosted on IPFS (Pinata) + Cloudflare DNSLink/Worker
   ├─ LightweightCharts + 2D Canvas Blueprints            ├─ Local WebGPU/WebLLM Cyanide AI ($RAD SBT Gated)
   ├─ MapLibre GL 3D Globe (SGP4, ADS-B, Terminator)      └─ Proxies /api/radicals/* & /api/mcp -> syndicate-radicals
   └─ Three.js WebGL Procedural Thinking Orb
         │
         ├─── HTTPS REST / NDJSON / SSE / MCP ───► syndicate-dispatch (Always-On · Public SPA + Admin Cockpit + API)
         ├─── WebSocket (/ws/comms)           ───► Real-Time Desk Comms Engine (syndicate-dispatch)
         ├─── WineHQ + MQL5/Files Bridge      ───► syndicate-mt5-runner (Always-On · Headless MT5 linked to dispatch)
         ├─── Firebase Auth + Cloud Firestore ───► L2 Sync & 12-Domain FSI Warehouse (syndicate-b)
         └─── Base Mainnet (8453) + Solana    ───► 8/8 Verified Radicals Contracts + V3 AMM LP #6990602 + $SNDC8
```

---

## 2. Proprietary 96D Edge Discovery Engine

Rather than burning cloud vector database fees for every keyword or cross-asset query, SYNDICATE computes L2-normalized **96-dimensional semantic vectors** locally inside `src/lib/vectorStore.ts` and indexes them across a fused three-stage pipeline:
1. **HNSW Approximate Nearest Neighbor Graph:** Sub-millisecond cosine similarity traversal across geopolitical flashpoints, maritime chokepoints, subsea cable routes, orbital satellites, whale wallets, community setups, and documentation chunks.
2. **Okapi BM25 & Sublinear TF-IDF:** Lexical precision weighting with exact symbol/phrase boost (`Reciprocal Rank Fusion` `k=60`) so rare ticker names (`XAU`, `NVDA`, `SYN`) and geopolitical corridors never lose rank to broad semantic drift.
3. **3-Hop Geodesic Contagion Chaining:** Combines vector cosine scores with physical Haversine distance decay and asset correlation matrices (`FX: SMART`) to surface downstream supply-chain contagion paths before market consensus prices them.

---

## 3. Multi-Domain Telemetry & Ingestion (`v2.8.0`)

- **Market OHLCV Failover:** Automatic multi-tier routing across Yahoo Finance, Stooq, Binance, Coinbase, Kraken, and ECB supporting 530+ symbols (`src/server/symbolUniverse.ts`).
- **Orbital & Aerospace Layer:** Live TLE orbital propagation via `satellite.js` (`SGP4`), elevated 3D airborne ADS-B tracks, and live USGS Seismic / NASA FIRMS / NASA EONET hazard telemetry (`src/server/alphaGlobalFeeds.ts`).
- **Geophysical Day/Night Precision:** Computed live Solar Terminator polygon overlay synchronized with UTC time.
- **Playwright Virtual Co-Browsing:** Headless Chromium WebSocket inspection engine (`src/server/browser/playwrightEngine.ts`) with automatic HTTP/DOM extraction fallback on constrained serverless workers and strict SSRF URL validation on every sub-request.

---

## 4. Cyanide AI Agent Pipeline

- **NDJSON Tool Execution (`/api/ai/voice-agent`):** Streams partial analytical reasoning plus deterministic chart (`chart`) and signal (`signal`) fenced widgets under the **Minimal Navigation Policy**—answering inline without hijacking the operator's active tab.
- **Multi-Key Rotation & Quotas:** Rotates across up to 6 platform Gemini API keys with automatic 15-minute error cooldowns and supports user-supplied BYOK keys (Gemini / OpenRouter).
- **Neural Voice & WebGL Orb:** Web Speech / Whisper dictation coupled to neural TTS and audio-amplitude-reactive Three.js vertex shaders.

---

## 5. Always-On Primary Backend Control Plane, Deterministic Defense & Dual-Venue Execution (`v2.6.0`–`v4.7.4`)

- **Four-Surface, Three-Container + IPFS Topology (`min-instances=1`, unthrottled CPU):** Production workloads run across three Dedicated Always-On Compute services backed by 15 managed runtime secrets plus decentralized IPFS/Edge delivery: **`syndicate-dispatch`** serves the public SYNDICATE React SPA, Express 4 REST/SSE/WebSocket API, Public Docs (`/docs/`), Investor Data Room (`/docs/stakeholders/`), Canonical Address Book (`/address.book`), admin-only Autonomy Cockpit (`cockpit.html`), **Unified Asset Management & Goal Engine**, **Deterministic Session & Time Engine**, **Persistent Error Ledger**, **Hawk Position Manager**, **Agentic Command**, **Cthulu v6 Quant Lab**, 12-Domain FSI Warehouse, MCP API, and Binance Autonomy; **`syndicate-mt5-runner`** runs the single-instance Debian Bookworm + WineHQ + `Xvfb` MetaTrader 5 terminal linked directly to `syndicate-dispatch`; **`syndicate-radicals`** serves the standalone air-gapped **SYNDROME (`v2.4.4`)** APIs (`/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`) and `/docs/` fallback; and **SYNDROME IPFS + Cloudflare Worker** serves `https://syndrome.artifactvirtual.com` globally via live DNSLink resolution.
- **Deterministic Entry Quality, Non-Disruptive Hawk Defense & Persistent Error Ledger (`v4.7.x`):**
  - **Session & Quality Gate (`src/server/tradingSessionEngine.ts`):** Evaluates UTC session liquidity windows (24/7 operation with deterministic blocks on daily NY rollover `20:45–22:15 UTC`, low-liquidity Asian dead-zone, and Friday late close `>= 18:00 UTC`), HTF EMA alignment, and spread caps prior to dispatching any new trade.
  - **Hawk Rollover & Friday Defense (`src/server/hawkPositionManager.ts`):** Tightens stop-losses to `0.5× ATR` during rollover and flattens FX/Metals prior to Friday close while strictly preserving monotonic trailing stops (stops only move in favor of open profit and never widen).
  - **Persistent Error Ledger & Venue Circuit Breaker (`src/server/tradingErrorLedger.ts`):** Captures venue, order, stop-loss, and data faults with bounded retry tracking, automatically pausing new entries on a venue after repeated failures (`>= 5` consecutive errors within `15m`) while keeping protective stop sweeps active; operators inspect and reset via `/api/desk/health/ledger`.
- **Dual-Venue Cyanide Autonomy (`The Desk` MT5 + Binance Spot & USDT-M Futures):**
  - **MT5 (`The Desk`) & 30s Active Watchdog:** OHLCV/ATR-14/EMA/RSI setups (`syndicate.trade_setup.v2` + `NO_TRADE` gates) fuse **News, Polymarket & NOAA** catalysts, allocate capital via **signed pairwise correlation hedging** (`0.35x–1.35x`), and run a **30-second 5-stage active watchdog** (`MOVE_BE`, `PARTIAL_CLOSE`, `TRAIL_SL`, `CLOSE`, stale limit cancel) streamed live into **The Desk** sidebar card & analytics drawer.
  - **Inner Circle & Counsel Member Copy-Mirror (`SyndicateCyanideMirror_MT5.mq5`):** Verified members download a read-only personal MT5 EA (`GET /api/bridge/cyanide/ea`), polling `GET /api/bridge/cyanide/signals?format=mt` (`60 req/min`) with `InpAutoExecute = false` safe default, multi-broker symbol auto-resolution, equity-% sizing, and TP1 50% trim + breakeven automation without ever touching The Desk's credentials or telemetry.
  - **Binance Spot & USDT-M Futures, Agentic Wallet & Cthulu v6 Quant Lab (`src/server/binanceEngine.ts`, `binanceAutonomy.ts`, `binanceAgenticWallet.ts`, `src/server/quant/*`):** Ed25519-signed autonomous execution driven by multi-regime consensus and 9-mode ensemble backtesting (`equal`..`argmax`) with `spot` / `futures` / `auto` venue routing, automated SL / TP1 partial BE / TP2 / ATR-14 trailing protection sweeps, emergency kill switch & flatten controls, plus Solana `$SNDC8` and Base `ISO12` Dust Keeper execution on Binance Agentic Wallet.
- **Zero-Trust Signed Bridge (`POST /api/autonomy/bridge/ingest`):** Authenticated service-to-service ingestion uses domain-separated HMAC-SHA256 signatures, raw-body SHA-256 verification, `±120s` clock windows, and a single-use nonce cache (`5000` capacity) for external worker or runner telemetry sync into `syndicate-dispatch`.

---

## 6. Primary Backend MCP API Service, 12-Domain FSI Warehouse & Base Mainnet Layer

- **Primary Backend MCP `2025-06-18` / `2025-03-26` Server (`src/server/mcp/*`):** Exposes **91 live backend tools** (`36 read / 67 ops / 89 trade`, incl. Hawk Position Manager, HFT Parallel Rail, Task & Cron Scheduler, Local Replica Storage, Unified Asset Management, Binance Agentic Wallet + Dust Keepers, and `syndicate_quant_run_backtest`), **9 `syndicate://*` resources**, and **3 operator prompts** over Streamable HTTP (`/api/mcp`), legacy SSE (`/api/mcp/sse`), industry-standard health probes (`/api/mcp/health`, `/healthz`, `/livez`, `/ready`, `/readyz`), and **OAuth 2.1 + PKCE + RFC 7591 dynamic client registration** (`/api/mcp/oauth/register`) natively on `syndicate-dispatch`. Secured by salted `scrypt` `syn_mcp_*` tokens, token-bound `Mcp-Session-Id` sessions, immutable credential/RBAC mutation guards, and an optional toggleable **Layer 2 OpenRouter Security Sentinel** (`MCP_SENTINEL_OPENROUTER_API_KEY`).
- **FSI — 12-Domain Always-Synced Firestore Data Warehouse (`src/server/firestoreWarehouse.ts`):** Hands-free write-through persistence across **12 domains + `manifest`** (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) stored in owner/server-isolated `system_warehouse/{domainId}` documents. Uses SHA-256 content-hash deduplication, 3-tier `<820 KB` payload compaction, bidirectional `community_posts`/`chart_nodes` timestamp merge, deterministic cold-start hydration, 10-minute `firestore_health_sync` sweeps, graceful `SIGTERM` flushing, and rapid Blaze write-cooldown recovery (`90s–2m`) without disabling live read listeners.
- **Base Mainnet (`8453`) Smart Contracts & V3 AMM On-Chain Layer (`/api/web3/radicals`):** Live multi-RPC telemetry indexes all 8 Etherscan V2 verified Radicals contracts (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`), the live V3 AMM `WETH/ISO12` 1.00% Pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`, LP NFT `#6990602`), and 4-chain Autonomous Treasury balances while keeping Independent Treasury keys strictly air-gapped from Primary Backend compute.

---

## 7. Multi-Platform Distribution Footprint

- **Web Desktop & Mobile SPA:** Responsive viewport-locked dashboards across light and dark design themes with canonical multi-size `.ico`/PNG favicons, dynamic HTTPS OpenGraph / Twitter preview cards (`og-card.jpg`), and bespoke metallic tier **Membership Cards** for non-operator members.
- **Handheld HUD (`syndicate-hud.html`, `.apk`, `.mobileconfig`):** Single-file zero-storage console enforcing strict CSP and memory-only Bearer `syn_hud_` tokens, with Android Capacitor WebView packaging and iOS Home Screen profile generation.
- **Hardware Note (ESP32-S3 Edge Clarifier):** Full platform size (~25 MB compiled JS/docs/server runtime + Chromium dependencies) exceeds the ~16 MB flash / 8 MB PSRAM envelope of microcontrollers like ESP32-S3; such hardware serves best as an external physical token signer or lightweight telemetry beacon polling JSON endpoints.
