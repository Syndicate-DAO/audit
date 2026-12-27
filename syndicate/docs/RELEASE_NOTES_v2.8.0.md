# SYNDICATE `v2.8.0` Release Notes

> **Release Tag:** `v2.8.0` (`v2026.12`)  
> **Release Date:** December 13, 2026  
> **Classification:** Feature Release — Autonomous MT5 Execution Pipeline, Wire-Format Monitor & Proprietary Desk Telemetry  
> **Maintained By:** Artifact Virtual (`AV`) · Syndicate Autonomous Systems

---

## 1. Executive Summary

**SYNDICATE `v2.8.0`** closes the loop between **Cyanide AI quantitative trade synthesis**, **Primary Backend autonomous orchestration**, **MetaTrader 5 live broker execution**, and **public-facing proprietary desk transparency**.

Every Cyanide trade setup is now mathematically grounded in live OHLCV candles (`ATR-14`, `EMA-20/50`, `RSI-14`, 20-bar structure swings), serialized into both an HMAC-SHA256 signed JSON webhook (`syndicate.trade_setup.v2`) and a zero-dependency 14-column pipe record for MetaTrader 5, verified in real time inside the Cockpit before and after dispatch, executed by **`SyndicateDeskEA_v2.mq5`** with dynamic equity-percentage sizing and TP1 breakeven automation, and streamed back into SYNDICATE's new **Proprietary Desk Account Telemetry** sidebar card and full-height analytics drawer.

---

## 2. Highlights & New Capabilities

### 2.1 Execution-Grade Cyanide Trade Setup Engine v2
- **Deterministic Quantitative Anchoring (`src/server/tradeSetupEngine.ts`):** Computes real `ATR(14)`, `EMA(20)`, `EMA(50)`, `RSI(14)`, and trailing 20-bar structural swing levels directly from live OHLCV candles before constructing a `syndicate.trade_setup.v2` packet.
- **Hard Execution Safety Gates:** Enforces strict directional geometry (`SL < Entry < TP1 < TP2` for `BUY`, `SL > Entry > TP1 > TP2` for `SELL`), minimum `1.5:1` risk-reward ratio, quote freshness (`<= 5 minutes`), conviction floor (`>= 65`), and configurable symbol allowlists (`XAUUSD`, `EURUSD`, `BTCUSD`, `USOIL`, `NAS100`, etc.).
- **Explicit `NO_TRADE` Abstention:** When volatility, structure, or conviction fail validation, the engine emits an explicit `NO_TRADE` audit decision instead of dispatching a weak setup.

### 2.2 Primary Backend Orchestration (`mt5_execution_dispatch`) & Cockpit Monitor
- **Pipeline-Native Orchestration (`src/autonomy/engine.ts`):** Adds the scheduled `mt5_execution_dispatch` pipeline alongside `daily_trade_setup` integration so all live execution evaluations run strictly on the always-on Primary Backend control plane (`syndicate-dispatch`) rather than ephemeral serverless workers.
- **Dedicated `MT5 Execution` Cockpit Tab (`src/cockpit/components/DeskExecutionView.tsx`):**
  - Displays live **Monitor KPIs** (dispatched setups, `NO_TRADE` abstentions, format verification pass rate, webhook success count, MT5 EA connection & heartbeat status).
  - Runs **`verifyAndFormatExecutionPayloads()`** on every single dispatch—round-trip parsing the exact 14-column MT5 pipe line (`StringSplit('|')`), validating `syndicate.trade_setup.v2` JSON structure and HMAC-SHA256 headers, and surfacing exact diffs or field errors if anything drifts.
  - Provides one-click **Test Pipeline Dispatch** (`DRY_RUN` or `LIVE`), **Test Outbound Webhook**, **Rotate `syn_mt5_` Token**, and **Download `SyndicateDeskEA_v2.mq5`**.

