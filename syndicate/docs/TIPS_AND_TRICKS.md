# Tips & Tricks — Surgical Workflows & Feature Combinations

> **Document Classification:** Advanced Operator Playbooks & Cross-Module Combinations  
> **Release Version:** v2026.12 (`v4.9.1`) · Syndicate Autonomous Systems  
> **Maintained By:** Artifact Virtual (`AV`)

SYNDICATE is built as a connected workspace where market charts, geospatial telemetry, local 96D vectors, live Web3 flows, and Cyanide AI feed directly into one another. Instead of treating each tab as an isolated screen, combine modules using the repeatable playbooks below.

---

## 1. Geopolitical Divergence -> Chart Node -> Execution Cut (Flashpoint + Desk)

**Goal:** Turn an active chokepoint or conflict spike into an anchored candlestick thesis with deterministic risk exits.

1. **Isolate the Shock Cluster on Flashpoint:**
   - Switch **Flashpoint** to **3D Globe** (`Globe` toggle) and enable **Chokepoints**, **Conflicts**, **Silicon**, and **Satellites** layers alongside **Maritime** (`Compass`) and **Flights** (`Plane`).
   - Click any high-severity node. **Node Focus Dimming** automatically lowers the opacity of unrelated maritime tracks, subsea cables, and background markers so only your selected node, its vector-similar entities, and correlation arcs remain bright.
2. **Verify Confirming vs Diverging Pricing (`FX: SMART`):**
   - Keep toolbar badge at **`FX: SMART`** to check whether linked instruments (`WTI`, `XAU`, `NVDA`, `DXY`) are **confirming** or **diverging** from the physical disruption. Click any ticker chip inside the quick inspector to inspect asset sensitivity.
3. **Anchor the Divergence Directly on Desk Candles:**
   - Jump to **Desk**, select the exposed ticker (e.g., `WTI` or `XAU`), and click the **Lightbulb icon** at the bottom-left of the chart canvas to drop a permanent **Chart Idea Node** right onto the exact breakout/rejection candle.
4. **Cross-Check Orderflow Before Staging Risk:**
   - Open the right-hand **`Setups`** tab and toggle between **`Intraday Cut` (42 bars)** and **`Swing Cut` (68 bars)**.
   - Confirm institutional absorption using the **10-bin Volume-by-Price (`POC`)** histogram and **32-Bar Real Candle CVD** before picking your invalidation tier on the **Adverse Exit Strategy ("If Market Goes Against Us")** chart (`01. Early Trim -0.35R`, `02. Scratch Escape -0.10R`, `03. Hard Stop -1.00R`).

---

## 2. Latent Cross-Silo Contagion Hunting (96D Recon + T-24h Scrubber)

**Goal:** Surface secondary risks that no single news wire or table reports on its own.

1. **Scrub Kinematic Drift (`T-24H` -> `LIVE`):**
   - On **Flashpoint**, drag the bottom time scrubber backward toward **`T-24H`** and hit **Play** to watch AIS tanker convoys and ADS-B reconnaissance flights evolve over the trailing 24 hours.
2. **Run a Dual-Radius Geodesic Vicinity Scan:**
   - Open **`AGENT OVERLAY`** -> **`Vicinity`** (`400 km` to `1,800 km`).
   - Because the client-side `IndexedDB` engine pairs distinct domains (`earthquake + silicon`, `conflict + chokepoint`, `fire + port`), inspect the **Latent Edge Micro-Events** card at the midpoint between disparate nodes (for example, an M5.0+ seismic tremor within 600 km of EUV lithography clusters).
3. **Trace Multi-Hop Contagion Chains:**
   - Switch **`AGENT OVERLAY`** to **`Chain`** and run **`MAP LATENT CHAIN`** with a thesis query (e.g., `"Hormuz LNG blockage into European power yields"`).
   - The 96D engine blends cosine similarity (`52%`), shared ontology (`26%`), and geodesic distance decay (`22%`) with a `1.14x` cross-silo diversity bonus to draw golden dashed multi-hop contagion links and a `0–100%` Contagion Score.
4. **Automate via Natural Language:**
   - Ask Cyanide directly: *"Scan a 900km vicinity around Taiwan Strait and map similarity chains across semiconductor and energy assets"* to trigger `RECON_MAP_TOOL` (`FULL_RECON_SWEEP`) automatically.

---

## 3. Dual-Asset Spread Verification + Git Journal Branching + Pine Export

**Goal:** Research a macro regime hypothesis with versioned notes and export the rules straight to TradingView.

