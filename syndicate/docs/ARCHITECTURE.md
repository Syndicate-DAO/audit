# System Architecture & 96D Vector Engine Specification

> **Document Classification:** Deep Engineering & Mathematical Architecture Reference  
> **Release Version:** v2026.12 (`v4.9.1`) · Syndicate Autonomous Systems  
> **Maintained By:** Artifact Virtual (`AV`)

---

## Table of Contents

1. [High-Level System Topology](#1-high-level-system-topology)
2. [Multi-Tier Market Data Ingestion & Sub-5ms Cache Pipeline](#2-multi-tier-market-data-ingestion--sub-5ms-cache-pipeline)
   - [2.1 Provider Failover Matrix](#21-provider-failover-matrix)
   - [2.2 Real-OHLCV Tactical Setups Derivation Engine](#22-real-ohlcv-tactical-setups-derivation-engine)
   - [2.3 `$SNDC8` Live Solana & Jupiter Data Pipeline](#23-syn-live-solana--jupiter-data-pipeline)
3. [Client-Side 96D Deterministic Vector Engine (`IndexedDB`)](#3-client-side-96d-deterministic-vector-engine-indexeddb)
   - [3.1 Vector Space Topology (Dimensions 0–95)](#31-vector-space-topology-dimensions-095)
   - [3.2 Haversine Geodesic Vicinity & Latent Micro-Event Synthesis](#32-haversine-geodesic-vicinity--latent-micro-event-synthesis)
   - [3.3 Multi-Hop Cross-Silo Similarity Chaining Algorithm](#33-multi-hop-cross-silo-similarity-chaining-algorithm)
4. [Cyanide AI Agent Streaming, Inline Rich Blocks & Tool Dispatch Protocol](#4-cyanide-ai-agent-streaming-inline-rich-blocks--tool-dispatch-protocol)
5. [Real-Time Desk Comms (`/ws/comms`) & Referral Attribution](#5-real-time-desk-comms-wscomms--referral-attribution)
6. [Security, Pre-Auth Risk Scoring, Three-Tier Clearance & Primary Backend Deployment](#6-security-pre-auth-risk-scoring-three-tier-clearance--primary-backend-deployment)
7. [Hybrid Vector Retrieval (HNSW + Okapi BM25 + Sublinear TF-IDF) & Vectorized Docs](#7-hybrid-vector-retrieval-hnsw--okapi-bm25--sublinear-tf-idf--vectorized-docs)
8. [Multi-Provider Payment Pipeline, Tradeable ERC-721 Badges & Handheld HUD Security](#8-multi-provider-payment-pipeline-tradeable-erc-721-badges--handheld-hud-security)
9. [Detached Primary Backend Autonomy Control Plane & Zero-Trust Cross-Deployment Bridge (`v2.6.0`–`v2.8.0`)](#9-detached-primary-backend-autonomy-control-plane--zero-trust-cross-deployment-bridge-v260v280)
10. [The Desk MT5 Execution Loop, Headless Wine Runner & Member Copy-Mirror Architecture (`v2.8.0`–`v3.1.1`)](#10-proprietary-desk-mt5-execution-loop-headless-wine-runner--247-persistence-v280v300)
11. [Primary Backend MCP API Service, Dual-Layer Security Firewall & OpenRouter Sentinel](#11-primary-backend-mcp-api-service-dual-layer-security-firewall--openrouter-sentinel)
12. [FSI — Always-Synced 12-Domain Firestore Data Warehouse & Always-On Compute Infrastructure](#12-fsi--always-synced-12-domain-firestore-data-warehouse--always-on-compute-infrastructure)
13. [Cyanide Autonomous Binance Spot & USDT-M Futures Execution Architecture](#13-cyanide-autonomous-binance-spot--usdt-m-futures-execution-architecture)
14. [Base Mainnet Radicals, Live V3 AMM Liquidity, RPC Failover & 15-Secret GCP Architecture](#14-base-mainnet-radicals-live-v3-amm-liquidity-rpc-failover--15-secret-gcp-architecture)
15. [Unified 5-Sleeve Asset Management & Goal Engine (`v4.0.0`)](#15-unified-5-sleeve-asset-management--goal-engine-v400)

---

## 1. High-Level System Topology

Syndicate operates on a hybrid **Edge-Vector + Full-Stack Express/Vite** architecture designed for sub-10ms analytical responsiveness, resilient client-side vector intelligence, and seamless Node.js / Vercel Serverless execution:

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                        SYNDICATE CLIENT RUNTIME (React 19)                   │
│                                                                              │
│  ┌────────────────────┐  ┌────────────────────────┐  ┌────────────────────┐  │
│  │  PUBLIC SPLIT-HERO │  │ DESK & WORKSPACE STUDIO│  │  FLASHPOINT GLOBE  │  │
│  │ MapLibre GL Globe  │  │ LightweightCharts +    │  │ Three.js 3D Globe  │  │
│  │ + Continuous Node  │  │ 5 Canvas Setup Cuts +  │  │ + Zoom-Scaled FX:  │  │
│  │ Auto-Cycling + HUD │  │ 6-Tab Quant Suite      │  │ Price Effects + T24│  │
│  └─────────┬──────────┘  └───────────┬────────────┘  └─────────┬──────────┘  │
│            │                         │                         │             │
│  ┌─────────┴──────────┐  ┌───────────┴────────────┐  ┌─────────┴──────────┐  │
│  │  RADICALS TERMINAL │  │    CYANIDE AI AGENT    │  │    DESK COMMS      │  │
│  │ $SNDC8 (Solana SPL)  │  │ 3D Reactive WebGL Orb +│  │ WebSocket /ws/comms│  │
│  │ + ISO12 Vault/Rout │  │ Inline ```chart /      │  │ + Google Directory │  │
│  │ + ISO14 Conviction │  │ ```signal + Typed Tool │  │ + DMs & Groups     │  │
│  └─────────┬──────────┘  └───────────┬────────────┘  └─────────┬──────────┘  │
│            │                         │                         │             │
│            ▼                         ▼                         ▼             │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │         CLIENT-SIDE 96D DETERMINISTIC VECTOR ENGINE (IndexedDB)        │  │
│  │  • 96-Float L2-Normalized Embeddings (32 Ontology + 48 Trigram +       │  │
│  │    10 Spherical Harmonics + 6 Severity/Velocity)                       │  │
│  │  • Haversine Geodesic Vicinity Scanner & Latent Micro-Event Synthesizer│  │
│  │  • Multi-Hop Cross-Silo Contagion Chaining Graph Engine                │  │
│  └───────────────────────────────────┬────────────────────────────────────┘  │
└──────────────────────────────────────┼───────────────────────────────────────┘
                                       │ REST / NDJSON / SSE / WS (/api/*, /ws/comms)
                                       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                     SYNDICATE NODE.JS / EXPRESS CORE (server.ts)             │
│                                                                              │
│  ┌────────────────────────┐  ┌────────────────────┐  ┌────────────────────┐  │
│  │ SECURITY & AUTH GATE   │  │ MARKET, V2 & AI LLM│  │ WEB3 & VIRTUAL     │  │
│  │ • Adaptive Risk + PoW  │  │ • Binance / Coinbase│ │ BROWSER ENGINE     │  │
│  │ • reCAPTCHA Enterprise │  │ • Yahoo / Stooq/ECB│  │ • Jupiter v1/v2/v3 │  │
│  │ • Resend OTP & scrypt  │  │ • Gemini 5-Key Pool│  │ • Solana/EVM/SIWE  │  │
│  │ • syn.* HMAC + RBAC    │  │ • /api/v2/* Engine │  │ • Playwright / HTTP│  │
│  └────────────────────────┘  └────────────────────┘  └────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Dual Globe, Live Orbital & Airborne Layer Architecture
- **Landing Showcase (`src/components/HeroGlobeDemo.tsx`):** Built on `maplibre-gl` with a dark opaque 3D globe projection, disabled mouse-wheel scroll hijack (`scrollZoom.disable()`), live flashpoint synchronization, SGP4 orbital satellites, 3D airborne flights, Solar Terminator shading, and interactive **96D Edge Engine** vicinity/similarity overlays paired with synchronized HUD ticker cards.
- **In-App Flashpoint Engine (`src/components/GlobalIntelligenceView.tsx` + `src/lib/orbitalSatelliteLayer.ts` + `src/lib/airborneFlightLayer.ts`):** Combines MapLibre 3D Globe / 2D Tactical Map with `satellite.js` SGP4 TLE orbit propagation (`vLat`/`vLng` 60fps interpolation), elevated 3D airborne ADS-B tracks, `T-24H` to `LIVE` kinematic scrubbing, USGS/NASA FIRMS/EONET hazard rings, Solar Terminator shading, subsea cable topology, **Node Focus Dimming**, on-demand 96D Recon Overlay, and zoom-scaled **Price Effects** cards (`FX: SMART | ALL | OFF`).

---

## 2. Multi-Tier Market Data Ingestion & Sub-5ms Cache Pipeline

### 2.1 Provider Failover Matrix

To guarantee continuous real-OHLCV market availability without single-provider rate-limit failures, `server.ts` implements an asynchronous cascading resolver backed by `marketDataCache.ts` (Dexie `IndexedDB` `syndicate_v3` on client + server-side warm memory cache):

1. **Cryptocurrency Spot & Perpetuals (`BTC`, `ETH`, `SOL`):**
   - **Tier 1:** Binance Vision Public Market Data (`https://data-api.binance.vision/api/v3/klines`)
   - **Tier 2:** Coinbase Exchange REST Candles (`https://api.exchange.coinbase.com/products/{id}/candles`)
   - **Tier 3:** Kraken OHLC Public Endpoint (`https://api.kraken.com/0/public/OHLC`)
2. **Precious Metals, Energy, Indices, FX & Semiconductors (`XAU`, `WTI`, `DXY`, `VIX`, `SPX`, `TNX`, `NVDA`, `EURUSD`, `XAG`, `USDCNY`):**
   - **Tier 1:** Yahoo Finance v8 Chart API (`GC=F`, `CL=F`, `DX-Y.NYB`, `^VIX`, `^GSPC`, `^TNX`, `NVDA`, `SI=F`)
   - **Tier 2:** Stooq Historical CSV/JSON Feeds & Gold-API Spot Resolver
   - **Tier 3:** Frankfurter European Central Bank (`ECB`) FX Basket Rates

### 2.2 Real-OHLCV Tactical Setups Derivation Engine

In `/src/components/DeskSetupsView.tsx`, when an operator inspects a Tactical Setup:
1. The client fetches real historical candles via `fetchCandlesFast(symbol, '3mo')`.
2. **Dynamic ATR(14) Volatility Scaling:**
   $$\text{ATR}_{14} = \frac{1}{14} \sum_{i=n-13}^{n} \max\left(H_i - L_i, |H_i - C_{i-1}|, |L_i - C_{i-1}|\right)$$
3. **Volume-by-Price (VBP) 10-Bin Histogram & Point of Control (`POC`):**
   - Partitions the visible price range $[P_{\min}, P_{\max}]$ into 10 uniform bins $B_0, \dots, B_9$.
   - Distributes each candle's volume $V_t$ into the bin containing its typical price $\frac{H_t + L_t + C_t}{3}$.
   - Identifies $B_{\text{POC}} = \arg\max_{k} \text{Volume}(B_k)$ to anchor institutional liquidity levels.
4. **Intrabar Cumulative Volume Delta (CVD) Proxy:**
   - Computes signed orderflow absorption across the trailing 32 real candles:
     $$\text{CVD}_k = \sum_{t=n-31}^{k} \left(\frac{C_t - O_t}{\max(H_t - L_t, 10^{-8})}\right) \cdot V_t$$

### 2.3 `$SNDC8` Live Solana & Jupiter Data Pipeline

In `src/server/web3/index.ts`, live telemetry for **`$SNDC8`** (Solana SPL Mint `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`) replaces brittle legacy Pump.fun endpoints with a resilient multi-source aggregator:
1. **Asset, Pool & Recent Swap Telemetry:** Jupiter Data API v1 (`datapi.jup.ag/v1/assets/search`, `v1/pools`, `v1/txs`) with fallback enrichment from DexScreener and GeckoTerminal.
2. **OHLCV Candlestick Series (`1D`, `1W`, `1M`, `All`):** Jupiter Data API v2 (`datapi.jup.ag/v2/charts/:mint`) paired with GeckoTerminal OHLCV fallback and cached responses.
3. **Spot Price & Supply Fallback:** Jupiter Price v3 (`lite-api.jup.ag/price/v3`) combined with direct Solana RPC (`SOLANA_RPC_URL`) `getTokenSupply` and `getAccountInfo` queries.
4. **TTL Cache & Rate-Limit Protection:** All upstream calls use server-side TTL caching plus automatic 429 cooldown tracking so burst traffic never stalls the `Syn.tsx` terminal.

---

## 3. Client-Side 96D Deterministic Vector Engine (`IndexedDB`)

Unlike conventional RAG architectures that rely exclusively on cloud vector databases with 200–600ms round-trip latency and strict table silos, Syndicate runs a deterministic **96-dimensional float vector engine** directly inside the browser (`/src/lib/vectorStore.ts`).

### 3.1 Vector Space Topology (Dimensions 0–95)

Every vector $\mathbf{v} \in \mathbb{R}^{96}$ is constructed deterministically and L2-normalized ($\|\mathbf{v}\|_2 = 1$):

| Dimension Slice | Width | Mathematical Formulation & Role |
| :--- | :--- | :--- |
| **`v[0..31]`** | 32 dims | **Semantic Domain Ontology Activations:** Weighted lexicon and category projections across 16 orthogonal strategic risk clusters (2 dimensions per cluster: primary intensity + cross-asset beta). |
| **`v[32..79]`** | 48 dims | **Signed Character N-Gram Feature Hashing:** FNV-1a 32-bit hashing of normalized 3-gram and 4-gram tokens mapped into 48 buckets with signed Rademacher projections ($\pm 1$) to preserve entity-level cosine similarity (`hormuz`, `tsmc`, `brent`, `houthi`). |
| **`v[80..89]`** | 10 dims | **Spherical Harmonic Geospatial Encoding:** Maps $(\text{lat } \phi, \text{lng } \lambda)$ onto the 3D unit sphere $(\sin\phi, \cos\phi\cos\lambda, \cos\phi\sin\lambda)$ plus higher-order harmonic basis functions so proximate geopolitical events cluster naturally in vector space. |
| **`v[90..95]`** | 6 dims | **Severity, Recency & Volatility Tensor:** Encodes threat criticality (`0.30` to `1.00`), temporal freshness decay, and commodity/equity sensitivity. |

### 3.2 Haversine Geodesic Vicinity & Latent Micro-Event Synthesis

Given a focus coordinate $(\phi_0, \lambda_0)$ and scan radius $R_{\text{scan}} \in [150, 5000]\text{ km}$:

1. **Exact Geodesic Filtering:**
   $$d(\mathbf{x}_0, \mathbf{x}_i) = 2 R_{\oplus} \arcsin\left(\sqrt{\sin^2\left(\frac{\phi_i - \phi_0}{2}\right) + \cos(\phi_0)\cos(\phi_i)\sin^2\left(\frac{\lambda_i - \lambda_0}{2}\right)}\right)$$
   where $R_{\oplus} = 6371\text{ km}$.
2. **Latent Cross-Domain Micro-Event Synthesis:**
   For every pair of distinct-category nodes $(A, B)$ within the scan perimeter where $\text{category}(A) \neq \text{category}(B)$:
   - The engine computes their joint 96D cosine affinity $\cos(\mathbf{v}_A, \mathbf{v}_B)$ and shared ontology drivers.
   - If the compound coupling exceeds threshold $\tau_{\text{latent}}$, the engine synthesizes a **Latent Edge Micro-Event** at the geodesic midpoint,
     exposing emergent multi-domain risks (such as an active naval kinetic threat overlapping a critical semiconductor shipping lane) that neither single table reports on its own.

### 3.3 Multi-Hop Cross-Silo Similarity Chaining Algorithm

To uncover non-obvious contagion paths across $K$ hops (`buildLatentSimilarityChain`):

1. **Seed Initialization:** Embeds the operator's seed query or focal node into $\mathbf{v}_{\text{seed}} \in \mathbb{R}^{96}$.
2. **Iterative Cross-Silo Transition Scoring:** At hop $h \in \{1, \dots, K\}$, given current node $u$, every unvisited candidate node $w$ is scored via:
   $$S(u \to w) = \Big(0.52 \cdot \cos(\mathbf{v}_u, \mathbf{v}_w) + 0.26 \cdot \text{OntologyOverlap}(u, w) + 0.22 \cdot e^{-d(u,w)/6500}\Big) \cdot \gamma_{\text{silo}}(u, w)$$
   where the cross-silo diversity multiplier is:
   $$\gamma_{\text{silo}}(u, w) = \begin{cases} 1.14 & \text{if } \text{category}(u) \neq \text{category}(w) \\ 0.88 & \text{if } \text{category}(u) = \text{category}(w) \end{cases}$$
3. **Contagion Index Calculation:** Aggregates hop strengths into a normalized `0–100%` Contagion Score and emits geographic polyline coordinates for 3D Globe and 2D Map rendering.

### 3.4 Relentless L1/L2 Persistence (`Dexie IndexedDB` <-> `Cloud Firestore`)

To ensure Cyanide's memory, chat transcripts, and operator preferences survive cold starts, browser reloads, and multi-device switches without sacrificing sub-5ms local vector speed, Syndicate implements a two-tier persistence topology (`src/lib/vectorStore.ts` + `src/lib/firebase.ts` + `firestore.rules`):

- **L1 Local Cache (`Dexie` v2 `IndexedDB`):** Stores 96D float vectors (`vectors`) and Cyanide chat transcripts (`cyanide_sessions`) locally for zero-latency cosine search and offline resilience.
- **L2 Cloud Persistence (`Cloud Firestore` via `firebase-applet-config.json` & `VITE_FIREBASE_DATABASE_ID`):** Initializes with `experimentalAutoDetectLongPolling: true` plus IndexedDB `persistentMultipleTabManager()`, and writes preferences/sessions offline-first via `setDoc(..., { merge: true })` so background saves queue seamlessly without pre-write offline failures. Authenticated operators automatically synchronize owner-scoped subcollections:
  - `/users/{uid}/cyanide_vectors/{vectorId}` — Deterministic sanitized vector IDs synced via batched upserts and real-time listeners with a 15-minute dedup cooldown.
  - `/users/{uid}/cyanide_sessions/{sessionId}` — Cross-device Cyanide conversation history (`AiAssistantDrawer`), hydrated immediately from Dexie L1 and merged with Firestore L2.
  - `/users/{uid}/operator_preferences/desk_state` — Active symbol, tracked symbol watchlist, bookmarks, haptic sensitivity, voice/TTS preferences, and theme.
- **Firebase Row-Level Security (`firestore.rules` + `firebase-blueprint.json`):** Enforces a root default-deny safety net (`allow read, write: if false;`), zero user-table listing (`users` `allow list: if false`), strict owner-only isolation on `/users/{uid}` and all nested subcollections (`workspace_configs`, `operator_preferences`, `cyanide_vectors`, `cyanide_sessions`, `journal_entries`), server-managed `/admins/{uid}` and `/role_grants/{uid}` clearance lookups, per-user voter mutation isolation (`isOwnVoterMutation()`) with `±1` vote and bookmark delta bounds (`isValidVoteDelta()`, `isValidBookmarkDelta()`) on `community_posts` and `chart_nodes`, immutable terminal-state locks on `governance_proposals`, and strict field/size schemas verified by ESLint (`@firebase/eslint-plugin-security-rules`).

---

## 4. Cyanide AI Agent Streaming, Inline Rich Blocks & Tool Dispatch Protocol

Cyanide (`src/server/cyanideEngine.ts` + `src/server/v2/llm.ts`) pairs Gemini 5-key rotation (`GEMINI_API_KEY`..`5`, `GEMINI_API_KEYS`) and optional OpenRouter/custom BYOK inference with deterministic action parsing:

1. **Context Grounding, Bounded BYOK Quotas & Strict Key Isolation:** Before calling `/api/ai/voice-agent`, the client assembles live market quotes, knowledge base briefs, 96D local vector hits, active symbol, and active view (`buildAgentAppContext`). On the server, `consumeAiQuota()` enforces rolling request/token budgets for both platform-funded calls and BYOK proxy requests (`AI_BYOK_USER_DAILY_REQUESTS=600`, `AI_BYOK_ANON_DAILY_REQUESTS=40`). When a client supplies a BYOK key, `strictCustomKey: true` guarantees zero silent fallback onto server-funded Gemini/OpenRouter keys, custom `byok.baseUrl` endpoints are validated via `assertSafeExternalUrl(..., { allowHttp: false })` with `redirect: 'manual'`, and server-side `PUBLISH_POST` actions require a verified authenticated session.
2. **NDJSON Streaming Response:** `POST /api/ai/voice-agent` emits newline-delimited JSON objects:
   - `trace`:
     Tool-execution telemetry badge (`read`, `write`, `exec`)
   - `token`:
     Incremental streamed reply text
   - `final`:
     Sanitized `reply` markdown plus structured `actions: CyanideAction[]`
   - `error`:
     Quota or upstream fault message
3. **Inline Rich Visual Blocks (`src/components/RichContentRenderer.tsx`):**
   - ```` ```chart ```` fenced JSON specs render interactive candlestick & indicator previews directly inside the Cyanide chat thread (`AiAssistantDrawer` and `FloatingMiniChatWindow`).
   - ```` ```signal ```` fenced JSON specs render multi-asset signal impact cards (ticker direction, conviction score, entry/stop/target levels, and catalysts) directly in chat.
4. **Minimal Navigation Policy & Action Bus (`src/utils/agentActions.ts`):**
   - Analytical prompts resolve inline via markdown, ```` ```chart ````, and ```` ```signal ```` without forcibly navigating tabs.
   - Explicit navigation or workspace execution commands dispatch typed `CyanideAction` events (`NAVIGATE`, `WORKSPACE_TAB`, `SELECT_ASSET`, `PUBLISH_POST`, `GLOBE_ACTION`, `JOURNAL_ACTION`, `SETUP_PLANNER`, `BROWSER_COPILOT`, `RECON_MAP_TOOL`), buffered safely in `agentActions.ts` if a target view mounts asynchronously.

---

## 5. Real-Time Desk Comms (`/ws/comms`) & Referral Attribution

- **Dedicated WebSocket & REST Engine (`src/server/commsEngine.ts`):**
  - Operators authenticate over `WS /ws/comms?token=<syn.*>` (or `Bearer` header) and synchronize presence (`online`, `idle`, `busy`, `offline` plus `activeSymbol` and `activeView`), typing indicators, saved contacts, 1-on-1 DMs (`POST /api/comms/dm`), and multi-member group rooms (`POST /api/comms/groups`).
  - Directory search (`GET /api/comms/members/search`) restricts discovery strictly to Google-authenticated members and blocks wildcard enumeration by requiring at least 2 local-part characters before `@`.
  - State persists atomically to `comms_store.json`.
- **Member Registry & Referral Attribution (`src/server/memberRegistry.ts`):**
  - Stores verified Google & Web3 members in `syndicate_members.json` alongside a unique 8-character referral code per member (`GET /api/referrals/me`, `POST /api/referrals/claim`, `/?ref=CODE` capture).

---

## 6. Security, Pre-Auth Risk Scoring, Three-Tier Clearance & Primary Backend Deployment

### 6.1 Identity Verification & Token Architecture (`src/server/security.ts`)
- **Signed Session Cookies & Bearer Tokens:** Issues `HMAC-SHA256` tokens formatted as `syn.<payload>.<signature>` (`SESSION_SECRET`, default 7-day TTL) and accepts raw Firebase RS256 ID tokens verified live against Google X.509 certificates.
- **Multi-Modal Sign-In Flows:**
  1. **Google OAuth & Firebase Email Link:** Verified via `POST /api/auth/google/verify`.
  2. **Email + Password + Resend 6-Digit OTP:** Uses HMAC-bound 6-digit OTPs (`RESEND_API_KEY`) verified in constant time and `crypto.scryptSync` with 16-byte random salts (`verified_users.json`).
  3. **Passwordless Web3 SIWE / Solana:** EIP-191 EVM signatures and Ed25519 Solana signatures issued against short-lived challenges (`/api/web3/auth/challenge` + `/api/web3/auth/verify`).
- **Pre-Auth Fraud Defense & reCAPTCHA Enterprise:**
  - `GET /api/auth/challenge` computes client risk (`low | medium | high`) from HTTP/TLS header coherence, client fingerprint, subnet velocity (`/24` & `/48`), and `syn_dev` trusted-device partitioned cookies, issuing a SHA-256 Proof-of-Work challenge when `medium` or HTTP `429` when `high`.
  - `POST /api/auth/recaptcha/verify` validates Google reCAPTCHA Enterprise risk scores for high-risk auth actions.
- **SSRF, Origin Allowlisting, Anti-Replay & Secret Hygiene:**
  - `SESSION_SECRET` fails closed in production (`NODE_ENV === 'production'`) and generates an ephemeral per-process 256-bit random secret in non-production environments (no static fallback).
  - `isAllowedOrigin()` restricts credentialed CORS (`hudCorsMiddleware`) and WebSocket upgrades (`/ws/comms`, `/ws/browser`) to project-scoped hostnames, exact request `Host`, `localhost`, and configured `APP_URL`/`APP_DOMAIN`, rejecting arbitrary third-party cloud subdomains (`403 Forbidden`).
  - `assertSafeExternalUrl()` enforces HTTPS, rejects credentials, blocks internal hostnames and RFC1918/loopback/metadata IPs (after DNS resolution and IPv4-mapped IPv6 unwrapping), and protects `/api/ai/voice-agent` BYOK proxies, `/api/calendar/fetch-media`, and virtual browser navigation.
  - `consumeWalletSignatureOnce()` enforces single-use SHA-256 anti-replay tracking on `/api/wallets/verify`, while `/api/feed/vote` and `/api/chart-nodes/vote` compute authoritative vote tallies strictly server-side from authenticated intent (`{ id, side }`).
  - Client background pollers (`usePoll`, `SocialLanding`, `GlobalIntelligenceView`, `WalletView`, `src/radicals/*`) pause automatically when `document.hidden` is true to prevent idle bandwidth drain, and interactive surfaces enforce keyboard navigation, `Escape` dismissal, and skip-to-content landmarks.
  - Security invariants are covered by `tests/security.test.ts` (`npm test`).

### 6.2 Server-Side Three-Tier Clearance Resolution
- **`Admin`:** Resolved **exclusively server-side** via `isAdminEmail(email, emailVerified)` against `ADMIN_EMAILS` / `SYNDICATE_ADMIN_EMAIL` (default `ali.shak@artifactvirtual.com`). Client-supplied role claims are ignored.
- **`Member`:** Authenticated Google OAuth, Firebase Email Link, or verified Email/OTP operators (`Clan Member`).
- **`Guest`:** Wallet-authenticated operators (`Solana` / `EVM`) or unauthenticated preview sessions.

### 6.3 Serverless Packaging, Root Versioning, Scheduled Cron & Discord Automation
- **Single-Source Root Versioning (`/VERSION`, `scripts/sync-version.mjs`):** Maintains the canonical SemVer tag in `/VERSION` (`3.0.0`) and propagates it across `package.json`, `package-lock.json`, `src/lib/version.ts`, `docs/index.html`, `docs/stakeholders/index.html`, `README.md`, and all 20 specification markdown headers on `predev`, `prebuild`, and `--release` cuts.
- **Unified Primary Backend Bundle (`vite.config.ts`, `server.ts`):** `vite.config.ts` compiles the React client to `dist/` and copies `/docs` directly into `dist/docs`; **`syndicate-dispatch`** (`syndicate-b`) serves both the SPA frontend, static docs, and Express `/api/*` backend behind `https://syndicate.artifactvirtual.com`.
- **Scheduled Cyanide Automation (`src/server/cyanideCron.ts`, `.github/workflows/cyanide-cron.yml`, `src/autonomy/engine.ts`):** Continuous intraday pipelines (`signals_engine`, `mt5_execution_dispatch`, `daily_trade_setup`, `cyanide_briefs`, `baw_sndc8_keeper`, `baw_iso12_keeper`) run natively on the always-on Primary Backend Autonomy Control Plane, complemented by GitHub Actions daily orchestration (`0 12 * * *` UTC) invoking `POST /api/cron/cyanide` with a timing-safe `CRON_SECRET`.
- **Push-to-Changelog, GitHub Release & Discord Bot Delivery (`src/server/changelogWebhook.ts`, `scripts/changelog-discord.mjs`, `.github/workflows/changelog-discord.yml`):** Every push to `main` (excluding bot/chore commits) synchronizes `VERSION`, `package.json`, `README.md`, `CHANGELOG.md`, `docs/CHANGELOG.md`, and docs headers, creates or updates the corresponding GitHub Release tag (`vX.Y.Z`), commits synced manifests with `[skip ci]`, and announces the release via `DISCORD_WEBHOOK_URL` or `DISCORD_BOT_TOKEN` + `DISCORD_ANNOUNCEMENTS_CHANNEL_ID`.

---

## 7. Hybrid Vector Retrieval (HNSW + Okapi BM25 + Sublinear TF-IDF) & Vectorized Docs

Both client-side memory (`src/lib/vectorStore.ts`) and server-side RAG (`src/server/v2/index.ts`, `src/server/docsCorpus.ts`) share the isomorphic hybrid engine (`src/lib/hybridSearch.ts`):

1. **Multi-Layer HNSW Approximate Nearest Neighbor Index (`HNSWIndex`):** Indexes L2-normalized 96-dimensional dense embeddings (`M=12`, `efConstruction=64`, `efSearch=48`) with deterministic layer assignment and greedy beam search for sub-millisecond semantic recall.
2. **Okapi BM25 Lexical Index (`BM25Index`):** Computes length-normalized term saturation ($k_1 = 1.5, b = 0.75$) over stemmed/normalized document tokens to preserve exact symbol, route, and protocol precision.
3. **Sublinear TF-IDF Cosine Index (`TfIdfIndex`):** Computes $(1 + \ln \text{tf}) \cdot \ln(1 + \frac{N}{\text{df}})$ cosine similarity across sparse term vectors for high-signal phrase matching.
4. **Reciprocal Rank Fusion (RRF):** Combines normalized scores and rank contributions across HNSW, BM25, and TF-IDF:
   $$\text{RRF}(d) = \sum_{m \in \{\text{HNSW}, \text{BM25}, \text{TF-IDF}\}} \frac{w_m}{k + \text{rank}_m(d)}$$
5. **Automatic Docs Vectorization & Firestore Sync:** `src/server/docsCorpus.ts` parses all documentation Markdown files (including `docs/TIPS_AND_TRICKS.md`) into heading-bounded 96D chunks (`GET /api/docs/corpus` and `GET /api/docs/search`). Authenticated clients ingest these `'doc'` vectors into Dexie L1 and synchronize them persistently into `/users/{uid}/cyanide_vectors/{vectorId}` under ESLint-verified `firestore.rules`.

---

## 8. Multi-Provider Payment Pipeline, Tradeable ERC-721 Badges & Handheld HUD Security

- **12-Rail Payment Pipeline & Canonical Multi-Chain Treasury (`src/server/paymentGateway.ts`, `src/server/treasuryConfig.ts`):**
  - Supports Global Cards & Merchants of Record (Paddle, Lemon Squeezy, Stripe, PayPal, Square), Regional Non-US Rails (SadaPay, NayaPay, Safepay), Patreon multi-tier webhooks, Multi-Coin Crypto (NOWPayments, Coinbase Commerce), and **Canonical Multi-Chain Direct Treasury** across **EVM/BNB** (`0x88dB13685836D44964Ce0595E75cA045CF931312` on Base, Ethereum, Arbitrum, Optimism, Polygon, BNB Smart Chain), **Solana** (`DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`), **Bitcoin SegWit** (`bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh`), and **Bitcoin Taproot** (`bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`).
  - Every webhook verifies provider-specific cryptographic signatures in constant time (`Stripe-Signature`, `Paddle-Signature`, `X-Signature`, `X-Square-HmacSha256-Signature`, `X-NOWPayments-Sig`, `X-Patreon-Signature`).
  - Direct crypto settlement generates persistent invoices (`GET /api/payments/invoices`), QR URIs (`src/lib/qrMatrix.ts`), downloadable HTML receipts (`src/lib/invoiceReceipt.ts`), on-chain `ERC-20 Transfer` / native ETH / SOL / BTC verification with replay protection (`consumedTxHashes`), EIP-191 recurring billing mandates, and 72-hour grace windows via `POST /api/payments/crypto/process-renewals`.
- **Unified Holographic ERC-721 + EIP-2981 Support Badges (`contracts/SyndicateSupportBadge.sol`, `src/server/supportBadges.ts`):**
  - Strictly server-verified EIP-712 typed-data mint vouchers prevent unauthorized minting and replay (`usedNonces[nonce]`).
  - Standard ERC-721 `contractURI()` and `tokenURI(tokenId)` metadata endpoints route 5% EIP-2981 royalties directly to the canonical Syndicate Treasury.
  - On-chain holders verify live `ownerOf(tokenId)` ownership via `POST /api/payments/badge/verify-holder`.
- **Multi-Platform Handheld HUD (`src/server/hudGenerator.ts`):**
  - Served live at `/hud` and exported across **Desktop (`.html`)**, **Android (`.apk` bundle)**, and **iOS (Apple `.mobileconfig` profile)** via `/api/hud/download/*` alongside operator-scoped rotatable HUD tokens (`/api/hud/token`, `/api/hud/token/rotate`) and Firestore-synced Haptic Sensitivity (`low | medium | high`).
  - Enforces strict Content-Security-Policy (no `unsafe-eval`, no external CDNs), stores Bearer session tokens strictly inside volatile JavaScript closure memory (never `localStorage`/`sessionStorage`), renders all server payloads via safe DOM `textContent` APIs (zero untrusted `innerHTML`), and uses token-only CORS without wildcard credentials.

---

## 9. Detached Primary Backend Autonomy Control Plane & Zero-Trust Cross-Deployment Bridge (`v2.6.0`–`v2.8.0`)

```text
┌────────────────────────────────────────────────────────┐
│     DETACHED COCKPIT WORKSPACE (cockpit.html)          │
│  • Strict Google OAuth (AUTONOMY_ALLOWED_EMAILS)       │
│  • 7-Stage Gantt Pipelines + mt5_execution_dispatch    │
│  • 8-Provider AI Gateway + Deterministic World Journal │
│  • MT5 Wire-Format Verifier & Audit Monitor            │
│  • Operator Firestore Mirror (chart_nodes & desk_*)    │
└───────────────────────────┬────────────────────────────┘
                            │ 1. SSRF-Safe Keep-Warm Heartbeat
                            │ 2. Signed Delta Push (HMAC-SHA256)
                            ▼
┌────────────────────────────────────────────────────────┐
│   UNIFIED ALWAYS-ON PRIMARY BACKEND (syndicate-b)      │
│  `syndicate-dispatch` -> syndicate.artifactvirtual.com │
│  • Serves Frontend SPA + Docs + Stakeholder Portal     │
│  • Serves Express API + Web3 Radicals + Cyanide Engine │
│  • Domain-Separated Key: SHA-256(secret + bridge_ctx)  │
│  • +/-120s Skew + Raw SHA-256 + Single-Use Nonce Cache │
│  • Live SSE: chart_node_upsert, quotes_sync &          │
│    desk_telemetry_sync -> Public Desk & Sidebar        │
└────────────────────────────────────────────────────────┘
```

### 9.1 Zero-Trust Envelope Signing & Replay Protection (`src/autonomy/intelligenceBridge.ts`)
1. **Domain-Separated Key Derivation:** Derives a dedicated signing key via `SHA-256(secret + "\n" + "syndicate-autonomy-bridge-v1")` from `AUTONOMY_BRIDGE_SECRET` (or `CRON_SECRET` fallback) so bridge signatures are cryptographically isolated from cookie/session HMAC keys.
2. **Envelope Headers & Constant-Time Verification:** Every delta payload transmits `X-Syndicate-Bridge-Ts` (epoch ms within `±120s`), `X-Syndicate-Bridge-Nonce` (random hex tracked in `BoundedMap(5000)` to block replays), `X-Syndicate-Bridge-Sha256` (raw request body digest), and `X-Syndicate-Bridge-Sig` verified via `crypto.timingSafeEqual`.
3. **Autonomous `ChartNode`, Cyanide & Desk Telemetry Synthesis:** When pipelines (`signals_engine`, `daily_trade_setup`, `cyanide_briefs`, `mt5_execution_dispatch`) complete cleanly, `buildAutonomyChartNodes()` produces schema-validated (`^[a-zA-Z0-9_-]+$`, compliant with `firestore.rules`) setup annotations with pivot trendlines while `deskTelemetry` + `executionAudit` deltas persist and fan out over `/api/feed/stream`.

### 9.2 Deterministic World Journal & Canonical Social/Favicon Pipeline
- **Anti-Trigram Linguistic Novelty:** `computeLexicalNovelty()` tokenizes normalized words into rolling 3-grams and compares candidate World Journal drafts against the preceding 2 entries so automated geopolitical reflections never recycle stale phrasing.
- **Canonical Meta & Favicons:** `vite.config.ts` (`injectCanonicalOriginMeta`) and `server.ts` (`resolveRequestPublicOrigin` + `applyOriginToHtmlMeta`) hydrate `og:url`, `og:image`, `twitter:image`, and `<link rel="canonical">` with absolute HTTPS origins served directly from `syndicate-dispatch` (`https://syndicate.artifactvirtual.com`).

---

## 10. Proprietary Desk MT5 Execution Loop, Headless Wine Runner & 24/7 Persistence (`v2.8.0`–`v3.0.0`)

```text
  Primary Backend (`syndicate-dispatch`: `mt5_execution_dispatch` & 30s Active Watchdog)
      │  1. OHLCV/ATR-14 + Catalyst Fusion (News/Polymarket/NOAA) -> tradeSetupEngine.ts
      │  2. Signed Correlation Portfolio + Hedge Credits (0.35x-1.35x) -> correlationPortfolio.ts
      │  3. 5-Stage Position Watchdog (BE -> TP1 Micro-Trim -> ATR Trail -> Shock Exit -> Cancel)
      ├────► Outbound HTTPS Webhook (HMAC-SHA256 X-Syndicate-Signature)
      ├────► Firestore SA Persistence (desk_config, desk_execution_audit, autonomy_control,
      │      desk_execution_setups, desk_telemetry, desk_trades)
      ├────► Native Primary Backend SSE Stream -> GET /api/desk/telemetry + SSE desk_telemetry_sync
      ▼
  Headless Wine MT5 Runner (`mt5-runner/supervisor.mjs`, Always-On Bookworm + Xvfb)
      │  • GET  /api/desk/mt5/signals?format=mt  &  GET /api/desk/mt5/commands?format=mt
      │  • Writes MQL5/Files/syndicate_signals.txt  <──► SyndicateDeskEA_v2.mq5 (v2.00)
      │  • Reads  MQL5/Files/syndicate_acks.jsonl     ──► POST /api/desk/mt5/ack & /commands/ack
      │  • Reads  MQL5/Files/syndicate_telemetry.json ──► POST /api/desk/mt5/telemetry
      │  • Auto-syncs GET /api/desk/mt5/ea-source & compiles via metaeditor64.exe
      ▼
  Server Ratio Engine (`src/server/deskTelemetryStore.ts`)
      • Computes Win Rate, Profit Factor, Expectancy, Sharpe, Sortino, Max/Current DD,
        Streaks & Per-Asset Breakdown -> Sidebar Card + Full-Height Analytics Drawer
```

### 10.1 Wire Formats, Correlation Hedging, 30s Watchdog & 24/7 Cloud Controls
1. **14-Column MT5 Pipe Record (`?format=mt` / `?format=mt5_pipe`) & Position Commands:**
   `ID|BROKER_SYMBOL|ORDER_TYPE|ENTRY|SL|TP1|TP2|RISK_PCT|TP1_CLOSE_PCT|BE_ON_TP1|EXPIRES_SEC|CONVICTION|ARMING_MODE|COMMENT`
   Supports both `MARKET` and `LIMIT` hedge legs alongside live position management commands (`GET /api/desk/mt5/commands?format=mt` -> `MODIFY_SL`, `PARTIAL_CLOSE`, `CLOSE_POSITION`, `CANCEL_ORDER`) driven by the 30-second 5-stage active watchdog (`src/server/mt5PositionWatchdog.ts`).
2. **Signed Correlation Portfolio & `0.35x–1.35x` Balance Sizing (`src/server/quant/correlationPortfolio.ts`):**
   Evaluates cross-asset pairwise correlations, awards hedge credits when opposite-direction positions reduce portfolio net heat, verifies free-margin and micro-lot affordability for smaller accounts, and scales trade risk cleanly between `0.35x` and `1.35x` (or yields to operator `enableDailyDrawdownHalt` / `aggressiveTradingMode` guardrails).
3. **Signed Webhook Schema (`syndicate.trade_setup.v2`) & Versioned Desk Tokens (`syn_mt5_<version>.<hmac>`):**
   Delivered with `X-Syndicate-Schema: syndicate.trade_setup.v2`, `X-Syndicate-Timestamp`, and `X-Syndicate-Signature: sha256=<hex>` verified via `assertSafeExternalUrl()` before dispatch, with instant token rotation (`POST /api/desk/execution/token/rotate`).
4. **Restart-Proof SA-Token Persistence & Runner-Driven Heartbeat:**
   Cold starts restore `desk_config/primary`, `desk_execution_audit/primary`, and `autonomy_control/primary` via `ensureDeskHydrated()`, while authenticated MT5 polls keep 24/7 execution sweeps active even with zero open browsers.
5. **Firestore Desk & Warehouse Collections (`firebase-blueprint.json`, `firestore.rules`):**
   - `/desk_telemetry/{docId}`, `/desk_telemetry/{docId}/equity_points/{bucketId}`, `/desk_trades/{dealId}`, and `/desk_execution_setups/{setupId}` maintain live and historical execution state natively on `syndicate-dispatch`.
6. **Inner Circle & Counsel Member Copy-Execution Isolation (`src/server/mt5MemberMirrorEaGenerator.ts`, `src/server/deskBridge.ts`):**
   - Member terminals connect read-only to `GET /api/bridge/cyanide/signals?format=mt` using rotatable `syn_desk_*` tokens (`InpAutoExecute = false` safe default) without touching The Desk's credentials or telemetry.

---

## 11. Primary Backend MCP API Service, Health Probes & OAuth 2.1 Discovery

```text
  External MCP Client / OAuth 2.1 Connector / Operator CLI
       │  1. Health Check: GET /api/mcp/health (/healthz, /livez, /readyz)
       │  2. RFC 9728 / RFC 8414 / RFC 7591 Dynamic Client Registration + PKCE
       │  3. POST /api/mcp (Streamable HTTP) or GET /api/mcp/sse + POST /api/mcp/messages
       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│            PRIMARY BACKEND MCP GATEWAY (`src/server/mcp/mcpServer.ts`)       │
│  • Hosted natively on `syndicate-dispatch` (`91` tools / `9` resources)      │
│  • Salted scrypt Token Auth (`syn_mcp_*`, timingSafeEqual) + Token-Bound     │
│    `Mcp-Session-Id` + Scope Enforcement (`read`, `ops`, `trade`)             │
├──────────────────────────────────────────────────────────────────────────────┤
│  PROGRAMMATIC CAPABILITIES & QUANT STUDIO CTHULU v6                          │
│  • Read, Ops, Quant Backtest (`syndicate_quant_run_backtest`), & Trade Tools │
│  • Optional Layer 2 OpenRouter Inspection for Mutating Ops/Trade Actions     │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 12. FSI — Always-Synced 12-Domain Firestore Data Warehouse & Always-On Compute Infrastructure

```text
  Local State Mutations (12 Domains + Manifest, incl. `asset_management`)
       │  markWarehouseDomainDirty(domainId) -> 2.5s debounce timer
       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│        FSI WAREHOUSE ENGINE (`src/server/firestoreWarehouse.ts`)             │
│  1. Compute SHA-256 Content Checksum -> Skip write if identical to last sync │
│  2. 3-Tier Payload Compaction -> Guarantee < 820 KB (< 1 MB Firestore cap)   │
│  3. Atomic SA-Token Write -> `system_warehouse/{domainId}` + `manifest`      │
│  4. Bidirectional Canonical Merge -> `community_posts/*` & `chart_nodes/*`   │
│  5. Self-Healing Write Cooldowns + SIGTERM/SIGINT Shutdown Flush             │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 12.1 Domain Isolation, Blaze Continuity & Always-On Compute
- **Firestore Rules & Blaze Continuity:** `match /system_warehouse/{domainId}` isolates operational domains (`allow read, write: if isOwnerOrAdmin();`), while client (`src/lib/firebase.ts`, `src/cockpit/firebaseCockpit.ts`) and server writers use brief `90s–2m` self-healing cooldowns without disabling Firestore network listeners so Blaze-enabled databases resume seamlessly.
- **Always-On Compute (`min-instances=1`):** Configures `syndicate-dispatch` and `syndicate-mt5-runner` with unthrottled always-on compute capacity.

---

## 13. Cyanide Autonomous Binance Spot & USDT-M Futures Execution Architecture

```text
  Quant Lab 12-Strategy Consensus (`src/server/quant/*`) + Live Binance OHLCV/Funding
       │  evaluateBinanceAutonomyCycle() (`src/server/binanceAutonomy.ts`)
       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│        CYANIDE BINANCE AUTONOMY ENGINE (`src/server/binanceEngine.ts`)       │
│  • Ed25519 Private-Key Request Signing (`BINANCE_ED25519_PRIVATE_KEY`)       │
│  • Dual-Venue Auto-Router: Spot (`api.binance.com`) & USDT-M Futures         │
│    (`fapi.binance.com`, isolated margin + leverage & notional caps)          │
│  • Hard Risk Gates: Max Notional, Daily Loss Circuit Breaker, Max Concurrent │
│    Positions, Symbol Allowlist, Conviction Floor & Cooldown Timer            │
├──────────────────────────────────────────────────────────────────────────────┤
│  AUTOMATED PROTECTION SWEEP (`runBinanceProtectionSweep`)                    │
│  • Enforces Hard SL, TP1 50% Partial Close + SL-to-Breakeven, TP2 Full Exit  │
│  • Dynamic ATR-14 Trailing Stop Ratchet + One-Click Emergency Flatten        │
│  • Agentic Wallet CLI Telemetry & Audit Bridge (`binanceAgenticWallet.ts`)   │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 14. Base Mainnet Radicals, Live V3 AMM Liquidity, RPC Failover & 15-Secret GCP Architecture

### 14.1 Unified Always-On Hosting & 15-Secret Managed Topology
SYNDICATE runs on **Dedicated Always-On Compute** (`syndicate-b`) backed by 15 managed runtime secrets:
- **`syndicate-dispatch` (`https://syndicate.artifactvirtual.com`):** Single unified Primary Backend service (`min-instances=1`, unthrottled CPU) serving the React/Vite Frontend SPA, `/docs/`, `/docs/stakeholders/`, `/assets/tokens/`, `/hud`, `/cockpit`, Express REST API, SSE/WebSocket streams, Cyanide AI, Web3 Indexer, Binance Agentic Wallet + Dust Keepers, and MCP Server.
- **`syndicate-mt5-runner`:** Dedicated 24/7 headless Linux + Wine MT5 execution runner (`v3.2.0-mt5-runner`, `LIVE` mode).
- **Managed Secret Store (`15` Managed Secrets, `12` Mounted on `syndicate-dispatch`):** Runtime credentials (`INFURA_API_KEY`, isolated hot attestor `EVM_SIGNER_PRIVATE_KEY` → `0x21B2…15fF`, `GEMINI_API_KEY`, `SUPABASE_*`, `DISCORD_*`, `GITHUB_TOKEN`, `BINANCE_*`, `OPENROUTER_API_KEY`, `RESEND_API_KEY`) are injected read-only at startup. **Sovereign Treasury keys (`0x88dB…1312`, Solana `DRNG…Cwwm`, BTC SegWit/Taproot) are strictly air-gapped from backend compute infrastructure.**

### 14.2 Multi-Provider RPC Failover (`src/server/rpcConfig.ts`)
Server-side Web3 telemetry and payment verification route through authenticated **Infura** primary endpoints (`INFURA_API_KEY` + `INFURA_API_KEY_SECRET`) with automatic fallback across 3–6 public RPC providers per chain covering **Base (`8453`)**, Base Sepolia (`84532`), Ethereum (`1`), Arbitrum (`42161`), Optimism (`10`), Polygon (`137`), BNB Smart Chain (`56`), and Solana (`mainnet-beta`).

### 14.3 Base Mainnet `8/8` Verified Radicals Contracts & Live V3 AMM 1-Sided Liquidity
- **Canonical Address Book:** [`/address.book`](../address.book) (19/19 EIP-55 checksummed EVM addresses + Solana & BTC vaults + all activation & LP tx hashes).
- **Live Protocol Stack (`chainId: 8453`, `12/12` Treasury-Wired):** `ISO12` (`0x793D…189E`), `StakingRewards` (`0x1FB4…906D`), `RevenueRouter` (`0x8D54…B8F`), `ISO14` (`0x188C…9929`), `Consensus` (`0x7Ba8…C481`), `SpendModule` (`0x06A6…8062`, 48h timelock + Guardian `0x2b44…9102` + `50,000 USDC` allowance), `RadicalPresence` (`0x4af3…811e`), and `SyndicateSupportBadge` (`0x215E…0e27`, EIP-2981 5% royalty).
- **Live V3 AMM Pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`):** `WETH / ISO12` `1.00%` fee pool initialized at tick `+156600` (`1 WETH ≈ 6,320,236 ISO12`), seeded with Treasury single-sided LP NFT **`#6990602`** (`15,000,000 ISO12` + `0 WETH`, tick range `[-887200, +156400]`).
- **Institutional Whitepapers:** Full cryptoeconomic specifications live in [`docs/whitepapers/01-individual-token-whitepapers.md`](./whitepapers/01-individual-token-whitepapers.md), [`02-protocol-flywheel-whitepaper.md`](./whitepapers/02-protocol-flywheel-whitepaper.md), and [`03-treasury-system-whitepaper.md`](./whitepapers/03-treasury-system-whitepaper.md).

---

## 15. Unified 5-Sleeve Asset Management & Goal Engine (`v4.0.0`)

```text
  World-Data Feeds (530+ OHLCV, Polymarket, NOAA, Macro Wire, DexScreener, V3 AMM LP #6990602)
       │  asset_management_mandate (15m Scheduled Pipeline) -> src/server/assetManagementEngine.ts
       ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│           SYNDICATE UNIFIED ASSET MANAGEMENT & GOAL ENGINE                   │
│  • 5-Sleeve NAV Ledger: MT5 Forex | Binance Spot/Futures | Agentic W3W |     │
│    Sovereign Treasury Vault (Read-Only) | Protocol Token Ops ($SNDC8/ISO12)  │
│  • Aggressive Alpha Fast Catalyst Rotation & Cross-Venue Opportunity Radar   │
│  • Profit-Recycling Waterfall: Compound / Protocol Buyback / LP / Reserve    │
│  • Guardrailed Own-Token Ops (DRY_RUN default, USD/slippage/liquidity caps)  │
│  • IMMUTABLE HARD LOCK: ISO14 (0x188C…9929) is strictly governance-only      │
├──────────────────────────────────────────────────────────────────────────────┤
│  DOWNSTREAM SURFACES & PERSISTENCE                                           │
│  • 12th FSI Warehouse Domain (`system_warehouse/asset_management`)           │
│  • 6 Asset Mgmt + 9 BAW Tools (`91` total) + `syndicate://asset-management/mandate` │
│  • Cyanide RAG & Cockpit Agentic Command (`buildAgentMandateContext()`)      │
│  • Cockpit Asset Desk (`AssetManagementView.tsx`) & Public Radicals/Desk UI  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### 15.1 Key Custody Separation & Execution Boundaries
- **Air-Gapped Sovereign Treasury Vault:** The canonical EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`), Solana Treasury (`DRNG…Cwwm`), and BTC vaults are strictly **read-only** inside the Asset Management Engine.
- **Isolated Execution Sleeves:** Automated on-chain actions use dedicated isolated sleeve keys (`DESK_BASE_EXECUTION_PRIVATE_KEY` / `DESK_SOLANA_EXECUTION_PRIVATE_KEY`) or Binance Agentic Wallet CLI, bounded by per-trade USD caps, daily notional ceilings, slippage limits, and `DRY_RUN` default posture.
- **Permissionless Base Revenue Sweeps:** `RevenueRouter.distribute()` on Base Mainnet (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`) is permissionless and splits USDC `50%` Staking Vault / `50%` Treasury and ISO12 `50%` Treasury / `50%` Burn without touching sovereign vault keys.

---

## 16. Hybrid Global Edge, Multi-Region Cloud Run Topology & Air-Gapped SYNDROME (`v4.8.1` / `SYNDROME v2.4.8`)

```text
  GLOBAL EDGE (syndicate.artifactvirtual.com)        ADMIN DISPATCH (syndicate-dispatch-*.run.app, asia-east1)
       │  Cloudflare Worker `syndicate-proxy`             │  Host-aware routing + Google OAuth allowlist
       │  (Static Assets + zero secrets)                  ▼
       ├─ /api/* & /.well-known/* ────────────────► [ Operator Cockpit (cockpit.html) & Authoritative API ]
       ├─ /radicals-api/* ─────────► [ syndicate-radicals-us (us-central1, scale-to-zero) ]
       ▼                                                  │  MT5_RUNNER_URL + MT5_RUNNER_SECRET (5s sync)
  [ Global SPA: /, /cockpit, /hud ]                       ▼
  /docs/ · /docs/stakeholders/ · /address.book      [ syndicate-mt5-runner (asia-east1, Wine + Xvfb) ]
                                                    SyndicateDeskEA_v2.mq5 · Local MQL5/Files Bridge

  AIR-GAPPED DEFI OS (SYNDROME v2.4.8)
       ├─ Primary App: https://syndrome.artifactvirtual.com (Cloud Run `syndicate-radicals`, asia-east1)
       ├─ US Mirror:   https://syndicate-radicals-us-91872922075.us-central1.run.app (scale-to-zero)
       ├─ IPFS Edge:   https://syndrome-ipfs.artifactvirtual.com (Worker `syndrome-ipfs-edge`, 1st-level SSL)
       └─ Pinata/Filebase: `_dnslink.syndrome.artifactvirtual.com` TXT -> v2.4.7 CIDv1 (FRA1+NYC1 + Filebase)
```

### 16.1 Deterministic Session & Time Engine + Persistent Error Ledger
- **`src/server/quant/sessionTimeEngine.ts`:** Evaluates UTC session state (`PRIME`, `ACTIVE`, `LOW_LIQUIDITY`, `ROLLOVER`, `FRIDAY_CLOSE`, `WEEKEND_CLOSED`) across `fx`, `metals`, `indices`, and `crypto` to gate new entries without disrupting active trailing stops.
- **`src/server/mt5PositionWatchdog.ts`:** Executes **Priority 0.5** Friday flatten for non-crypto positions and monotonic one-way rollover stop tightening (`computeOneWaySessionTightenSl`) directly inside the Position Manager loop so trailing stops are never loosened.
- **`src/server/errorLedger.ts`:** Persists failure events (`order`, `stop_loss`, `data`, `bridge`, `auth`) with bounded exponential retry (`withBoundedRetry`) and per-venue automatic circuit-breaker pausing when repeated failures exceed threshold, managed via `GET /api/desk/health/ledger`, `POST /api/desk/health/ledger/acknowledge`, and **Cockpit → Hawk Control → `ErrorAndSessionPanel`**.

### 16.2 Independent SYNDROME Architecture & Dual-Versioning
- **Strict Code & Secret Air-Gap:** Verified by `syndrome/tests/syndromeBoundaries.test.ts` — zero TypeScript imports from `src/`, zero CSS imports outside `syndrome/main.tsx`, and an isolated GCP service account (`syndrome-radicals-sa`).
- **Dual Version Authority:** SYNDICATE tracks `/VERSION` (`v4.8.1`) while SYNDROME tracks `/syndrome/VERSION` (`v2.4.8`; active pinned IPFS release `v2.4.7`), synchronized together by `scripts/sync-version.mjs` and independently bumped/tagged (`vX.Y.Z` vs `syndrome-vX.Y.Z`) by `.github/workflows/changelog-discord.yml`.
- **Full SYNDROME Docs:** See [`syndrome/docs/ARCHITECTURE.md`](../syndrome/docs/ARCHITECTURE.md) or [`https://syndrome.artifactvirtual.com/docs/`](https://syndrome.artifactvirtual.com/docs/).