### 2.3 MetaTrader 5 Expert Advisor v2.0 (`SyndicateDeskEA_v2.mq5`) & TradingView Bridge
- **Pre-Wired `.mq5` Generator (`src/server/mt5DeskEaGenerator.ts`):**
  - Polls `GET /api/desk/mt5/signals?format=mt5_pipe` on a configurable interval and acknowledges fills/rejections via `POST /api/desk/mt5/ack`.
  - **Dynamic Equity-% Risk Lot Sizing:** Calculates exact broker-normalized lot sizes from `AccountEquity × RiskPct` divided by stop-loss distance in tick value, clamped to `VOLUME_MIN`/`VOLUME_MAX`/`VOLUME_STEP` and `InpMaxLot`.
  - **Automated TP1 Partial Close & Breakeven:** Automatically closes `50%` of the position at `TP1` and moves stop-loss to entry (`+` configurable buffer points) to protect capital while letting runners target `TP2`.
  - **Risk & Replay Safeguards:** `GlobalVariable` setup-ID deduplication, max spread filter, max concurrent open trades cap, daily drawdown circuit breaker, and **`DRY_RUN` enabled by default** until the operator explicitly arms `LIVE`.
  - **Live Telemetry Push:** Sends real-time account balance, equity, margin, floating PnL, open positions, and closed deals back to `POST /api/desk/mt5/telemetry` every 30 seconds and immediately on `OnTradeTransaction`.

### 2.4 Proprietary Desk Account & Trade Telemetry Sidebar + Stats Drawer
- **Compact Sidebar Telemetry Card (`src/components/DeskTelemetrySidebarCard.tsx`):** Docked cleanly in the main left sidebar of `syndicate.artifactvirtual.com` showing SYNDICATE's own proprietary trading desk snapshot (Equity, Net/Floating PnL, Win Rate, Profit Factor, Drawdown, EA heartbeat status). Completely independent of user accounts or user broker logins.
- **Full-Height Analytics Drawer (`src/components/DeskTelemetryDrawer.tsx`):** Expands on click to reveal:
  - Interactive **Equity & Drawdown Curve**
  - Server-computed institutional ratios: **Win Rate**, **Profit Factor**, **Expectancy ($/trade)**, **Avg Win / Avg Loss**, **Sharpe Ratio**, **Sortino Ratio**, **Max & Current Drawdown**, **Best/Worst Trade**, and **Win/Loss Streaks**
  - **Per-Asset Breakdown**, **Open Positions**, **Closed Deal History**, and **Recent Cyanide Execution Setups**
- **Cross-Deployment Bridge Sync (`src/autonomy/intelligenceBridge.ts`):** The Primary Backend replicates proprietary `deskTelemetry` snapshots and `executionAudit` summaries across the existing HMAC-SHA256 bridge (`POST /api/autonomy/bridge/ingest`), emitting live `desk_telemetry_sync` SSE events to connected edge clients.

### 2.5 Firestore Security & GitHub Release Automation
- **Firestore Collections & RLS (`firebase-blueprint.json`, `firestore.rules`):** Added and deployed schema-validated rules for `/desk_telemetry/{docId}`, `/desk_telemetry/{docId}/equity_points/{bucketId}`, `/desk_trades/{dealId}`, and `/desk_execution_setups/{setupId}` (public read for proprietary desk telemetry; strict server/operator write isolation).
- **Hardened CI & Release Pipelines (`.github/workflows/ci.yml`, `.github/workflows/changelog-discord.yml`):**
  - CI now enforces `npm run version:check` and `npx eslint firestore.rules` on every push and PR.
  - Release workflow now stages `README.md` + all synced manifests on both manual and automatic bumps, automatically creates/updates the GitHub Release (`v2.8.0`) from `docs/RELEASE_NOTES_v2.8.0.md` (or `CHANGELOG.md`), and announces the release to Discord.

---

## 3. New Endpoints Summary

