# SYNDICATE & SYNDROME — Platform Master Booklet

> **Document Class:** Exhaustive Technical Specification & Operational State Reference  
> **Parent Platform:** `SYNDICATE v4.8.1` (`/VERSION`, `package.json`, GitHub `Latest` tag `v4.8.1`)  
> **Sub-App (Air-Gapped DeFi OS):** `SYNDROME v2.4.8` (`/syndrome/VERSION`, non-latest tag `syndrome-v2.4.8`)  
> **Active Pinned IPFS Bundle:** `SYNDROME v2.4.7` (`bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`)  
> **Authoritative Repository:** `https://github.com/amuzetnom03/s` (private, `main` @ `b05154f`)  
> **Last Verified End-to-End:** `2026-12-24` (Base Mainnet block `74553255`, live edge/DNSLink DoH probes, GitHub Releases API)  
> **Taxonomy:** **SYNDICATE** = parent protocol & institutional platform · **SYNDROME** = standalone air-gapped 6-chain DeFi OS dApp · **Radicals** = 5-asset token ecosystem (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`)

---

## Table of Contents

1. [System State Executive Spec (`v4.0.0` → `v4.8.1` / `SYNDROME v2.4.8`)](#1-system-state-executive-spec-v400--v481--syndrome-v248)
2. [Global Edge, Multi-Region Cloud Run & Deployment Topology](#2-global-edge-multi-region-cloud-run--deployment-topology)
3. [Interplanetary / IPFS, DNSLink & Censorship-Resistant Distribution](#3-interplanetary--ipfs-dnslink--censorship-resistant-distribution)
4. [SYNDICATE Core Platform Modules (`01`–`14`)](#4-syndicate-core-platform-modules-0114)
5. [SYNDROME Air-Gapped 6-Chain DeFi OS (`v2.4.8`)](#5-syndrome-air-gapped-6-chain-defi-os-v248)
6. [Canonical Multi-Chain Address Book & Verified On-Chain Ledger](#6-canonical-multi-chain-address-book--verified-on-chain-ledger)
7. [Complete URLs, API Surfaces, MCP & OAuth Endpoints Directory](#7-complete-urls-api-surfaces-mcp--oauth-endpoints-directory)
8. [CI/CD, Dual-Product Release Automation & Backups](#8-cicd-dual-product-release-automation--backups)
9. [Security Posture, Hardening & Audit Verification Matrix](#9-security-posture-hardening--audit-verification-matrix)
10. [Technology Stack, Repository Layout & Test Suites](#10-technology-stack-repository-layout--test-suites)
11. [Known Open Blockers, Remediation & Operator Runbook](#11-known-open-blockers-remediation--operator-runbook)
12. [Quick Verification Command Reference](#12-quick-verification-command-reference)

---

## 1. System State Executive Spec (`v4.0.0` → `v4.8.1` / `SYNDROME v2.4.8`)

### 1.1 Current Authoritative State

| Component | Version / Revision | Authority / Location | Status |
| :--- | :--- | :--- | :--- |
| **SYNDICATE Platform** | `v4.8.1` | `/VERSION`, `package.json`, `src/lib/version.ts`, GitHub tag `v4.8.1` (`Latest`) | Live |
| **SYNDROME DeFi OS** | `v2.4.8` | `/syndrome/VERSION`, `syndrome/version.ts`, GitHub tag `syndrome-v2.4.8` (`--latest=false`) | Live |
| **SYNDROME IPFS Pin** | `v2.4.7` (`651c3ac`) | `/syndrome-ipfs-release.json`, `_dnslink.syndrome.artifactvirtual.com` TXT | Live (Pinata 5/5 + Filebase `200`) |
| **GitHub `main` HEAD** | `b05154f` | `amuzetnom03/s` (private) | Dual-release CI fixed |
| **Snapshot Backup Release** | `backup-2026-12-24` | `25,070,749` B, 849 files, SHA-256 `1b2450c094e96835e9ea6badf70a21788a1b9ff58b8ef62b076816db7a20bfd5` | Uploaded (no LFS) |
| **Cloudflare Edge (`syndicate-proxy`)** | `3ee9266f-1792-45b7-a6ef-87e3a664c9f0` | `https://syndicate.artifactvirtual.com` | Live (`HTTP 200`) |
| **Cloudflare IPFS Edge (`syndrome-ipfs-edge`)** | Active route | `https://syndrome-ipfs.artifactvirtual.com` | Live (`HTTP 200`) |
| **US Web Mirror (`syndicate-web-us`)** | `00002-fgv` (`512Mi`) | `us-central1`, scale-to-zero, zero trading/admin secrets | Live (`HTTP 200`) |
| **US Radicals Mirror (`syndicate-radicals-us`)** | Active | `us-central1`, scale-to-zero, backs `/radicals-api/*` | Live (`HTTP 200`) |
| **Core Backend (`syndicate-dispatch`)** | Always-on (`min=1`) | `asia-east1` (`syndicate-b`), holds trading/admin secrets | Live (`HTTP 200`) |
| **Core SYNDROME (`syndicate-radicals`)** | Active | `asia-east1` (`syndicate-b`), `https://syndrome.artifactvirtual.com` | Live (`HTTP 200`, `0.069s`) |
| **MT5 Execution Runner (`syndicate-mt5-runner`)** | Always-on (`min=1`, `max=1`) | `asia-east1` (`syndicate-b`), WineHQ + `Xvfb` + `SyndicateDeskEA_v2.mq5` | Live (private Bearer auth) |
| **On-Chain State** | Block `74553255` | Base Mainnet (`8453`), `8/8` contracts, `12/12` activation txs, `3/3` LP txs | Verified |

### 1.2 Chronological Release Delta (`v4.0.0` → `v4.8.1` & `SYNDROME v2.0.0` → `v2.4.8`)

| Date | SYNDICATE | SYNDROME | Technical Changes |
| :--- | :--- | :--- | :--- |
| `2026-12-19` | `v4.0.0` | `v1.x` (embedded) | Unified 5-sleeve Asset Management & Goal Engine (`MT5`, `Binance Spot/Futures`, `BAW`, read-only Treasury, own-token ops with hard `ISO14` lock); Cockpit Asset Desk; 12-domain FSI Firestore Warehouse; 91-tool / 9-resource MCP `2025-06-18`; Base Mainnet Radicals suite (`8/8` Etherscan V2 verified) + V3 LP NFT `#6990602`; canonical `/address.book`; 3 institutional whitepapers. |
| `2026-12-20` | `v4.1.0` | `v2.0.0` | Extracted Radicals dApp from `src/radicals/` into air-gapped `/syndrome/` package under **SYNDROME** dApp brand (keeping SYNDICATE as parent protocol and Radicals as token family). Added browser-local **Cyanide WebGPU / WebLLM AI** (`syndrome/cyanide/`) with `$RAD SBT` gating and 3D `SyndromeOrb`. |
| `2026-12-20` | — | `v2.1.0` | Live `ISO12` / `$SNDC8` OHLCV feed (`radicalsMarketFeed.ts`), `Iso12MarketChart.tsx`, Base `SwapRouter02` direct quotes (`useIso12V3Swap`), V3 concentrated LP hooks (`useIso12V3Liquidity`), mandatory `simulateContract()` preflight. |
| `2026-12-20` | — | `v2.2.0` | Decentralized RPC failover settings (`directRpcReads.ts`, `decentralizedConfig.ts`, `DecentralizedSettingsModal.tsx`) enabling direct IPFS gateway execution. |
| `2026-12-20` | — | `v2.3.0` | Standalone `radicalsApiV1.ts`, `radicalsV2Routes.ts`, and `syndromeMcp.ts` (`/api/mcp`, `/api/mcp/sse`, EIP-191 SIWE + on-chain `$RAD SBT` reverse-auth) on isolated `syndicate-radicals` Cloud Run service. |
| `2026-12-21` | `v4.2.0` | — | Binance Agentic Wallet (`baw`) diagnostics and gas rescue tools. |
| `2026-12-21` | `v4.3.0` | — | `ISO12` OHLCV cache and swap quote aggregator endpoint. |
| `2026-12-21` | `v4.4.0` | `v2.4.0` | Memory optimizations; full 19-file tactical DeFi OS UI suite + air-gap boundary enforcement (`syndromeBoundaries.test.ts`, `syndromeV3Overhaul.test.ts`). |
| `2026-12-21` | `v4.5.0` | `v2.4.1` | Added `.github/workflows/syndrome-ipfs-release.yml`, `scripts/publish-syndrome-ipfs.mjs`, `/syndrome-ipfs-release.json`, relative `./` bundle builds. |
| `2026-12-22` | `v4.6.0` | `v2.4.2` | API and build updates for Radicals distribution; hardened `syndrome/edge-worker/worker.ts` with 60s Cloudflare DoH DNSLink caching, multi-gateway failover, and Cloud Run fail-open fallback. |
| `2026-12-22` | `v4.7.0` | — | Integrated full suite of UI components and updated release metadata. |
| `2026-12-22` | `v4.7.1`–`v4.7.3` | — | Upgraded IPFS workflow to Node 22 + live Pinata CID sync into `address.book`; added autostash rebase; guarded Cloudflare Worker deploy inside bash env check. |
| `2026-12-22` | `v4.7.4` | `v2.4.3` | Replaced dead `pay.walletconnect.com` 404s with non-custodial **EIP-681** EVM URIs/QR, **Solana Pay** URIs/QR, direct wagmi execution, and **Onramper** fiat on-ramp (0.03% fee routing). |
| `2026-12-22` | `v4.8.0` | — | Asset management state, chart nodes, and cockpit configuration updates. |
| `2026-12-23` | `v4.8.1` | `v2.4.4` | Independent SemVer split (`/VERSION` vs `/syndrome/VERSION`); dual-product CI automation; standalone `/syndrome/docs/` portal & interactive docs viewer served on both Express and `syndrome-ipfs-edge`. |
| `2026-12-23` | — | `v2.4.5`–`v2.4.8` | README updates and live IPFS publish (`v2.4.7`, `bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`, git `651c3ac`); `syndrome/docs/CHANGELOG.md` later reordered newest-first. |
| `2026-12-24` | Post-`v4.8.1` Ops | Post-`v2.4.8` Ops | Global Cloudflare Workers cutover (`syndicate-proxy` + `syndrome-ipfs-edge`); `_dnslink` TXT live; `syndicate-radicals-us` + hardened `syndicate-web-us` (`00002-fgv`) live; `ws` upgraded to `8.23.4`; dotfile/traversal guards + security headers deployed; `address.book` verified end-to-end on Base block `74553255`; 7 wrong Base contract addresses corrected across docs (`6` in `README.md`, `1` in `docs/ARCHITECTURE.md`); `backup-2026-12-24` release uploaded; `v4.8.1` restored as GitHub `Latest`; dual-release CI & EOF regex fixed (`76ce5fe`, `b05154f`). |

---

## 2. Global Edge, Multi-Region Cloud Run & Deployment Topology

### 2.1 Production Routing Architecture

```text
                           [ GLOBAL CLIENTS / BOTS / MCP / WALLETS ]
                                               │
                 ┌─────────────────────────────┴─────────────────────────────┐
                 ▼                                                           ▼
   syndicate.artifactvirtual.com                              syndrome-ipfs.artifactvirtual.com
   Cloudflare Worker: syndicate-proxy                         Cloudflare Worker: syndrome-ipfs-edge
   (ver 3ee9266f-1792-45b7-a6ef-87e3a664c9f0)                 (1st-level subdomain = free Universal SSL)
   • Static Assets (html_handling="none")                     • 60s DoH DNSLink cache:
   • Zero server secrets                                        _dnslink.syndrome.artifactvirtual.com
   • checkBlockedPath() (403/400) + HSTS/XFO/PP               • Gateways: Pinata -> Filebase -> w3s.link
   • Rollback: set CNAME proxied=false                        • Fail-open to Cloud Run asia-east1
      │                  │                  │                                │
      │ /, /cockpit,     │ /api/*,          │ /radicals-api/*                │ /ipfs/<CIDv1>
      │ /hud, /docs/*,   │ /.well-known/*   │                                ▼
      │ /address.book    │                  ▼                     [ IPFS: Pinata FRA1+NYC1 (5/5) ]
      ▼                  ▼        syndicate-radicals-us           [       ipfs.filebase.io (200) ]
  [ Worker Assets ]  syndicate-   (us-central1, scale-to-zero,
                     dispatch     zero trading/admin secrets)
                     (asia-east1,
                      min=1,
                      authoritative
                      API/Cockpit/
                      MCP/Secrets)
                          │ MT5_RUNNER_URL + MT5_RUNNER_SECRET (5s sync)
                          ▼
                     syndicate-mt5-runner (asia-east1, min=1, max=1)
                     WineHQ + Xvfb + SyndicateDeskEA_v2.mq5

   UNTOUCHED PRIMARY SYNDROME ORIGIN:
   syndrome.artifactvirtual.com (CNAME ghs.googlehosted.com, proxied=false)
     └─► syndicate-radicals (asia-east1, isolated SA: syndrome-radicals-sa)

   HARDENED ZERO-SECRET US FRONTEND MIRROR:
   syndicate-web-us (us-central1, rev 00002-fgv, 512Mi, scale-to-zero)
```

### 2.2 Infrastructure & Cloud Run Service Matrix

- **GCP Project:** `syndicate-b` (Project Number `91872922075`)
- **Firestore Database ID:** `ai-studio-remixsyndicateal-9515e429-8f22-4350-8b77-110ac6ea4f6c`
- **Firebase Auth Domain / Storage:** `syndicate-b.firebaseapp.com` / `syndicate-b.firebasestorage.app`
- **Google OAuth Client ID:** `91872922075-f3t716s8squt118p1rg6535kbrpfu07b.apps.googleusercontent.com`
- **Runtime Service Account (Core):** `91872922075-compute@developer.gserviceaccount.com`
- **Runtime Service Account (SYNDROME):** `syndrome-radicals-sa` (isolated, zero SYNDICATE secrets)
- **Cloud Scheduler:** `syndicate-autonomy-tick` (`us-central1`, cron `*/15 * * * *`)
- **Secret Manager:** `26` managed secrets in `syndicate-b` (`25/25` active synced; Treasury keys strictly air-gapped off all servers and edge hosts)
- **Deprecated Hosting:** Vercel is deprecated in favor of Cloudflare Workers + Google Cloud Run.

| Service / Worker | Region / Layer | Scaling / Memory | Secrets Posture | Primary Role |
| :--- | :--- | :--- | :--- | :--- |
| `syndicate-proxy` | Cloudflare Workers (Global) | Edge (Static Assets) | **Zero** server secrets | Fronts `syndicate.artifactvirtual.com`, serves SPA (`/`, `/cockpit`, `/hud`), proxies `/api/*` + `/.well-known/*` → `asia-east1`, `/radicals-api/*` → `us-central1` |
| `syndrome-ipfs-edge` | Cloudflare Workers (Global) | Edge | **Zero** server secrets | Fronts `syndrome-ipfs.artifactvirtual.com`, DoH DNSLink resolver + multi-gateway IPFS proxy + Cloud Run fail-open |
| `syndicate-dispatch` | Cloud Run `asia-east1` | Always-on (`min=1`, no CPU throttle) | Authoritative (trading, admin, OAuth, MCP) | Express API, Cockpit (`cockpit.html`), Cyanide AI, Binance/MT5 control, 91-tool MCP, 12-domain FSI Warehouse |
| `syndicate-mt5-runner` | Cloud Run `asia-east1` | Always-on (`min=1`, `max=1`) | Private Bearer auth (`MT5_RUNNER_SECRET`) | Headless Linux + WineHQ + `Xvfb` MetaTrader 5 terminal running `SyndicateDeskEA_v2.mq5` |
| `syndicate-radicals` | Cloud Run `asia-east1` | Standard | Isolated SA (`syndrome-radicals-sa`) | Primary `syndrome.artifactvirtual.com` origin (air-gapped SYNDROME SPA + v1/v2 API + `$RAD SBT` MCP) |
| `syndicate-radicals-us` | Cloud Run `us-central1` | Scale-to-zero | **Zero** trading/admin secrets | Public US mirror backing `syndicate.artifactvirtual.com/radicals-api/*` |
| `syndicate-web-us` | Cloud Run `us-central1` | Scale-to-zero, `512Mi` (`rev 00002-fgv`) | **Zero** trading/admin secrets | Hardened US frontend proxy mirror (`/_edge/health`, security headers, dotfile/traversal guards) |

### 2.3 Cloudflare DNS & Instant Rollback

- **Zone:** `artifactvirtual.com`
- **`syndicate.artifactvirtual.com`:** `CNAME ghs.googlehosted.com` (`proxied: true`) — **Instant 1-click rollback:** toggle `proxied: false` in Cloudflare DNS to drop straight back to Cloud Run `asia-east1`.
- **`syndrome-ipfs.artifactvirtual.com`:** `AAAA 100::` (`proxied: true`) — 1st-level subdomain covered by free Cloudflare Universal SSL.
- **`syndrome.artifactvirtual.com`:** `CNAME ghs.googlehosted.com` (`proxied: false`) — untouched primary Cloud Run `asia-east1` origin.
- **`_dnslink.syndrome.artifactvirtual.com`:** `TXT "dnslink=/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe"`.

### 2.4 Worker Routing Configs (`wrangler.toml`)

- **`us-edge/cloudflare-worker/wrangler.toml` (`syndicate-proxy`):** `compatibility_date = "2026-12-01"`, `directory = "../../dist"`, `run_worker_first = true`, `html_handling = "none"`, `not_found_handling = "none"` (eliminates `/cockpit` and `/hud` `307` redirect loops; worker explicitly maps `/` → `/index.html`, `/cockpit` → `/cockpit.html`, `/hud` → `/hud.html`).
- **`syndrome/edge-worker/wrangler.toml` (`syndrome-ipfs-edge`):** `compatibility_date = "2026-12-01"`, `DNSLINK_HOST = "_dnslink.syndrome.artifactvirtual.com"`, `FALLBACK_IPFS_CID = "bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe"`, `IPFS_GATEWAYS = "https://gateway.pinata.cloud,https://ipfs.filebase.io,https://w3s.link"`.

### 2.5 Live Verified HTTP Health Matrix (`2026-12-24`)

| Endpoint | HTTP | Verification Note |
| :--- | :--- | :--- |
| `https://syndicate.artifactvirtual.com/` | `200` | Global Worker static SPA |
| `https://syndicate.artifactvirtual.com/cockpit` | `200` | Global Worker mapped to `/cockpit.html` (no `307` loop) |
| `https://syndicate.artifactvirtual.com/hud` | `200` | Global Worker mapped to `/hud.html` (no `307` loop) |
| `https://syndicate.artifactvirtual.com/_edge/health` | `200` | Edge health probe |
| `https://syndicate.artifactvirtual.com/api/health` | `200` | Proxied to `asia-east1` `syndicate-dispatch` |
| `https://syndicate.artifactvirtual.com/radicals-api/health` | `200` | Proxied to `us-central1` `syndicate-radicals-us` |
| `https://syndicate.artifactvirtual.com/api/autonomy/state` | `401` | Protected route enforced |
| `https://syndicate.artifactvirtual.com/api/binance/status` | `401` | Protected route enforced |
| `https://syndicate.artifactvirtual.com/.env` | `403` | Dotfile guard enforced |
| `https://syndicate.artifactvirtual.com/..%2f..%2fetc/passwd` | `400` | Path traversal guard enforced |
| `https://syndrome-ipfs.artifactvirtual.com/` | `200` | IPFS edge Worker serving content-addressed bundle |
| `https://syndrome.artifactvirtual.com/` | `200` | Primary Cloud Run `asia-east1` (`0.069s` warm) |
| `https://syndicate-web-us-91872922075.us-central1.run.app/_edge/health` | `200` | Hardened US mirror (`rev 00002-fgv`) |

---

## 3. Interplanetary / IPFS, DNSLink & Censorship-Resistant Distribution

SYNDROME (`syndrome/`) is operational as a content-addressed, backend-optional **InterPlanetary File System (IPFS)** application:

### 3.1 Live Verifiable Release Manifest (`/syndrome-ipfs-release.json`)

| Field | Value |
| :--- | :--- |
| **App / Version** | `SYNDROME v2.4.7` (git `651c3ac`) |
| **Built At** | `2026-12-23T09:37:05.386Z` |
| **Bundle Layout** | Relative `basePath: "./"` (works under any `/ipfs/<CID>/` path prefix) |
| **Payload Size** | `118` files / `18,060,729` B (`18,072,196` B incl. DAG overhead on Pinata) |
| **Bundle SHA-256** | `b79e5e955166f4854be57be06a371609e9627f97610fd7ae78d258c5f6733cd9` |
| **IPFS CID (v1)** | `bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` |
| **IPFS URI** | `ipfs://bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` |
| **ENS Contenthash** | `ipfs://bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` |
| **DNSLink TXT (DoH verified)** | `_dnslink.syndrome.artifactvirtual.com` → `dnslink=/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` |

### 3.2 Gateway & Redundancy Status

| Gateway / Host | Role | Status / Notes |
| :--- | :--- | :--- |
| `https://syndrome-ipfs.artifactvirtual.com/` | Cloudflare Edge DNSLink Worker | **Live `HTTP 200`**, 60s DoH DNSLink cache, 1st-level Universal SSL, Cloud Run fail-open |
| `https://ipfs.filebase.io/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe/` | Filebase IPFS Gateway | **Live `HTTP 200`** (verified via curl) |
| `https://gateway.pinata.cloud/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe/` | Pinata Dedicated/Public Gateway | Pinata API & `5/5` pins healthy (`FRA1`+`NYC1`); curl may get Cloudflare `403` bot challenge |
| `https://bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe.ipfs.dweb.link/` | Subdomain Gateway | Valid; public gateways may rate-limit automated probes (`429`/`301`) |
| `https://ipfs.io/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe/` | Public IPFS.io Gateway | Valid; public gateways may rate-limit automated probes |

### 3.3 Zero-Backend Execution Model & Garbage-Collection Posture

- **Direct On-Chain Execution:** `syndrome/protocol/directRpcReads.ts` + `decentralizedConfig.ts` + `DecentralizedSettingsModal.tsx` allow browsers loaded directly from an immutable IPFS CID to read Base Mainnet/multi-chain state and execute wallet-signed transactions with user-configurable RPC failover and zero backend dependency.
- **Browser-Local AI:** Cyanide WebGPU/WebLLM runs inference client-side inside the user's browser with zero server LLM calls required when `$RAD SBT` gated.
- **Pinning & GC Reality:** Pinata currently holds `5/5` historical Syndrome releases (~18 MB each, replicated `FRA1`+`NYC1`). However, **on push `69bc505`**, Pinata rejected a 6th upload with `HTTP 403: {"error":{"reason":"FORBIDDEN","details":"Account blocked due to plan usage limit"}}`. Plan: unpin stale versions (`v2.4.4`–`v2.4.6`) or upgrade Pinata, and add Filebase/Storacha secondary pinning so garbage collection is eliminated across independent providers.

---

## 4. SYNDICATE Core Platform Modules (`01`–`14`)

| # | Module | Key Files | Technical Capabilities |
| :--- | :--- | :--- | :--- |
| **01** | **Public Gate & Split-Hero** | `src/components/SocialLanding.tsx`, `HeroGlobeDemo.tsx` | Live MapLibre 3D globe (flashpoints, satellites, 3D flights, Solar Terminator, 96D overlays), scrolling ticker marquee, 3-card Radicals showcase, multi-provider Auth gate. |
| **02** | **Desk** | `src/App.tsx`, `DashboardChart.tsx`, `DeskSetupsView.tsx`, `DeskTelemetrySidebarCard.tsx`, `SyndicateCommsPanel.tsx` | `lightweight-charts` candlestick terminal, live SSE `Feed`, 5 OHLCV **Setups** blueprints, **The Desk** MT5 + Asset Management Mandate Pulse card, WebSocket **Comms** (`/ws/comms`). |
| **03** | **Flashpoint** | `GlobalIntelligenceView.tsx`, `orbitalSatelliteLayer.ts`, `airborneFlightLayer.ts` | 3D/2D globe: chokepoints, silicon corridors, conflicts, USGS/NASA FIRMS/EONET hazards, SGP4 orbital satellites, 3D ADS-B flights, T-24h playback, Solar Terminator, subsea cables, `FX: SMART/ALL/OFF`, 96D Agent Recon. |
| **04** | **Workspace** | `WorkspaceView.tsx`, `PineStudio.tsx`, `MarkdownJournalSuite.tsx`, `MacroCalendarView.tsx` | 6-tab studio: Dual Chart Comparator, Git-backed Markdown Journal (`branch`/`commit`/`rollback`), Macro Calendar, Portfolio Monte-Carlo (`P90–P10`), AI Macro Matrix, Pine Script v5 Studio. |
| **05** | **Ledger** | `WalletView.tsx`, `MultiplayerBrowserModal.tsx`, `playwrightEngine.ts` | Non-custodial EVM + Solana wallet inspector, God-Eye whale stream, on-chain explorer, SSRF-hardened Playwright/HTTP virtual browser extraction. |
| **06** | **Radicals & SYNDROME Portal** | `syndrome/*`, `SyndicateRadicalsPortal.tsx` | Links parent platform to the air-gapped **SYNDROME** 6-Chain DeFi OS (`v2.4.8`) and live **Radicals** token suite (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`). |
| **07** | **Cyanide AI** | `AiAssistantDrawer.tsx`, `FloatingMiniChatWindow.tsx`, `cyanideEngine.ts` | Voice + text desk agent, Three.js audio-reactive Orb, hybrid **HNSW + BM25 + TF-IDF** RAG over docs/intel, live Goal Engine mandate injection, inline ```` ```chart ```` & ```` ```signal ```` cards, BYOK. |
| **08** | **Support, Billing & Badges** | `SupportView.tsx`, `MultiProviderCheckoutModal.tsx`, `SubscriptionBadgeStudio.tsx`, `paymentGateway.ts`, `SyndicateSupportBadge.sol` | 12 global/regional (SadaPay, NayaPay, Safepay)/Patreon/multi-chain rails with QR invoices & HTML receipts, `$2/mo` API Pass, Counsel/Inner Circle MT4/MT5/TV bridge, Base ERC-721 + EIP-2981 Support Badges (5% royalty → Treasury). |
| **09** | **Handheld HUD** | `hudGenerator.ts`, `HudDownloadModal.tsx` (`/hud`, `/api/hud/download`) | Token-only console deployable to PC/Mac (`.html`), Android (`.apk`), iOS (`.mobileconfig`); strict CSP, memory-only Bearer auth, haptic sync, Market Tape, Alerts, docs search, Cyanide NDJSON streaming. |
| **10** | **Autonomy Cockpit & Agentic Command** | `cockpit.html`, `src/cockpit/*`, `src/autonomy/*`, `cockpitAgentRuntime.ts` | Detached admin console (`AUTONOMY_ALLOWED_EMAILS` Google OAuth + single-use SSE), Agentic Command + 5 Asset Management tools, 7-stage Gantt pipelines (`asset_management_mandate`, `mt5_execution_dispatch`), Dual-Bot Discord AutoMod, 8-provider AI Gateway, Deterministic World Journal, `ErrorAndSessionPanel`. |
| **11** | **The Desk MT5 Execution & 30s Watchdog** | `tradeSetupEngine.ts`, `mt5PositionWatchdog.ts`, `correlationPortfolio.ts`, `sessionTimeEngine.ts`, `errorLedger.ts`, `mt5-runner/*` | `syndicate.trade_setup.v2` setups, **30s 5-stage active position watchdog** (breakeven, partial harvest, ATR Chandelier, regime flip, time-decay), UTC session gating (`PRIME`/`ACTIVE`/`LOW_LIQUIDITY`/`ROLLOVER`/`FRIDAY_CLOSE`/`WEEKEND_CLOSED`), Priority 0.5 Friday flatten & monotonic rollover SL tightening, correlation hedging (`0.35x–1.35x`), DD-Halt & Aggressive Mode, persistent Error Ledger + venue circuit breakers, headless Wine `SyndicateDeskEA_v2.mq5`, Member Mirror EA. |
| **12** | **Primary Backend MCP Server** | `src/server/mcp/mcpServer.ts`, `authAndSentinel.ts`, `McpHubView.tsx` | MCP `2025-06-18` / `2025-03-26` via Streamable HTTP (`/api/mcp`), legacy SSE (`/api/mcp/sse`), health probes (`/api/mcp/health`, `/healthz`, `/livez`, `/readyz`), OAuth 2.1 + PKCE + RFC 7591 dynamic client registration. **91 live tools** (`36 read / 67 ops / 89 trade`), **9 `syndicate://*` resources** (incl. `syndicate://asset-management/mandate`), **3 operator prompts**. |
| **13** | **FSI 12-Domain Firestore Warehouse** | `firestoreWarehouse.ts`, `firestore.rules`, `WarehouseStatusPanel.tsx` | 12 domains + manifest (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`): 2.5s debounced write-through, SHA-256 dedup, `<820 KB` compaction, cold-start hydration, graceful `SIGTERM` flush. |
| **14** | **Binance Autonomy, Quant Lab Cthulu v6 & Unified Asset Management (`v4.0.0`)** | `binanceEngine.ts`, `binanceAutonomy.ts`, `binanceAgenticWallet.ts`, `src/server/quant/*`, `assetManagementEngine.ts`, `AssetManagementView.tsx` | Ed25519 Spot & USDT-M Futures autonomy, Cthulu v6 12+ strategy consensus (9 weighting modes, walk-forward replay, ML prediction, News/Polymarket/NOAA catalyst fusion), kill switch/flatten, BAW Solana `$SNDC8` & Base `ISO12` Ultra-Dust Keepers. **5-Sleeve NAV & Goal Engine** (`MT5`, `Binance`, `BAW`, read-only Treasury, own-token ops), Aggressive Alpha radar (530+ OHLCV), Profit-Recycling Waterfall, `DRY_RUN` default caps, permissionless `RevenueRouter.distribute()` sweeps, and **immutable hard `ISO14` Governance Lock**. |

---

## 5. SYNDROME Air-Gapped 6-Chain DeFi OS (`v2.4.8`)

### 5.1 Isolation Guarantees

- Zero TypeScript imports from `src/` (enforced by `syndrome/tests/syndromeBoundaries.test.ts` + `syndromeV3Overhaul.test.ts`).
- Single-import CSS theme isolation inside `syndrome/main.tsx`.
- Isolated GCP service account (`syndrome-radicals-sa`) with zero SYNDICATE trading/admin secrets.
- Independent SemVer (`/syndrome/VERSION` = `2.4.8`) + independent standalone docs portal (`/syndrome/docs/`, served live on both Cloud Run and `syndrome-ipfs-edge`).
- Standalone APIs: `syndrome/server/radicalsApiV1.ts`, `radicalsV2Routes.ts`, `radicalsMarketFeed.ts`, and `syndromeMcp.ts` (`/api/mcp`, `/api/mcp/sse`, EIP-191 SIWE + on-chain `$RAD SBT` reverse-auth for `syn_rad_mcp_*` keys).

### 5.2 Complete 19-Suite UI Architecture (`syndrome/ui/`)

| Suite / Component | Area | Capabilities |
| :--- | :--- | :--- |
| `Overview.tsx` | Home / Pulse | 5-asset Radicals telemetry (`ISO12`, `ISO14`, `$RAD SBT`, `$SNDC8`, `SYNBADGE`), TVL/pool metrics, flywheel pulse |
| `Iso12MarketChart.tsx` | Market Chart | Live OHLCV candlestick & liquidity chart (`ISO12` Base V3, `$SNDC8` Solana DLMM) |
| `SwapAggregatorSuite.tsx` | Swap & Bridge | 6-chain quote aggregator (`/api/radicals/v2/aggregator/quote`), Base `SwapRouter02` direct `ISO12`, Solana Jupiter |
| `PoolsRewardsSuite.tsx` | Pools & Yield | Base V3 LP mint/increase/collect (`useIso12V3Liquidity`), `ISO12` USDC staking (`useIso12Vault`), Solana DLMM browser |
| `FlashFlywheelSuite.tsx` | Flash & Flywheel | ERC-3156 `RadicalsFlashVault` (9 bps) simulation (`/api/radicals/v2/flash/simulate`) + `RevenueRouter` attribution |
| `TokenStudioSuite.tsx` | Token Studio | Deterministic multi-chain ERC-20 deployment estimator (`/api/radicals/v2/studio/estimate`) + `simulateContract()` wizard |
| `BuyCryptoSuite.tsx` | Buy / On-Ramp | Non-custodial **EIP-681**, **Solana Pay**, WalletConnect, and **Onramper** fiat on-ramp (0.03% fee routing) |
| `Consensus.tsx` | Governance (`ISO14`) | Carbon-14 conviction voting (`1.0x → 4.0x`), proposals, `SpendModule` 48h timelock queue |
| `Presence.tsx` | Identity (`$RAD SBT`) | Event-gated Soulbound presence badge + EIP-712 voucher claims (`/api/radicals/v1/presence/sign`) |
| `TreasurySuite.tsx` | Treasury | Read-only 4-chain Autonomous Treasury, LP NFT `#6990602`, role-isolation view |
| `ValueSuite.tsx` | Value & Flywheel | 6-stage real-yield flywheel, revenue inflows, `RevenueRouter` splits, burn telemetry |
| `PortfolioConsole.tsx` | Portfolio | Cross-chain EVM + Solana balances & sparklines (`/api/radicals/v1/portfolio/sparklines`) |
| `AgenticMcpSuite.tsx` | Agentic MCP | `$RAD SBT` wallet challenge/verify for scoped `syn_rad_mcp_*` agent keys |
| Shell & Primitives | `RadicalsApp.tsx`, `TacticalHud.tsx`, `LiveIcons.tsx`, `RadGlassPass.tsx`, `DecentralizedSettingsModal.tsx`, `RadicalsIntroOverlay.tsx`, `RadicalsMotionAtoms.tsx` | Navigation HUD, chain RPC override, IPFS gateway/CID inspector, cache reset, motion atoms |

---

## 6. Canonical Multi-Chain Address Book & Verified On-Chain Ledger

> **Source:** `/address.book` — Verified end-to-end on **2026-12-24** at **Base Mainnet block `74553255`**.  
> **Audit Summary:** `23/23` EIP-55 EVM checksums OK · `15/15` Base txs confirmed `success` · `7` Solana addresses · `2` BTC addresses · `0` secret leaks · `0` duplicate keys.

### 6.1 Autonomous Multi-Chain Treasury Wallets (Zero Multisig — Single Autonomous EOA)

| Key | Address | State / Notes |
| :--- | :--- | :--- |
| `TREASURY_EVM_BASE_ETH_BNB` | `0x88dB13685836D44964Ce0595E75cA045CF931312` | Base/ETH/BNB/ARB/OP/POL; owns 5 Ownable contracts + `RevenueRouter.treasury` + `SpendModule.treasury` + `SupportBadge` 5% royalty + LP NFT `#6990602`; holds **`85,000,000` liquid `ISO12`** (`+15,000,000` in V3 LP) + **`1,000,000` `ISO14`** |
| `TREASURY_SOLANA` | `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm` | Valid Base58 (44 chars); canonical Solana treasury (currently unfunded) |
| `TREASURY_BTC_SEGWIT` | `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh` | Valid Bech32 P2WPKH (42 chars); 0 txs / 0 sats |
| `TREASURY_BTC_TAPROOT` | `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m` | Valid Bech32m P2TR (62 chars); 0 txs / 0 sats |

### 6.2 Linked Operational Wallets & Signed Attestors (Strict Role Separation)

| Key | Address | On-Chain Verified Role (`block 74553255`) |
| :--- | :--- | :--- |
| `GUARDIAN_SPEND_VETO` | `0x2b446CcB4c758c01C7D04a16E43758551F629102` | Live `SpendModule.guardian()` (emergency veto only, zero spend); **23B EIP-7702 delegated smart EOA** (`0xef01007702cb554e6bfb442cb743a7df23154544a7176c`) |
| `ORGANIZER_PRESENCE_EVENTS` / `BINANCE_AGENTIC_WALLET_EVM` | `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0` | Live `RadicalPresence.isOrganizer() = true`, `isAttestor() = false`; BAW MPC EVM (Base/ETH/BSC/ARB/POL) |
| `DEPLOYER_AND_HOT_SIGNER` / `PRESENCE_ATTESTOR_EIP712` / `SUPPORT_BADGE_VOUCHER_SIGNER` | `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` | Contract creator; live `RadicalPresence.isAttestor() = true`; live `SupportBadge.voucherSigner()` (zero treasury authority) |
| `SOLANA_NON_TREASURY_OPS` | `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm` | Valid Base58 (44 chars); Solana operational fees / liquidity / bot signer (`syndicate-sol-signer-private-key`) |
| `BINANCE_AGENTIC_WALLET_SOL` | `CHhkhYii8e7jChoUrwvw5w6c8qYb54MsfCBcZ1pbM3qj` | Valid Base58 (44 chars); BAW MPC Solana (`CT_501`), **live funded (`30,914,047` lamports)** |

**Verified Role-Isolation Assertions (`block 74553255`):**
- `RadicalPresence.isAttestor(0x21B2...15fF) = true`
- `RadicalPresence.isAttestor(0xDD3D...bCC0) = false`
- `RadicalPresence.isAttestor(0x88dB...1312) = false`
- `RadicalPresence.isOrganizer(0xDD3D...bCC0) = true`

### 6.3 Base Mainnet (`8453`) Smart Contracts (`8/8` Etherscan V2 Verified)

| Contract | Address | Bytecode & On-Chain Spec |
| :--- | :--- | :--- |
| `ISO12_TOKEN` | `0x793De540a2559940BC702D3D43D7C82c80cb189E` | `1,960` B, fixed `100,000,000` supply, 18 dec (`85M` Treasury + `15M` V3 LP) |
| `STAKING_REWARDS_VAULT` | `0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D` | `9,411` B, `owner = Treasury`, `isDistributor(Router) = true` |
| `REVENUE_ROUTER` | `0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F` | `4,101` B, `owner/treasury = Treasury`; **USDC `50/50` Vault/Treasury · ISO12 `50/50` Treasury/Burn** |
| `ISO14_TOKEN` | `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` | `1,960` B, fixed `1,000,000` supply, 18 dec (100% Treasury; **hard governance-only lock**) |
| `CONSENSUS_GOVERNANCE` | `0x7Ba82e759064D14156f8C86A273F2e109A64C481` | `11,793` B, `owner = Treasury`, `executor = SpendModule` |
| `SPEND_MODULE` | `0x06A67B91F7c0df9AfBD023773947886C2EB68062` | `6,064` B, `treasury = Treasury`, `guardian = 0x2b44...9102`, `delay = 172800s` (48h), USDC allowance `50,000` |
| `RADICAL_PRESENCE_SBT` | `0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e` | `10,987` B, ERC-721 soulbound, `owner = Treasury`, attestor `0x21B2...15fF`, organizer `0xDD3D...bCC0` |
| `SYNDICATE_SUPPORT_BADGE` | `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27` | `7,151` B, ERC-721 + EIP-2981, `owner = Treasury`, `voucherSigner = 0x21B2...15fF`, `royaltyInfo(0,10000) = (Treasury, 500)` (5%), `totalSupply = 0` |

### 6.4 Base Mainnet Canonical Tokens & Uniswap V3 Liquidity

| Key | Value | Notes |
| :--- | :--- | :--- |
| `BASE_USDC` | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` | Circle native USDC (`6` dec, `1,852` B) |
| `BASE_WETH` | `0x4200000000000000000000000000000000000006` | Canonical WETH (`18` dec, `2,041` B) |
| `ISO12_PRIMARY_LP_POOL` | `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` | V3 `WETH/ISO12` `1.00%` (`fee=10000`, `tickSpacing=200`, `22,142` B, `tick=156351`, `liq=6026681056698766047288`, `unlocked=true`) |
| `ISO12_PRIMARY_LP_NFT_CONTRACT` | `0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1` | NonfungiblePositionManager (`24,384` B) |
| `ISO12_PRIMARY_LP_NFT_ID` | `6990602` | `ownerOf(6990602) = Treasury EOA` (`15,000,000` `ISO12`) |
| `V3_AMM_FACTORY_BASE` | `0x33128a8fC17869897dcE68Ed026d694621f6FDfD` | `24,535` B |
| `V3_AMM_QUOTER_V2_BASE` | `0x3d4e44Eb1374240CE5F1B871ab261CD16335B76a` | `8,273` B |
| `V3_AMM_SWAP_ROUTER02_BASE` | `0x2626664c2603336E57B271c5C0b26F421741e481` | `24,497` B |
| `ISO12_DEPRECATED_AERO_POOL` | `0x0EC83bd85fb37d62f4e09862B3884258eb8f42F7` | Deprecated 45B minimal proxy (NFT `#8957061` withdrawn) |

### 6.5 Solana Mainnet-Beta Mints

| Key | Mint | Notes |
| :--- | :--- | :--- |
| `SNDC8_SOLANA_MINT` | `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` | Primary active `$SNDC8` SPL (`TokenkegQfe...`) |
| `SYN_LEGACY_MINT` | `9GtLngn7p4CT27xH8ygEKQ1XAnp341PKjvkpk8T6pump` | Legacy `$SYN` Token-2022 (`TokenzQdBNb...`) |
| `SOLANA_WSOL_MINT` | `So11111111111111111111111111111111111111112` | Wrapped SOL |
| `SOLANA_USDC_MINT` | `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v` | Native Solana USDC |

### 6.6 Verified Base Mainnet Activation & LP Ledger (`15/15` Confirmed `success`)

| ID | Transaction Hash | Block |
| :--- | :--- | :--- |
| `TX_01_VAULT_ADD_USDC` | `0x1c268677e0d650d50d25c993a0d8d8af14b1152fc725ac6832497213d3d496a2` | `72490124` |
| `TX_02_VAULT_SET_DISTRIBUTOR` | `0x9f58c7ef20072bbfe0bda64ea78cd9266206aa7e1c4e39b8786a745dbb561e6c` | `72490131` |
| `TX_03_ROUTER_CONFIG_USDC` | `0x4c20ce9489211c5f3d5e53cdfb66869a9d5df3378aa1865195d31c335aeb0440` | `72490139` |
| `TX_04_ROUTER_CONFIG_ISO12` | `0x2dbf68e70d6069197f763c2ac0382af930e28c2bd1eaa9cc31e9c41454cd5221` | `72490146` |
| `TX_05_CONSENSUS_SET_EXECUTOR` | `0x2c224e6337671d7e1645aa47f754c2b0d41e0b088791b32fe865ce17a1c24fe7` | `72490151` |
| `TX_06_SPEND_SET_GUARDIAN` | `0x5d14581c8b83144c7ab74450d267ae737f16e6d18906e708d8afe555018c8e62` | `72490159` |
| `TX_07_SPEND_CAP_USDC` | `0xc3e3f35f18fc1523d9c558f3bdc99d6d2534b899d5df4814baba52ba2a63fdd4` | `72490166` |
| `TX_08_SPEND_CAP_ETH` | `0xc41e8d9f5158eca6708b903cf3a350a8cc89d70f84e0b8be8decf6806164ac18` | `72490171` |
| `TX_09_USDC_APPROVE_SPEND` | `0x38b08a6b4471ad5ca99813f84a15324fd25559777e134529687a5d6a9117beb3` | `72490176` |
| `TX_10_PRESENCE_SET_ATTESTOR` | `0xd51e31f6380a885d2a9a9c637a47b40331b25e95ca181140bb953880b896709a` | `72490183` |
| `TX_11_PRESENCE_SET_ORGANIZER` | `0x1223c0be2786270f0bdf2e0bc85d3fab7ac115b1635e7f9a61f237f85f7bff0d` | `72490188` |
| `TX_12_BADGE_ACCEPT_OWNERSHIP` | `0xb91b248e985dae2e9fdd6a0f045f22397abfc3167834e555b438b18f9bc9f51a` | `72490196` |
| `ISO12_LP_CREATE_TX` | `0x43109bbb5a1253b7ca7e827da7271fb6436877895e862c25abdcab2496ab3376` | `72515030` |
| `ISO12_LP_MINT_TX` | `0x7b153bd957eb3d85e5f4a00eeb0fbe049042cfd379174746463c6a0ec9669532` | `72515036` |
| `ISO12_LP_IGNITION_SWAP_TX` | `0xf01148b6b6ac64eb666d76a9be5ff59c23f2f2a0dc263cd762cc62a08da32eb5` | `72560752` |

---

## 7. Complete URLs, API Surfaces, MCP & OAuth Endpoints Directory

### 7.1 Public Surfaces & Documentation
- **SYNDICATE Edge:** `https://syndicate.artifactvirtual.com`
- **Cockpit:** `https://syndicate.artifactvirtual.com/cockpit`
- **Handheld HUD:** `https://syndicate.artifactvirtual.com/hud`
- **Docs Portal:** `https://syndicate.artifactvirtual.com/docs/`
- **Printable Master Booklet:** `https://syndicate.artifactvirtual.com/docs/booklet.html`
- **Stakeholder Data Room:** `https://syndicate.artifactvirtual.com/docs/stakeholders/`
- **Canonical Address Book:** `https://syndicate.artifactvirtual.com/address.book`
- **SYNDROME Primary (`asia-east1`):** `https://syndrome.artifactvirtual.com`
- **SYNDROME IPFS Edge Worker:** `https://syndrome-ipfs.artifactvirtual.com`
- **SYNDROME Docs (Origin / IPFS):** `https://syndrome.artifactvirtual.com/docs/` · `https://syndrome-ipfs.artifactvirtual.com/docs/`
- **Token Logos (all `HTTP 200`):** `https://syndicate.artifactvirtual.com/assets/tokens/{iso12,iso12-32,iso14,iso14-32}.png`
- **Social:** `https://x.com/synd1ct` · `https://discord.gg/bpv5QVTw7h`

### 7.2 Workers, Cloud Run Direct & AI Studio Previews
- **Workers.dev:** `https://syndicate-proxy.ali-shakil.workers.dev` · `https://syndrome-ipfs-edge.ali-shakil.workers.dev`
- **Dispatch (`asia-east1`):** `https://syndicate-dispatch-kb2wvxgj5q-de.a.run.app` (`https://syndicate-dispatch-91872922075.asia-east1.run.app`)
- **Radicals (`asia-east1`):** `https://syndicate-radicals-kb2wvxgj5q-de.a.run.app` (`https://syndicate-radicals-91872922075.asia-east1.run.app`)
- **MT5 Runner (`asia-east1`):** `https://syndicate-mt5-runner-kb2wvxgj5q-de.a.run.app` (`https://syndicate-mt5-runner-91872922075.asia-east1.run.app`)
- **Radicals US (`us-central1`):** `https://syndicate-radicals-us-91872922075.us-central1.run.app` (`https://syndicate-radicals-us-kb2wvxgj5q-uc.a.run.app`)
- **Web US (`us-central1`):** `https://syndicate-web-us-91872922075.us-central1.run.app` (`https://syndicate-web-us-kb2wvxgj5q-uc.a.run.app`)
- **AI Studio Previews:** `https://ais-dev-sl6lk7vzwr57utu5ntsfhm-582338205334.asia-east1.run.app` · `https://ais-pre-sl6lk7vzwr57utu5ntsfhm-582338205334.asia-east1.run.app`

### 7.3 MCP, OAuth Discovery & Core API Namespaces
- **OAuth 2.1 Discovery:** `https://syndicate.artifactvirtual.com/.well-known/oauth-authorization-server`
- **SYNDICATE MCP (`91` tools, `9` resources, `3` prompts):** `https://syndicate.artifactvirtual.com/api/mcp` (`/api/mcp/sse`, `/api/mcp/health`, `/healthz`, `/livez`, `/readyz`) — Bearer/OAuth 2.1 gated (`401` unauth)
- **SYNDROME MCP (`$RAD SBT`):** `https://syndrome.artifactvirtual.com/api/mcp` · `https://syndrome-ipfs.artifactvirtual.com/api/mcp` · `https://syndicate-radicals-us-91872922075.us-central1.run.app/api/mcp`
- **Core REST/WS Groups:** `/api/health`, `/api/docs/*`, `/api/comms` & `/ws/comms`, `/api/v2/*`, `/api/web3/*`, `/api/browser/*`, `/api/changelog/*`, `/api/cron/*`, `/api/hud/*`, `/api/autonomy/*`, `/api/binance/*`, `/api/desk/*` (incl. `/api/desk/health/ledger`), `/api/radicals/v1/*`, `/api/radicals/v2/*`

---

## 8. CI/CD, Dual-Product Release Automation & Backups

### 8.1 GitHub Workflows (`.github/workflows/`)

| Workflow | Trigger | Behavior |
| :--- | :--- | :--- |
| **`changelog-discord.yml`** | Push to `main` (non-bot, non-`[skip ci]`, non-`chore(release):`) + `workflow_dispatch` | Evaluates **both** products independently (fixed in `76ce5fe` + `b05154f`): `SYNDICATE` tracks full monorepo (`--include-all`), syncs manifests via `scripts/sync-version.mjs`, publishes **second** with `--latest`. If `syndrome/` or `contracts/` changed (or manual `syndrome/VERSION` / `syndrome/docs/CHANGELOG.md`), `SYNDROME` bumps independently and publishes **first** with `--latest=false`. Backtick-aware EOF regex extracts full release notes (`(?![\s\S])`). Optional Discord announcement + Cloud Run deploy job. |
| **`syndrome-ipfs-release.yml`** | Scoped `paths:` (`syndrome/**`, `contracts/**`, publish/dnslink scripts; excludes `syndrome/docs/**`, `syndrome/**/*.md`, `syndrome/version.ts`) + tag `syndrome-v*` | Builds `./` relative bundle, pins to Pinata, syncs `_dnslink` TXT + Worker fallback, commits CID to `address.book` + `syndrome-ipfs-release.json` with `[skip ci]`, uploads artifacts, and creates/clobbers `syndrome-v*` release with **`--latest=false`**. |
| **`ci.yml`** | Push/PR | Install, `version:check`, `tsc --noEmit`, ESLint `firestore.rules`, build/tests. *(See Section 11 blocker #2.)* |
| **`cyanide-cron.yml`** | Scheduled | Daily Cyanide agentic orchestrator cycle. |
| **`android-apk.yml` / `ios-ipa.yml`** | Manual / mobile builds | Mobile packaging workflows. *(Note from audit: `android/app` is not currently present in repo.)* |

### 8.2 Manual Dispatch Inputs (`changelog-discord.yml`)
- `version`: override SYNDICATE SemVer
- `create_release`: create/update `vX.Y.Z` as `Latest` (default `true`)
- `syndrome_version`: optional SYNDROME SemVer
- `release_syndrome`: create/update `syndrome-vX.Y.Z` as non-latest (default `false`)
- `dry_run`: preview notes/Discord payload without committing or posting
- `deploy_cloudrun`: trigger `syndicate-dispatch` & `syndicate-mt5-runner` deploy

### 8.3 Repository Backups & Archive Status
- **GitHub Release `backup-2026-12-24` (`--latest=false`):** `syndicate-full-snapshot-2026-12-24.zip` (`25,070,749` B, 849 files, SHA-256 `1b2450c094e96835e9ea6badf70a21788a1b9ff58b8ef62b076816db7a20bfd5`) + `.SHA256SUMS.txt` (`105` B). Strictly excludes `.env*`, `Temp.txt`, `*.pem`, `*.key`, `*.secret`, `node_modules`, `dist`, `dist-hud`, `.aistudio`, `backup`.
- **In-Repo Historical Archive:** `prototype/grok-workspace-11.zip` (`2,326,852` B).
- **Removed in `69bc505` (Recoverable):** `backup/syndicate-full-system-snapshot-2026-12-18.zip` (`13.6 MB`) and `backup/syndicate-mt5-gen2-container-2026-12-18.zip` (`54 KB`) were removed from `main` by `69bc505` (`chore: update dependencies and build artifacts`) — recoverable anytime from git commit **`c796bde`**.
- **Lost on Container Restart:** Ephemeral gitignored `backup/local-stack/` vault and `2026-12-23` zips were wiped on restart; re-run local offline backup scripts to regenerate encrypted Firestore/Secret Manager exports.

---

## 9. Security Posture, Hardening & Audit Verification Matrix

| Control | Implementation | Verification |
| :--- | :--- | :--- |
| **Dependency Remediation** | Direct `ws` upgraded to `8.23.4` (high-severity memory-exhaustion advisory) | Transitive WalletConnect `ws@7.5.14` still tracked |
| **Edge & Mirror Path Guards** | `checkBlockedPath()` in `syndicate-proxy`, `syndrome-ipfs-edge`, and `us-edge/server-web-us.mjs` | `/.env` → `403`, `/..%2f..%2fetc/passwd` → `400` / `403` |
| **Security Headers** | `Strict-Transport-Security`, `X-Frame-Options: DENY` (HTML), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` | Verified live on Workers & `syndicate-web-us` |
| **Auth Enforcement** | Google OAuth allowlist (`AUTONOMY_ALLOWED_EMAILS`), Bearer/OAuth 2.1 MCP, HMAC `syn.*` / `syn_mt5_*` / `syn_desk_*` / scrypt `syn_mcp_*`, SIWE/Solana anti-replay | `401` verified on `/api/autonomy/state`, `/api/binance/status`, MT5, MCP |
| **Secret Isolation** | `26` managed secrets in GCP Secret Manager (`syndicate-b`); **zero** secrets on Workers, US mirrors, or GitHub; Treasury EOA air-gapped | Verified in `wrangler.toml`, Cloud Run configs, and secret scan of `c796bde` / `backup-2026-12-24` |
| **On-Chain Role Isolation** | Single Treasury EOA; separate EIP-712 attestor/voucher signer; separate BAW/Organizer MPC; EIP-7702 veto-only Guardian (48h timelock); hard `ISO14` trade lock | Verified live on Base block `74553255` |
| **Docs & Address Integrity** | Corrected `6` wrong Base contract addresses in `README.md` + `1` in `docs/ARCHITECTURE.md` (`0x8D54B480...` → `0x8D543fc0...`, split wording `50/50`); fixed stale CIDs in `worker.ts` & `DEPLOYMENT_AND_IPFS.md` | `ZERO_CORRUPTED_ADDRS_FOUND`, `address.book` `0` secret leaks |
| **Firestore Security** | `firestore.rules` owner/admin RBAC + ESLint rule validation | Validated in CI & repo |

---

## 10. Technology Stack, Repository Layout & Test Suites

### 10.1 Core Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS v4 + `v2.css`, Lucide, Motion, `lightweight-charts`, `maplibre-gl`, `three`, `dexie` (IndexedDB `syndicate_v3` & 96D `vectorStore`), `marked` + `dompurify`.
- **Search / Vector:** Isomorphic hybrid **HNSW (96D) + Okapi BM25 + Sublinear TF-IDF** with RRF (`src/lib/hybridSearch.ts`), L1 Dexie + L2 Firestore.
- **Backend / MCP:** Node.js 20–22, Express (`server.ts`), `ws@8.23.4`, MCP `2025-06-18`/`2025-03-26`, `@google/genai`, `playwright-core`, 530+ OHLCV universe.
- **Web3:** Hardhat + Foundry, `wagmi` + `viem` + `ethers`, Infura + public RPC failover, Base V3 AMM (`SwapRouter02`, `QuoterV2`, `NonfungiblePositionManager`), Solana SPL / Jupiter / DexScreener / GeckoTerminal.
- **Edge / Cloud / Auth:** Cloudflare Workers (Static Assets + DoH DNSLink), Google Cloud Run (`asia-east1` + `us-central1`), Secret Manager, Firebase Auth + Firestore, Cloud Scheduler, Resend OTP, reCAPTCHA Enterprise.

### 10.2 Key Directory Map
```text
VERSION                     # Canonical SYNDICATE SemVer (4.8.1)
address.book                # Canonical multi-chain ledger (verified block 74553255)
syndrome-ipfs-release.json  # Active pinned IPFS release manifest (v2.4.7)
server.ts                   # Core Express server, APIs, WS, AI streaming, MCP
cockpit.html / index.html   # Detached Cockpit & public app entry points
contracts/                  # 8/8 Etherscan V2 verified Base Mainnet Solidity contracts
src/                        # React SPA, autonomy/, cockpit/, lib/, server/
syndrome/                   # Air-gapped SYNDROME DeFi OS (VERSION 2.4.8, ui/, cyanide/, protocol/, server/, edge-worker/, docs/)
us-edge/                    # syndicate-proxy Worker & syndicate-web-us hardened mirror
local-deploy/               # Local stack docs & .env.*.example templates
mt5-runner/                 # Headless WineHQ + Xvfb MT5 runner container
scripts/                    # sync-version, changelog-discord, publish-syndrome-ipfs, sync-cloudflare-dnslink, deploy & backup scripts
docs/                       # Interactive /docs/ portal, FEATURES, ARCHITECTURE, API, GUIDES, whitepapers/, radicals/, stakeholders/, SYNDICATE_PLATFORM_BOOKLET.md, booklet.html
tests/                      # 39 automated unit/integration/rules test suites
.github/workflows/          # Dual-release CI, scoped IPFS CI, CI lint/test, Cyanide cron, mobile workflows
```

### 10.3 Automated Test Suites (`tests/` — 39 files)
`accessControl`, `agentVectorAndRouting`, `assetManagementEngine`, `autonomyControlPlane`, `bawPairingAndAlerts`, `billingApiKeys`, `binanceAndPredictionSizing`, `binanceKeygenTool`, `changelogAuto`, `cockpitHawkTasksReplicaMcp`, `cthuluAndAgent`, `cyanideCron`, `cyanideGlobalEngine`, `cyanideRecon`, `deskBridge`, `deskExecutionAndTelemetry`, `equityAndHftRail`, `firestoreReplicaAndOutbox`, `firestore.rules`, `firestoreWarehouse`, `globeTelemetryAndKinematics`, `governanceAndDocs`, `hawkPositionManager`, `hybridSearch`, `mcpServer`, `mt5ActiveManagementAndHedging`, `mt5Runner`, `orderBookEngine`, `paymentGateway`, `quantEngine`, `security`, `sessionAndErrorLedger`, `sniperTradingOverhaul`, `storageLifecycle`, `supportBadgesAndHud`, `symbolUniverse`, `technicalUpgradeAndCorrelation`, `tradingRemediation`, `versionSync`.

---

## 11. Known Open Blockers, Remediation & Operator Runbook

| # | Item | Impact | Next Action |
| :--- | :--- | :--- | :--- |
| **1** | **Pinata Plan Usage Limit (`HTTP 403`)** | Push `69bc505` failed IPFS pinning (`Account blocked due to plan usage limit`). | Unpin stale versions (`v2.4.4`–`v2.4.6`), upgrade Pinata plan, or configure Filebase/Storacha secondary pinning. |
| **2** | **CI `tsc --noEmit` Error (`69bc505`)** | `tests/supportBadgeAnvil.e2e.test.ts(7,24): error TS2307: Cannot find module 'ethers'`. | Install `ethers` as devDependency or exclude/guard that test in `tsconfig.json`. |
| **3** | **2026-12-18 Backup Zips Removed in `69bc505`** | Missing from `main` HEAD `backup/`. | Recover from git commit `c796bde` if desired in `backup/`. |
| **4** | **External Security Hygiene** | `Temp.txt` already deleted; earlier credentials need rotation. | Rotate previously shared Cloudflare Global API Key; enable Pinata MFA; track transitive WalletConnect `ws@7.5.14`. |
| **5** | **Offline Encrypted Vault Export** | Ephemeral `backup/local-stack/` & `2026-12-23` zips lost on restart. | Re-run `local-deploy/scripts/pull-firestore-data.mjs` and `sync-gcp-secrets.mjs` locally offline. |
| **6** | **Chore Commit Policy** | Commits starting with `chore:` (like `69bc505`) are skipped by design in `changelog-discord.yml`. | Use `feat:`, `fix:`, `change:`, `update:`, `perf:`, or plain-language subjects for automated releases. |
| **7** | **Cloudflare Edge Instant Rollback** | Emergency bypass of `syndicate-proxy` Worker. | Flip `proxied: false` on `syndicate.artifactvirtual.com` `CNAME ghs.googlehosted.com` in Cloudflare DNS. |

---

## 12. Quick Verification Command Reference

```bash
# Local dev, version sync, validate, test, build
npm install
npm run version:sync
npm run version:check
npm run validate
npm run lint
npm test
npm run build

# Edge & origin health matrix
for u in \
  https://syndicate.artifactvirtual.com/ \
  https://syndicate.artifactvirtual.com/cockpit \
  https://syndicate.artifactvirtual.com/hud \
  https://syndicate.artifactvirtual.com/_edge/health \
  https://syndicate.artifactvirtual.com/api/health \
  https://syndicate.artifactvirtual.com/radicals-api/health \
  https://syndrome-ipfs.artifactvirtual.com/ \
  https://syndrome.artifactvirtual.com/; do
  printf "%-62s %s\n" "$u" "$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "$u")"
done

# Verify live DNSLink TXT over Cloudflare DoH
curl -s "https://cloudflare-dns.com/dns-query?name=_dnslink.syndrome.artifactvirtual.com&type=TXT" \
  -H "accept: application/dns-json"

# Inspect GitHub Releases & Latest flag
gh release list --repo amuzetnom03/s --limit 10
gh api repos/amuzetnom03/s/releases/latest --jq '"\(.tag_name) | \(.name)"'
```

---

© 2026 **Syndicate** · Artifact Virtual (AV). All Rights Reserved. Public addresses and operational specs only — zero private keys, mnemonics, or server secrets.