1. **Split-Chart Cross-Asset Overlay (`Dual View`):**
   - In the **Desk** chart toolbar, click the **`Columns` (`Compare Two Charts Side by Side`)** button to place two synchronized instruments side by side (e.g., `XAU` vs `DXY` or `WTI` vs `SPX`).
   - Click the **`LineChart`** structural trendline button in each pane to fit parallel linear regression envelopes (`R1` resistance, `EQ` equilibrium, `S1` support) cleanly without obscuring candles.
2. **Branch Hypotheses Like Code in Workspace Journal:**
   - Navigate to **Workspace → `Journal`** (`BookOpen` icon) and create a dedicated hypothesis branch (`branch`, e.g., `q4-real-yield-inversion`) before committing catalyst checkpoints (`commit`).
   - Whenever anthesis breaks, inspect diffs or run `rollback` to restore clean baseline sizing notes without losing prior post-mortems. Saved commits auto-index into your local 96D Vector KB.
3. **Stress-Test Across Bull / Base / Bear Matrix & Export Pine v5:**
   - Switch cleanly to **Workspace → `Matrix`** (`Sparkles`) to verify cross-asset correlations and geopolitical regime weights, then jump to **Workspace → `Pine Studio`** (`FileCode`) to parameterize ATR/CVD breakout rules and copy valid **Pine Script v5** source.

---

## 4. God-Eye Whale Flow + Live Browser RAG + Monte-Carlo Stress Shield

**Goal:** Pair real-time on-chain wallet surveillance with instant document indexing and portfolio tail-risk sizing.

1. **Track Smart-Money Accumulation vs Distribution (`Ledger → Espionage`):**
   - Open **Ledger** -> **`Espionage`** to inspect the real-time `/api/web3/wallet-stream` tape (`ACCUMULATE` vs `DISTRIBUTE`) alongside watched multi-chain wallets.
2. **One-Click Web3 Co-Browsing Straight into 96D RAG (`Ledger → Browser`):**
   - Open an on-chain governance forum post, Solscan contract, or DeFiLlama protocol dashboard inside **Ledger → `Browser`** (powered by headless Chromium Playwright streaming with an SSRF-guarded HTTP reader fallback).
   - Click **Index to Vector KB** so Cyanide immediately retrieves exact protocol parameters and contract data alongside your live portfolio balances.
3. **Stress-Test Tail Risk Before Allocating (`Ledger → Portfolio`):**
   - Switch back to **`Portfolio`** to run the **Geopolitical Stress Simulator** (`10% σ` through `45% σ` shocks) and inspect `+30D / +90D / +180D` **Monte-Carlo Drift-Diffusion (`P90 / P50 / P10`)** quantiles, `95% Daily VaR`, and `99% Expected Shortfall (CVaR)`.

---

## 5. Ambient Cyanide Execution (Inline Charts, Opacity Pop-Out & BYOK)

**Goal:** Keep 100% chart/map visibility while running continuous Cyanide research and tool calls.

1. **Zero-Context-Switch Analytical Queries:**
   - Thanks to Cyanide's **Minimal Navigation Policy**, asking analytical prompts keeps your current screen locked in place while embedding live interactive candlestick widgets (```` ```chart ````) and directional setups (```` ```signal ````) inline inside the chat thread.
   - Only ask *"Take me to Flashpoint"* or *"Switch to Pine Studio"* when you genuinely want tabs to change.
2. **See-Through Pop-Out Floating Window (`Blend` Slider):**
   - Click the **Pop Out (`ExternalLink`)** button in the Cyanide Drawer header to detach **`FloatingMiniChatWindow`**, drag its grip bar anywhere over Desk candles or the 3D Globe, and resize any left/right/bottom corner edge.
   - Click the **`Blend` (Transparency)** icon in its header and slide opacity between `15%` and `100%` so price candles remain visible directly behind the frosted glass surface.
3. **Watch the State Orb + Telemetry Badges:**
   - Every response logs exact **duration (`ms`)**, **tool count**, and **estimated tokens**, while the 3D WebGL orb shifts hue cleanly between `Idle` (teal), `Listening` (emerald), `Thinking` (amber/violet RAG sweep), and `Executing / Speaking`.
4. **Bypass Platform Quotas Locally (`BYOK`):**
   - Open **Settings → `AI Keys (BYOK)`**, select `Gemini Compat`, `OpenAI Compat`, `Anthropic Compat`, or `Grok Compat`, and validate your personal key via `Test Endpoint`. Keys remain stored locally in browser storage and automatically bypass daily platform credit caps.

---

## 6. Mobile HUD, Counsel Execution Bridge & Hybrid Docs Search (`⌘K`)

**Goal:** Take Syndicate telemetry off-desktop, wire automated broker execution, and retrieve any spec in milliseconds.