| Scope | Method & Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| **Public Telemetry** | `GET /api/desk/telemetry` | Public | Proprietary desk account balance, equity, ratios, equity curve, open positions, closed trades, and recent Cyanide setups. |
| **MT5 EA Feed** | `GET /api/desk/mt5/signals` | `X-Desk-Token` (`syn_mt5_*`) | Pending execution setups (`?format=mt5_pipe` 14-column pipe or JSON `syndicate.trade_setup.v2`). |
| **MT5 EA Ack** | `POST /api/desk/mt5/ack` | `X-Desk-Token` (`syn_mt5_*`) | Execution receipt (`EXECUTED`, `DRY_RUN`, `REJECTED`, `EXPIRED`, `CLOSED`) with MT5 ticket & fill price. |
| **MT5 EA Telemetry** | `POST /api/desk/mt5/telemetry` | `X-Desk-Token` (`syn_mt5_*`) | Live desk account equity, margin, open positions, and closed deals push (recomputes ratios server-side). |
| **Operator Config** | `GET/PUT /api/desk/execution/config` | Owner / Admin | Configure execution mode (`DRY_RUN`/`LIVE`), risk %, TP1 partial/BE, symbol allowlist, webhook URL, and inspect dispatch audit logs. |
| **Token & Testing** | `POST /api/desk/execution/token/rotate`, `/webhook/test`, `/simulate-setup` | Owner / Admin | Rotate `syn_mt5_*` credentials, send signed webhook probe, or trigger format-verified simulation setup. |
| **EA Download** | `GET /api/desk/mt5/ea` | Owner / Admin | Download pre-wired `SyndicateDeskEA_v2.mq5` (`?format=json` returns TradingView Pine alert template as well). |
| **Operator Cockpit** | `GET /api/autonomy/execution/state`, `PUT /config`, `POST /token/rotate`, `/test-dispatch`, `/webhook/test`, `GET /ea` | Cockpit OAuth Operator | Manage `mt5_execution_dispatch` pipeline, wire-format verifier monitor, and EA bundle directly from `/cockpit`. |

---

## 4. Environment Variables & Upgrade Checklist

### New Optional Environment Variables (`.env.example`)
- `DESK_EXECUTION_SECRET` — Dedicated HMAC signing secret for `syn_mt5_*` desk tokens & outbound execution webhooks (falls back to `DESK_BRIDGE_SECRET` → `AUTONOMY_BRIDGE_SECRET` → `SESSION_SECRET`).
- `DESK_EXECUTION_WEBHOOK_URL` — Default HTTPS target receiving signed `syndicate.trade_setup.v2` JSON packets.
- `VERCEL_KEEPWARM_URL` / `SYNDICATE_BRIDGE_TARGET_URL` — Canonical edge origin for Keep-Warm heartbeat & HMAC bridge pushes (`https://syndicate.artifactvirtual.com`).
- `DISCORD_AUTOMATION_ENABLED` — Enables automated Discord broadcasts from the Primary Backend & GitHub Actions (`true`).

### Production Rollout Checklist
1. **Primary Backend (`syndicate-dispatch`):** Deploy updated image with `AUTONOMY_BRIDGE_SECRET`, `VERCEL_KEEPWARM_URL`, `FIREBASE_PROJECT_ID=syndicate-b`, and optional `DESK_EXECUTION_SECRET` / `DESK_EXECUTION_WEBHOOK_URL`.
2. **Edge Portal (`syndicate.artifactvirtual.com`):** Confirm matching `AUTONOMY_BRIDGE_SECRET` in Production env vars and redeploy so `/api/desk/telemetry`, `/api/autonomy/bridge/ingest`, and the sidebar telemetry card/drawer go live.
3. **Firestore Rules:** Verify `firestore.rules` deployed cleanly (already validated with 0 ESLint warnings/errors).
4. **MetaTrader 5 Terminal:**
   - Open `/cockpit` → **`MT5 Execution`** → rotate/copy your `syn_mt5_*` token and click **Download `SyndicateDeskEA_v2.mq5`**.
   - In MT5: `Tools → Options → Expert Advisors → Allow WebRequest for listed URL` and add your Primary Backend / Syndicate HTTPS origin.
   - Compile in MetaEditor (`F7`), attach to a chart with `InpDryRun = true`, run **Test Pipeline Dispatch** from Cockpit to confirm green 14-column pipe & JSON verification plus live telemetry heartbeat in the sidebar, then switch to `LIVE` when ready.

---

## 5. Verification Matrix

- **Version Synchronization:** `npm run version:check` — zero drift across `/VERSION`, `package.json`, `package-lock.json`, `src/lib/version.ts`, `README.md`, `docs/index.html`, `docs/stakeholders/index.html`, and all 20 specification markdown files.
- **Automated Test Suite:** `npm test` — full security, governance, version sync, changelog automation, autonomy control plane, hybrid search, payments, HUD, and desk execution/telemetry suites passing.
- **Firestore Security Rules:** `npx eslint firestore.rules` — 0 errors, 0 warnings.
- **Build & Type Safety:** `npm run build` + `npm run lint` (`tsc --noEmit`) — clean zero-error compilation.
