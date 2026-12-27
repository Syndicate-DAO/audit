# SYNDICATE `v3.0.0` Release Notes

> **Release Tag:** `v3.0.0` (`v2026.12`)  
> **Release Date:** December 13, 2026  
> **Classification:** Major Production Milestone — 24/7 Headless Wine MT5 Execution, Local File Bridge, Restart-Proof Persistence & Cross-Deployment Sync  
> **Maintained By:** Artifact Virtual (`AV`) · Syndicate Autonomous Systems

---

## 1. Executive Summary

**SYNDICATE `v3.0.0`** graduates the **Autonomous Proprietary Desk Trading Stack** into full 24/7 live cloud production with zero Windows VPS dependency, zero browser-session dependency, and full cold-start / container-restart resilience across all three runtime tiers:

1. **Primary Backend Autonomy Controller (`syndicate-dispatch`)** — Always-on OHLCV/ATR quantitative evaluation engine, Wire-Format Verifier, and signed bridge publisher.
2. **Headless Linux + Wine MetaTrader 5 Runner (`syndicate-mt5-runner`, `RUNNER_VERSION = 3.0.0-mt5-runner`)** — Always-on single-instance Gen2 Debian Bookworm container running `Xvfb`, Wine64, MetaEditor64, and `terminal64.exe` connected to live broker servers (`XMGlobal-MT5 10`).
3. **Public Edge Portal (`syndicate.artifactvirtual.com`)** — Zero-trust HMAC-SHA256 bridge receiver delivering real-time desk equity, closed deals, open positions, and `LIVE` arming state to the public sidebar card & analytics drawer.

---

## 2. Major Capabilities & Production Fixes in `v3.0.0`

### 2.1 Headless Linux + Wine MT5 Container Runner (`mt5-runner/`)
- **Debian Bookworm + WineHQ Container (`mt5-runner/Dockerfile`, `entrypoint.sh`):** Boots `Xvfb` headless display, Wine MT5 terminal, automatic EA source synchronization (`GET /api/desk/mt5/ea-source`), headless `metaeditor64.exe /compile` verification (`0 errors, 0 warnings`), ephemeral `mt5.ini` / `common.ini` / `SyndicateDeskEA_v2.set` synthesis with CRLF-injection sanitization, and a crash-bounded watchdog (`MAX_CRASHES_IN_WINDOW = 5` / `10m`) plus `/healthz`, `/readyz`, `/status`, and `/restart` HTTP control endpoints.
- **Native UTF-16LE MT5 & EA Journal Reader (`readMt5TextFile` / `readLatestMt5Logs`):** Correctly decodes MetaTrader 5 UTF-16LE (BOM and BOM-less) `YYYYMMDD.log` terminal and `[EA]` Expert journal files, scrubs sensitive credentials (`sanitizeLogLines`), and surfaces live connection, symbol-sync, and trade logs in Cockpit → `MT5 Execution`.

### 2.2 Local `MQL5/Files` Bridge & `SyndicateDeskEA_v2.mq5` (`v2.00`) Reliability
- **Zero-Failure Wine File Bridge (`InpUseLocalFileBridge=true`):** Bypasses Wine Schannel/TLS quirks on MetaTrader `WebRequest()` by letting the Node.js `supervisor.mjs` bridge and `SyndicateDeskEA_v2.mq5` exchange validated records atomically inside `MQL5/Files/`:
  - `MQL5/Files/syndicate_signals.txt` — Pending 14-column `syn_mt5` trade setup lines fetched by the supervisor (`GET /api/desk/mt5/signals?format=mt&limit=10`).
  - `MQL5/Files/syndicate_acks.jsonl` — Written by the EA on signal placement/rejection/dry-run and forwarded to `POST /api/desk/mt5/ack`.
  - `MQL5/Files/syndicate_telemetry.json` — Written by `PushDeskTelemetry()` every 10–30s (and immediately on `OnTradeTransaction`) and forwarded to `POST /api/desk/mt5/telemetry`.
- **EA String-Buffer Truncation Fix (`src/server/mt5DeskEaGenerator.ts`, `mt5-runner/fallback/SyndicateDeskEA_v2.mq5`):** Replaced `StringFormat` assembly of closed-trade arrays and header JSON (which silently truncated long deal histories inside MQL5 fixed buffers) with unbounded direct string concatenation, enabling complete multi-dozen closed deal histories and account metrics to flush cleanly.