1. **Zero-Storage Token-Only Handheld HUD:**
   - Under **Settings → `Authentication` → `PERSONAL HUD TOKEN`**, copy your unique token (or click **`Rotate`** anytime to invalidate old sessions) and download native wrappers: **PC / Mac (`.html`)**, **Android (`.apk` package)**, or **iOS (Apple `.mobileconfig` profile)**—or open `/hud` live.
   - Tune **Haptic Sensitivity** (`low | medium | high`) in Settings; preference syncs instantly to Cloud Firestore for HUD gesture feedback.
   - Because the standalone HUD holds your Bearer token strictly in volatile JS memory (never `localStorage`), locking or closing the tab leaves zero credential traces.
2. **Automate MT4 / MT5 & TradingView Execution (`Counsel` & `Inner Circle`):**
   - Under **Settings → `API & Bridge`**, generate a **`syn_desk_*`** Bridge Token to download ready-to-compile **MetaTrader 5 (`.mq5`)**, **MetaTrader 4 (`.mq4`)**, or **TradingView Pine Script (`.pine`)** bridge templates, or supply an HTTPS endpoint to receive `X-Syndicate-Signature` (`HMAC-SHA256`) live setup payloads.
3. **Instant Vectorized Docs & In-App Replay:**
   - Inside `/docs/`, press **`⌘K`** (or `/`) from anywhere to run fused **HNSW (96D) + Okapi BM25 + TF-IDF** search across every API route, formula, and workflow.
   - Need a refresher inside the main terminal? Open **Settings → `Authentication`** and scroll to the bottom action bar to launch **Replay Welcome Tutorial** anytime.

---

## 7. World Journal -> AI Chart Nodes -> Zero-Trust Vercel Sync (Cockpit + Desk)

**Goal:** Keep live Desk charts, `ChartNode` setups, and Cyanide briefs synchronized from the Primary Backend with institutional continuity and zero computational drag on the public app.

1. **Pin Core Theses in Cockpit AI Gateway (`AI Gateway → Memories`):**
   - Store verified desk hypotheses, central-bank pivots, and invalidation triggers as **Pinned Memories** and verify one or more HTTPS providers (Anthropic, OpenAI, Gemini, Grok, Qwen, HuggingFace, Ollama Cloud, or OpenRouter) so the key drawer collapses automatically and populates discovered models.
2. **Synthesize Non-Duplicative Macro Continuity (`Deterministic World Journal`):**
   - Trigger or schedule **Next Journal Entry**. Each generation conditions on the **previous 2 journal items** plus fresh headlines and live quotes, enforcing anti-trigram linguistic novelty before feeding directly into scheduled Cyanide reports.
3. **Keep Serverless Warm & Push Signed Deltas (`Cloud & Keep-Warm → Zero-Trust Signed State Bridge`):**
   - Arm the **Vercel Keep-Warm Heartbeat** against your canonical HTTPS deployment and click the icon-only **UploadCloud** button (or let automated pipelines finish) to dispatch HMAC-SHA256 signed `quotes`, `cn_auto_*` `ChartNode` setups with computed trendlines, proprietary `deskTelemetry`, and Cyanide briefs straight into `POST /api/autonomy/bridge/ingest`.
   - Connected public **Desk** clients receive the new candlestick annotations (`chart_node_upsert`), price ticks (`quotes_sync`), and desk stats (`desk_telemetry_sync`) instantaneously over SSE without refreshing the page.

---

## 8. Dry-Run Wire Verification -> Headless Wine Runner -> 24/7 Live Execution (`v3.0.0`)

**Goal:** Prove that every Cyanide execution setup compiles, parses cleanly through the `MQL5/Files` local bridge on Wine MT5, and keeps running 24/7 across container restarts even when every browser window is closed.

1. **Validate Wire Formatting in Primary Backend (`Cockpit → MT5 Execution`):**
   - Run **Test Pipeline Dispatch** in `DRY_RUN` mode. Expand the latest entry in the **Dispatch Audit Log** to verify that `verifyAndFormatExecutionPayloads()` reports green across all checks: exact 14-column pipe split, directional `SL / Entry / TP1 / TP2` ordering, `>= 1.5:1` R:R, and valid `X-Syndicate-Signature` HMAC headers.
2. **Verify Headless Wine EA Sync, Compile & Telemetry Before Arming Live:**
   - Probe your **Headless MT5 Runner** and click **Soft Restart & Recompile** to pull the latest `SyndicateDeskEA_v2.mq5` (`v2.00`), compile cleanly (`0 errors, 0 warnings`) via `metaeditor64.exe`, and inspect the `[MT5]`/`[EA]` UTF-16LE journal tail.
   - Confirm that the **Desk Telemetry Sidebar Card** on `syndicate.artifactvirtual.com` switches from `Awaiting EA` to `LIVE` balance/equity/deal metrics via the HMAC-signed Primary Backend bridge.
