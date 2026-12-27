# Operator Guides & Tactical Workflows

> **Document Classification:** Field Operations Manual & Step-by-Step Playbooks  
> **Release Version:** v2026.12 (`v4.9.1`) · Syndicate Autonomous Systems  
> **Maintained By:** Artifact Virtual (`AV`)

---

## Table of Contents

1. [Guide 01: Authenticating & Navigating the Syndicate Workspace](#1-guide-01-authenticating-navigating-the-syndicate-workspace)
2. [Guide 02: Desk Multi-Charting, Feed, Setups & Comms](#2-guide-02-desk-multi-charting-feed-setups-comms)
   - [2.1 Configuring Single vs Dual-Asset Comparison Charts](#21-configuring-single-vs-dual-asset-comparison-charts)
   - [2.2 Anchoring Community Intelligence Nodes to Candlesticks](#22-anchoring-community-intelligence-nodes-to-candlesticks)
   - [2.3 Filtering, Voting & AI-Composing on the Desk Intel Feed](#23-filtering-voting-ai-composing-on-the-desk-intel-feed)
   - [2.4 Executing From the Real-OHLCV Tactical Setups Blueprint](#24-executing-from-the-real-ohlcv-tactical-setups-blueprint)
   - [2.5 Managing Adverse Market Moves ("If Market Goes Against Us")](#25-managing-adverse-market-moves-if-market-goes-against-us)
3. [Guide 03: Flashpoint Geopolitical Recon, Price Effects & 96D Vector Chaining](#3-guide-03-flashpoint-geopolitical-recon-price-effects-96d-vector-chaining)
   - [3.1 Operating the 3D WebGL Globe, 2D Map & FX Price Effects](#31-operating-the-3d-webgl-globe-2d-map-fx-price-effects)
   - [3.2 Scrubbing the T-24h AIS Maritime & ADS-B Flight Playback Timeline](#32-scrubbing-the-t-24h-ais-maritime-ads-b-flight-playback-timeline)
   - [3.3 Invoking, Minimizing & Closing the On-Demand Agent Recon Overlay](#33-invoking-minimizing-closing-the-on-demand-agent-recon-overlay)
   - [3.4 Running a Geodesic Vicinity Scan (Node or Open Coordinates)](#34-running-a-geodesic-vicinity-scan-node-or-open-coordinates)
   - [3.5 Mapping Multi-Hop Cross-Silo Similarity & Contagion Chains](#35-mapping-multi-hop-cross-silo-similarity-contagion-chains)
4. [Guide 04: Commanding Cyanide AI (Inline Charts, Signals, Voice & Recon)](#4-guide-04-commanding-cyanide-ai-inline-charts-signals-voice-recon)
   - [4.1 Inline Charts, Signal Cards & Minimal Navigation Policy](#41-inline-charts-signal-cards-minimal-navigation-policy)
   - [4.2 Interpreting the 3D Reactive Thinking Orb States](#42-interpreting-the-3d-reactive-thinking-orb-states)
   - [4.3 Executing Geospatial Recon Commands via Natural Language](#43-executing-geospatial-recon-commands-via-natural-language)
5. [Guide 05: Workspace Studio (Dual Chart, Git Journal, Matrix & Pine Studio)](#5-guide-05-workspace-studio-dual-chart-git-journal-matrix-pine-studio)
6. [Guide 06: Radicals (`$SNDC8` Live Market, `ISO12` Revenue Vault & `ISO14` Governance)](#6-guide-06-radicals-sndc8-live-market-iso12-revenue-vault-iso14-governance)
7. [Guide 07: Multi-Chain Ledger, Whale Espionage, Comms & BYOK Settings](#7-guide-07-multi-chain-ledger-whale-espionage-comms-byok-settings)
8. [Guide 08: Automated Changelogs, Discord Bot & Primary Backend 4H Cron Ops](#8-guide-08-automated-changelogs-discord-bot-primary-backend-4h-cron-ops)

9. [Guide 09: Support Tiers, Multi-Provider Payments & Tradeable ERC-721 Badges](#9-guide-09-support-tiers-multi-provider-payments--tradeable-erc-721-badges)
10. [Guide 10: Multi-Platform HUD, 530+ OHLCV Watchlist & Desk Execution Bridge](#10-guide-10-multi-platform-hud-530-ohlcv-watchlist--desk-execution-bridge)
11. [Guide 11: Detached Autonomy Cockpit, AI Gateway & Primary Backend State Sync](#11-guide-11-detached-autonomy-cockpit-ai-gateway--primary-backend-state-sync)
12. [Guide 12: The Desk MT5 Expert Advisor v2.0, Wire-Format Monitor & Sidebar Telemetry](#12-guide-12-proprietary-desk-mt5-expert-advisor-v20-wire-format-monitor--sidebar-telemetry)
13. [Guide 13: Connecting External LLMs to Primary Backend MCP & Arming the OpenRouter Security Sentinel](#13-guide-13-connecting-external-llms-to-primary-backend-mcp--arming-the-openrouter-security-sentinel)
14. [Guide 14: Operating the FSI Always-Synced Firestore Data Warehouse & Always-On Compute](#14-guide-14-operating-the-fsi-always-synced-firestore-data-warehouse--always-on-compute)
15. [Guide 15: Cyanide Autonomous Binance Spot/Futures Execution & Member MT5 Copy-Mirroring](#15-guide-15-cyanide-autonomous-binance-spotfutures-execution--member-mt5-copy-mirroring)
16. [Guide 16: Clean Three-Service Cloud Run Deployment & Custom Domain Mapping](#16-guide-16-clean-three-service-cloud-run-deployment--custom-domain-mapping)

---

## 1. Guide 01: Authenticating & Navigating the Syndicate Workspace

### 1.1 Signing In (Google SSO, Email + OTP, or Web3 Wallet)
From the public split-hero landing page or Sign-In modal:
1. **Google OAuth / Firebase Email Link:** Grants **`Member`** (`Clan Member`) clearance, Desk Comms access, referral invites, and `120 req/day` AI quota. (Server-verified `ADMIN_EMAILS` addresses receive **`Admin`** clearance automatically.)
2. **Email + Password + Resend 6-Digit OTP:** Enter your email to receive a one-time 6-digit verification code (`POST /api/auth/email/send-code`), verify the code, and set a salted `scrypt` password.
3. **Passwordless Web3 Wallet (`Phantom`, `Solflare`, `MetaMask`, `Rabby`):** Signs an authentication challenge message (zero gas, no transaction) for **`Guest`** / wallet member access to multi-chain portfolio & explorer views.

### 1.2 Global Navigation Architecture & Welcome Tutorial
- **First-Login Welcome Tutorial:** On your very first login, a glassmorphic Cyanide walkthrough opens automatically across Desk, Flashpoint, Workspace, Ledger, Radicals, and HUD features. Canceling or completing it suppresses auto-launch on future logins; you can re-open it anytime via **Replay Tutorial** at the bottom of **Settings → `Authentication`**.
Once inside the terminal, the primary left sidebar switches across six top-level modules:
- **Desk (`hero`):** Multi-Chart Candlestick Terminal + right-hand **`Feed | Setups | Comms`** stream.
- **Flashpoint (`globe`):** 3D/2D WebGL interactive globe, SGP4 satellites, 3D airborne flights, T-24h vessel/flight tracker, **`FX:`** Price Effects cards, and 96D Edge Vector Recon engine.
- **Workspace (`studio`):** 6-tab Quantitative Suite (`Dual Chart`, `Journal`, `Calendar`, `Wallets`, `Matrix`, `Pine Studio`).
- **Ledger (`wallet`):** Multi-chain `Portfolio` (360° Health, Monte-Carlo fan, Stress Simulator), `Espionage` (Whale tracking), and `Browser` (Playwright/HTTP virtual co-browser).
- **Radicals (`token`):** `Overview` (with live Flywheel Analytics Chart), `$SNDC8` (Live Solana market terminal), `ISO12` (Revenue Vault, Swap & LP), `ISO14` (Conviction Governance), and `Radiation` (`$RAD SBT` attendance).
- **Settings (`settings`):** Clearance card, Personal HUD Token + Haptic Sensitivity, BYOK AI keys, neural TTS/STT selection, Replay Welcome Tutorial, and Sign Out.

---

## 2. Guide 02: Desk Multi-Charting, Feed, Setups & Comms

### 2.1 Configuring Single vs Dual-Asset Comparison Charts
1. In **Desk**, select your primary asset (`XAU`, `WTI`, `BTC`, `ETH`, `DXY`, `VIX`, `NVDA`, `SPX`, `TNX`, `EURUSD`, `XAG`).
2. Choose your timeframe (`15M`, `1H`, `4H`, `1D`, `1W`).
3. Toggle **Split Chart (`Dual View`)** in the toolbar to compare cross-asset price action simultaneously (for example, `XAU` beside `DXY`).

### 2.2 Anchoring Community Intelligence Nodes to Candlesticks
1. Enable **Node Drop Mode** in the chart header.
2. Click any candlestick bar on the chart canvas.
3. Enter your thesis and submit to anchor a persistent on-chart marker visible to desk operators.

### 2.3 Filtering, Voting & AI-Composing on the Desk Intel Feed
1. Ensure the right-hand Desk panel is on **`Feed`**. The live SSE stream occupies the primary top area so breaking dispatches remain visible above the docked bottom **New Post** composer.
2. Filter posts via the stream selector (`All Stream`, `Alerts`, `Analysis`, `On-Chain`, `Geopolitics`) and cast directional votes.
3. Click the AI Compose trigger inside the bottom composer to synthesize live quotes and headlines into a formatted thesis post via `/api/ai/compose-post`.

### 2.4 Executing From the Real-OHLCV Tactical Setups Blueprint
1. Switch the right-hand Desk tab from **`Feed`** to **`Setups`**.
2. Select an asset pill or generate a fresh tactical setup.
3. Inspect the **Real-OHLCV Execution Cut Chart**:
   - Switch between **`Intraday Cut` (42 bars)** and **`Swing Cut` (68 bars)** against the `20-EMA` and left-axis **10-bin Volume-by-Price (`POC`)** profile.
   - Toggle **`Primary Path`** vs **`Alt Sweep`** and scrub your cursor across candles to read `DATE`, `O`, `H`, `L`, `C`, and net `%`.
4. Confirm buying/selling absorption in the **32-Bar Real Candle CVD Orderflow** graph below before staging orders.

### 2.5 Managing Adverse Market Moves ("If Market Goes Against Us")
Every Tactical Setup includes a 4-stage defensive cut chart:
1. **`01. Early Trim (-0.35R)`:** Cut 50% size if two consecutive 4H candles close below entry midpoint while CVD diverges.
2. **`02. Scratch Escape (-0.10R)`:** Exit near flat on a dead-cat bounce to `82%` of the entry box after a structure break.
3. **`03. Hard Stop (-1.00R)`:** Unconditional resting invalidation order.
4. **`04. SAR Flip (-1.28R)`:** Stop-and-Reverse impulse trigger (`0.28 ATR` past Hard Stop) only upon macro catalyst confirmation.

---

## 3. Guide 03: Flashpoint Geopolitical Recon, Price Effects & 96D Vector Chaining

### 3.1 Operating the 3D WebGL Globe, 2D Map, Focus Dimming & FX Price Effects
1. Navigate to **Flashpoint**.
2. Toggle between **`3D Globe`** and **`2D Map`**, switch base maps (`DARK` | `SAT`), and enable strategic layers (`Chokepoints`, `Conflicts`, `Seismic`, `News Hubs`, `Silicon`, `Ports`, `Maritime`, `Flights`, orbital SGP4 **Satellites**, and live NASA/USGS **Hazards**).
3. **Node Focus Dimming:** Click any Flashpoint node to focus only that node, its vector-similar entities, and correlation arcs while automatically dimming background tracks and subsea cables for clear analysis.
4. Toggle the toolbar **`FX: SMART | ALL | OFF`** button to control on-map **Price Effects** cards scaled proportionally to camera zoom:
   - **`SMART`**: Displays high-priority event ticker cards neatly without visual overlap.
   - **`ALL`**: Displays scaled price effect badges across every active node.
   - **`OFF`**: Hides on-map price badges for pure geopolitical silhouette viewing.
5. Type any thesis or region into the top search bar (e.g., `"Red Sea tanker rerouting"`) to query the 96D vector store directly.

### 3.2 Scrubbing the T-24h AIS Maritime & ADS-B Flight Playback Timeline
1. Drag the bottom kinematic playback scrubber backward from **`LIVE`** to **`T-24H`** to inspect historical vessel convoys and military flight tracks.
2. Press **Play / Pause** to animate kinematic movement forward.

### 3.3 Invoking, Minimizing & Closing the On-Demand Agent Recon Overlay
- **Open:** Click **`AGENT OVERLAY`** in the top-left dock, click **`RECON OVERLAY` / `VICINITY SCAN` / `CHAIN SIMILARITY`** inside any node dossier, or issue a geospatial command to Cyanide.
- **Minimize (`-`) / Close (`X`):** Collapse to a compact pill or dismiss completely while preserving dropped tactical pins.

### 3.4 Running a Geodesic Vicinity Scan (Node or Open Coordinates)
1. Click any node (or enter custom `Lat` / `Lng`) under the Overlay's **`Vicinity`** tab.
2. Set your geodesic radius (`400 km` to `1,800 km`) and click **`SCAN VICINITY`** to reveal Haversine-sorted nearby layers plus synthesized **Latent Edge Micro-Events**.

### 3.5 Mapping Multi-Hop Cross-Silo Similarity & Contagion Chains
1. Switch the Overlay to **`Chain`**, enter a thesis (e.g., `"Hormuz crude supply shock"`), and click **`MAP LATENT CHAIN`**.
2. Inspect the golden dashed contagion polylines across disparate domains, overall **Contagion Score (`0–100%`)**, and exposed macro tickers.

---

## 4. Guide 04: Commanding Cyanide AI (Inline Charts, Signals, Voice & Recon)

### 4.1 Inline Charts, Signal Cards & Minimal Navigation Policy
Cyanide follows a **Minimal Navigation Policy**: it answers analytical questions directly in chat without interrupting or leaving your active screen unless you ask it to navigate or zoom the globe.

Try prompts like:
- **Inline Candlestick Chart in Chat:** *"Show me an inline XAU candlestick chart with key support levels."* → Cyanide embeds an interactive candlestick widget (`chart` block) directly in the conversation thread.
- **Cross-Asset Signal Card in Chat:** *"Produce a multi-asset signal breakdown for oil and gold if Red Sea transits stall."* → Cyanide renders a structured `signal` impact card with entries, stops, targets, and catalysts in chat.
- **Explicit Navigation Only When Asked:** *"Switch the Workspace to Pine Studio"* or *"Take me to Flashpoint"*.

### 4.2 Interpreting the 3D Reactive Thinking Orb States
- **Teal Slow Drift (`Idle`):** Standing by.
- **Emerald Radial Pulse (`Listening`):** Live microphone dictation capturing audio RMS.
- **Gold & Violet Vortex (`Thinking`):** Querying the 96D Vector store and streaming tokens/traces.
- **Harmonic Multi-Ring Expansion (`Speaking / Executing`):** Neural TTS audio playing or `CyanideAction` tools executing.

### 4.3 Executing Geospatial Recon Commands via Natural Language
Commanding *"Cyanide, scan a 900km vicinity around Bab el-Mandeb and map similarity chains to silicon supply"* invokes `RECON_MAP_TOOL`, navigates to **Flashpoint**, opens the **Agent Recon Overlay**, runs the geodesic sweep, and slews the globe camera to the Strait.

---

## 5. Guide 05: Workspace Studio (Dual Chart, Git Journal, Matrix & Pine Studio)

1. Open **Workspace** from the main left sidebar to access all 6 research sub-tabs:
   - **`Dual Chart`:** Synchronized side-by-side macro symbol comparison.
   - **`Journal`:** Create research branches (`branch`), save thesis commits (`commit`), switch branches (`checkout`), and rollback prior revisions (`rollback`).
   - **`Calendar`:** Track FOMC, CPI, NFP, and central bank prints with cached AI macro impact summaries.
   - **`Wallets`:** Review consolidated EVM & Solana balances alongside research notes.
   - **`Matrix`:** Inspect Bull / Base / Bear scenario projections across `Overview`, `Scenarios`, `Correlations`, and `Geopolitics`.
   - **`Pine Studio`:** Customize institutional Pine Script v5 templates and export directly into TradingView.

---

## 6. Guide 06: Radicals (`$SNDC8` Live Market, `ISO12` Revenue Vault & `ISO14` Governance)

1. Click **Radicals** in the app sidebar (or click `View` on any Radicals card from the landing page). Use the detached **`X`** button in the top-right to close back to your previous view.
2. **`Overview`:** Track all four instruments together in the live **Flywheel Analytics Chart** (`$SNDC8 · ISO12 · ISO14 · $RAD`), inspect verified Base Mainnet `#code` contract links, click **Add ISO12 / Add ISO14** to import tokens natively into your wallet, and monitor Autonomous Treasury EOA reserve telemetry.
3. **`$SNDC8` Tab:** Inspect live Solana SPL telemetry for mint **`3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`**:
   - Switch chart horizons (`1D`, `1W`, `1M`, `All`) and hover the dotted-grid chart for live price inspection.
   - Use the top banner **`Copy`** icon to copy the mint address, **`Invite`** to share your referral link, or **`Market stats`** / **`more`** (`less`) to inspect holder & liquidity depth.
   - Browse **`Markets`**, **`Activity`**, **`Pools`**, or **`Trade`**, or click **`Swap`** at the bottom to open the swap drawer.
4. **`ISO12` (`Isotope[12]`):** Connect your wallet on Base Mainnet (`8453`) to **Stake**, **Unstake**, **Swap**, or manage **LP** positions inside the verified revenue vault (`0x1FB45770…906D`) backed by the live **V3 AMM Base 1.00% `WETH/ISO12` pool** (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`, Treasury single-sided LP NFT `#6990602` holding `15,000,000 ISO12`).
5. **`ISO14` (`Isotope[14]`):** Browse Autonomous Treasury EOA spend proposals (`0x06A67B91…8062`, 48h timelock + Guardian veto + 50,000 USDC allowance ceiling) and allocate exponential half-life conviction weight (`0x7Ba82e75…C481`).
6. **Whitepapers & Canonical Address Book:** Read the three full institutional whitepapers ([Individual Tokens](./whitepapers/01-individual-token-whitepapers.md), [Protocol Flywheel](./whitepapers/02-protocol-flywheel-whitepaper.md), [Multi-Chain Treasury](./whitepapers/03-treasury-system-whitepaper.md)) and verify every EIP-55 contract and wallet in [`/address.book`](../address.book).

---

## 7. Guide 07: Multi-Chain Ledger, Whale Espionage, Comms & BYOK Settings

### 7.1 Ledger Portfolio, Espionage & Virtual Co-Browser
1. Open **Ledger**:
   - **`Portfolio`:** Inspect 360° Health Score, Monte-Carlo P90/P50/P10 trajectories (`+30D` / `+90D` / `+180D`), 8-Axis Radar, and interactive geopolitical stress tests.
   - **`Espionage`:** Lock onto watched whales in the God-Eye Constellation Graph to read live `ACCUMULATE` / `DISTRIBUTE` orderflow.
   - **`Browser`:** Launch external block explorers inside the Playwright/HTTP Virtual Reader and one-click index pages into the 96D RAG store.

### 7.2 Real-Time Desk Comms & Referral Invites
1. On **Desk**, select **`Comms`** next to `Feed` and `Setups`.
2. Search verified Google-authenticated members by email prefix (`>=2` characters before `@`), add contacts, open private 1-on-1 DMs, or create Desk Group channels synced over `WS /ws/comms`.
3. Copy your unique **`/?ref=CODE`** invite link inside Comms or Radicals to onboard teammates with automatic referral attribution.

### 7.3 Clearance, BYOK & Neural Voice Configuration
1. Open **Settings** from the left sidebar.
2. Verify your clearance badge (`Admin`, `Member`, or `Guest`), configure custom BYOK keys (`Gemini`, `OpenRouter`, `Custom Endpoint`) stored locally in your browser, select your preferred TTS/STT voice engine, and use the icon-only **Sign Out** button (`title="Sign Out"`) when terminating a session.

---

## 8. Guide 08: Automated Changelogs, Discord Bot & Primary Backend 4H Cron Ops

### 8.1 Automated Push-to-Changelog, GitHub Release Tagging & Discord Announcements
SYNDICATE keeps `VERSION`, `package.json`, `package-lock.json`, `src/lib/version.ts`, `README.md`, `CHANGELOG.md`, `docs/CHANGELOG.md`, and all documentation headers synchronized automatically on every push to `main` via `.github/workflows/changelog-discord.yml`:
1. **GitHub Repository Secrets / Variables:**
   - Set secret **`DISCORD_WEBHOOK_URL`** (preferred) **or** secret **`DISCORD_BOT_TOKEN`** + repository variable **`DISCORD_ANNOUNCEMENTS_CHANNEL_ID`**, plus repository variable **`DISCORD_AUTOMATION_ENABLED=true`**.
   - Optional: set repository variable **`APP_URL`** (`https://syndicate.artifactvirtual.com`) to link full release notes (`/docs/`), and secret **`CHANGELOG_PAT`** only if branch protection rules prevent `GITHUB_TOKEN` from pushing changelog/manifest sync commits or creating GitHub Releases.
2. **How Auto-Versioning & Release Tagging Works:**
   - Commits prefixed with `chore:`, `ci:`, `style:`, `test:`, `lint:`, `deps:`, or containing `[skip ci]` are ignored so housekeeping never triggers noisy releases.
   - `feat:` / `add:` / `remove:` trigger a **minor** bump (`X.Y+1.0`), `fix:` / `change:` / `update:` trigger a **patch** bump (`X.Y.Z+1`), and `BREAKING CHANGE` / `!:` trigger a **major** bump (`X+1.0.0`).
   - If you already edited `VERSION` or `CHANGELOG.md` manually in the push, the workflow runs `node scripts/sync-version.mjs`, syncs `docs/CHANGELOG.md` from root `CHANGELOG.md`, verifies `npm run version:check`, creates or updates the GitHub Release (`vX.Y.Z`) using `docs/RELEASE_NOTES_vX.Y.Z.md` (or the `CHANGELOG.md` section), and announces to Discord cleanly without double-bumping.
3. **Local CLI Usage:**
   ```bash
   # Preview the latest CHANGELOG.md Discord embed without sending
   npm run changelog:discord -- --dry-run

   # Cut a release manually from CLI flags and publish to Discord
   npm run changelog:release -- --added "New Feature: Brief description" --fixed "Small UI fix" --publish
   ```

### 8.2 Running Cyanide's 4-Hour Schedule Against Primary Backend
`.github/workflows/cyanide-cron.yml` triggers `POST https://syndicate.artifactvirtual.com/api/cron/cyanide` every 4 hours (`0 */4 * * *`) alongside the always-on internal scheduler:
1. Ensure `CRON_SECRET` (`>=16` characters) is stored in **Managed Secret Storage** (mounted on `syndicate-dispatch`) and **GitHub Actions Secrets**, along with `APP_URL=https://syndicate.artifactvirtual.com`.
2. Set `CYANIDE_DISCORD_WEBHOOK_URL` and `CYANIDE_AUTO_DISCORD=true` on `syndicate-dispatch` to post scheduled Cyanide briefs to Discord.
3. Test anytime locally or manually via GitHub Actions **Run workflow**:
   ```bash
   npm run cron:cyanide -- --dry-run
   ```

### 8.3 Firebase Firestore Row-Level Security (RLS) & Primary Backend Production Sync
SYNDICATE enforces strict document- and field-level Row-Level Security (`firestore.rules` + `firebase-blueprint.json`) across its provisioned Cloud Firestore database:
1. **Default-Deny & Owner Isolation:** All collections default to deny (`allow read, write: if false`). User profiles (`/users/{uid}`) forbid table listing (`allow list: if false`) and restrict reads/writes to the verified owner (`request.auth.uid == uid`), with all nested subcollections (`workspace_configs`, `operator_preferences`, `cyanide_vectors`, `cyanide_sessions`, `journal_entries`) strictly owner-scoped.
2. **Row-Level Interaction Guards:** Shared `community_posts` and `chart_nodes` enforce `±1` vote/bookmark delta bounds and per-user voter key isolation (`isOwnVoterMutation()`), while `governance_proposals` enforce terminal-state locks and single-line (`<=250` char) per-user ballots.
3. **Offline-First Sync & Long-Polling:** `src/lib/firebase.ts` initializes Firestore with `experimentalAutoDetectLongPolling: true`, IndexedDB multi-tab persistence, and direct `setDoc(..., { merge: true })` merges for operator preferences and Cyanide sessions so writes never fail when briefly offline or inside sandboxed iframes.
4. **Linting & Primary Backend Deployment:** Validate rules with `npx eslint firestore.rules` (`@firebase/eslint-plugin-security-rules`) before deployment and keep all runtime secrets in **Managed Secret Storage (`syndicate-b`)**.

---

## 9. Guide 09: Support Tiers, Multi-Provider Payments & Tradeable ERC-721 Badges

### 9.1 Activating Support & API Tiers (Global, Non-US & Multi-Chain Treasury)
Open **Support** via the borderless Heart icon in the sidebar or footer (`/?view=support`):
1. Choose your scheme: **Backer** (custom one-time contribution), **Patron** (`$9/mo` or `$89/yr`), **Counsel** (`$99/mo` or `$999/yr` — Cyanide + MT4/MT5/TV Bridge), **Inner Circle** (`$299/mo` or `$2,990/yr` — Consolidated Syndicate × Cyanide), or **Developer API Pass** (`$2/mo` — all scoped REST & SSE APIs).
2. Select your preferred rail:
   - **Global Card / MoR**: Paddle, Lemon Squeezy, Stripe, PayPal, or Square.
   - **Regional Non-US**: SadaPay, NayaPay, or Safepay (automatic webhook or verified RAAST/IBAN reference).
   - **Patreon**: Native multi-tier patronage with automatic signed webhook sync.
   - **Direct Crypto Treasury**: Pick your chain from the grouped **Select Network** dropdown (`EVM Networks`: Base, Ethereum, Arbitrum, Optimism, Polygon, BNB Smart Chain; `Solana & Bitcoin`: Solana, BTC SegWit, BTC Taproot), select asset (`ETH`/`BNB`/`POL`/`USDC`/`USDT`, `SOL`/`USDC-SPL`, or `BTC`), click **Create Invoice** to view the live QR code, copy treasury address, download an HTML receipt, or settle directly via connected wallet (`Pay with Wallet`) / transaction hash verification (`Verify Transaction`). Enable recurring mode on EVM `USDC`/`USDT` to sign an EIP-191 mandate with a 72-hour renewal grace period.

### 9.2 Managing, Canceling, or Removing Subscriptions
From either the **Support** page or **Settings → API & Bridge**:
- Click **Cancel Renewal** to stop future billing while preserving access through the end of the paid period.
- Click **Remove → Confirm Remove** to immediately remove a subscription record and reconcile clearance.

### 9.3 Sharing & Minting Unified Holographic ERC-721 Badges
In **Support Badges & ERC-721 Passes**:
1. View your active tier inside the unified holographic interactive badge card (with 3D pointer shimmer) and export as a **Retina PNG**, **SVG Vector**, **HTML Embed**, or **Markdown Embed**.
2. Connect an EVM wallet (or enter a `0x` address) and click **Mint ERC-721 NFT** to receive a server-signed 1-to-1 **EIP-712 Mint Voucher** and broadcast `mintWithVoucher(...)` to `contracts/SyndicateSupportBadge.sol`.
3. Existing token holders can click **Verify On-Chain Holder** to confirm live on-chain `ownerOf(tokenId)` ownership.

---

## 10. Guide 10: Multi-Platform HUD, 530+ OHLCV Watchlist & Desk Execution Bridge

### 10.1 Multi-Platform Handheld HUD (`syndicate-hud.html`, Android & iOS)
1. Click the **Terminal** icon in the sidebar or visit **Settings → Authentication → PERSONAL HUD TOKEN** (or `/hud`) to launch live or download native wrappers: **PC / Mac (`.html`)**, **Android (`.apk`)**, or **iOS (Apple `.mobileconfig` profile)**.
2. Tune **Haptic Sensitivity** (`low` | `medium` | `high`) in Settings (synced live to Cloud Firestore) for mobile radial petal and dock feedback.
3. Click **Sign In** inside the HUD to authenticate via Email/Password, 6-digit OTP, or Personal HUD Token. Credentials stay strictly in volatile JS memory and wipe immediately when locked or closed.

### 10.2 Personalizing Tracked Symbols (530+ OHLCV Universe)
Click the **`+`** button directly in the main Desk navbar to search and pin instruments across Forex, Crypto, Commodities, Global Indices, Equities, and Institutional Rates into your personal quick-switch bar.

### 10.3 Counsel & Inner Circle Cyanide MT5 Mirror EA & Desk Execution Bridge
1. **One-Click Profile Download (`Inner Circle` & `Counsel` Members Only):** Open **Settings → `Authentication`**. Your bespoke metallic **SYNDICATE Membership Card** is displayed at the top of your profile, and a dedicated **Download** icon appears at the top right of the `AUTHENTICATION` header (next to `VERIFIED`). Click it to download your pre-tokenized **`SyndicateCyanideMirror_MT5.mq5`** immediately. *(Operator tags — `Owner` and `Admin` — intentionally do not display member credential cards or the member download icon.)*
2. **Advanced Bridge Controls (`Settings → API & Bridge`):** Generate or rotate your `syn_desk_*` Bridge Token, inspect or copy `SyndicateCyanideMirror_MT5.mq5`, MT4 (`.mq4`), or TradingView Pine Script (`.pine`), or configure an HTTPS endpoint for `X-Syndicate-Signature` (`HMAC-SHA256`) live setup payloads.

---

## 11. Guide 11: Detached Autonomy Cockpit, AI Gateway & Primary Backend State Sync

### 11.1 Accessing & Operating the Cockpit (`/cockpit`)
1. Open the detached operator console at `https://syndicate.artifactvirtual.com/cockpit` (`cockpit.html`) and authenticate with Google OAuth matching `AUTONOMY_ALLOWED_EMAILS`.
2. Switch views via compact obsidian icons: **Overview / Pipelines** (7-stage live Gantt tracker), **Discord Server Ops** (SYNDICATE + Cyanide topology, AutoMod presets, channel slowmode, hygiene purge), **Analytics** (Similarity IndexDB & 6-axis radial observability), **Diagnostics** (plain-language log explanations & 8 allowlisted remediation buttons), **AI Gateway**, and **Cloud Ops & Sync**.

### 11.2 Configuring Cyanide AI Gateway & Deterministic World Journal
1. Open **AI Gateway** and supply API keys for any of the 8 preconfigured HTTPS endpoints (**Anthropic**, **OpenAI**, **Gemini**, **Grok**, **Qwen**, **HuggingFace**, **Ollama Cloud**, **OpenRouter**). Verified drawers collapse automatically and list live discovered models.
2. Curate **System Prompts** and **Pinned Memories**, then synthesize or review entries in **Deterministic World Journal** (guaranteed anti-trigram novelty across consecutive entries).

### 11.3 Unified Primary Backend Hosting & Secret Governance
1. Both the public frontend SPA (`/`, `/docs/`, `/docs/stakeholders/`, `/hud`) and the Express backend API + Cockpit (`/cockpit`, `/api/*`, `/api/mcp`) run unified inside Primary Backend service **`syndicate-dispatch`** (`syndicate-b`) behind `https://syndicate.artifactvirtual.com`.
2. All 15 runtime secrets are managed exclusively in **Managed Secret Storage** (`syndicate-b`) and mounted cleanly at runtime.

---

## 12. Guide 12: Proprietary Desk MT5 Expert Advisor v2.0, Wire-Format Monitor & Sidebar Telemetry

### 12.1 Configuring Primary Backend `MT5 Execution`, Watchdog & Portfolio Guardrails
1. Open the Cockpit (`/cockpit`) and select the **`MT5 Execution`** tab.
2. Review risk defaults (`mode = DRY_RUN`, `riskPct = 1.0%`, `tp1ClosePct = 50%`, `moveSlToBe = true`, symbol allowlist, **Daily Drawdown Halt (`enableDailyDrawdownHalt`)**, **Aggressive Trading Mode (`aggressiveTradingMode`)**, and optional outbound HTTPS webhook URL).
3. Click **Scan All Portfolio** (`POST /api/desk/execution/scan-all`) to evaluate multi-symbol entries with cross-asset hedge credits (`XAU`/`XAG`/`DXY`/`WTI`/`SPX`), News/Polymarket/NOAA catalyst alignment, and `0.35x–1.35x` balance-adaptive sizing.
4. Click **Run Watchdog** (`POST /api/desk/execution/watchdog/run`) anytime to preview or dispatch the 30-second 5-stage active management ladder (early BE, micro-lot-safe TP1 partial close, catalyst ATR trailing stop, regime-flip/shock exit, stale limit cancel).
5. Click **Rotate Token** to generate a fresh `syn_mt5_<v>` credential and click **Test Pipeline Dispatch** (`DRY_RUN`) to confirm green status across the **14-column MT5 pipe line**, **`syndicate.trade_setup.v2` JSON**, and **HMAC-SHA256 webhook headers**.

### 12.2 Deploying `SyndicateDeskEA_v2.mq5` in MetaTrader 5 (Windows or Headless Wine)
1. Click **Download `SyndicateDeskEA_v2.mq5`** inside Cockpit → `MT5 Execution` (or let the Headless Runner auto-sync from `GET /api/desk/mt5/ea-source`).
2. In standalone Windows MetaTrader 5, open **Tools → Options → Expert Advisors**:
   - Check **Allow Algorithmic Trading**.
   - Check **Allow WebRequest for listed URL** and add your Primary Backend / Syndicate HTTPS base URL (`https://syndicate.artifactvirtual.com`).
   - *(Note: inside `mt5-runner/`, `InpUseLocalFileBridge = true` is enabled automatically so Wine `terminal64.exe` reads `MQL5/Files/syndicate_signals.txt` and writes `syndicate_acks.jsonl` / `syndicate_telemetry.json` locally—zero Wine TLS configuration needed.)*
3. Copy `SyndicateDeskEA_v2.mq5` into `MQL5/Experts/`, open MetaEditor, press **`F7`** to compile with 0 errors, and attach it to any liquid chart (`EURUSD` / `XAUUSD`; the EA executes across all allowlisted symbols and active position commands from a single chart).
4. Confirm **`InpDryRunAlertOnly = true`** first when validating manually. Verify in MT5's **Experts** log (`MQL5/Logs/YYYYMMDD.log`) that telemetry succeeds and **The Desk** flips from `Awaiting EA` to `LIVE` in the main Syndicate left sidebar.
5. Once dry-run acknowledgements (`POST /api/desk/mt5/ack`) and simulated setups verify cleanly, switch **`InpDryRunAlertOnly = false`** (`--mode=live` on the runner) and arm **`LIVE`** in Cockpit → `MT5 Execution` (persisted across container restarts via Firestore `desk_config/primary`).

### 12.3 Inspecting The Desk Telemetry in the Main Platform
- **Sidebar Card:** Click the compact **`The Desk`** card in the left navigation rail of `https://syndicate.artifactvirtual.com` to open the full-height **The Desk** Analytics Drawer (clean header displaying `The Desk` and live `Synced` heartbeat streamed directly from unified Primary Backend service `syndicate-dispatch`).
- **Institutional Analytics:** Inspect the Equity & Drawdown curve, Win Rate, Profit Factor, Expectancy, Sharpe/Sortino ratios, Max/Current Drawdown, Per-Asset breakdown, open positions, recent closed deals, and recent Cyanide setups.

### 12.4 Headless Always-On Linux + Wine MT5 Runner (`mt5-runner/`, `v3.2.0`)
To run MetaTrader 5 24/7 with zero Windows VPS and zero open browser dependency, run `mt5-runner/` as an always-on single-instance Linux + Wine + `Xvfb` service (`min=1`, `max=1`):
1. Store secrets cleanly in Managed Secret Storage (managing `syndicate-mt5-login`, `syndicate-mt5-password`, `syndicate-mt5-server`, `syndicate-desk-token`, `syndicate-mt5-runner-secret`, and `syndicate-autonomy-bridge-secret`).
2. Paste the deployed runner HTTPS URL into **Cockpit → `MT5 Execution` → Headless MT5 Runner** and click **Save & Probe** (persisted automatically across `syndicate-dispatch` restarts).
3. Monitor live terminal health, `Xvfb` status, headless `metaeditor64.exe` compile output (`v2.00 Ready`), broker login/balance connection, watchdog restarts, and the redacted UTF-16LE `[MT5]`/`[EA]` journal tail—or click **Soft Restart & Recompile** anytime to pull the latest `SyndicateDeskEA_v2.mq5` without rebuilding the image.
4. Keep `syndicate-dispatch` warm with always-on compute so scheduled `mt5_execution_dispatch` trades execute 24/7 even when every browser window is closed.

---

## 13. Guide 13: Connecting External LLMs to Primary Backend MCP & Arming the OpenRouter Security Sentinel

### 13.1 Minting Scoped MCP Tokens in Cockpit → MCP Hub
1. Open the Cockpit (`https://syndicate.artifactvirtual.com/cockpit`) and select **`MCP Hub`**.
2. Click **Mint Token**, assign a client label (e.g., `Desk Read-Only Agent` or `Operator Automation`), pick granular scopes (**`read`**, **`ops`**, **`trade`**), set a per-minute RPM limit, and copy the one-time plaintext `syn_mcp_...` credential (stored server-side strictly as a salted `scrypt` hash inside Local Replica / FSI `system_warehouse/mcp_control`).
3. Use `read`-only tokens for routine status checks and reserve `ops`/`trade` tokens strictly for trusted operator workflows.

### 13.2 Connecting Standard OAuth 2.1, Streamable HTTP, or Custom MCP Clients
- **Health Verification:** Check `GET https://syndicate.artifactvirtual.com/api/mcp/health` (or `/healthz`, `/livez`, `/readyz`) to confirm connector reachability before pairing.
- **Streamable HTTP URL (Recommended):** `https://syndicate.artifactvirtual.com/api/mcp` with `Authorization: Bearer syn_mcp_...`
- **Legacy SSE URL:** `https://syndicate.artifactvirtual.com/api/mcp/sse`
- **OAuth 2.1 + PKCE Connectors:** Point any OAuth 2.1 MCP client directly at `https://syndicate.artifactvirtual.com/api/mcp`—RFC 9728 `/.well-known/oauth-protected-resource`, RFC 8414 `/.well-known/oauth-authorization-server`, and RFC 7591 `/api/mcp/oauth/register` auto-negotiate OAuth authorization and token exchange seamlessly.

### 13.3 Arming the Optional Layer 2 OpenRouter Security Sentinel
1. Add a dedicated, isolated OpenRouter key (`MCP_SENTINEL_OPENROUTER_API_KEY`) to Managed Secret Storage and mount it onto `syndicate-dispatch` (optionally set `MCP_SENTINEL_MODEL`, default `google/gemini-2.0-flash-lite-001`). Never reuse your main application AI key.
2. In **Cockpit → `MCP Hub`**, toggle **Layer 2 OpenRouter Sentinel** to **ON** and choose your failure policy:
   - **`fail_open_programmatic`** (recommended default): If OpenRouter times out, mutating calls remain protected by Layer 1's deterministic rules.
   - **`fail_closed`**: Blocks all `ops`/`trade` mutations whenever OpenRouter cannot return a verdict.
3. Inspect the live **MCP Security Audit Trail** in `MCP Hub` to verify every tool call, latency, Layer 1 status, and Layer 2 risk score.

---

## 14. Guide 14: Operating the FSI Always-Synced Firestore Data Warehouse & Always-On Compute

### 14.1 Hands-Free Persistence Across All 12 Domains
- Syndicate's **FSI Data Warehouse** (`src/server/firestoreWarehouse.ts`) automatically persists `community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, and `asset_management` into owner-isolated `system_warehouse/{domainId}` documents every `2.5s` after local mutations (skipping no-op writes via SHA-256 deduplication) plus a 10-minute `firestore_health_sync` sweep.
- When upgrading Firebase projects to the **Blaze** plan, verify both project billing and the target Firestore database resource (`ai-studio-remixsyndicateal-9515e429-8f22-4350-8b77-110ac6ea4f6c`) are upgraded in Firestore Console; client/server write cooldowns automatically recover within `90s–2m` without clearing live readers.
- Open **Cockpit → `FSI Warehouse`** to inspect live byte sizes (compacted strictly below `820 KB`), revision numbers, checksums, and trigger an on-demand **Force Sync & Reconcile** anytime.

### 14.2 Enforcing Always-On Compute (`min-instances=1`)
Keep `min-instances=1` and unthrottled CPU enforced on `syndicate-dispatch` and `syndicate-mt5-runner` so cold restarts never interrupt WebSockets, scheduled pipelines, or community data synchronization.

---

## 15. Guide 15: Cyanide Autonomous Binance Spot/Futures Execution & Member MT5 Copy-Mirroring

### 15.1 Configuring Cyanide Autonomous Binance Spot & USDT-M Futures
1. Generate an Ed25519 keypair via `POST /api/binance/keygen` (or Cockpit → **`Binance Autonomy`**), register the public key in Binance API Management (Spot + Futures trading enabled, **Withdrawals disabled**), and store `BINANCE_API_KEY` and `BINANCE_ED25519_PRIVATE_KEY` in Google Cloud Secret Manager.
2. In **Cockpit → `Binance Autonomy`**, start with **`dryRun = true`**, choose `executionVenue` (`spot`, `futures`, or `auto`), configure `maxNotionalUsd`, `leverageCap`, `maxDailyLossUsd`, and allowed symbols, then run **Test Cycle** to verify Quant Lab 12-strategy consensus outputs.
3. Arm live execution once verified. Automated **Protection Sweeps** (`POST /api/autonomy/binance/protect`) continuously enforce hard SL, TP1 50% trim + breakeven shift, TP2 exit, and ATR-14 trailing stops. Use **Emergency Flatten** (`POST /api/autonomy/binance/flatten` or MCP `syndicate_flatten_binance_positions`) to liquidate and disarm immediately in any anomaly.

### 15.2 Installing `SyndicateCyanideMirror_MT5.mq5` (Inner Circle & Counsel Members)
1. Click the top-right **Download** icon inside **Settings → `Authentication`** (visible exclusively to **Inner Circle** and **Counsel** members) to save `SyndicateCyanideMirror_MT5.mq5`.
2. In your personal MetaTrader 5 terminal, open **Tools → Options → Expert Advisors**, enable **Allow Algorithmic Trading**, check **Allow WebRequest for listed URL**, and add `https://syndicate.artifactvirtual.com` (and/or your configured Syndicate origin).
3. Copy `SyndicateCyanideMirror_MT5.mq5` into `MQL5/Experts/`, press **`F7`** in MetaEditor to compile with 0 errors, and attach to a single chart (the EA auto-resolves broker symbol prefixes/suffixes and executes across all allowlisted pairs from one chart).
4. Validate first with the default **`InpAutoExecute = false`** (alert-only HUD verification). Once satisfied, set **`InpAutoExecute = true`**, verify your `InpRiskPct` (default `1.0%`) or `InpFixedLot`, and let the EA mirror Cyanide's entries, TP1 50% partial trim + breakeven shift, and daily equity drawdown protection automatically.

---

## 16. Guide 16: Clean Four-Surface Deployment, IPFS Releases & Deterministic Operations

### 16.1 Production Topology (`syndicate-b` · `asia-east1` + IPFS/Cloudflare Edge)
SYNDICATE operates **three Cloud Run containers** plus **decentralized IPFS / Cloudflare Edge hosting** for SYNDROME:

| Surface / Service | Active Revision / Release | Primary URL / Custom Domain | Role & Linkage |
| --- | --- | --- | --- |
| **`syndicate-dispatch`** | `syndicate-dispatch-00149-g8m` | `https://syndicate.artifactvirtual.com` (`https://syndicate-dispatch-kb2wvxgj5q-de.a.run.app`) | Public frontend SPA, docsites (`/docs/`, `/docs/stakeholders/`, `/address.book`), Express API, admin-only Cockpit (`/cockpit`), HUD (`/hud`), Deterministic Session Engine, Persistent Error Ledger, Hawk Position Manager, and `/api/mcp`. Links to runner via `MT5_RUNNER_URL` + `MT5_RUNNER_SECRET` and to SYNDROME via `RADICALS_APP_URL`. |
| **`syndicate-mt5-runner`** | `syndicate-mt5-runner-00033-2fv` | `https://syndicate-mt5-runner-kb2wvxgj5q-de.a.run.app` | Always-on headless Linux + Wine + `Xvfb` MT5 execution terminal. Actively polls `syndicate-dispatch` every `5s` on `/api/desk/mt5/signals` and `/api/desk/mt5/commands`. |
| **`syndicate-radicals`** | `syndicate-radicals-00006-zrp` | `https://syndicate-radicals-kb2wvxgj5q-de.a.run.app` | Standalone air-gapped **SYNDROME** DeFi OS API & fallback static host (`syndrome/server.ts`, `/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`, `/docs/`). |
| **SYNDROME IPFS + Edge Worker** | `SYNDROME v2.4.4` (`syndrome-ipfs-release.json`) | `https://syndrome.artifactvirtual.com` (`_dnslink.syndrome.artifactvirtual.com`) | Decentralized IPFS static hosting pinned via Pinata (CID `bafybeicvlyfwucm2x4g6cgkzgj6dwy4yhpc3muepeniscftgto4kuey5y4`), fronted by `syndrome/edge-worker/worker.ts` (`wrangler.toml`) with live DNSLink resolution and API proxy to `syndicate-radicals`. |

### 16.2 Running a Clean Fresh-Dist Deploy & Dual-Version Sync
1. Synchronize both **SYNDICATE (`/VERSION`)** and **SYNDROME (`/syndrome/VERSION`)** stamps and rebuild fresh:
   ```bash
   npm run version:sync
   rm -rf dist dist-radicals dist-hud api/index.js server.js
   npm run build && npm run build:radicals:all
   ```
2. Deploy all three Cloud Run services together (or pass `--dispatch-only` / `--radicals-only` when updating a single service):
   ```bash
   bash scripts/deploy-cloudrun-all.sh --with-radicals
   ```
3. Publish a new decentralized **SYNDROME** IPFS release (pins `dist-radicals/` including `/docs/` to Pinata, updates `syndrome-ipfs-release.json`, and updates Cloudflare DNSLink):
   ```bash
   npm run release:syndrome:ipfs
   ```
4. Verify live health and inter-service linkage immediately after rollout:
   - `GET https://syndicate.artifactvirtual.com/api/health` → HTTP `200` (`ok: true`)
   - `GET https://syndicate.artifactvirtual.com/api/desk/health/ledger` → HTTP `200` (check `circuitBreaker` and `sessionGate`)
   - `GET https://syndicate-mt5-runner-kb2wvxgj5q-de.a.run.app/health` → HTTP `200` (`xvfbAlive: true`, `terminalAlive: true`, `lifecycle: "running"`)
   - `GET https://syndrome.artifactvirtual.com/api/radicals/v1/health` → HTTP `200`
   - Confirm `/docs/`, `/docs/stakeholders/`, and `https://syndrome.artifactvirtual.com/docs/` return HTTP `200`.

### 16.3 Deterministic Session Windows, Rollover Defense & Error Ledger Recovery
- **24/7 with Deterministic Dead-Zone Blocks (`src/server/tradingSessionEngine.ts`):** Crypto runs 24/7 except during extreme rollover spread spikes; FX & Metals automatically block new entries during the daily NY rollover (`20:45–22:15 UTC`), Asian dead-zone, and late Friday (`>= 18:00 UTC`).
- **Non-Disruptive Hawk Tightening & Friday Flatten (`src/server/hawkPositionManager.ts`):** When open positions enter rollover or Friday close windows, Hawk respects monotonic trailing stops (SL only ratchets toward profit, never widens) and tightens stops to `0.5× ATR` or flattens FX/Metals before weekend gap risk.
- **Persistent Error Ledger & Venue Circuit Breaker (`src/server/tradingErrorLedger.ts`):** Repeated venue or stop-loss errors (`>= 5` consecutive failures within `15m`) automatically pause new entries on the affected venue while keeping position protection sweeps active. Inspect root causes via `GET /api/desk/health/ledger` and reset the breaker after remediation with `POST /api/desk/health/ledger/acknowledge`.

### 16.4 SYNDROME `RadicalsFlashVault` Mode & Safe Signing
- All on-chain write hooks inside `/syndrome/hooks/` (`useIso12V3Liquidity`, `useIso12V3Swap`, `useIso12Vault`, `useIso14Consensus`, `useRadiationPresence`, `TokenStudioSuite`) run `simulateContract()` before requesting a wallet signature and await `waitForTransactionReceipt()` to prevent dropped or reverting transactions.
- `/api/radicals/v1/flash/state` intentionally reports **Treasury Preview** mode (`deployed: false`) until `RadicalsFlashVault` is deployed via `contracts/v2/script/DeployRadicalsV2.s.sol` and `RADICALS_FLASH_VAULT_ADDRESS` is configured on `syndicate-radicals`.
- For complete SYNDROME dApp documentation (Cyanide Local WebLLM, 19-suite UI, IPFS/Cloudflare Worker, and standalone APIs), jump to [`syndrome/docs/`](https://syndrome.artifactvirtual.com/docs/).

> *Looking for surgical cross-module combinations? Read [Tips & Tricks (`TIPS_AND_TRICKS.md`)](./TIPS_AND_TRICKS.md).*