### 2.3 Restart-Proof Cloud Persistence & 24/7 Autonomous Scheduling
- **Server-Side Firestore SA-Token Persistence (`src/server/deskTelemetryStore.ts`, `src/autonomy/engine.ts`):**
  - Ephemeral container restarts or new revisions no longer revert `armingMode` (`LIVE` vs `DRY_RUN`), `tokenVersion` (`syn_mt5_<v>`), `mt5RunnerUrl`, execution guardrails, `desk_execution_audit/primary`, or `autonomy_control/primary` pipeline schedules back to defaults.
  - Non-secret operational configuration persists atomically via Service Account OAuth Bearer authentication (`readServerFirestoreDoc` / `writeServerFirestoreDoc`) while keeping `DESK_TOKEN_SECRET`, `executionWebhookSecret`, broker passwords, and `AUTONOMY_BRIDGE_SECRET` strictly outside Firestore.
  - `ensureDeskHydrated()` guarantees single-flight cold-start hydration before handling `/api/desk/mt5/*`, `/api/autonomy/execution/*`, or `executeCyanideDeskPipelineEvaluation()`.
  - Supports `DESK_ARMING_MODE=LIVE|DRY_RUN` environment override on fresh boot.
- **Browser-Closed 24/7 Heartbeat Trigger (`notifyRunnerHeartbeat`):**
  - Even if no operator browser is open and even if `syndicate-dispatch` scales or experiences timer jitter, every authenticated 10-second `GET /api/desk/mt5/signals` poll from the always-on `syndicate-mt5-runner` triggers a 60s-throttled `evaluateDuePipelines('auto_clock')` sweep in `src/autonomy/engine.ts` (`server.ts`), keeping `mt5_execution_dispatch` and `signals_engine` evaluating automatically across market sessions.

### 2.4 Secret Manager Lifecycle & Zero-Trust Cross-Deployment Sync
- **Secret Manager Sync Automation (`mt5-runner/update-secrets.sh`, `restart-runner.sh`, `deploy-cloudrun.sh`):**
  - Prevents `--update-secrets` plaintext-vs-secret collision errors by clearing conflicting plaintext env vars (`--remove-env-vars=AUTONOMY_BRIDGE_SECRET,...`) prior to secret mounting.
  - Handles cross-project `syndicate-dispatch` discovery across `asia-east1`, `us-central1`, and `europe-west1`, and updates `syndicate-mt5-login`, `syndicate-mt5-password`, `syndicate-mt5-server`, `syndicate-desk-token`, `syndicate-mt5-runner-secret`, and `syndicate-autonomy-bridge-secret` atomically.
- **Arming-Mode & Deal Replication (`ingestReplicatedDeskBridgeData`):**
  - Replicates `armingMode` (`LIVE` / `DRY_RUN`), `snapshot`, `equityPoint`, `closedTrades`, `executionSetups`, and `executionAuditLog` across Primary Backend ↔ Edge via `POST /api/autonomy/bridge/ingest` (`hasReplicatedArmingMode`), eliminating stale `DRY_RUN` badges when the Primary Backend is `LIVE`.

---

## 3. Production Snapshot & Rollback Playbook (`syndicate-b`)

To freeze a permanent rollback checkpoint of the live container runner & dispatch services before deploying experimental upgrades:

```bash
# 1. Tag the live running runner image digest as :v3.0.0-stable
RUNNER_IMG=$(gcloud run services describe syndicate-mt5-runner \
  --project=syndicate-b --region=europe-west1 \
  --format='value(spec.template.spec.containers[0].image)')
gcloud container images add-tag "$RUNNER_IMG" \
  gcr.io/syndicate-b/syndicate-mt5-runner:v3.0.0-stable --quiet

# 2. Enforce always-on no-CPU-throttling on syndicate-dispatch (matches mt5-runner)
gcloud run services update syndicate-dispatch \
  --project=syndicate-b --region=asia-east1 \
  --min-instances=1 --no-cpu-throttling
```

---

## 4. Verification Matrix

- **Version Synchronization:** `npm run version:check` — zero drift across `/VERSION` (`3.0.0`), `package.json`, `package-lock.json`, `src/lib/version.ts`, `README.md`, `docs/index.html`, `docs/stakeholders/index.html`, and all 20 specification markdown files.
- **Automated Test Suite:** `npm test` — all unit, security, Firestore RLS, autonomy control plane, MT5 runner (`3.0.0-mt5-runner`), cold-start hydration persistence, hybrid search, payments, and HUD suites passing.
- **Firestore Security Rules:** `npx eslint firestore.rules` — 0 errors, 0 warnings.
- **Type Check & Production Build:** `npm run lint` (`tsc --noEmit`) + `npm run build` — clean compilation.