3. **Arm Restart-Proof 24/7 Execution:**
   - Switch Cockpit → `MT5 Execution` to **`LIVE`** (saved persistently to `desk_config/primary` via GCP SA auth so container restarts never revert to `DRY_RUN`). Every qualifying Cyanide setup (`conviction >= 65`, fresh OHLCV/ATR-14 geometry) now sizes lots automatically from stop distance, trims `50%` at `TP1`, shifts stop-loss to breakeven `+` buffer, and streams realized deals straight into **`The Desk`** Telemetry Drawer (`Profit Factor`, `Expectancy`, `Sharpe`, `Sortino`, and Per-Asset PnL) around the clock.

---

## 9. Mobile Gemini MCP Ops + Dual-Layer OpenRouter Sentinel

**Goal:** Monitor and command Syndicate's live trading desks, pipelines, and warehouse directly from Gemini on your phone without exposing account or secret mutation surfaces.

1. **Split Read vs. Ops/Trade Tokens (`Cockpit → MCP Hub`):**
   - Mint a `read`-only `syn_mcp_*` token for everyday mobile sitreps (`daily_desk_sitrep`, `risk_and_drawdown_check`, live MT5/Binance telemetry, and FSI warehouse status). Because read tools bypass Layer 2 OpenRouter inspection, mobile responses return instantaneously.
   - Mint a separate `read+ops+trade` token with tighter RPM caps and **Layer 2 OpenRouter Security Sentinel** enabled (`MCP_SENTINEL_OPENROUTER_API_KEY`) whenever you want remote programmatic control over `syndicate_run_pipeline`, `syndicate_update_mt5_guardrails`, or `syndicate_flatten_binance_positions`.
2. **Verify Sentinel Verdicts in Real Time:**
   - Open `Cockpit → MCP Hub` to audit every tool invocation, Layer 1 programmatic check, and Layer 2 Sentinel `riskScore`. Even if a prompt injection attempts to alter passwords, Owner grants, or exfiltrate secrets, Layer 1 hard-blocks it before execution and redacts all egress outputs.

---

## 10. Zero-Loss FSI Warehouse + Always-On Compute Hygiene

**Goal:** Deploy new backend revisions or handle heavy community bursts with zero lost posts, chart nodes, comms threads, or billing entitlements.

1. **Lock Always-On Compute:**
   - Keep `min-instances=1` and unthrottled CPU enforced across `syndicate-dispatch` and `syndicate-mt5-runner`.
2. **Pre-Deploy Force Flush (`Cockpit → FSI Warehouse` or MCP):**
   - Before pushing a major backend revision, trigger `syndicate_sync_firestore_warehouse` (with `force: true`) or click **Force Sync** in Cockpit to snapshot all 12 domains (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) + `manifest` cleanly below the `820 KB` ceiling. On boot, the new container hydrates and union-merges every domain automatically.

---

## 11. Dual-Venue Cyanide Autonomy (Binance + MT5) & Inner Circle Member Mirroring

**Goal:** Run Cyanide autonomously across both Binance Spot/USDT-M Futures and The Desk MT5 while letting Inner Circle & Counsel members mirror live Cyanide MT5 trades safely into their own brokerage accounts.

1. **Coordinate Quant Lab Cthulu v6 Consensus, Correlation Hedging & Active Watchdog:**
   - Run `syndicate_quant_run_backtest` (9 ensemble weighting modes) and `syndicate_run_binance_cycle` for Ed25519-signed crypto Spot/Futures execution alongside `mt5_execution_dispatch` and `POST /api/desk/execution/scan-all` for correlated multi-asset FX/metals/energy/index pairs (`0.35x–1.35x` balance-adaptive sizing + mixed Market/Limit hedges), continuously managed every 30s by Cyanide's 5-stage Active Watchdog and operator-toggleable **Daily Drawdown Halt** / **Aggressive Mode** controls.
2. **Frictionless Member Onboarding (`SyndicateCyanideMirror_MT5.mq5`):**
   - Inner Circle and Counsel members open **Settings → `Authentication`**, verify their metallic **SYNDICATE Membership Card**, and click the **top-right Download icon** to grab their pre-tokenized `SyndicateCyanideMirror_MT5.mq5`.
   - Because the member EA polls `GET /api/bridge/cyanide/signals?format=mt` read-only with `InpAutoExecute = false` by default, members can verify broker symbol auto-resolution (e.g., `XAUUSD` → `GOLD`) on their own account before enabling automated 1% risk mirroring and TP1 partial breakeven management.

