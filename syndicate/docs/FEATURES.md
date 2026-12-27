# Platform Feature Specification

> **Document Classification:** Institutional Platform Technical & Functional Reference  
> **Release Version:** v2026.12 (`v4.9.1`) · Autonomous Quantitative & Geopolitical Intelligence Suite  
> **Maintained By:** Artifact Virtual (`AV`) · Syndicate Autonomous Systems

---

## Table of Contents

1. [Executive Summary & System Philosophy](#1-executive-summary--system-philosophy)
2. [Module 01: Desk](#2-module-01)
   - [2.1 Real-Time Multi-Exchange Market Ticker & Watchlist](#21-real-time-multi-exchange-market-ticker-watchlist)
   - [2.2 Dual-Canvas LightweightCharts Quantitative Workspace](#22-dual-canvas-lightweightcharts-quantitative-workspace)
   - [2.3 Automated Structural Trendline & Community Node Overlay Engine](#23-automated-structural-trendline-community-node-overlay-engine)
   - [2.4 Syndicate Intel Feed & Rich Media Ingestion](#24-syndicate-intel-feed-rich-media-ingestion)
   - [2.5 Tactical Setups Engine & Real-OHLCV Multi-Chart Blueprint Suite](#25-tactical-setups-engine-real-ohlcv-multi-chart-blueprint-suite)
3. [Module 02: Flashpoint](#3-module-02)
   - [3.1 Multi-Domain Strategic Layer Architecture & Price Effects Overlays](#31-multi-domain-strategic-layer-architecture-price-effects-overlays)
   - [3.2 AIS Maritime & ADS-B Aviation T-24h Kinematic Playback Engine](#32-ais-maritime-ads-b-aviation-t-24h-kinematic-playback-engine)
   - [3.3 Client-Side 96D Deterministic Vector RAG Store (IndexedDB)](#33-client-side-96d-deterministic-vector-rag-store-indexeddb)
   - [3.4 On-Demand Agent Recon & 96D Edge Vector Overlay](#34-on-demand-agent-recon-96d-edge-vector-overlay)
   - [3.5 Geodesic Vicinity Discovery & Latent Micro-Event Synthesis](#35-geodesic-vicinity-discovery-latent-micro-event-synthesis)
   - [3.6 Multi-Hop Cross-Silo Similarity Chaining & Contagion Mapping](#36-multi-hop-cross-silo-similarity-chaining-contagion-mapping)
4. [Module 03: Workspace Studio](#4-module-03)
   - [4.1 Dual Chart Comparator (`Dual Chart`)](#41-dual-chart-comparator-dual-chart)
   - [4.2 Git-Backed Institutional Markdown Journal (`Journal`)](#42-git-backed-institutional-markdown-journal-journal)
   - [4.3 Global Macro Economic Release Calendar (`Calendar`)](#43-global-macro-economic-release-calendar-calendar)
   - [4.4 Portfolio Analytics & Multi-Chain Wallets (`Wallets`)](#44-portfolio-analytics-multi-chain-wallets-wallets)
   - [4.5 Cross-Asset Correlation & 3-Scenario Macro Matrix (`Matrix`)](#45-cross-asset-correlation-3-scenario-macro-matrix-matrix)
   - [4.6 Pine Script v5 Quantitative Strategy Studio (`Pine Studio`)](#46-pine-script-v5-quantitative-strategy-studio-pine-studio)
5. [Module 04: Radicals](#5-module-04)
   - [5.1 Tri-Pillar Radical Architecture Overview (`Overview`)](#51-tri-pillar-radical-architecture-overview-overview)
   - [5.2 `$SNDC8` Live Pump.fun-Parity Market Terminal (`SYN`)](#52-syn-live-pumpfun-parity-market-terminal-syn)
   - [5.3 `Isotope[12]` Protocol Revenue Suite (`ISO12`)](#53-isotope12-protocol-revenue-suite-iso12)
   - [5.4 `Isotope[14]` Conviction Governance & Spend Guard (`ISO14`)](#54-isotope14-conviction-governance-spend-guard-iso14)
6. [Module 05: Ledger](#6-module-05)
   - [6.1 Multi-Chain Cryptographic Wallet Matrix (`Portfolio` vs `Espionage`)](#61-multi-chain-cryptographic-wallet-matrix-portfolio-vs-espionage)
   - [6.2 360° Personal Portfolio Command Center, Monte-Carlo Fan & Stress Simulator](#62-360-personal-portfolio-command-center-monte-carlo-fan-stress-simulator)
   - [6.3 God-Eye On-Chain Whale Espionage & 96D Cluster Surveillance](#63-god-eye-on-chain-whale-espionage-96d-cluster-surveillance)
   - [6.4 Headless Cloud & HTTP Virtual Reader Web3 Co-Browsing Engine](#64-headless-cloud-http-virtual-reader-web3-co-browsing-engine)
7. [Module 06: Cyanide AI Agent](#7-module-06)
   - [7.1 NDJSON Streaming, Minimal Navigation Policy & Inline Charts / Signals](#71-ndjson-streaming-minimal-navigation-policy-inline-charts-signals)
   - [7.2 Complete Cyanide Action & Tool Schema](#72-complete-cyanide-action-tool-schema)
   - [7.3 Reactive WebGL 3D Thinking & State Orb](#73-reactive-webgl-3d-thinking-state-orb)
   - [7.4 Neural Voice Synthesis (TTS) & Low-Latency Voice Dictation](#74-neural-voice-synthesis-tts-low-latency-voice-dictation)
   - [7.5 Multi-Key Gemini Pool, Daily Quotas & BYOK Routing](#75-multi-key-gemini-pool-daily-quotas-byok-routing)
8. [Module 07: Desk Comms, Referrals & Security](#8-module-07)
   - [8.1 Real-Time Desk Comms (`/ws/comms`), Contacts, DMs, Groups & Referrals](#81-real-time-desk-comms-wscomms-contacts-dms-groups-referrals)
   - [8.2 Multi-Modal Cryptographic & Pre-Auth Fraud Defense Architecture](#82-multi-modal-cryptographic-pre-auth-fraud-defense-architecture)
   - [8.3 Server-Resolved Six-Tier Clearance Hierarchy (`Owner`, `Admin`, `InnerCircle`, `Counsel`, `Member`, `Guest`)](#83-server-resolved-six-tier-clearance-hierarchy-owner-admin-innercircle-counsel-member-guest)
9. [Module 08: Payments, Subscriptions, Tradeable NFT Badges & Desk Bridge](#9-module-08)
   - [9.1 Multi-Provider Global & Regional Payment Pipeline (12 Rails)](#91-multi-provider-global-regional-payment-pipeline-12-rails)
   - [9.2 $2/mo Universal Developer API Paywall & Scoped Keys](#92-2mo-universal-developer-api-paywall-scoped-keys)
   - [9.3 Counsel & Inner Circle Desk Execution Bridge (MT4/MT5 EA, Pine v5 & Webhooks)](#93-counsel-inner-circle-desk-execution-bridge-mt4mt5-ea-pine-v5-webhooks)
   - [9.4 Subscription Management & ERC-721 Support Badges](#94-subscription-management-erc-721-support-badges)
10. [Module 09: Hybrid Search, 530+ Symbol Universe & Handheld HUD](#10-module-09)
    - [10.1 Hybrid HNSW + Okapi BM25 + TF-IDF Vectorized Docs & Firestore Persistence](#101-hybrid-hnsw-okapi-bm25-tf-idf-vectorized-docs-firestore-persistence)
    - [10.2 Personalizable 530+ Multi-Asset OHLCV Symbol Universe](#102-personalizable-530-multi-asset-ohlcv-symbol-universe)
    - [10.3 Downloadable Standalone Handheld HUD (`syndicate-hud.html`)](#103-downloadable-standalone-handheld-hud-syndicate-hudhtml)
11. [Module 10: Autonomy Control Plane, Private Cockpit & Zero-Trust Bridge (`v2.6.0`–`v2.8.0`)](#11-module-10)
    - [11.1 Detached Cockpit & Single-Operator OAuth](#111-detached-cockpit--single-operator-oauth)
    - [11.2 8-Provider Cyanide AI Gateway & Deterministic World Journal](#112-8-provider-cyanide-ai-gateway--deterministic-world-journal)
    - [11.3 Granular Radial Analytics, Similarity IndexDB & Live Diagnostics](#113-granular-radial-analytics-similarity-indexdb--live-diagnostics)
    - [11.4 Zero-Trust Signed State Bridge, Autonomous ChartNodes & Keep-Warm](#114-zero-trust-signed-state-bridge-autonomous-chartnodes--keep-warm)
    - [11.5 Browser Favicon Suite & Dynamic OpenGraph Social Previews](#115-browser-favicon-suite--dynamic-opengraph-social-previews)
12. [Module 11: The Desk MT5 Execution, 30s Active Watchdog & Member Copy-Mirror EA (`v2.8.0`–`v3.6.0`)](#12-module-11)
    - [12.1 Execution-Grade Cyanide Trade Setup Engine v2 (`syndicate.trade_setup.v2`)](#121-execution-grade-cyanide-trade-setup-engine-v2-syndicatetrade_setupv2)
    - [12.2 Multi-Symbol Correlation Portfolio, Hedging & 30s Active Position Watchdog (`v3.6.0`)](#122-multi-symbol-correlation-portfolio-hedging--30s-active-position-watchdog-v360)
    - [12.3 Primary Backend `mt5_execution_dispatch`, Agentic Command & Wire-Format Monitor](#123-primary-backend-mt5_execution_dispatch-agentic-command--wire-format-monitor)
    - [12.4 MetaTrader 5 Expert Advisor v2.0 (`SyndicateDeskEA_v2.mq5`) & Outbound Webhooks](#124-metatrader-5-expert-advisor-v20-syndicatedeskea_v2mq5--outbound-webhooks)
    - [12.5 Headless Always-On Linux + Wine MT5 Runner (`mt5-runner/`, `v3.0.0`) & 24/7 Persistence](#125-headless-always-on-linux--wine-mt5-runner-mt5-runner-v300--247-persistence)
    - [12.6 The Desk Account Telemetry Sidebar Card, Analytics Drawer & Member Credential Showcase](#126-the-desk-account-telemetry-sidebar-card-analytics-drawer--member-credential-showcase)
    - [12.7 Inner Circle & Counsel Member MT5 Copy-Execution EA (`SyndicateCyanideMirror_MT5.mq5`)](#127-inner-circle--counsel-member-mt5-copy-execution-ea-syndicatecyanidemirror_mt5mq5)
13. [Module 12: Primary Backend MCP API Service, Connector Health & OAuth 2.1 Discovery](#13-module-12)
    - [13.1 Model Context Protocol (`2025-03-26`) Transports, Health Probes & OAuth 2.1 Discovery](#131-model-context-protocol-2025-03-26-transports-health-probes--oauth-21-discovery)
    - [13.2 Programmatic Tools, Live Resources & Operator Prompts](#132-programmatic-tools-live-resources--operator-prompts)
    - [13.3 Scrypt Token Management & Dual-Layer Execution Inspection](#133-scrypt-token-management--dual-layer-execution-inspection)
14. [Module 13: FSI — Always-Synced Firestore Data Warehouse & Always-On Compute](#14-module-13)
    - [14.1 12-Domain + Manifest Write-Through Warehouse & SHA-256 Deduplication](#141-12-domain--manifest-write-through-warehouse--sha-256-deduplication)
    - [14.2 3-Tier Compaction, Cold-Start Hydration, SIGTERM Flush & `min-instances=1` Guarantee](#142-3-tier-compaction-cold-start-hydration-sigterm-flush--min-instances1-guarantee)
15. [Module 14: Cyanide Autonomous Binance Spot & USDT-M Futures Engine & Quant Studio Cthulu v6](#15-module-14)
    - [15.1 Ed25519 Authenticated Execution & Cthulu v6 Quant Lab Consensus](#151-ed25519-authenticated-execution--cthulu-v6-quant-lab-consensus)
    - [15.2 Automated Protection Sweeps, Kill Switch, Flatten & Agentic Wallet + Dust Keepers](#152-automated-protection-sweeps-kill-switch-flatten--agentic-wallet--dust-keepers)
16. [Module 15: Unified Asset Management & Goal Engine (`v4.0.0`)](#16-module-15)
17. [Module 16: Deterministic Session & Time Engine, Persistent Error Ledger & Hawk Rollover/Friday Defense (`v4.7.4`)](#17-module-16)
18. [Module 17: SYNDROME Standalone Air-Gapped 6-Chain DeFi OS (`SYNDROME v2.4.4`)](#18-module-17)

---

## 1. Executive Summary & System Philosophy

**Syndicate** is an institutional-grade quantitative trading terminal, geopolitical OSINT reconnaissance engine, and multi-chain treasury command platform engineered by **Artifact Virtual (`AV`)**.

The platform begins with a public split-hero editorial surface (`SocialLanding.tsx`) featuring an upgraded **MapLibre GL 3D Geopolitical Globe** (`HeroGlobeDemo.tsx`) that renders live flashpoints, SGP4 orbital satellites, 3D airborne flight tracks, Solar Terminator shading, and interactive **96D Edge Engine** vicinity/similarity overlays while continuously cycling across scenarios and syncing cross-asset ticker cards. Upon entering the authenticated workspace (`App.tsx`), first-time logins launch a detached glassmorphic **Welcome Tutorial** (dismissible cleanly and replayable anytime at the bottom of `Settings → Authentication`), after which operators command six primary navigation tabs: **Desk** (`hero`), **Flashpoint** (`globe`), **Workspace** (`studio`), **Ledger** (`wallet`), **Radicals** (`token`), and **Settings** (`settings`).

- **Zero Synthetic Stubs:** Every price chart, tactical execution setup cut, volume profile, cumulative volume delta (CVD) histogram, and `$SNDC8` on-chain market feed is derived directly from live multi-exchange, Jupiter, Solana RPC, and Yahoo/Stooq/ECB OHLCV streams.
- **Edge-First Geopolitical Vector Intelligence:** A deterministic 96-dimensional L2-normalized vector engine runs directly inside the browser via `IndexedDB`, empowering **Flashpoint**, the Landing **Hero Globe**, and the **Cyanide AI Agent** to discover geodesic vicinity events and map multi-hop cross-domain contagion chains with zero backend latency.
- **Cryptographic Autonomy:** Supports Firebase Google SSO, Firebase Email Link verification, Resend 6-digit OTP email registration, passwordless EVM SIWE & Solana wallet signatures, adaptive pre-auth PoW + reCAPTCHA Enterprise protection, and local-first BYOK inference.

---

## 2. Module 01
### Desk
#### Multi-Asset Terminal, Intel Feed & Real-OHLCV Tactical Setups

The **Desk** (`activeTab = 'hero'`) serves as the primary quantitative execution and collaborative intelligence surface. It splits into a resizable left **Multi-Chart Terminal** and a right-hand collaborative stream switching cleanly between **`Feed`**, **`Setups`**, and **`Comms`**.

### 2.1 Real-Time Multi-Exchange Market Ticker & Watchlist

Syndicate aggregates live spot, futures, commodity, FX, and equity telemetry through `/api/market/quotes` and `/api/market/history`:

| Asset Class | Primary & Fallback Data Providers | Core Tracked Symbols |
| :--- | :--- | :--- |
| **Commodities & Energy** | Yahoo Finance (`GC=F`, `CL=F`, `SI=F`), Stooq, Gold-API | `XAU` (Gold), `WTI` (Crude Oil), `XAG` (Silver) |
| **Digital Assets** | Binance Vision (`data-api.binance.vision`), Coinbase Exchange, Kraken | `BTC` (Bitcoin), `ETH` (Ethereum), `SOL` (Solana) |
| **Macro, Yields & FX** | Yahoo Finance (`DX-Y.NYB`, `^VIX`, `^GSPC`, `^TNX`), Frankfurter ECB | `DXY` (US Dollar Index), `VIX`, `SPX`, `TNX`, `EURUSD`, `USDCNY` |
| **Semiconductors & AI Compute** | Yahoo Finance, Stooq Equity Feeds | `NVDA` (NVIDIA), `TSM`, `ASML` |

- **Sub-5ms Warm Cache Architecture:** Backed by server-side warm memory caches and client-side Dexie `IndexedDB` (`syndicate_v3`) across `1d`, `5d`, `1mo`, `3mo`, `6mo`, and `1y` series so symbol switches render instantaneously.

### 2.2 Dual-Canvas LightweightCharts Quantitative Workspace

Built on TradingView's `lightweight-charts`:
- **Single & Dual-Chart Split Modes:** Toggle a secondary synchronized comparison chart (`splitChartSymbol`) to monitor cross-asset divergences (e.g., `XAU` vs `DXY` or `WTI` vs `BTC`).
- **Multi-Timeframe Granularity:** Switch seamlessly across `15M`, `1H`, `4H`, `1D`, and `1W` aggregation horizons.
- **Technical Indicator Overlays:** `EMA 20`, `EMA 50`, `EMA 200`, Volume Histogram, `VWAP`, Bollinger Bands (`20, 2σ`), and `RSI (14)`.

### 2.3 Automated Structural Trendline & Community Node Overlay Engine

- **AI & Pivot Structural Trendlines:** Automatically detects swing highs and swing lows (plus optional `/api/ai/chart-trendlines` neural swing fitting) to project dynamic support, resistance, and compression channels.
- **Interactive Community Chart Nodes:** Click any candlestick bar on the Desk chart to anchor a persistent intelligence annotation (`ChartNode`) synced via `/api/chart-nodes` with bullish/bearish voting.

### 2.4 Syndicate Intel Feed & Rich Media Ingestion

Located in the right-hand Desk panel under **`Feed`**:
- **Live SSE Stream Ordering & Bottom Composer:** Real-time dispatches stream immediately over `GET /api/feed/stream` at the top of the panel, with the structured **New Post Composer** docked cleanly beneath the stream.
- **Stream Filtering & Voting:** Filter persisted desk dispatches (`All Stream`, `Alerts`, `Analysis`, `On-Chain`, `Geopolitics`), upvote/downvote directional theses via `/api/feed/vote`, and edit or delete authored posts (`PATCH`/`DELETE /api/feed/:id`).
- **One-Click AI Thesis Composer (`/api/ai/compose-post`):** Synthesizes market context into structured institutional feed briefs complete with asset tags (`$XAU`, `$BTC`, `$WTI`), catalyst breakdowns, and source citations.

### 2.5 Tactical Setups Engine & Real-OHLCV Multi-Chart Blueprint Suite

Switching the right-hand Desk tab to **`Setups`** opens `DeskSetupsView`. Every setup computes live volatility (`ATR(14)`) and liquidity structure directly from real historical OHLCV candles (`fetchCandlesFast`):

$$\text{TR}_t = \max\left(H_t - L_t, |H_t - C_{t-1}|, |L_t - C_{t-1}|\right), \quad \text{ATR}_{14} = \frac{1}{14}\sum_{i=0}^{13} \text{TR}_{t-i}$$

Every Tactical Setup card renders **five distinct HTML5 Canvas analytical charts**:
1. **Real-OHLCV Execution Cut Chart (`RealCandleExecutionCutChart`):** 42-bar (`Intraday Cut`) or 68-bar (`Swing Cut`) real candlesticks, `20-EMA` gold curve, 10-bin Volume-by-Price (`POC`) histogram, shaded Reward/Risk corridors (`TP2`, `TP1`, `LIVE`, `ENTRY`, `STOP`), `Primary Path` vs `Alt Sweep` toggle, collision-free badge solver (`deoverlapBadges`), and interactive crosshair OHLC HUD.
2. **Position Scaling & R-Multiple Payoff Graph:** Maps risk/reward sizing (`Stop -1.0R`, `Entry 0.0R`, `TP1 Trim 50% + BE`, `TP2 Runner Exit`).
3. **Multi-Factor Confluence & 32-Bar CVD Orderflow Histogram:** Measures intrabar buying vs selling pressure across the trailing 32 real candles ($\Delta V_t = \frac{C_t - O_t}{\max(H_t - L_t, \epsilon)} \cdot V_t$).
4. **Alternative Scenario Cut Charts:** Side-by-side 22-bar contingency cut charts (*Scenario A: Liquidity Sweep & Reclaim* vs *Scenario B: Momentum Breakout Retest*).
5. **Adverse Exit Strategy Cut Chart ("If Market Goes Against Us"):** 28-bar defensive risk-zone cut modeling **`01. Early Trim (-0.35R)`**, **`02. Scratch Escape (-0.10R)`**, **`03. Hard Stop (-1.00R)`**, and **`04. SAR Flip (-1.28R)`** alongside a quantitative drawdown-mitigation comparison graph.

---

## 3. Module 02
### Flashpoint
#### 3D/2D Geopolitical Recon, Price Effects & 96D Edge Vector

**Flashpoint** (`activeTab = 'globe'`) is Syndicate's geospatial OSINT, market-transmission, and 96D edge vector intelligence engine.

### 3.1 Multi-Domain Strategic Layer Architecture & Price Effects Overlays

Operators switch freely between the Three.js **3D WebGL Globe** and **2D Tactical Projection Map**:

| Strategic Layer | Telemetry Classification | Geopolitical & Market Impact |
| :--- | :--- | :--- |
| **Kinetic Conflicts (`CONFLICTS`)** | Active theaters, artillery exchanges, naval blockades, airspace closures | Direct shock pricing on `WTI`, `XAU`, defense equities, and regional FX |
| **Maritime Chokepoints (`CHOKEPOINTS`)** | Hormuz, Bab el-Mandeb, Suez, Malacca, Panama, Taiwan Strait, Turkish Straits | Daily barrel throughput (`mb/d`), LNG transit share, and war-risk insurance premiums |
| **Strategic Silicon (`SILICON`)** | Leading-edge EUV semiconductor foundries (`<5nm` logic, CoWoS, HBM3e) | AI compute supply chain vulnerability index (`TSM`, `NVDA`, `ASML`) |
| **Global Ports (`PORTS`)** | Tier-1 container & bulk energy terminals | Berth congestion, dwell times, and institutional trade bottlenecks |
| **Tracked Vessels (`VESSELS`)** | Live & kinematic AIS transponders (VLCC tankers, LNG carriers, naval vessels) | Dark-fleet detection, Cape of Good Hope rerouting, convoy tracking |
| **3D Airborne Flights (`FLIGHTS`)** | Live ADS-B tracks (`airborneFlightLayer.ts`, `/api/intelligence/flights`) rendered on elevated 3D vectors | Early warning indicator for kinetic escalation & military ISR corridors |
| **Orbital Satellites (`SATELLITES`)** | Live SGP4 TLE propagated orbits (`orbitalSatelliteLayer.ts`, `satellite.js`) across `station`, `recon`, `comms`, `nav`, `weather`, `starlink`, `science` | Overhead pass correlation & communications resilience monitoring |
| **Seismic & Natural Hazards (`EARTHQUAKES` / `HAZARDS`)** | Live USGS M4.5+ earthquakes, NASA FIRMS thermal hotspots, NASA EONET hazards, and subsea cables (`/data/submarine-cables.json`) | Immediate proximity correlation against silicon foundries, pipelines, and LNG ports |
| **Agent Pins (`AGENT PINS`)** | Tactical markers & polylines dropped by Cyanide or the operator | On-demand correlation clusters and multi-hop contagion chains |

- **Node Focus Dimming (`focusOpacity`):** Selecting any Flashpoint node highlights only its matched similarity peers and active correlation arcs while automatically dimming background tracks, subsea cables, and unrelated markers for eye comfort.
- **Solar Terminator & Subsea Cables:** Live day/night solar terminator GeoJSON shading updates dynamically alongside global submarine cable corridors.
- **Zoom-Scaled Node Price Effects (`FX: SMART | ALL | OFF`):** Major Flashpoint globe/map nodes display cleanly scaled **Price Effects** cards directly alongside their pin markers (`XAU`, `WTI`, `DXY`, `NVDA`, `SPX`, `BTC`, `EURUSD`, `VIX`), updating live quotes and expected vs observed market direction (`confirming` / `diverging`). Click the `FX:` toolbar button to cycle between **`SMART`** (priority nodes scaled cleanly by zoom), **`ALL`** (all active node price cards), and **`OFF`**.

### 3.2 AIS Maritime & ADS-B Aviation T-24h Kinematic Playback Engine

- Drag or animate the bottom timeline scrubber from **`T-24H`** to **`LIVE`** (`timeOffsetHours`) to inspect vessel convoy trajectories, rerouting deviations, and military ISR corridors across the trailing 24-hour window.

### 3.3 Client-Side 96D Deterministic Vector RAG Store (IndexedDB)

Every intelligence event, conflict zone, chokepoint, silicon foundry, port, seismic event, vessel track, and journal brief is embedded into a **96-dimensional L2-normalized float vector** persisted in browser `IndexedDB` (`syndicate_intel_vector_db_v1`):
- `v[0..31]`: 16 orthogonal strategic domain ontologies (intensity + cross-asset beta)
- `v[32..79]`: Signed FNV-1a 3-gram & 4-gram lexical hash projections
- `v[80..89]`: Spherical harmonic geospatial coordinates ($\sin\phi, \cos\phi\cos\lambda, \cos\phi\sin\lambda$)
- `v[90..95]`: Severity, recency decay & volatility sensitivity tensor

### 3.4 On-Demand Agent Recon & 96D Edge Vector Overlay

- **Hidden by Default (`isEdgeOverlayOpen = false`):** Opens on demand via **`AGENT OVERLAY`**, node dossier triggers (`RECON OVERLAY`, `VICINITY SCAN`, `CHAIN SIMILARITY`), or Cyanide's `RECON_MAP_TOOL`.
- **Window Controls:** Minimize (`-`) into a compact status pill or dismiss (`X`) cleanly without clearing pinned tactical nodes.

### 3.5 Geodesic Vicinity Discovery & Latent Micro-Event Synthesis

- Computes exact Haversine great-circle sweeps (`400 km` to `1,800 km`) and pairs distinct-domain nearby entities (`conflict + maritime`, `earthquake + silicon`) to synthesize **Latent Edge Micro-Events** unseen by standard backend SQL/REST queries.

### 3.6 Multi-Hop Cross-Silo Similarity Chaining & Contagion Mapping

- Runs `buildLatentSimilarityChain()` combining 96D cosine similarity (`52%`), shared domain drivers (`26%`), and geodesic decay (`22%`) with a `1.14x` cross-silo diversity bonus, rendering golden dashed multi-hop polylines and a `0–100%` Contagion Index.

---

## 4. Module 03
### Workspace Studio
#### Quantitative Research, Pine Studio & Macro Suite

**Workspace** (`activeTab = 'studio'`) equips quantitative operators with six specialized research sub-tabs in `WorkspaceView.tsx`:

### 4.1 Dual Chart Comparator (`Dual Chart`)
- Side-by-side multi-asset comparison workspace (`Dual Chart`, `subTab = 'chart'`) for evaluating relative-value divergences, yield curves, and currency ratios across synchronized watchlists.

### 4.2 Git-Backed Institutional Markdown Journal (`Journal`)
- Structured Markdown thesis & execution notebook (`MarkdownJournalSuite.tsx`, `subTab = 'journal'`) featuring local **Git-style versioning**: create branches (`branch`), commit revisions (`commit`), inspect diffs, switch branches (`checkout`), rollback states (`rollback`), export print-safe briefings, and auto-index entries into the local 96D Vector KB. Supports autonomous updates via Cyanide's `JOURNAL_ACTION` tool.

### 4.3 Global Macro Economic Release Calendar (`Calendar`)
- Tracks high-impact institutional events (`FOMC`, `CPI`, `Core PCE`, `NFP`, `ECB`, `BoJ`, `EIA Crude`, `ISM PMI`) via `MacroCalendarView.tsx` (`subTab = 'calendar'`) with SSRF-safe media inspection (`/api/calendar/fetch-media`) and cached AI release briefings.

### 4.4 Portfolio Analytics & Multi-Chain Wallets (`Wallets`)
- Embedded capital tracking (`PortfolioWalletTracker.tsx`, `subTab = 'wallets'`) synchronizing connected EVM and Solana wallets, USD exposure weights, and realized session journaling.

### 4.5 Cross-Asset Correlation & 3-Scenario Macro Matrix (`Matrix`)
- **4-Sub-Tab Macro Matrix (`overview`, `scenarios`, `correlations`, `geopolitics`):** Displays live AI/quantitative stress matrices across **Bull**, **Base**, and **Bear** regimes via `/api/ai/matrix`, alongside an interactive Pearson correlation heatmap across benchmark macro and crypto assets.

### 4.6 Pine Script v5 Quantitative Strategy Studio (`Pine Studio`)
- Full TradingView **Pine Script v5** strategy editor and generator (`PineStudio.tsx`, `subTab = 'pinestudio'`) with institutional indicator templates (*Volatility Breakout ATR Regime*, *Multi-Asset CVD Divergence*, *Chokepoint Gold Hedge*), parameter controls, and export/copy actions.

---

## 5. Module 04
### Radicals
#### `$SNDC8` Tokenomics, `Isotope[12]` Revenue Vault & `Isotope[14]` Conviction Governance

**Radicals** (`activeTab = 'token'`, `src/radicals/RadicalsPage.tsx`) houses Syndicate's on-chain tokenomics, revenue sharing, conviction governance, and attendance badge suite under five top tabs (**`Overview` | `$SNDC8` | `ISO12` | `ISO14` | `Radiation`**),
with a detached **`X`** close control. All 8 Base Mainnet contracts (`chainId: 8453`) are live and **8/8 verified via Etherscan API V2** (`src/lib/radicalsDeployments.ts`).

### 5.1 Radical Ecosystem Architecture Overview & Flywheel Analytics (`Overview`)
- **Flywheel Analytics Chart (`FlywheelAnalyticsChart.tsx`):** Anchors the top of the Radicals page, tracking **`$SNDC8`**, **`ISO12`**, **`ISO14`**, and **`$RAD`** together using the portfolio 72-sample cubic-out `requestAnimationFrame` SVG path-morphing engine (`1D | 1W | 1M | All`, `Performance % | Flywheel Index`, interactive token toggles, and direct verified Basescan/Solscan links).
- Presents the Protocol Architecture overview in `Overview.tsx` detailing `$SNDC8` liquidity, the `Isotope[12]` (`ISO12`) revenue vault & router, the `Isotope[14]` (`ISO14`) conviction engine & spend guard, `Radiation` (`$RAD SBT`), `SyndicateSupportBadge`, verified Base Mainnet `#code` bindings, EIP-747 `wallet_watchAsset` buttons, and live Autonomous Treasury EOA telemetry (`/api/web3/radicals`).

### 5.2 `$SNDC8` Live Pump.fun-Parity Market Terminal (`$SNDC8`)
- Implemented in `src/radicals/Syn.tsx` for native Solana SPL token **`$SNDC8`** (`3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`):
  - **Live Multi-Source Price & Chart Pipeline:** Powered by `/api/web3/radicals/syn/*` using Jupiter Data API (`v1/assets/search`, `v1/pools`, `v1/txs`, `v2/charts`), Jupiter Price v3, Solana RPC `getTokenSupply` / `getAccountInfo`, DexScreener, and GeckoTerminal.
  - **Pump.fun-Parity Micro Chart & Telemetry:** Features an interactive dotted-grid SVG price chart (`1D`, `1W`, `1M`, `All`) with crosshair inspection, a single top banner mint `Copy` button, `Invite` / `Refresh` / `Share` / `Solscan` controls, expandable `Market stats`, concise `more` / `less` metadata drawer, `Markets` / `Activity` / `Pools` / `Trade` tabs, and a direct `Swap` CTA launching `SwapPanel`.

### 5.3 `Isotope[12]` Protocol Revenue Suite & Live V3 AMM LP (`ISO12`)
- **Verified Base Mainnet Contracts:** `Isotope12` (`0x793De540a2559940BC702D3D43D7C82c80cb189E`), `StakingRewards` (`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`), `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`) — **12/12 treasury-wired on-chain** (Base blocks `72490124`–`72490196`).
- **Live Single-Sided V3 AMM Liquidity (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`):** `WETH / ISO12` `1.00%` fee pool initialized at tick `+156600` (`1 WETH ≈ 6,320,236 ISO12`), backed by Treasury LP NFT **`#6990602`** (`15,000,000 ISO12` + `0 WETH` across `[-887200, +156400]`), with `85,000,000 ISO12` held in Treasury.
- **Core Mandate (`ValueSuite.tsx`):** Fixed-supply (`100,000,000`) burnable ERC-20 paired with a `1e36`-precision multi-reward `StakingRewards` vault (up to 8 reward streams, paused-safe instant withdraw) and permissionless `RevenueRouter` splitting inflows across stakers (`50%` USDC), Autonomous Treasury EOA (`50%` USDC / `50%` ISO12), and permanent `ISO12` supply burn (`50%` ISO12).
- **Token Identity & Registry:** Ships BaseScan-spec 32×32 PNG (`public/assets/tokens/iso12-32.png`, `iso14-32.png`) and 256×256 PNG (`iso12.png`, `iso14.png`) logos wired into one-click EIP-747 `wallet_watchAsset` buttons, backed by [`/address.book`](../address.book) and three full whitepapers in [`docs/whitepapers/`](./whitepapers/01-individual-token-whitepapers.md).
- Provides integrated **Swap** (`SwapPanel.tsx`), **Vault** (`stake`, `withdraw`, `getReward(token)`, `getRewards()`, `exit`, plus `RevenueRouter.distribute(token)`), **Liquidity**, and **Facts** tabs.

### 5.4 `Isotope[14]` Conviction Governance & Spend Guard (`ISO14`)
- **Verified Base Mainnet Contracts:** `Isotope14` (`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`), `Consensus` (`0x7Ba82e759064D14156f8C86A273F2e109A64C481`), `SpendModule` (`0x06A67B91F7c0df9AfBD023773947886C2EB68062`).
- **Anti-Plutocratic Conviction Voting (`Consensus.tsx`):** Replaces flash-loanable single-block snapshots with per-second continuous time-weighted accumulation backed by `supportDelay` stake maturity and Treasury-excluded `quorumBase`:
  $$C_{t} = C_{t-1} \cdot \alpha + V \cdot (1 - \alpha), \quad \alpha = 2^{-1 / t_{1/2}}$$
- Pairs Signal (`3%`) and Spend (`6%`) proposals with the EOA-native **`SpendModule`** enforcing `48h` execution timelocks, per-asset per-tx & 30-day rolling caps, and Guardian/Treasury `veto()`.

### 5.5 `Radiation` Soulbound Attendance Badges (`$RAD SBT`)
- **Verified Base Mainnet Contract:** `RadicalPresence` (`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`).
- Implemented in `src/radicals/Presence.tsx` (symbol `$RAD SBT`): non-transferable ERC-721 soulbound badges claimed with off-chain EIP-712 / ERC-1271 attestor signatures over coarse geohash cells (preserving GPS privacy) and advancing across **Bronze (1)**, **Silver (3)**, and **Gold (10)** tiers.

---

## 6. Module 05
### Ledger
#### Multi-Chain Treasury, Whale Espionage & Multiplayer Web3 Browser

**Ledger** (`activeTab = 'wallet'`, `src/components/WalletView.tsx`) combines multi-chain portfolio analytics, institutional smart-money surveillance, and an isolated Web3 research browser.

### 6.1 Multi-Chain Cryptographic Wallet Matrix (`Portfolio` vs `Espionage`)
- Toggle seamlessly between **`Portfolio`** (connected user EVM & Solana balances, Monte-Carlo forecasts, and stress testing) and **`Espionage`** (tracked institutional/whale entities).
- Supports **EVM** (`MetaMask`, `Rabby`, `Coinbase Wallet` across Ethereum, Base, Arbitrum, Optimism, Polygon, BNB) and **Solana** (`Phantom`, `Solflare`) alongside custom watchlists.

### 6.2 360° Personal Portfolio Command Center, Monte-Carlo Fan & Stress Simulator
- Powered by `PortfolioAnalyticsView.tsx`:
  - **360° Health Index & KPI Strip:** Live Health Score (`0–100`), `+30D / +90D / +180D` P50 Expected Equity, `95% Daily VaR`, `99% Expected Shortfall (CVaR)`, `Sharpe / Sortino` ratios, `HHI` diversification, and Stablecoin Shield %.
  - **Monte-Carlo Stochastic Drift-Diffusion Fan (`P90 / P75 / P50 / P25 / P10`):**
    $$E_{t} = E_0 \exp\left(\mu t \pm z_{\alpha} \sigma \sqrt{t}\right)$$
  - **8-Axis Comprehension Radar & Geopolitical Stress Simulator:** Interactive `10% σ` to `45% σ` shock testing across institutional/maritime flashpoint scenarios.

### 6.3 God-Eye On-Chain Whale Espionage & 96D Cluster Surveillance
- Real-time smart-money constellation graph, `/api/web3/wallet-stream` activity tape (`ACCUMULATE` vs `DISTRIBUTE`), locked whale intelligence dossier, multi-chain allocation radar, and 96D strategy archetype matching.

### 6.4 Headless Cloud & HTTP Virtual Reader Web3 Co-Browsing Engine
- `MultiplayerBrowserModal.tsx` paired with `src/server/browser/playwrightEngine.ts` (`/api/browser/*`) supports headless Chromium Playwright viewport streaming plus an SSRF-guarded HTTP DOM/article extractor fallback so operators can browse explorers (`Solscan`, `Etherscan`, `DexScreener`, `DeFiLlama`) and index pages straight into the 96D Vector KB.

---

## 7. Module 06
### Cyanide AI Agent
#### Inline Charts, Signals, Voice Dictation & 3D State Orb

**Cyanide** (`AiAssistantDrawer.tsx`, `FloatingMiniChatWindow.tsx`, `FloatingAiBubble.tsx`) acts as an inline quantitative & geopolitical desk co-pilot.

### 7.1 NDJSON Streaming, Minimal Navigation Policy & Inline Charts / Signals
- Streams real-time tokens and tool traces from `POST /api/ai/voice-agent` grounded in local 96D RAG hits, live market quotes, active Desk chart context, and live Flashpoint events.
- **Minimal Navigation Policy:** Cyanide answers analytical questions, generates market outlooks, and synthesizes cross-asset intelligence **without hijacking or switching the operator's active screen**. Tabs only switch when explicitly commanded (e.g., *"Take me to Flashpoint"* or *"Drop a pin on Taiwan Strait"*).
- **Rich Inline Charts & Cross-Asset Signals (`RichContentRenderer.tsx`):**
  - Asking Cyanide for a chart or market structure analysis produces an interactive inline **candlestick chart widget** (```` ```chart ```` fenced block) inside chat.
  - Asking for trade setups or geopolitical spillover produces a multi-asset **signal impact card** (```` ```signal ```` fenced block) with directional bias, entry/stop/target metrics, and catalyst tags directly inside chat.
- **Precision Clarification:** Ambiguous meta-queries (*"define your capabilities"*) return concise clarifications (`"Please be more specific."`).

### 7.2 Complete Cyanide Action & Tool Schema

Typed in `src/server/cyanideEngine.ts` (`CyanideAction`):

| Action Type | Parameters | Operational Effect |
| :--- | :--- | :--- |
| `NAVIGATE` | `tab` (`hero` \| `globe` \| `studio` \| `token` \| `wallet` \| `settings`) | Switches top-level module tab only when explicitly requested. |
| `WORKSPACE_TAB` | `subTab` (`chart` \| `journal` \| `calendar` \| `wallets` \| `matrix` \| `pinestudio`) | Activates a specific Workspace Studio sub-tab. |
| `SELECT_ASSET` | `symbol` | Updates the active Desk ticker (`XAU`, `WTI`, `BTC`, `DXY`, `SPX`, `NVDA`, `VIX`, `TNX`, etc.). |
| `PUBLISH_POST` | `content`, `kind` (`signal` \| `thesis` \| `macro_alert`) | Publishes a rich intelligence brief directly to the Desk Intel Feed (`/api/feed`). |
| `GLOBE_ACTION` | `showMaritime`, `showAviation`, `timeOffsetHours`, `flyTo` | Slews the Flashpoint 3D Globe / 2D Map camera, toggles corridors, or adjusts T-24h playback. |
| `RECON_MAP_TOOL` | `operation` (`DROP_PIN` \| `ADD_NODE` \| `VICINITY_SCAN` \| `SIMILARITY_CHAIN` \| `FULL_RECON_SWEEP`), `lat`, `lng`, `radiusKm`, `title`, `category`, `severity`, `summary`, `impactedTickers` | Launches Flashpoint Recon & the 96D Agent Recon Overlay at the specified coordinate/radius. |
| `JOURNAL_ACTION` | `operation` (`CREATE` \| `COMMIT` \| `BRANCH` \| `CHECKOUT` \| `ROLLBACK`), `title`, `content`, `message`, `branchName` | Mutates or commits Git-backed entries inside the Workspace Markdown Journal. |
| `SETUP_PLANNER` | `side` (`LONG` \| `SHORT`), `entry`, `stop`, `target`, `thesis` | Stages quantitative risk parameters inside Setup Planner. |
| `BROWSER_COPILOT` | `prompt`, `url` | Dispatches research queries or target URLs to the SSRF-guarded Web3 Co-Browser. |

### 7.3 Reactive WebGL 3D Thinking & State Orb
- `src/components/orb/ThinkingOrb.tsx` + `aiStateOrb.ts` drive a procedural Three.js particle mesh across **`idle`** (teal drift), **`listening`** (microphone RMS reactivity), **`thinking`** (amber/violet RAG inference vortex), and **`speaking` / `executing`** (harmonic expansion).

### 7.4 Neural Voice Synthesis (TTS) & Low-Latency Voice Dictation
- Supports Whisper / Gemini multimodal speech-to-text (`/api/ai/stt`), `LiveDictationButton` capture, and Gemini Cloud Neural TTS (`/api/ai/tts`) with Web Speech API fallback.

### 7.5 Multi-Key Gemini Pool, Daily Quotas & BYOK Routing
- Automatically rotates `GEMINI_API_KEY`..`5` / `GEMINI_API_KEYS` with 15-minute rate-limit cooldown tracking (`src/server/v2/llm.ts`).
- Daily fair-use limits (`AI_ANON_DAILY_REQUESTS=8`, `AI_USER_DAILY_REQUESTS=120`) tracked via `/api/ai/usage`, or bypassed cleanly when operators supply their own verified Gemini/OpenRouter/Custom BYOK key in Settings.

---

## 8. Module 07
### Desk Comms, Referrals & Security
#### Real-Time Comms (`/ws/comms`), Authentication & Three-Tier Role Clearance Matrix

### 8.1 Real-Time Desk Comms (`/ws/comms`), Contacts, DMs, Groups & Referrals
Integrated directly beside `Feed` and `Setups` in the Desk right-hand panel (`SyndicateCommsPanel.tsx`):
- **WebSocket Presence & Typing (`WS /ws/comms`):** Live status (`online`, `idle`, `busy`, `offline`), active viewing ticker/tab, and real-time typing notifications.
- **Google-Verified Member Discovery & Contact Book:** Search Google-authenticated operators (`/api/comms/members/search`, minimum 2 local characters before `@` to prevent email harvesting) and curate personal saved contacts (`/api/comms/contacts`).
- **Private 1-on-1 DMs & Group Threads:** Full message persistence (`comms_store.json`) for encrypted-style direct messages and invite-only Desk Groups.
- **Referral Attribution (`/?ref=CODE`):** Operators can copy their unique 8-character referral link (`GET /api/referrals/me`) directly from Comms/Invite buttons; referred signups credit attribution in `syndicate_members.json`.

### 8.2 Multi-Modal Cryptographic & Pre-Auth Fraud Defense Architecture
- **Sign-In Options (`AuthModal.tsx`):**
  1. **Google OAuth / Firebase Email Link** (`POST /api/auth/google/verify`)
  2. **Email + Password + Resend 6-Digit OTP** (`POST /api/auth/email/send-code`, `verify-code`, `signin`)
  3. **Passwordless Web3 Wallet SIWE / Solana** (`POST /api/web3/auth/challenge`, `verify`)
- **Pre-Auth Risk & Proof-of-Work Engine (`src/server/security.ts`):** Evaluates HTTP/TLS fingerprint coherence, `/24` & `/48` subnet velocity, `syn_dev` trusted-device partitioned cookies, optional Google reCAPTCHA Enterprise (`/api/auth/recaptcha/verify`), and single-use SHA-256 PoW challenges.

### 8.3 Server-Resolved Six-Tier Clearance Hierarchy (`Owner`, `Admin`, `InnerCircle`, `Counsel`, `Member`, `Guest`)

| Clearance Level | Identity Badge | Assignment Criteria (Server-Enforced) | Operational Privileges |
| :--- | :--- | :--- | :--- |
| **`Owner`** | `Owner` | Strict `DISCORD_OWNER_IDS` (`193011943382974466`) and `OWNER_EMAILS` | Institutional override across Syndicate, Cyanide Discord bot, automated release dispatches, and Desk Execution Bridge. |
| **`Admin`** | `Admin` | Verified `ADMIN_EMAILS` / `SYNDICATE_ADMIN_EMAIL` | Administrative command, post moderation override, system configuration access, and unrestricted telemetry. |
| **`InnerCircle`** | `Inner Circle` | Active `$299/mo` (`$2,990/yr`) Inner Circle subscription or `INNER_CIRCLE_EMAILS` | Consolidated Syndicate × Cyanide dispatch stream, MT4/MT5 EA & TradingView Pine bridge, priority webhooks, and API Pass. |
| **`Counsel`** | `Counsel` | Active `$89/mo` (`$999/yr`) Counsel subscription or `COUNSEL_EMAILS` | Full Cyanide agentic access, MT4/MT5 & TradingView Desk Bridge, signed HMAC webhooks, and API Pass. |
| **`Member`** | `Member` | Verified Google OAuth, Firebase Email Link, or Resend OTP Email operator | Full Desk terminal, Tactical Setups, Flashpoint 96D Recon, Workspace 6-tab Studio, Radicals, Desk Comms, and `120 req/day` AI quota. |
| **`Guest`** | `Guest` | Non-custodial Web3 Wallet (`Phantom`, `Solflare`, `MetaMask`, `Rabby`) or preview access | Portfolio & Explorer telemetry, interactive Desk charts, Flashpoint Recon, Radicals UI, and local 96D RAG. |

---

## 9. Module 08
### Payments, Subscriptions, Tradeable NFT Badges & Desk Bridge
#### Global Multi-Rail Billing, $2/mo API Paywall, MT4/MT5 Execution & ERC-721 Badges

### 9.1 Multi-Provider Global & Regional Payment Pipeline (12 Rails) & Canonical Treasury
Managed in `src/server/paymentGateway.ts` + `src/server/treasuryConfig.ts` and surfaced via `/support` (`SupportView.tsx`), `MultiProviderCheckoutModal.tsx`, and **Settings → API & Bridge** (`ApiBillingTab.tsx`):
- **Global & US Cards / Merchants of Record:** Paddle, Lemon Squeezy, Stripe, PayPal REST v2, and Square Online Checkout.
- **Regional Non-US Rails:** SadaPay, NayaPay, and Safepay (Pakistan/regional checkout + verified RAAST/IBAN reference workflows).
- **Canonical Multi-Chain Treasury & Grouped Network Checkout:**
  - Single unified treasury across **EVM & BNB** (`0x88dB13685836D44964Ce0595E75cA045CF931312` on Base, Ethereum, Arbitrum, Optimism, Polygon, BNB Smart Chain), **Solana** (`DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`), **Bitcoin SegWit** (`bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh`), and **Bitcoin Taproot** (`bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`).
  - Features a grouped **Select Network** dropdown (`EVM Networks` | `Solana & Bitcoin`), adaptive multi-asset grid (`ETH`/`BNB`/`POL`/`USDC`/`USDT`, `SOL`/`USDC-SPL`, `BTC`), live spot conversion, persistent QR invoice URIs (`src/lib/qrMatrix.ts`), and downloadable HTML/print receipts (`src/lib/invoiceReceipt.ts`).
  - Supports NOWPayments (300+ coins), Coinbase Commerce, Patreon multi-tier webhooks, cryptographic `txHash` verification, and automated 72h grace renewal sweeps.

### 9.2 $2/mo Universal Developer API Paywall & Scoped Keys
- Every paid tier (`API Pass $2/mo`, `Counsel`, `Inner Circle`, plus `Owner`/`Admin`) unlocks programmatic access across `/api/v2/*` and `/api/market/*`.
- Operators mint, rotate, and revoke scoped `syn_live_*` bearer keys via `/api/api-keys` inside **Settings → API & Bridge**.

### 9.3 Counsel & Inner Circle Desk Execution Bridge & Cyanide MT5 Mirror EA
- Exclusive to `Counsel`, `Inner Circle`, and `Owner` clearances (`src/server/deskBridge.ts`, `src/server/mt5MemberMirrorEaGenerator.ts`).
- Generates the dedicated **Cyanide MT5 Copy-Execution Mirror EA (`SyndicateCyanideMirror_MT5.mq5`)** alongside MetaTrader 4 (`.mq4`), TradingView Pine Script v5 (`.pine`), and HMAC-SHA256 signed webhook payloads.
- Inner Circle and Counsel members can download their pre-tokenized `SyndicateCyanideMirror_MT5.mq5` directly from the **top-right download icon** inside `Settings → Authentication` or from `Settings → API & Bridge`. Operator tags (`Owner`, `Admin`) are strictly excluded from the member profile download icon and member credential card showcase.

### 9.4 Subscription Management & Unified Holographic ERC-721 Support Badges
- **Self-Service Subscription Control:** Operators can cancel auto-renew or permanently remove subscriptions (`POST /api/payments/subscription/cancel`, `DELETE /api/payments/subscription/:id`) with strict user ownership verification, upstream Stripe/Paddle cancellation attempts, and automatic clearance reconciliation.
- **Unified Holographic Support Cards (`src/components/SubscriptionBadgeStudio.tsx`, `src/server/supportBadges.ts`):** Every support scheme (`Backer`, `Patron`, `Counsel`, `Inner Circle`, `API Pass`) renders inside a single unified interactive holographic badge showcase (with 3D pointer-tilt shimmer) exportable as Retina PNG, SVG, HTML embed, or Markdown snippet.
- **ERC-721 NFT Integration (`contracts/SyndicateSupportBadge.sol`):**
  - 1-to-1 entitlement-to-token minting authorized by backend **EIP-712** cryptographic vouchers (`mintWithVoucher`) with replay-protected nonces and 5% **EIP-2981** treasury royalties.
  - Standard ERC-721 metadata (`contractURI()`, `tokenURI(tokenId)` JSON metadata) and live on-chain `ownerOf` holder verification (`POST /api/payments/badge/verify-holder`).

---

## 10. Module 09
### Hybrid Search, 530+ Symbol Universe, Handheld HUD & Onboarding
#### HNSW + BM25 + TF-IDF Docs Intelligence, Custom Watchlists, Multi-Platform HUD & First-Login Tutorial

### 10.1 Hybrid HNSW + Okapi BM25 + TF-IDF Vectorized Docs & Firestore Persistence
- Implemented in `src/lib/hybridSearch.ts` and `src/server/docsCorpus.ts`:
  - **HNSW (Hierarchical Navigable Small World):** Fast approximate nearest-neighbor traversal over 96D L2-normalized embeddings.
  - **Okapi BM25 (`k1=1.5, b=0.75`) + Sublinear TF-IDF:** High-precision lexical scoring fused with HNSW via Reciprocal Rank Fusion (RRF).
- All documentation specs (including **`docs/TIPS_AND_TRICKS.md`**) are automatically chunked, embedded, indexed via `/api/docs/corpus` and `/api/docs/search`, cached in Dexie `IndexedDB`, and persisted to Firestore (`vectors` collection with `'doc'` vector type) for cross-device permanence.

### 10.2 Personalizable 530+ Multi-Asset OHLCV Symbol Universe
- Clicking **`+`** in the main navigation bar opens the Symbol Universe modal (`src/server/symbolUniverse.ts`) covering **530+ live symbols** across Forex, Crypto, Commodities, Global Indices, Equities, and Institutional Yields—persisted per operator to Firestore and local state.

### 10.3 Multi-Platform Handheld HUD (`syndicate-hud.html`, Android & iOS)
- Accessible from the sidebar Terminal icon (`HudDownloadModal.tsx`), `Settings → Authentication`, `/hud`, or direct download endpoints (`/api/hud/download/desktop`, `/api/hud/download/android`, `/api/hud/download/ios`).
- Packages Syndicate's live Market Tape, Global Alerts & Intel Notifications, Hybrid `/docs` Search, and full **Cyanide Agentic Console** (NDJSON streaming) into a single self-contained HTML file (`syndicate-hud.html`), Android APK bundle, or Apple `.mobileconfig` WebClip profile.
- Includes operator-tunable **Haptic Sensitivity** (`low | medium | high`) synced live to Cloud Firestore (`operator_preferences`), strict `Content-Security-Policy`, zero hardcoded secrets, memory-only Bearer authentication, and unique rotatable Personal HUD Tokens (`/api/hud/token`, `/api/hud/token/rotate`).

### 10.4 Detached First-Login Glassmorphic Welcome Tutorial
- Automatically launches **once on an operator's first login** via `/src/components/WelcomeTutorialOverlay.tsx` using the same frosted glassmorphic floating architecture as `FloatingMiniChatWindow`.
- Dismissing or completing persists suppression per user ID across logins; operators can re-trigger the guided walkthrough anytime from the bottom of **Settings → `Authentication`**.

---

## 11. Module 10
### Autonomy Control Plane, Private Cockpit & Zero-Trust Bridge (`v2.6.0`–`v2.7.0`)
#### Detached Orchestration, Cyanide AI Gateway, Radial Observability & HMAC Cross-Deployment Sync

### 11.1 Detached Cockpit & Single-Operator OAuth
- Served at `/cockpit` (`cockpit.html`, `src/cockpit/CockpitApp.tsx`) cleanly separated from the public SPA (`/index.html`, `/src/App.tsx`) inside the unified Primary Backend service **`syndicate-dispatch`** (`https://syndicate.artifactvirtual.com`). Zero Cockpit modules are imported by the public bundle.
- Locked server-side behind verified Google OAuth allowlisting (`AUTONOMY_ALLOWED_EMAILS`, default `ali.shakil@artifactvirtual.com`), cryptographic single-use SSE stream tickets (`/api/autonomy/auth/sse-ticket`), and timing-safe scheduler secrets.
- Orchestrates live 7-stage Gantt execution pipelines (`queued -> ingest -> synthesize -> verify -> firestore -> discord -> done`) plus Dual-Bot Discord Server Ops & AutoMod preset management (`src/autonomy/discordOps.ts`).

### 11.2 8-Provider Cyanide AI Gateway & Deterministic World Journal
- Implemented in `src/autonomy/aiGateway.ts` and `src/cockpit/components/AiGatewayView.tsx` with preconfigured HTTPS endpoints for **Anthropic**, **OpenAI**, **Gemini**, **Grok**, **Qwen**, **HuggingFace**, **Ollama Cloud**, and **OpenRouter**.
- Verifies live provider keys cleanly, discovers available models with zero synthetic stubs, and collapses validated API key drawers into minimal badges while allowing per-role routing, custom **System Prompts**, and **Pinned Memories**.
- Maintains Cyanide's **Deterministic World Journal**, conditioning each consecutive macro entry on the **previous 2 journal updates** plus live market quotes and geopolitical wire while rejecting trigram linguistic duplication (`computeLexicalNovelty`).
- Automatically injects active Gateway System Prompts, Pinned Memories, and recent Journal reasoning into scheduled Cyanide reports and trade-setup runs (`buildCyanidePromptAugmentation`, `completeWithConfiguredProvider`).

### 11.3 Granular Radial Analytics, Similarity IndexDB & Live Diagnostics
- **Cross-System Similarity IndexDB (`src/cockpit/similarityDb.ts`):** Maps disparate telemetry across market quotes, intel wire headlines, pipeline histories, and runtime logs into local cosine similarity clusters rendered through **6-axis SVG radial gauges** and observability traces (`GET /api/autonomy/analytics`).
- **Live Subsystem Diagnostics & Infrastructure Remediation (`src/autonomy/diagnostics.ts`):** Evaluates subsystem readiness in real time, explains runtime logs in plain language with actionable operational guidance, and executes 8 strictly allowlisted operational controls (`POST /api/autonomy/troubleshoot/action`).

### 11.4 Unified Primary Backend Telemetry & Signed State Propagation
- **Zero-Trust HMAC-SHA256 Signed Ingestion (`src/autonomy/intelligenceBridge.ts`, `POST /api/autonomy/bridge/ingest`):** Supports authenticated HMAC-SHA256 state delta ingestion (`quotes`, `cn_auto_*` `ChartNode` setups + trendlines, Desk feed briefs, and Knowledge Base headlines) with `±120s` clock windows, raw-body SHA-256 verification, and single-use nonces.
- **Native Single-Origin Delivery:** Because both the frontend SPA and backend Express API run unified on **`syndicate-dispatch`** (`min-instances=1`, unthrottled CPU), live `chart_node_upsert`, `desk_telemetry_sync`, and `quotes_sync` SSE frames stream natively on `/api/feed/stream` with zero cross-host latency.

### 11.5 Browser Favicon Suite & Dynamic OpenGraph Social Previews
- Ships authentic multi-resolution MS `.ico` + PNG favicons (`public/favicon.ico`, `/pwa-192x192.png`, `/assets/logo-blue.png`) across `index.html` and `cockpit.html`, alongside a `1376×768` OpenGraph card (`public/og-card.jpg`), Twitter/X `summary_large_image` tags, and `WebApplication` JSON-LD.
- Dynamically resolves canonical HTTPS origins (`injectCanonicalOriginMeta` in `vite.config.ts` and `resolveRequestPublicOrigin` in `server.ts`) so external link unfurlers always receive absolute `https://` image and canonical URLs.

---

## 12. Module 11
### Proprietary Desk MT5 Execution, 30s Active Watchdog & Account Telemetry (`v2.8.0`–`v3.6.0`)
#### Execution-Grade Cyanide Setups, Correlation Hedging, `SyndicateDeskEA_v2.mq5` & Live Desk Stats

### 12.1 Execution-Grade Cyanide Trade Setup Engine v2 (`syndicate.trade_setup.v2`)
- Implemented in `src/server/tradeSetupEngine.ts`, upgrading Cyanide desk setups from narrative commentary into deterministic broker-ready execution packets derived directly from live historical OHLCV candles (`ATR-14`, `EMA-20`, `EMA-50`, `RSI-14`, and 20-bar structural highs/lows).
- **News, Polymarket & NOAA Live Catalyst Fusion (`src/server/quant/catalystFusion.ts`):** Blends real-time macro news headlines, Polymarket prediction probabilities, and NOAA hazard alerts into symbol ranking, directional alignment checks, and dynamic stop/trail scaling.
- **Strict Structural & Risk Validation:** Enforces directional ordering (`SL < Entry < TP1 < TP2` for `BUY`, reversed for `SELL`), minimum R:R (`>= 1.5`), quote freshness (`<= 5 min`), configurable conviction floor (`minConviction`), symbol allowlists (`XAUUSD`, `EURUSD`, `BTCUSD`, `USOIL`, `NAS100`, etc.), operator **Daily Drawdown Halt (`enableDailyDrawdownHalt`)** toggle, and **Aggressive Trading Mode (`aggressiveTradingMode`)**.
- **Explicit `NO_TRADE` Abstention:** Setups that fail quantitative structure or catalyst alignment record explicit `NO_TRADE` decisions with diagnostic reasons in the audit log.

### 12.2 Multi-Symbol Correlation Portfolio, Hedging & 30s Active Position Watchdog (`v3.6.0`)
- **Correlation Portfolio & Dynamic Hedging (`src/server/quant/correlationPortfolio.ts`):** Tracks signed pairwise cross-asset correlations (`XAU:XAG`, `XAU:DXY`, `WTI:USDCAD`, `SPX:NDX`, `BTC:ETH`, etc.) rather than rigid single-bucket caps. Grants hedge risk credits when opposite-direction legs offset directional portfolio exposure (supporting mixed `MARKET` and `LIMIT` hedge orders via `POST /api/desk/execution/scan-all`), validates small-account free margin and micro-lot affordability, and dynamically scales risk (`0.35x–1.35x`) across regime, conviction, drawdown, and catalyst fit.
- **30-Second 5-Stage Active Position Watchdog (`src/server/mt5PositionWatchdog.ts`):** Runs continuously every 30 seconds and after incoming MT5 telemetry across every open trade and pending limit order:
  1. **Stage 1 (`+0.75R–1.0R`) Early Breakeven Lock:** Shifts stop-loss to entry + buffer points automatically.
  2. **Stage 2 (`TP1 / +1.25R`) Micro-Lot Partial Harvest:** Closes partial volume safely (respecting broker `VOLUME_MIN`/`VOLUME_STEP`) and locks remaining stop-loss at `+0.25R`.
  3. **Stage 3 Dynamic ATR Chandelier Trail:** Widens or tightens trailing stops dynamically from volatility-of-volatility and live catalyst readings.
  4. **Stage 4 Regime / CHOCH / Shock Exit:** Tightens stops or issues market close (`POST /api/desk/execution/positions/:ticket/action`) on structural trend reversals or opposing Polymarket/NOAA/News shocks.
  5. **Stage 5 Hygiene & Stale Limit Cancel:** Tightens stagnant trades over time and automatically cancels stale unfilled pending limit orders.

### 12.3 Primary Backend `mt5_execution_dispatch`, Agentic Command & Wire-Format Monitor
- Managed by the Primary Backend Autonomy Control Plane (`src/autonomy/engine.ts` pipelines `mt5_execution_dispatch` and `daily_trade_setup`, surfaced via **Agentic Command** `AgenticCommandView.tsx` and **MT5 Execution** `DeskExecutionView.tsx`).
- **End-to-End Wire-Format Verifier (`verifyAndFormatExecutionPayloads`):** Every dispatched or simulated setup is round-trip tested against both the **14-column MT5 pipe line** and the **`syndicate.trade_setup.v2` JSON** schema, surfacing pass/fail rates, exact wire previews, and audit history (`DeskExecutionDispatchLog`).
- **Operator Controls:** Switch execution mode (`DRY_RUN` vs `LIVE`), toggle `enableDailyDrawdownHalt` and `aggressiveTradingMode`, adjust `riskPct` (`0.25%–5%`), TP1 partial close %, breakeven buffer points, allowed symbols, outbound HTTPS webhook URL, rotate `syn_mt5_*` tokens, and trigger **Run Active Watchdog**, **Scan-All Portfolio**, or **Test Webhook** probes.

### 12.4 MetaTrader 5 Expert Advisor v2.0 (`SyndicateDeskEA_v2.mq5`) & Outbound Webhooks
- Generated pre-wired via `src/server/mt5DeskEaGenerator.ts` (`GET /api/desk/mt5/ea`, `GET /api/autonomy/execution/ea`, `GET /api/desk/mt5/ea-source`) alongside a companion **TradingView Execution Alert Template**.
- **Two-Way Execution, Command Queue & Risk Loop:** Polls both new setup signals (`GET /api/desk/mt5/signals?format=mt`) and active watchdog position modification/close commands (`GET /api/desk/mt5/commands?format=mt`, acknowledged via `POST /api/desk/mt5/commands/ack`), calculates broker-normalized lot sizes bounded by `VOLUME_MIN`/`VOLUME_MAX`/`VOLUME_STEP`/`InpMaxLot`, and streams unbounded concatenated telemetry (`PushDeskTelemetry()`) to `POST /api/desk/mt5/telemetry`.

### 12.5 Headless Always-On Linux + Wine MT5 Runner (`mt5-runner/`, `v3.0.0`) & 24/7 Persistence
- **Single-Instance Wine Container (`RUNNER_VERSION = 3.0.0-mt5-runner`):** Debian Bookworm + WineHQ + `Xvfb` service (`min=1`, `max=1`, unthrottled CPU) running headless `metaeditor64.exe` compilation, `terminal64.exe` watchdog, managed secret mounting, UTF-16LE journal log redaction, and HTTP control endpoints (`/healthz`, `/readyz`, `/status`, `/restart`).
- **Restart-Proof Cloud Persistence & Browser-Closed Execution:** Non-secret `desk_config/primary` (`armingMode`, `tokenVersion`, `mt5RunnerUrl`, guardrails), `desk_execution_audit/primary`, and `autonomy_control/primary` persist cleanly via Service Account Bearer tokens (`ensureDeskHydrated()`), while authenticated MT5 signal polls emit a throttled heartbeat (`notifyRunnerHeartbeat()`) keeping scheduled pipelines active 24/7.

### 12.6 The Desk Account Telemetry Sidebar Card, Analytics Drawer & Member Credential Showcase
- **The Desk Telemetry Scope:** Tracks SYNDICATE's own trading account cleanly under the unified **`The Desk`** brand—never storing user brokerage credentials. Streamed live on `https://syndicate.artifactvirtual.com` (`desk_telemetry_sync` SSE, authoritative `armingMode`, balance, equity, open positions, closed deals, and active watchdog state).
- **Compact Sidebar Card (`src/components/DeskTelemetrySidebarCard.tsx`) & Analytics Drawer (`src/components/DeskTelemetryDrawer.tsx`):** Displays live Balance/Equity, Floating/Net PnL, Win Rate, Profit Factor, Expectancy, Sharpe, Sortino, Max/Current DD, Per-Asset Breakdown, Open Positions, Closed Deals, and Recent Cyanide Execution Setups.
- **Member Profile Credential Cards (`src/components/SettingsView.tsx`):** Non-operator members see bespoke metallic **SYNDICATE Membership Cards** with tier accents, copyable Credential IDs (`SYN-INC-*`, `SYN-CNS-*`, etc.), joined year, and active entitlements.

### 12.7 Inner Circle & Counsel Member MT5 Copy-Execution EA (`SyndicateCyanideMirror_MT5.mq5`)
- Implemented in `src/server/mt5MemberMirrorEaGenerator.ts` (`GET /api/bridge/cyanide/ea` and `GET /api/bridge/cyanide/signals`). Allows verified **Inner Circle** and **Counsel** members to mirror Cyanide's live setups read-only with `InpAutoExecute = false` safe default, dynamic equity-% or fixed lot sizing, multi-broker symbol auto-resolution, and automatic TP1 50% trim + SL-to-breakeven shift without accessing The Desk's credentials or telemetry.

---

## 13. Module 12
### Primary Backend MCP API Service, Connector Health & OAuth 2.1 Discovery
#### Programmatic Backend Control for Standard MCP Clients & Automated Operators

### 13.1 Model Context Protocol (`2025-06-18` / `2025-03-26`) Transports, Health Probes & OAuth 2.1 Discovery
Implemented in `src/server/mcp/mcpServer.ts` and `src/server/mcp/authAndSentinel.ts`, running natively on the Primary Backend (`https://syndicate.artifactvirtual.com/api/mcp`):
- **Industry-Standard Health Endpoints (`GET` & `HEAD`):** `/api/mcp/health`, `/api/mcp/healthz`, `/api/mcp/livez`, `/api/mcp/ready`, and `/api/mcp/readyz` return live transport capabilities, tool/resource/prompt counts, and active session readiness without requiring authentication.
- **Primary Transport (Streamable HTTP):** `POST /api/mcp`, `GET /api/mcp` (SSE server push), and `DELETE /api/mcp` (explicit session termination) with cryptographically token-bound `Mcp-Session-Id` headers.
- **Legacy SSE Compatibility Transport:** `GET /api/mcp/sse` + `POST /api/mcp/messages?sessionId=...`.
- **OAuth 2.1 + PKCE + RFC 7591 Discovery:** Implements RFC 9728 `GET /.well-known/oauth-protected-resource`, RFC 8414 `GET /.well-known/oauth-authorization-server` + `/.well-known/openid-configuration`, RFC 7591 dynamic client registration (`POST /api/mcp/oauth/register`), `/api/mcp/oauth/authorize`, and `/api/mcp/oauth/token` (`authorization_code`, `refresh_token`, `client_credentials`) for frictionless standard MCP client pairing.

### 13.2 Programmatic Tools, Live Resources & Operator Prompts
Exposes Syndicate's backend programmatically across three granular RBAC scopes (`read`, `ops`, `trade`), while hard-forbidding account/password/credential mutations:
- **Read Tools (`read` scope):** `syndicate_get_system_health`, `syndicate_get_autonomy_snapshot`, `syndicate_get_market_quotes`, `syndicate_get_mt5_desk_telemetry`, `syndicate_get_mt5_execution_state`, `syndicate_get_binance_state`, `syndicate_get_quant_lab_state`, `syndicate_get_predictions_outlook`, `syndicate_compute_prediction_sizing`, `syndicate_get_community_feed`, `syndicate_get_chart_nodes`, `syndicate_get_global_intelligence`, `syndicate_get_warehouse_status`, `syndicate_search_docs_and_kb`.
- **Operational & Quant Backtest Tools (`ops` scope):** `syndicate_set_master_autonomy`, `syndicate_update_pipeline`, `syndicate_run_pipeline`, `syndicate_trigger_autonomy_tick`, `syndicate_sync_firestore_warehouse`, `syndicate_probe_firestore`, `syndicate_sync_vercel_bridge`, `syndicate_update_vercel_keepwarm`, `syndicate_run_quant_lab_scan`, `syndicate_run_quant_lab_replay`, `syndicate_quant_run_backtest` (Cthulu v6 9-mode Ensemble & ML backtester), `syndicate_update_quant_strategy_stage`, `syndicate_publish_cyanide_post`, `syndicate_run_discord_ops`, `syndicate_restart_mt5_runner`.
- **Trading Control Tools (`trade` scope):** `syndicate_update_mt5_guardrails` (incl. `enableDailyDrawdownHalt` & `aggressiveTradingMode`), `syndicate_run_mt5_evaluation`, `syndicate_update_binance_config`, `syndicate_run_binance_cycle`, `syndicate_run_binance_protection_sweep`, `syndicate_flatten_binance_positions`, **6 Unified Asset Management tools** (`syndicate_get_asset_management_state`, `syndicate_scan_world_opportunities`, `syndicate_update_asset_mandate`, `syndicate_run_asset_mandate_cycle`, `syndicate_propose_own_token_action`, `syndicate_execute_revenue_router_sweep`), plus **9 Binance Agentic Wallet & Dust Keeper tools** (`syndicate_get_baw_state`, `syndicate_refresh_baw_balances`, `syndicate_get_baw_sndc8_keeper`, `syndicate_run_baw_sndc8_keeper`, `syndicate_get_baw_iso12_keeper`, `syndicate_run_baw_iso12_keeper`, `syndicate_baw_transfer_from_exchange`, `syndicate_baw_swap`, `syndicate_baw_unwrap_weth`) bringing the live total to **91 tools** (`36 read / 67 ops / 89 trade`).
- **9 Live `syndicate://*` Resources & 3 Operator Prompts:** Includes `syndicate://asset-management/mandate` alongside `daily_desk_sitrep`, `risk_and_drawdown_check`, and `incident_triage`.

### 13.3 Scrypt Token Management & Dual-Layer Execution Inspection
Managed via Cockpit → **MCP Hub** (`src/cockpit/components/McpHubView.tsx`) and persisted in FSI `system_warehouse/mcp_control`:
- **Cryptographic Token Auth:** Issues per-client `syn_mcp_*` credentials stored as salted `crypto.scryptSync` hashes with scoped permissions (`read`, `ops`, `trade`), per-token RPM limits, and optional expirations.
- **Deterministic Boundaries & Optional OpenRouter Sentinel:** Enforces strict immutable boundaries preventing account/password/secret modifications alongside optional toggleable Layer 2 OpenRouter inspection (`MCP_SENTINEL_OPENROUTER_API_KEY`) on mutating `ops` and `trade` calls.

---

## 14. Module 13
### FSI — Always-Synced Firestore Data Warehouse & Always-On Compute
#### Zero-Loss Community Persistence, Blaze Self-Healing Writes & `min-instances=1` Enforcement

### 14.1 12-Domain + Manifest Write-Through Warehouse & SHA-256 Deduplication
Implemented in `src/server/firestoreWarehouse.ts` and monitored live inside Cockpit → **FSI Warehouse** (`WarehouseStatusPanel.tsx`):
- Continuously synchronizes **12 operational & community domains** plus a global `manifest` into owner/server-isolated Cloud Firestore documents (`system_warehouse/{domainId}`):
  1. `community_feed` (bidirectional merge with canonical `community_posts/{postId}`)
  2. `chart_nodes` (bidirectional merge with canonical `chart_nodes/{nodeId}`)
  3. `members_registry`
  4. `role_grants`
  5. `comms_state`
  6. `payment_pipeline`
  7. `badge_registry`
  8. `knowledge_base`
  9. `mcp_control`
  10. `quant_studio`
  11. `agentic_control`
  12. `asset_management` (Unified 5-Sleeve NAV, Goal Mandate, Opportunity Radar, Profit-Recycling Waterfall & Own-Token Action Audit Ledger)
- **Quota-Efficient & Blaze-Ready Persistence:** Local mutations queue a `2.5s` debounced flush (`markWarehouseDomainDirty`) guarded by SHA-256 content-hash deduplication. Both client (`src/lib/firebase.ts`, `src/cockpit/firebaseCockpit.ts`) and server writers use brief, self-healing write cooldowns (`90s–2m`) without disabling live Firestore network listeners so Blaze-upgraded projects recover automatically without multi-hour lockouts.

### 14.2 3-Tier Compaction, Cold-Start Hydration, SIGTERM Flush & `min-instances=1` Guarantee
- **3-Tier Payload Compaction (`<820 KB` Ceiling):** Progressively compacts oldest ring-buffer entries so writes never exceed Firestore's 1 MB document limit.
- **Deterministic Cold-Start Hydration & Graceful Shutdown:** `hydrateAllWarehouseDomains()` merges Firestore state into local stores on boot via union-by-ID / newest-timestamp reconciliation, and flushes dirty domains on `SIGTERM`/`SIGINT`.
- **Always-On Compute Guard:** Keeps `min-instances=1` and unthrottled CPU enforced across `syndicate-dispatch` and `syndicate-mt5-runner`.

---

## 15. Module 14
### Cyanide Autonomous Binance Spot & USDT-M Futures Engine & Quant Studio Cthulu v6
#### Ed25519 Institutional Execution, Ensemble Backtesting & Automated Protection Sweeps

### 15.1 Ed25519 Authenticated Execution & Cthulu v6 Quant Lab Consensus
Implemented in `src/server/binanceEngine.ts`, `src/server/binanceAutonomy.ts`, `src/server/binanceAgenticWallet.ts`, and `src/server/quant/*`, controlled via Cockpit → **Binance Autonomy**, **Quant Lab** (`QuantLabView.tsx`), **Agentic Command** (`AgenticCommandView.tsx`), and MCP tools:
- **Ed25519 Cryptographic Signing:** Supports asymmetric Ed25519 private-key order signing alongside HMAC-SHA256 fallback across Spot (`api.binance.com`) and USDT-M Futures (`fapi.binance.com`).
- **Quant Lab & Cthulu v6 Ensemble Backtesting:** Evaluates multi-regime consensus strategies alongside walk-forward historical simulation (`syndicate_quant_run_backtest`) across 9 weighting modes (`equal`, `performance`, `sharpe`, `win_rate`, `profit_factor`, `adaptive`, `inverse_volatility`, `softmax`, `argmax`) and ML price predictions, routing qualifying crypto setups into Spot or USDT-M Futures (`spot` | `futures` | `auto`).

### 15.2 Automated Protection Sweeps, Kill Switch, Flatten & Agentic Wallet + Dust Keepers
- **Continuous Position Protection (`runBinanceProtectionSweep`):** Enforces hard Stop-Loss (`SL`), executes **TP1 50% partial take-profit + SL-to-breakeven shift**, closes runners at **TP2**, and ratchets **ATR-14 trailing stops** in real time.
- **Emergency Kill Switch & Flatten (`POST /api/autonomy/binance/flatten`):** Emergency control that cancels open orders, liquidates active positions safely, and disarms autonomous execution immediately.
- **Binance Agentic Wallet CLI & Dust Keepers (`src/server/binanceAgenticWallet.ts`):** Bridges Cyanide's autonomous decision engine with Binance Agentic Wallet workflows across Solana and Base (`swap`, `bridge`, `exchange transfer`, `unwrap WETH`), plus dedicated autonomous micro-flow keep-alive automation for **`$SNDC8` (Solana Dust Keeper, `baw_sndc8_keeper`)** and **`ISO12` (Base Dust Keeper, `baw_iso12_keeper`)** with RPC gas top-ups and ERC-20 approvals.

---

## 16. Module 15
### Unified Asset Management & Goal Engine (`v4.0.0`)
#### 5-Sleeve NAV Accounting, World-Data Opportunity Radar, Profit Recycling & Guardrailed Own-Token Operations

### 16.1 Unified 5-Sleeve Portfolio & Aggressive Alpha Mandate (`src/server/assetManagementEngine.ts`)
Consolidates Syndicate's multi-venue capital and protocol growth goals under a single deterministic operating mandate scheduled every 15 minutes (`asset_management_mandate` pipeline) and persisted to the 12th FSI Warehouse domain (`asset_management`):
1. **MT5 Forex & Commodities Sleeve** (`The Desk` Headless Wine MT5 Runner balance, equity, floating PnL, margin, and active watchdog positions).
2. **Binance Spot & USDT-M Futures Sleeve** (Ed25519 authenticated CEX balances, open futures exposure, and Quant Lab Cthulu v6 setups).
3. **Binance Agentic Wallet (W3W) & Isolated On-Chain Ops Sleeves** (isolated execution keys `DESK_BASE_EXECUTION_PRIVATE_KEY` / `DESK_SOLANA_EXECUTION_PRIVATE_KEY`, strictly separated from the air-gapped Sovereign Treasury EOA).
4. **Sovereign Treasury Vault (Read-Only Telemetry)** (`0x88dB…1312` EVM/BNB, `DRNG…Cwwm` Solana, BTC SegWit/Taproot — observed for NAV & reserve health, never directly signed by cloud bots).
5. **Protocol Own-Token Sleeve (`$SNDC8` & `ISO12`)** (Solana SPL `$SNDC8` liquidity/depth + Base Mainnet `ISO12`, `RevenueRouter`, and V3 AMM `WETH/ISO12` LP `#6990602` telemetry).

### 16.2 World-Data Opportunity Radar & Profit-Recycling Waterfall
- **World-Data Opportunity Radar:** Continuously ranks cross-venue opportunities across 530+ OHLCV symbols, Polymarket prediction markets, NOAA hazards, macro news wire, DexScreener/GeckoTerminal liquidity feeds, and Base Mainnet V3 AMM `WETH/ISO12` pool telemetry under an **Aggressive Alpha** fast-catalyst-rotation posture.
- **Automated Profit-Recycling Waterfall:** Routes realized Desk trading profits (MT5 + Binance) across configurable percentage splits — **Desk Compounding**, **Own-Token Buybacks (`$SNDC8` / `ISO12`)**, **Liquidity Depth (`WETH/ISO12` LP)**, and **Sovereign Treasury Reserve**.
- **Guardrailed Own-Token Operations & Hard `ISO14` Governance Lock:**
  - Supports profit-funded buybacks, LP fee harvesting/rebalancing plans, capped opportunistic spot operations on `$SNDC8` and `ISO12` (`DRY_RUN` default with per-trade USD cap, daily USD cap, max slippage bps, and liquidity floor), and permissionless Base Mainnet `RevenueRouter.distribute()` sweeps (`50%` vault / `35%` treasury / `15%` burn).
  - **Immutable Hard `ISO14` Lock:** `ISO14` (`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`) is permanently blocked from all automated trading, buyback, or market-making operations inside the engine (`ISO14` remains strictly governance-only).

### 16.3 Cockpit Asset Desk, Main App Radicals Mandate Panel & Cyanide Goal Injection
- **Cockpit `Asset Desk` (`src/cockpit/components/AssetManagementView.tsx`):** Full operator console with 5-Sleeve NAV breakdown, Goal KPI progress bars, World Opportunity Radar table, Profit-Recycling Waterfall editor, Own-Token Guardrail controls, `RevenueRouter.distribute()` trigger, and execution ledger.
- **Main App Surfaces:** Public sanitized **Asset Management Mandate Panel** inside Radicals Overview (`GET /api/web3/asset-management`) plus a compact **Mandate Pulse** inside `DeskTelemetrySidebarCard.tsx`.
- **Cyanide & Agentic Command Wiring:** `buildAgentMandateContext()` injects live Goal Engine targets, NAV, top ranked opportunities, and the hard `ISO14` lock into both Cyanide RAG (`server.ts`) and Cockpit Agentic Command (`cockpitAgentRuntime.ts`).

---

## 17. Module 16
### Deterministic Session & Time Engine, Persistent Error Ledger & Hawk Rollover/Friday Defense (`v4.7.4`)
#### Zero-Miss Time-Window Enforcement, Non-Disruptive Stop Tightening & Circuit-Breaker Resilience

- **Deterministic Session & Time Engine (`src/server/quant/sessionTimeEngine.ts`):** Classifies UTC market windows by asset class (`fx`, `metals`, `indices`, `crypto`). Operates 24/7 while deterministically blocking new entries during illiquid rollover (`20:55–22:15 UTC`), Asian dead hours for non-crypto, and weekend market closures, while applying conviction adjustments during London/NY prime overlap (`12:00–16:00 UTC`).
- **Hawk Position Manager Friday & Rollover Defense (`src/server/mt5PositionWatchdog.ts`):**
  - **Priority 0.5 Friday Defense:** Automatically flattens non-crypto positions (`FX`, `XAU`, `Indices`) approaching Friday NY close to eliminate weekend gap exposure.
  - **One-Way Rollover Tightening (`computeOneWaySessionTightenSl`):** Tightens stop-losses ahead of rollover without ever loosening an existing trailing stop (`BUY` stops only move upward; `SELL` stops only move downward).
- **Hardened Entry Quality Gates & Bounded Retries (`src/server/binanceAutonomy.ts`, `src/server/deskExecutionRoutes.ts`):** Enforces higher-timeframe (`HTF`) trend alignment, live spread ceilings, active session approval, venue circuit-breaker status, and `withBoundedRetry` exponential backoff on transient broker/exchange failures.
- **Persistent Error Ledger & Venue Circuit Breaker (`src/server/errorLedger.ts`, `src/cockpit/components/ErrorAndSessionPanel.tsx`):** Persists structured execution, stop-loss, and market-data errors to Firestore (`error_ledger`), automatically pauses a venue after repeated failures, and surfaces live session windows + one-click acknowledge/unpause controls inside **Cockpit → Hawk Control**.

---

## 18. Module 17
### SYNDROME Standalone Air-Gapped 6-Chain DeFi OS (`SYNDROME v2.4.4`)
#### Independent DeFi Operating System for the Radicals Token Ecosystem

> **Ecosystem Clarification:** **SYNDICATE** (`v4.7.4`) is the parent protocol and institutional macro/execution platform. **Radicals** refers specifically to the protocol tokens (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`). **SYNDROME** (`v2.4.4`, `/syndrome/VERSION`) is the standalone air-gapped 6-Chain DeFi OS dApp built to operate the Radicals ecosystem.

- **Air-Gapped Runtime (`syndicate-radicals` · `https://syndrome.artifactvirtual.com`):** Runs under a dedicated isolated service account with zero SYNDICATE trading, Discord, or Firebase secrets, plus verifiable Pinata IPFS hosting (`syndrome-ipfs-release.json`) and Cloudflare DNSLink / Edge Worker routing (`syndrome/edge-worker/`).
- **Standalone Documentation:** Full SYNDROME documentation lives in [`syndrome/docs/`](../syndrome/docs/README.md) and online at [`https://syndrome.artifactvirtual.com/docs/`](https://syndrome.artifactvirtual.com/docs/).

---

*For full HTTP/WebSocket/MCP route schemas, consult the [API Reference (`API.md`)](./API.md). For `v3.0.0` deployment, Wine MT5 architecture & snapshot details, see [Release Notes (`RELEASE_NOTES_v3.0.0.md`)](./RELEASE_NOTES_v3.0.0.md). For cross-module surgical workflows, see [Tips & Tricks (`TIPS_AND_TRICKS.md`)](./TIPS_AND_TRICKS.md). For step-by-step setup guides, see [Operator Guides (`GUIDES.md`)](./GUIDES.md). For chronological release history, view the [Changelog (`CHANGELOG.md`)](./CHANGELOG.md).*
