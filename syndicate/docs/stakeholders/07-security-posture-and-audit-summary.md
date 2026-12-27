# 07 · Security Posture & External Audit Summary

> **Release Version:** v2026.12 (`v4.9.1`) · **Audit Suite Version:** `v1.1.0` ([SYNDICATE `A- · 88/100`](https://syndicate.artifactvirtual.com/docs/audit/) · [SYNDROME PDF `A · 93/100`](https://syndrome.artifactvirtual.com/docs/audit/SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf)) · **Audience:** Security Engineers, CISOs, Institutional Risk Committees

---

## 1. Core Security Architecture

SYNDICATE enforces defense-in-depth across identity, datastore rules, outbound networking, and settlement verification:

1. **Identity & Token Verification (`src/server/security.ts`):**
   - **Firebase ID Tokens:** Strict RS256 verification against Google rotating public X.509 certificates (`aud`, `iss`, `sub`, `exp`, `iat`, `auth_time`).
   - **HMAC Session Tokens (`syn.*`):** Timing-safe `crypto.timingSafeEqual` verification, explicit signed `emailVerified` gate (`v2.4.1+`), production fail-closed startup enforcement if `SESSION_SECRET` is weak or absent, and ephemeral per-process 256-bit random secrets in non-production.
   - **Web3 Signatures:** Nonce-bound EIP-191 (SIWE) and Ed25519 Solana signature challenges (`/api/web3/auth/*`) plus single-use SHA-256 anti-replay tracking on `/api/wallets/verify`.
   - **Pre-Auth Fraud Engine:** Evaluates TLS/HTTP header consistency, subnet velocity (`/24` & `/48`), reCAPTCHA Enterprise scores, and single-use SHA-256 Proof-of-Work challenges.
2. **Firebase Firestore Row-Level Security & FSI Data Warehouse (`firestore.rules` + `firebase-blueprint.json`):**
   - Global default-deny rule at root (`allow read, write: if false;`).
   - Strictly schema-validated blueprints on every collection (`users`, `workspace_configs`, `operator_preferences`, `cyanide_vectors`, `cyanide_sessions`, `journal_entries`, `community_posts`, `chart_nodes`, `governance_proposals`, `votes`, `desk_telemetry`, `desk_telemetry/equity_points`, `desk_trades`, `desk_execution_setups`, and the **FSI Data Warehouse** `system_warehouse/{domainId}`), validated cleanly via `@firebase/eslint-plugin-security-rules`.
   - Zero public user directory listing (`users` `allow list: if false`), strict owner-only access (`request.auth.uid == userId`) on private subcollections, strict owner/server isolation (`allow read, write: if isOwnerOrAdmin();`) on all **12 `system_warehouse/{domainId}` domains + `manifest`**, and server/admin write-locks on **The Desk** `desk_*` collections.
   - Per-user voter mutation isolation (`isOwnVoterMutation()`) and `±1` vote/bookmark delta enforcement on shared community collections.
3. **SSRF, CORS, WebSocket & Quota Defenses:**
   - Dedicated `assertSafeExternalUrl()` filters private/loopback/link-local CIDRs, IPv4-mapped IPv6 addresses, internal host suffixes, and cloud metadata IPs (`169.254.169.254`) across `/api/ai/voice-agent` BYOK proxies (`redirect: 'manual'`), `/api/calendar/fetch-media` (auth-gated), outbound MT5 execution webhooks, and Playwright sub-requests.
   - Strict project-scoped `isAllowedOrigin()` enforcement on credentialed CORS (`hudCorsMiddleware`) and WebSocket upgrades (`/ws/comms`, `/ws/browser`).
   - Bounded rolling BYOK AI proxy quotas (`AI_BYOK_USER_DAILY_REQUESTS`, `AI_BYOK_ANON_DAILY_REQUESTS`) and strict `strictCustomKey: true` isolation preventing failed BYOK keys from draining platform API credits.
   - Raw-body cryptographic HMAC checks for Stripe, Paddle, Square, Patreon, Coinbase Commerce, and regional webhooks, plus route-scoped rate limiters (`/api/ai/`, `/api/payments/`, `/api/calendar/fetch-media`, and `60 req/min` per-member rate limiting on `/api/bridge/cyanide/signals`).
4. **Autonomy Control Plane, Zero-Trust Bridge, Persistent Error Ledger & Member Mirror Isolation (`v2.6.0`–`v4.7.4`):**
   - **Single-Operator Gate (`src/autonomy/auth.ts`):** All `/api/autonomy/*` control endpoints enforce verified Google OAuth allowlisting (`AUTONOMY_ALLOWED_EMAILS`), timing-safe scheduler secret comparisons, single-use SSE stream tickets, and strictly allowlisted remediation actions.
   - **Signed Service-to-Service Ingest (`src/autonomy/intelligenceBridge.ts`):** `POST /api/autonomy/bridge/ingest` derives a domain-separated key (`SHA-256`) from `AUTONOMY_BRIDGE_SECRET` (or `CRON_SECRET`), signs timestamp + nonce + raw-body SHA-256 over HMAC-SHA256, rejects `>120s` clock skew, and enforces single-use nonce anti-replay (`BoundedMap(5000)`).
   - **Persistent Error Ledger & Venue Circuit Breaker (`src/server/tradingErrorLedger.ts`):** Captures order, stop-loss, and telemetry faults durably, retries transient failures with backoff, and automatically pauses new entries on any venue experiencing repeated consecutive failures while preserving protective stop sweeps and operator audit trails (`/api/desk/health/ledger`).
   - **Strict Isolation Between The Desk (`syn_mt5_<v>`) and Member Copy-Mirror (`syn_desk_*`):** The Desk's Headless Wine MT5 Runner uses versioned `syn_mt5_<v>` tokens (`DESK_EXECUTION_SECRET`) and `MQL5/Files` local bridge; Inner Circle & Counsel members use separate read-only `syn_desk_*` tokens (`GET /api/bridge/cyanide/signals`, `GET /api/bridge/cyanide/ea`) that never touch The Desk's credentials or write to `/api/desk/mt5/telemetry`.
   - **Ed25519 Asymmetric Binance Execution:** Cyanide Binance Spot & USDT-M Futures autonomy signs exchange orders with Ed25519 private keys (`BINANCE_ED25519_PRIVATE_KEY` in managed secret storage) with withdrawals disabled at the exchange API level, bounded notional/leverage/daily-loss caps, and single-click emergency flatten.
5. **Primary Backend MCP API Access Control & Optional OpenRouter Sentinel (`src/server/mcp/*`):**
   - **Primary Backend Native Runtime (`syndicate-dispatch`):** Runs natively on Dedicated Always-On Compute (`min=1`, 15 managed runtime secrets) with dedicated OAuth 2.1 + PKCE + RFC 7591 dynamic client registration and `/api/mcp/health*` readiness probes.
   - **Salted `scrypt` Token Storage & Token-Bound Sessions:** Client tokens (`syn_mcp_*`) are persisted strictly as salted `crypto.scryptSync` hashes (`timingSafeEqual` verification) with granular RBAC scopes (`read`, `ops`, `trade`), per-token sliding-window RPM rate limits, and token-bound `Mcp-Session-Id` headers.
   - **Immutable Credential Boundaries & Optional Sentinel:** Structurally prevents account/password/Firebase Auth/RBAC/secret mutations, applies egress secret redaction across MCP responses, and supports an optional toggleable **OpenRouter Security Sentinel** (`MCP_SENTINEL_OPENROUTER_API_KEY`) for auditing `ops` and `trade` mutations with persistent history in `system_warehouse/mcp_control`.
6. **Base Mainnet (`8453`) SafeL2 `v1.5.0` Treasury Custody, 5-Role Key Isolation & Air-Gapped SYNDROME dApp:**
   - All 8 Base Mainnet contracts are source-verified on Etherscan API V2 / BaseScan & Sourcify (`12/12` wired, `80/80` Foundry tests) with strict privilege separation across distinct wallets: **SafeL2 `v1.5.0` Treasury** (`0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`, holding all 5 Ownable contracts, LP `#6990602`, `85M ISO12`, and `1M ISO14`; currently `1-of-1` pending multisig threshold raise), Guardian Veto (`0x2b44…9102`), Organizer (`0xDD3D…bCC0`), Hot Signer (`0x21B2…15fF`, zero treasury access), and Solana Ops (`7LWw…ziNzm`).
   - `SpendModule.sol` (`0x7De8fcaD0D4eA81df0D66E38830314B0B6aC0143`, verified Etherscan V2 + Sourcify) enforces `48h` timelock delays, per-transaction and rolling 30-day caps (`25k/50k USDC`, `2/5 ETH`), a `50,000 USDC` allowance ceiling, and non-spending Guardian veto; legacy `SpendModule` allowance has been revoked.
   - **Air-Gapped SYNDROME (`v2.5.0`) Frontend Isolation:** Verified by CI boundary tests (`syndrome/tests/syndromeBoundaries.test.ts`), the standalone SYNDROME DeFi OS shares zero imports with `src/`, executes local WebLLM inference in-browser gated by on-chain `$RAD SBT` possession, runs `simulateContract()` prior to every wallet signature, and is served immutably from IPFS (`bafybeicy…3cg4`) via Cloudflare DNSLink/Edge Worker with `HSTS`, `Permissions-Policy`, `nosniff`, and `X-Frame-Options: DENY`.

---

## 2. Independent Static Audit Transparency (Pre-`2.4.1` Baseline -> `v4.7.4`)

Two independent static source audits (`SYN-001`..`SYN-023` & `SA-001`..`SA-005`) evaluated an earlier pre-`2.4.1` repository snapshot. Institutional stakeholders should review their verified remediation status below:

| Audit Area | Current Status (`v4.7.4`) | Context & Verified Resolution |
|---|---|---|
| **Session Email-Verified Inference (`SYN-002`)** | **Resolved** | `security.ts` enforces explicit signed `emailVerified && email` claims on `syn.*` and `syn_hud_` tokens |
| **Weak Signing Secret & Dev Fallback (`SYN-001` / `SA-003`)** | **Resolved** | `NODE_ENV === 'production'` throws fatal error and fails closed; non-production uses ephemeral `crypto.randomBytes(32)` per process (zero static fallback) |
| **CI Test, Rules & Version Gates (`SYN-012`)** | **Active** | `.github/workflows/ci.yml` executes `npm ci`, `npm run version:check`, `npm run lint`, `npx eslint firestore.rules`, `npm test` (covering security, MCP, FSI warehouse, Binance autonomy, correlation portfolio, 30s MT5 watchdog & bridge), and `npm run build` |
| **Client-Submitted Vote Totals (`SA-001`)** | **Resolved** | Governance, `/api/feed/vote`, and `/api/chart-nodes/vote` accept intent-only `{ id, side }`, compute tallies server-side from `req.authUser.id`, and enforce `±1` / own-UID Firestore RLS rules |
| **BYOK Flag Trust, SSRF & Route Quotas (`SA-002`, `SA-004`, `SA-005`)** | **Resolved** | Added bounded BYOK proxy quotas, `strictCustomKey: true` isolation across all AI routes, quota enforcement on `/api/ai/compose-post`, auth + SSRF guards on `/api/calendar/fetch-media`, `PUBLISH_POST` auth gating, and `assertSafeExternalUrl` + `redirect: 'manual'` on voice-agent BYOK proxies |
| **Headers, CORS & WebSocket Origins (`SYN-003`, `SYN-009`, `SYN-015`)** | **Resolved** | Enforced project-scoped `isAllowedOrigin()` across `hudCorsMiddleware`, `/ws/comms`, and `/ws/browser`; added `X-Permitted-Cross-Domain-Policies: none`, HTTPS HSTS, Host-header sanitization on EA/webhook origin builders, and route-scoped limits |
| **Durable State & Cold-Restart Persistence (`SYN-004`, `SYN-006`, `SYN-007`)** | **Resolved on Always-On Compute · Redis Planned for Multi-Region** | Deployed hands-free **FSI 12-Domain Firestore Data Warehouse** (`system_warehouse/{domainId}` incl. `payment_pipeline`, `members_registry`, `role_grants`, `comms_state`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) with SHA-256 deduplication, `<820 KB` compaction, cold-start hydration, `SIGTERM` flush, `min-instances=1` enforcement, and non-blocking Blaze write recovery |
| **Smart-Contract Verification & Guardrails (`SYN-005`, `SYN-014`)** | **Live on Base Mainnet (8/8 Verified) · External Audit Scheduled** | All 8 Radicals contracts (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`) are deployed on Base Mainnet (`8453`), **8/8 Etherscan V2 source-verified**, **12/12 wired**, protected by OpenZeppelin `Ownable2Step`/`ReentrancyGuard`/`SafeERC20`, `48h` `SpendModule` timelock, `50,000 USDC` allowance cap, and isolated Guardian veto; independent third-party audit report publication scheduled next |

---

## 3. Responsible Disclosure

Security researchers reporting potential vulnerabilities receive coordinated acknowledgment under Artifact Virtual (`AV`) triage SLAs: Critical/High triage within 24 hours, immediate key rotation procedures, and public advisory disclosure upon verified fix rollout.
