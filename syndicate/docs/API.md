# REST, Streaming & WebSocket API Reference

> **Release Version:** v2026.12 (`v4.9.1`) · Syndicate Autonomous Systems  
> **API Coverage:** Auth & Fraud Defense · Markets, Orbital Satellites & Hazards · Desk Feed SSE & Chart Nodes · Cyanide AI & Voice · Real-Time Comms (`/ws/comms`) · Institutional API v2 (`/api/v2`) · Multi-Chain Web3 & Radicals (`/api/web3`) · Payments, Invoices & Badges · Multi-Platform HUD (`/api/hud`) · Autonomy Cockpit (`/api/autonomy`) · Proprietary Desk MT5 Execution & Telemetry (`/api/desk`)

---

## 1. Authentication, Headers & Security Guarantees

### 1.1 Bearer Authentication & Session Tokens
Authenticated endpoints accept a Bearer token in the HTTP `Authorization` header:

```http
Authorization: Bearer syn.<base64url-payload>.<hmac-sha256-signature>
```

The backend (`src/server/security.ts`) accepts:
1. **Signed `syn.*` Session Tokens** (`HMAC-SHA256` signed with `SESSION_SECRET`, default TTL `604800`s / 7 days). Issued by:
   - `POST /api/auth/google/verify`
   - `POST /api/auth/email/verify-code`
   - `POST /api/auth/email/signin`
   - `POST /api/web3/auth/verify`
2. **Raw Firebase ID Tokens** (`RS256` JWTs verified live against `https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com` matching `FIREBASE_PROJECT_ID`).

Admin privileges (`isAdmin: true`) are computed **exclusively server-side** via `isAdminEmail(email, emailVerified)` against comma-separated `ADMIN_EMAILS` / `SYNDICATE_ADMIN_EMAIL`. Client-supplied role flags are ignored.

### 1.2 Rate Limiting, Headers, Origin Controls & SSRF Protection
- Global API rate limit: `120 requests / 60s` per client IP under `/api/*`.
- Authentication endpoint rate limit: `20 requests / 60s` per client IP under `/api/auth/*`.
- AI endpoint rate limit: `45 requests / 60s` per client IP under `/api/ai/*`.
- Payment endpoint rate limit: `30 requests / 60s` per client IP under `/api/payments/*`.
- Calendar media fetch rate limit: `20 requests / 60s` per client IP under `/api/calendar/fetch-media`.
- **Security Headers & Origin Allowlisting:** Responses emit `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Permitted-Cross-Domain-Policies: none`, and `Strict-Transport-Security` on HTTPS. Credentialed CORS (`/api/hud/*`) and WebSocket upgrades (`/ws/comms`, `/ws/browser`) enforce `isAllowedOrigin()` and reject disallowed third-party origins with HTTP `403`.
- **SSRF Guard (`assertSafeExternalUrl`)**: Rejects non-HTTPS (unless explicitly allowed), embedded URL credentials, internal `.localhost` / `.local` / `.internal` / `.arpa` domains, metadata IPs (`169.254.169.254`), and private RFC1918/loopback/ULA ranges, including DNS-resolved IP verification, IPv4-mapped IPv6 unwrapping (`::ffff:127.0.0.1`), and `redirect: 'manual'` on custom BYOK proxies.

---

## 2. Authentication, Fraud Defense & Referrals

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/auth/challenge` | Public | Evaluates pre-auth client risk (`low` \| `medium` \| `high`) using HTTP/TLS fingerprint & velocity buckets; returns signed SHA-256 Proof-of-Work challenge when `medium` or HTTP `429` when `high`. |
| `POST` | `/api/auth/recaptcha/verify` | Public | Verifies Google reCAPTCHA Enterprise token for a given `action` (e.g., `LOGIN`). |
| `GET` | `/api/auth/session` | Optional | Introspects current Bearer token and returns `{ authenticated, user }`. |
| `POST` | `/api/auth/google/verify` | Public | Runs adaptive auth + reCAPTCHA gate, verifies Firebase/Google ID token via Google X.509 certs, upserts member in `syndicate_members.json`, attributes optional `referredBy`, sets `HttpOnly; Secure; SameSite=None; Partitioned` `syn_dev` trusted-device cookie, and issues `syn.*` JWT. |
| `POST` | `/api/auth/email/send-code` | Public | Generates a cryptographic 6-digit OTP (`hashOtp` HMAC bound to normalized email) and sends verification email via Resend (`RESEND_API_KEY`). |
| `POST` | `/api/auth/email/verify-code` | Public | Verifies OTP with constant-time comparison, hashes password with `crypto.scryptSync` + 16-byte random salt, persists user to `verified_users.json`, and returns `syn.*` token. |
| `POST` | `/api/auth/email/signin` | Public | Verifies salted `scrypt` password hash (with risk gate + outcome recording) and issues `syn.*` token + trusted device cookie. |
| `GET` | `/api/referrals/me` | Required | Returns member's unique 8-char `referralCode`, shareable path (`/?ref=CODE`), and `referredByCode` (if attributed). |
| `POST` | `/api/referrals/claim` | Required | Post-signup referral attribution (`{ code }`); prevents self-referral and duplicate claims. |
| `POST` | `/api/wallets/verify` | Public | Validates EVM `personal_sign` (`ethers.verifyMessage`) Syndicate statement signature (`<=1024` chars) with single-use SHA-256 anti-replay protection (`409` on replay). |

---

## 3. Core Market Data, Feed, Chart Nodes & Knowledge Base

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/config` | Public | Returns public runtime config (`env.defaultProvider`, active Gemini key count/names, STT/OpenRouter availability, `googleClientId`, `appUrl`). Never leaks secrets. |
| `GET` | `/api/market/quotes` | Public | Multi-asset spot snapshot & 24h delta (`XAU`, `WTI`, `BTC`, `ETH`, `DXY`, `NVDA`, `SPX`, `VIX`, `TNX`, `EURUSD`, `XAG`, `USDCNY`). |
| `GET` | `/api/market/history` | Public | Historical OHLCV candles (`?symbol=XAU&range=6mo`) via multi-tier exchange/Yahoo/Stooq/ECB failover cache. |
| `GET` | `/api/events/live` | Public | Live USGS seismic, macro, and global geopolitical event telemetry feed. |
| `GET` | `/api/events/breaking` | Public | High-priority wire & geopolitical alert stream. |
| `GET` | `/api/intelligence/maritime` | Public | Global strategic maritime chokepoint coordinates, transit volume, and disruption risk. |
| `GET` | `/api/intelligence/flights` | Public | Live elevated 3D airborne ADS-B tracks (`flights[]`, `routes[]`, `totalGlobalAirborne`). |
| `GET` | `/api/intelligence/satellites` | Public | Live SGP4 TLE orbital satellite catalog & trajectories across `station`, `recon`, `comms`, `nav`, `weather`, `starlink`, and `science`. |
| `GET` | `/api/intelligence/satellites/orbit` | Public | Forward-propagated ground track orbit polyline for a given NORAD satellite ID. |
| `GET` | `/api/intelligence/hazards` | Public | Live USGS earthquakes, NASA FIRMS thermal hotspots, and NASA EONET hazard events. |
| `GET` | `/api/intelligence/silicon` | Public | Semiconductor foundry, lithography, and supply-chain nodes. |
| `GET` | `/api/intelligence/conflicts` | Public | Active kinetic & institutional escalation zones. |
| `GET` | `/api/intelligence/news` | Public | Structured global wire headlines from `knowledge_base.json`. |
| `GET` | `/api/proxy-tiles` | Public | CORS-normalized SSRF-safe map tile proxy for Flashpoint base styles. |
| `GET` | `/api/feed/stream` | Public | **SSE** real-time Desk Feed & Cyanide dispatch broadcast stream. |
| `GET` | `/api/feed` | Public | Lists persisted community posts (`community_feed.json`). |
| `POST` | `/api/feed/cyanide` | Required | Triggers an on-demand Cyanide AI research brief posted to the Desk Feed. |
| `POST` | `/api/feed` | Required | Publishes a community signal, thesis, or rich-markdown dispatch (`author_id` bound to authenticated user). |
| `PATCH` | `/api/feed/:id` | Required | Edits post content (enforces author ownership or server `Admin` check). |
| `DELETE` | `/api/feed/:id` | Required | Deletes post (enforces author ownership or server `Admin` check). |
| `POST` | `/api/feed/vote` | Required | Accepts vote intent only (`{ id, side: "b" \| "r" }`); computes toggle/switch server-side from `req.authUser.id` and returns authoritative `{ votes, voters }`. |
| `GET` | `/api/chart-nodes` | Public | Lists collaborative chart annotation pins (`?symbol=XAU`). |
| `POST` | `/api/chart-nodes` | Required | Creates a chart annotation node on a price/timestamp coordinate. |
| `POST` | `/api/chart-nodes/vote` | Required | Accepts vote intent only (`{ id, side: "b" \| "r" }`) and returns server-authoritative `{ votes, voters }`. |
| `POST` | `/api/kb/ingest` | Required | Ingests bounded structured research reports (`content <= 6000` chars, `author_name <= 80` chars) into the server Knowledge Base. |
| `POST` | `/api/calendar/fetch-media` | Required | Authenticated, SSRF-guarded macro calendar event metadata/media fetcher; validates URLs before reflecting `embedUrl`/`sourceUrl` and caps scraped HTML at `120,000` chars. |

---

## 4. Cyanide AI, Matrix & Voice Endpoints

All AI endpoints (including `/api/ai/compose-post`) enforce `consumeAiQuota()`. When a valid client BYOK key (`Gemini`, `OpenRouter`, `Anthropic`, or custom HTTPS endpoint) is supplied, requests are metered under dedicated rolling BYOK proxy caps (`AI_BYOK_USER_DAILY_REQUESTS=600`, `AI_BYOK_ANON_DAILY_REQUESTS=40`) and strictly isolated (`strictCustomKey: true`) so failed or invalid BYOK keys never silently fall back to platform-funded API keys.

| Method | Endpoint | Auth | Response Format | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/ai/usage` | Optional | JSON | Returns remaining 24h AI request & token quota for user or anonymous IP. |
| `POST` | `/api/ai/test-endpoint` | Required | JSON | Verifies BYOK API key/endpoint connectivity (`Gemini`, `OpenRouter`, `Custom`) with SSRF validation. |
| `POST` | `/api/ai/voice-agent` | Optional* | **NDJSON Stream** | Primary Cyanide AI execution endpoint. Streams `{ type: "trace" \| "token" \| "final" \| "error" }` lines containing `reply` (Markdown + optional ```` ```chart ```` / ```` ```signal ```` blocks) and typed `actions[]`. Custom `byok.baseUrl` is SSRF-validated with `redirect: 'manual'`; server-side `PUBLISH_POST` actions require authentication. |
| `POST` | `/api/ai/chat` | Optional* | JSON | Single-turn or multi-turn workspace chat grounded in live market quotes, KB, and active symbol. |
| `POST` | `/api/ai/analyze` | Optional* | JSON | Deep quantitative analysis for setups, chart nodes, or macro events. |
| `POST` | `/api/ai/matrix` | Optional* | JSON | Generates 3-scenario (Bull / Base / Bear) macro matrix telemetry cards across `overview`, `scenarios`, `correlations`, and `geopolitics` sub-tabs. |
| `POST` | `/api/ai/compose-post` | Optional* | JSON | Quota-protected social thesis & signal synthesizer for the Desk Feed composer. |
| `POST` | `/api/ai/chart-trendlines` | Optional* | JSON | Computes AI structural support/resistance trendline coordinates from OHLCV candles. |
| `POST` | `/api/ai/stt` | Optional* | JSON | Speech-to-Text transcription via OpenAI Whisper (`OPENAI_API_KEY`) or Gemini multimodal audio (`GEMINI_TRANSCRIBE_MODEL`). |
| `POST` | `/api/ai/tts` | Optional* | JSON / Audio | Text-to-Speech synthesis via Gemini TTS (`GEMINI_TTS_MODEL`) with Web Speech fallback metadata. |

*\*Anonymous preview requests are capped at `AI_ANON_DAILY_REQUESTS` (`8/day`); authenticated users receive `AI_USER_DAILY_REQUESTS` (`80/day`); BYOK proxy traffic is bounded by `AI_BYOK_USER_DAILY_REQUESTS` (`600/day`) and `AI_BYOK_ANON_DAILY_REQUESTS` (`40/day`).*

---

## 5. Real-Time Desk Comms (`/api/comms` & `/ws/comms`)

Implemented in `src/server/commsEngine.ts` with atomic persistence (`comms_store.json`).

### 5.1 WebSocket Transport (`WS /ws/comms?token=<syn.*>`)
- Authenticates via `token` query param or `Authorization: Bearer` header.
- Broadcasts live events to conversation participants & contacts: `comms:hello`, `comms:presence`, `comms:message`, `comms:conversation`, `comms:typing`.
- Supports client pings `{ type: "ping" }` and typing indicators `{ type: "typing", conversationId }`.

### 5.2 REST Endpoints

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/comms/presence` | Required | Marks member `online` \| `idle` \| `busy` \| `offline` with active `activeSymbol` and `activeView`. |
| `POST` | `/api/comms/presence/offline` | Required | Marks member offline immediately (triggered on sign-out or beacon). |
| `GET` | `/api/comms/members/search` | Required | Searches **Google-authenticated** Syndicate members by email (`?q=...`, anti-scraping protection requires `>=2` local chars before `@`). |
| `GET` | `/api/comms/users` | Required | Lists visible member directory & live presence states. |
| `GET` | `/api/comms/contacts` | Required | Lists authenticated user's saved Desk contacts. |
| `POST` | `/api/comms/contacts` | Required | Adds a Syndicate member (`userId` or Google `email`) to personal contacts. |
| `DELETE` | `/api/comms/contacts/:contactUserId` | Required | Removes a contact from the user's contact list. |
| `GET` | `/api/comms/conversations` | Required | Lists all DM and Group threads the authenticated user participates in. |
| `POST` | `/api/comms/dm` | Required | Opens or fetches a canonical 1-to-1 DM room between caller and `targetUserId` / `email`. |
| `POST` | `/api/comms/groups` | Required | Creates a private Desk Group chat (`name`, `memberIds[]`, optional `topic`). |
| `POST` | `/api/comms/groups/:groupId/members` | Required | Adds a member to an existing group room (membership enforced). |
| `GET` | `/api/comms/messages/:conversationId` | Required | Fetches message history for a room the user belongs to (`403` otherwise). |
| `POST` | `/api/comms/messages` | Required | Sends a message (supports optional `signal` attachment & `replyTo`) and fans out over `/ws/comms`. |

---

## 6. Institutional API v2 (`/api/v2`)

Mounted from `src/server/v2/index.ts`. All responses follow `{ success: true, data, meta }` / `{ success: false, error }`.

| Endpoint | Auth | Description |
| :--- | :--- | :--- |
| `GET /api/v2` & `/api/v2/health` | Public | API v2 directory & uptime heartbeat. |
| `GET /api/v2/status` | Public | Upstream provider & AI availability diagnostics. |
| `GET /api/v2/modes` & `/api/v2/modes/:id` | Public | Lists all 8 specialized AI analysis modes (`desk-brief`, `symbol-analysis`, `event-impact`, `route-risk`, `news-digest`, `journal-coach`, `pine-assist`, `social-post`). |
| `GET /api/v2/markets` | Public | Normalized multi-asset snapshot (`?category=&sort=`). |
| `GET /api/v2/markets/categories` & `/movers` | Public | Category taxonomy & top absolute movers. |
| `GET /api/v2/markets/:symbol` | Public | Single instrument quote & precision decimals. |
| `GET /api/v2/markets/:symbol/history` & `/sparkline` | Public | OHLCV candles (`?range=`) & compact sparkline array. |
| `GET /api/v2/markets/:symbol/exposure` | Public | Geopolitical conflicts, chokepoints, and silicon nodes linked to `:symbol`. |
| `GET /api/v2/intel/events`, `/:id`, `/:id/effects` | Public | Unified conflict/chokepoint/silicon/headline/seismic events with expected vs observed `effects[]` alignment (`confirming` vs `diverging`). |
| `GET /api/v2/intel/domains` & `/regions` | Public | Domain enum & aggregated regional risk breakdown. |
| `GET /api/v2/intel/impact` & `/impact/:symbol` | Public | Cross-asset geopolitical pressure index (confirming vs diverging score). |
| `GET /api/v2/intel/conflicts`, `/chokepoints`, `/silicon`, `/ports`, `/streams` | Public | Full geographic asset/risk datasets + resource-by-ID lookup. |
| `GET /api/v2/intel/routes/maritime` & `/aviation` (+ `/vessels`, `/flights`) | Public | Strategic shipping & flight corridor polylines + simulated live vessel/aircraft positions. |
| `GET /api/v2/intel/stream` | Public | **Server-Sent Events (SSE)** live quote & geopolitical delta stream. |
| `GET /api/v2/social/stream`, `/trending`, `/posts/:id` | Public | Normalized community feed & trending asset tags. |
| `GET /api/v2/rag/search`, `POST /api/v2/rag/query`, `/ingest`, `GET /sources`, `/stats` | Ingest: Auth | Server-side lexical/keyword RAG over KB, events, and runtime-ingested documents. |
| `POST /api/v2/ai/:mode` | Quota / Auth | Executes structured AI synthesis for one of the 8 v2 modes using multi-key Gemini rotation (`src/server/v2/llm.ts`). |

---

## 7. Multi-Chain Web3 & Radicals (`/api/web3`)

Mounted from `src/server/web3/index.ts`.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/web3/chains` | Public | Supported EVM chains (`1` Ethereum, `8453` Base, `42161` Arbitrum, `10` Optimism, `137` Polygon, `56` BNB) + configured RPC status. |
| `GET` | `/api/web3/radicals` | Public | Unified snapshot combining root `chain` config (`8453` Base Mainnet), Autonomous Treasury EOA (`TREASURY_EOA_ADDRESS`), `$SNDC8` (Solana), `Isotope[12]` (`ISO12`), `Isotope[14]` (`ISO14`), all verified contract bindings (`vault`, `lpVault`, `router`, `consensus`, `spendModule`, `presence`, `supportBadge`), assigned `roles`, `verification` (`8/8` Etherscan V2), and live on-chain `flywheel` telemetry. |
| `GET` | `/api/web3/radicals/syn` | Public | Live `$SNDC8` telemetry (`3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`) aggregated from Jupiter Data API v1/v2, Jupiter Price v3, Solana RPC `getTokenSupply`/`getAccountInfo`, DexScreener, and GeckoTerminal (with 12s cache & 429 cooldown). |
| `GET` | `/api/web3/radicals/syn/ohlcv` | Public | Timeframe-aware OHLCV candles (`?tf=1D\|1W\|1M\|All&pool=...`) from Jupiter `v2/charts` with GeckoTerminal fallback (45s TTL cache). |
| `GET` | `/api/web3/auth/challenge` & `POST /verify` | Public | Passwordless SIWE (EVM) challenge + signature verification, issuing `syn.*` session token. |
| `GET/POST/DELETE` | `/api/web3/wallets`, `/wallets/:address` | Required | Manage persisted multi-chain watched addresses for authenticated user. |
| `GET` | `/api/web3/wallets/:address/portfolio`, `/txs`, `/tokens`, `/nfts` | Public | Real-time EVM/Solana balances, transaction history, and ERC-20/SPL holdings. |
| `GET/POST` | `/api/web3/portfolio`, `/portfolio/refresh` | Required | Aggregated cross-wallet net worth across all watched user wallets. |
| `GET` | `/api/web3/explorer/address/:q`, `/tx/:q`, `/block/:q`, `/contract/:q`, `/search` | Public | Live multi-chain EVM & Solana block/tx/contract/address inspector. |
| `GET` | `/api/web3/wallet-stream` | Public | **SSE** live whale transaction & block telemetry stream (God-Eye Whale Espionage). |

---

## 8. Virtual Browser Engine (`/api/browser`)

Implemented in `src/server/browser/playwrightEngine.ts`:
- `POST /api/browser/http-session` *(Auth required)*: Opens an SSRF-validated HTTP virtual reader session when headless Chromium is unavailable (lightweight container safe).
- `POST /api/browser/session/:id/extract` *(Auth required)*: Extracts sanitized text/links/tables from an active virtual browser session.
- `WS /api/browser` *(Auth via Bearer / query token)*: Real-time JPEG frame streaming + click/type/scroll remote input control over Playwright Chromium when installed.

---

## 9. Changelog Release Automation & Cyanide 4H Cron (`/api/changelog/*`, `/api/cron/*`)

Mounted from `src/server/changelogWebhook.ts` and `src/server/cyanideCron.ts`.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/changelog/latest` | Public | Parses the latest SemVer release in `CHANGELOG.md` and returns release metadata, `webhookConfigured` status, and formatted Discord embed preview (never exposes webhook URLs or secrets). |
| `POST` | `/api/changelog/discord/publish` | Admin or `CHANGELOG_WEBHOOK_SECRET` | Dispatches the latest (or requested `version`) changelog embed to Discord via `DISCORD_WEBHOOK_URL` (supports `dryRun`, `force`, and deduplication via `.changelog_published.json`). |
| `POST` | `/api/changelog/release` | Admin or `CHANGELOG_WEBHOOK_SECRET` | Cuts a new SemVer release (`major`/`minor`/`patch` or auto-inferred), strips chore entries, bumps `package.json` + `CHANGELOG.md` + `docs/CHANGELOG.md`, and optionally publishes to Discord. |
| `GET` | `/api/cron/status` | Public | Read-only scheduler status showing whether `CRON_SECRET` and Discord dispatch are configured, supported Cyanide task IDs (`session_brief`, `four_hour`, `trade_idea`), and last execution summary. |
| `POST` | `/api/cron/cyanide` | `CRON_SECRET` (`>=16` chars, timing-safe) or Admin | Triggers Cyanide's 4-hour autonomous cycle (designed for Primary Backend + GitHub Actions `.github/workflows/cyanide-cron.yml`). Accepts `{ tasks?, force?, dryRun?, postToDiscord? }` with strict task allowlisting and optional Discord webhook / Inner Circle Bot embed dispatch. |
| `GET` | `/api/access/me` | Optional | Returns server-resolved clearance (`Owner`, `Admin`, `InnerCircle`, `Counsel`, `Member`, `Guest`) and permission flags. |
| `GET` | `/api/access/roles` | Owner / Admin | Lists strict Owner IDs, configured Discord role IDs, and persisted `Counsel` / `InnerCircle` grants (never exposes secrets). |
| `POST` | `/api/access/roles/grant` & `/revoke` | Owner / Admin (Owner for Admin) | Grants or revokes `Counsel` (Cyanide access) or `InnerCircle` (consolidated SYNDICATE + Cyanide) clearance by verified email or numeric Discord User ID. Strict Owners cannot be revoked via API. |
| `GET` | `/api/inner-circle/digest` | InnerCircle / Owner / Admin | Consolidated "best of SYNDICATE + Cyanide" intelligence dispatch (macro tape, top desk signals, latest Cyanide 4H/session brief, and active wire count). |
| `POST` | `/api/discord/interactions` | Discord Ed25519 Signature | Cryptographically verified Discord Slash Command handler (`/cyanide` gated to `counsel`+, `/inner-circle` gated to `inner-circle`+, `/cyanide-owner` locked strictly to Owner Discord ID). |
| `POST` | `/api/discord/bootstrap` | Strict Owner Only | One-click Discord REST provisioner that creates `counsel` and `inner-circle` roles, private `#cyanide-counsel` and `#inner-circle` channels, assigns roles to the strict Owner ID, and registers guild slash commands. |
| `POST` | `/api/discord/purge-duplicates` | Strict Owner / Admin | Scans configured Discord channels and deletes duplicate bot announcement messages cleanly. |
| `POST` | `/api/discord/broadcast-all` | Strict Owner Only | Dispatches synchronized macro & release broadcasts across all configured Discord intelligence channels. |

---

## 10. Multi-Provider Payments, Subscriptions, API Paywall & Desk Bridge

Mounted from `src/server/paymentGateway.ts`, `src/server/treasuryConfig.ts`, `src/server/billingApiKeys.ts`, `src/server/deskBridge.ts`, and `src/server/symbolUniverse.ts`.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/payments/catalog` | Public | Lists all 12 payment providers, active readiness, 5 support/API tiers, supported crypto chains (`EVM/BNB`, `SOL`, `BTC SegWit`, `BTC Taproot`), and live spot pricing. |
| `GET` | `/api/payments/my-entitlements` | Required | Returns user's server-resolved clearance, active/canceled entitlements, and recurring crypto schedules. |
| `POST` | `/api/payments/checkout` | Required | Initiates hosted checkout across Paddle, Lemon Squeezy, Stripe, PayPal, Square, SadaPay, NayaPay, Safepay, NOWPayments, Coinbase Commerce, or Patreon. |
| `POST` | `/api/payments/crypto/intent` | Required | Creates a server-authoritative multi-chain direct treasury payment intent (EVM, BNB, SOL, BTC) with QR URI, invoice ID, and optional EIP-191 recurring mandate. |
| `POST` | `/api/payments/crypto/verify-tx` | Required | Verifies on-chain ERC-20 `Transfer`, native EVM, Solana, or Bitcoin settlement to the canonical Treasury wallet and provisions tier clearance. |
| `GET` | `/api/payments/invoices` & `/invoices/:id` | Required | Retrieves user's persisted invoice records and single-invoice details for HTML/print receipts. |
| `POST` | `/api/payments/crypto/cancel` | Required | Cancels an active recurring direct crypto schedule (`cancelAtPeriodEnd`). |
| `POST` | `/api/payments/crypto/process-renewals` | `CRON_SECRET` or Owner | Automated renewal sweep evaluating active cycles, 72h grace windows, and past-due revocations. |
| `POST` | `/api/payments/regional/submit-reference` | Required | Submits a SadaPay / NayaPay / Safepay IBAN/RAAST transfer reference for settlement verification. |
| `POST` | `/api/payments/regional/approve` | Strict Owner Only | Approves a pending regional manual transfer reference and provisions tier entitlement. |
| `POST` | `/api/payments/subscription/cancel` | Required | Cancels auto-renewal (`mode: "cancel_at_period_end"`) or immediately removes (`mode: "remove_now"`) the user's own subscription. |
| `DELETE` | `/api/payments/subscription/:id` | Required | Permanently removes a user-owned subscription record and reconciles payment-provisioned clearance. |
| `POST` | `/api/payments/webhook/:provider` | Provider Signature | Cryptographically verified webhook receiver for all supported payment gateways. |
| `GET/POST` | `/api/billing/status`, `/checkout`, `/verify-session`, `/portal` | Required | Check Developer API Pass status, initiate billing checkout/portal sessions, and verify completed sessions. |
| `GET/POST/DELETE` | `/api/api-keys`, `/api/api-keys/:id` | Required (API Pass+) | Mint, list, and revoke `$2/mo` Developer API Pass scoped `syn_live_*` bearer keys (`markets:read`, `intel:read`, `social:read`, `rag:read`, `web3:read`, `ai:invoke`). |
| `GET/PUT/POST` | `/api/bridge/config`, `/token/rotate`, `/webhook`, `/webhook/test`, `/artifacts`, `/signals` | Counsel+ | Rotate `syn_desk_*` tokens, configure & test HMAC-SHA256 outbound signal webhooks, inspect live signals, and download MT4 (`.mq4`), MT5 (`.mq5`), and TradingView (`.pine`) bridge scripts. |
| `POST` | `/api/bridge/tradingview/:token` | Bridge Token | Receives authenticated TradingView Pine webhook alert payloads routed through Desk Bridge. |
| `GET` | `/api/market/symbols` | Public | Search and filter the 530+ live OHLCV symbol universe across Forex, Crypto, Commodities, Indices, Equities, and Institutional Rates. |

---

## 11. Tradeable ERC-721 Support Badges, Vectorized Docs Search & Multi-Platform HUD

Mounted from `src/server/supportBadges.ts`, `src/server/docsCorpus.ts`, and `src/server/hudGenerator.ts`.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/payments/badge/:tier.svg` | Public | Renders strict XML-escaped obsidian collector SVG badge (`backer`, `patron`, `counsel`, `inner_circle`, `api_pass`) with strict `Content-Security-Policy`. |
| `GET` | `/api/payments/badge/contract-metadata` | Public | ERC-721 collection metadata JSON (`contractURI`) with EIP-2981 royalty config. |
| `GET` | `/api/payments/badge/metadata/:tokenId` | Public | Standard ERC-721 metadata JSON (`tokenURI`) with tier traits, dynamic artwork, and royalty fields. |
| `GET` | `/api/payments/badge/my-badges` | Required | Lists all 5 support badges, unlock state, HTML/Markdown embed snippets, and minted NFT records. |
| `POST` | `/api/payments/badge/mint-voucher` | Required | Verifies active tier entitlement and issues a 1-to-1 anti-replay EIP-712 typed-data mint voucher for `contracts/SyndicateSupportBadge.sol`. |
| `POST` | `/api/payments/badge/register-mint` | Required | Verifies on-chain mint confirmation and binds `tokenId` + `txHash` to the user's badge record. |
| `POST` | `/api/payments/badge/verify-holder` | Required | Queries live on-chain `ownerOf(tokenId)` to verify current ERC-721 badge holders. |
| `GET` | `/api/docs/corpus` | Public | Returns chunked, 96D-vectorized documentation corpus ready for client Dexie + Firestore ingestion. |
| `GET` | `/api/docs/search?q=...` | Public | Executes server-side hybrid **HNSW + Okapi BM25 + Sublinear TF-IDF (RRF)** search over all documentation (including `docs/TIPS_AND_TRICKS.md`). |
| `GET` | `/api/hud/platforms` | Public | Lists downloadable HUD packages for Desktop (`.html`), Android (`.apk`), and iOS (`.mobileconfig`). |
| `GET/POST` | `/api/hud/token`, `/api/hud/token/rotate` | Required | Retrieves or rotates the operator's unique Personal HUD Token (`syn_hud_*`). |
| `POST` | `/api/hud/verify` | Public | Validates Personal HUD Token credentials inside memory-only HUD sessions. |
| `GET/PUT` | `/api/hud/session` | HUD Token | Reads or updates volatile HUD session preferences (watched tickers, haptic sensitivity, active mode). |
| `GET` | `/hud` & `/api/hud/view` | Public | Renders the compact handheld Syndicate HUD live in browser. |
| `GET` | `/api/hud/download` & `/download/desktop` \| `/android` \| `/ios` | Public | Downloads standalone `syndicate-hud.html`, Android `.apk`, or Apple `.mobileconfig` HUD profile (`Cache-Control: no-store`, strict CSP). |

---

## 12. Autonomy Control Plane, Cockpit & Cross-Deployment Signed Bridge (`/api/autonomy/*`)

Mounted from `src/autonomy/engine.ts` (`cockpit.html` backend) and `server.ts` (`POST /api/autonomy/bridge/ingest`). All operator endpoints enforce single-operator Google OAuth (`AUTONOMY_ALLOWED_EMAILS`), timing-safe scheduler credentials, or domain-separated HMAC-SHA256 signatures.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/autonomy/auth/config` | Public | Returns non-secret Cockpit Firebase/Google OAuth sign-in configuration. |
| `POST` | `/api/autonomy/auth/session` | Google ID Token | Verifies Firebase/Google token against `AUTONOMY_ALLOWED_EMAILS` and issues operator session token. |
| `POST` | `/api/autonomy/auth/sse-ticket` | Operator | Issues a single-use short-lived SSE stream ticket (`consumeAutonomySseTicket`). |
| `GET` | `/api/autonomy/stream` | SSE Ticket | Server-Sent Events live stream emitting pipeline stages, `vercel_keepwarm`, `vercel_bridge_sync`, `chart_node_created`, `feed_post_created`, and log entries. |
| `GET` | `/api/autonomy/state` | Operator | Full Cockpit snapshot (settings, schedules, active/recent runs, logs, Firestore status, Vercel Keep-Warm, and Zero-Trust Signed Bridge telemetry). |
| `PATCH` | `/api/autonomy/settings` & `/pipelines/:id` | Operator | Updates global autonomy toggles or per-pipeline interval, dry-run mode, target Discord streams, and enabled state. |
| `POST` | `/api/autonomy/pipelines/:id/run` & `GET/POST /tick` | Operator / `CRON_SECRET` | Triggers single pipeline execution (`signals_engine`, `daily_trade_setup`, `cyanide_briefs`, etc.) or autonomous clock sweep. |
| `PATCH` | `/api/autonomy/vercel-keepwarm` & `POST /ping` | Operator | Validates SSRF-safe HTTPS Vercel base URL/path (`>=60s` interval) and manages or triggers warm heartbeat pings. |
| `POST` | `/api/autonomy/vercel-bridge/sync` | Operator | Generates fresh `cn_auto_*` `ChartNode` setups + quote/feed/KB snapshot and dispatches an HMAC-SHA256 signed envelope to Vercel. |
| `POST` | `/api/autonomy/bridge/ingest` | HMAC Bridge Sig | Public deployment ingest receiver: verifies `X-Syndicate-Bridge-Ts` (`±120s`), single-use `X-Syndicate-Bridge-Nonce`, `X-Syndicate-Bridge-Sha256`, and `X-Syndicate-Bridge-Sig`; merges live quotes, chart nodes, posts, and headlines and broadcasts SSE (`chart_node_upsert`, `quotes_sync`). |
| `POST` | `/api/autonomy/firestore/probe` | Operator | Probes Cloud Firestore (`syndicate-b`) reachability and round-trip latency. |
| `GET/POST/PATCH/DELETE` | `/api/autonomy/discord/topology`, `/automod/*`, `/channels/:id/slowmode`, `/purge`, `/architect`, `/broadcast` | Operator | Dual-bot Discord guild inspection, AutoMod presets/toggles, channel slowmode, hygiene sweeps, guild provisioning, and multi-stream broadcasts. |
| `GET` | `/api/autonomy/analytics` | Operator | Computes 6-axis radial observability telemetry, pipeline stage traces, log breakdowns, and cross-system category rollups. |
| `GET` & `POST` | `/api/autonomy/diagnostics` & `/troubleshoot/action` | Operator | Live subsystem health checks + plain-language log explanations and 8 strictly allowlisted operational remediation actions. |
| `GET/POST/PATCH/DELETE` | `/api/autonomy/ai-gateway/*` | Operator | Manages 8 preconfigured HTTPS AI providers (`/providers/:id/connect`, `/discover`, `/key`), model `/routing`, `/prompts`, `/memories`, and `/journal/generate`. |
| `GET` | `/api/autonomy/execution/state` | Operator | Returns Primary Backend `mt5_execution_dispatch` status, desk execution config, live wire-format monitor summary, recent `DeskExecutionDispatchLog` audit entries (with pipe/JSON/HMAC check breakdowns), and latest desk telemetry. |
| `PUT` | `/api/autonomy/execution/config` | Operator | Updates Primary Backend execution mode (`DRY_RUN`/`LIVE`), risk %, TP1 partial close %, breakeven buffer, symbol allowlist, broker suffix, and outbound HTTPS webhook URL. |
| `POST` | `/api/autonomy/execution/token/rotate` | Operator | Rotates versioned `syn_mt5_<v>` MT5 EA credentials immediately (invalidating previous versions). |
| `POST` | `/api/autonomy/execution/test-dispatch` | Operator | Runs a live or dry-run `executeCyanideDeskPipelineEvaluation` pass, verifies 14-column pipe & JSON wire formatting, logs the audit entry, and emits live SSE updates. |
| `POST` | `/api/autonomy/execution/webhook/test` | Operator | Dispatches an HMAC-SHA256 signed test `syndicate.trade_setup.v2` probe to the configured outbound execution webhook. |
| `GET` | `/api/autonomy/execution/ea` | Operator | Downloads pre-wired `SyndicateDeskEA_v2.mq5` (`?format=json` includes TradingView Pine alert JSON template). |
| `GET/PUT` | `/api/autonomy/execution/runner-config` & `/runner-status` | Operator | Saves HTTPS Headless MT5 Runner URL (`mt5RunnerUrl`) or probes `/status` (`Xvfb`, Wine terminal PID, compile output, masked login, sanitized journal tail) via Bearer `MT5_RUNNER_SECRET`. |
| `POST` | `/api/autonomy/execution/runner-restart` & `/runner-bootstrap-link` | Operator | Soft-restarts Wine `terminal64.exe` with live EA sync & headless `metaeditor64.exe` recompile, or issues single-use 10m Cloud Shell setup/secret-sync scripts. |

---

## 13. Proprietary Desk MT5 Execution, 30s Watchdog & MCP Health Endpoints (`/api/desk/*`, `/api/mcp/*`)

Mounted from `src/server/deskExecutionRoutes.ts` and `src/server/mcp/mcpServer.ts`. Cold-start persistence is enforced via `ensureDeskHydrated()` across all bridge endpoints.

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/desk/telemetry` | Public | Returns live proprietary desk snapshot: balance, equity, margin, floating PnL, server-computed institutional ratios (`winRate`, `profitFactor`, `expectancy`, `avgWin`, `avgLoss`, `sharpe`, `sortino`, `maxDrawdownPct`, `currentDrawdownPct`, `streaks`), equity curve, per-asset breakdown, open positions, recent closed deals, recent Cyanide setups, `armingMode`, and EA heartbeat status. |
| `GET` | `/api/desk/mt5/signals` | `X-Desk-Token` (`syn_mt5_*`) | Returns active pending Cyanide execution setups and triggers throttled `notifyRunnerHeartbeat()` scheduler sweeps. Pass `?format=mt` for newline-delimited 14-column pipe lines, or omit for JSON (`syndicate.trade_setup.v2`). |
| `GET` & `POST` | `/api/desk/mt5/commands`, `/commands/ack` | `X-Desk-Token` (`syn_mt5_*`) | Polls queued position management commands (`MODIFY_SL`, `PARTIAL_CLOSE`, `CLOSE_POSITION`, `CANCEL_ORDER`) generated by the 30s active watchdog or operators, and records MT5 EA execution receipts. |
| `GET` | `/api/desk/mt5/ea-source` | `X-Desk-Token` (`syn_mt5_*`) | Headless MT5 Runner auto-sync endpoint returning compiled-ready `SyndicateDeskEA_v2.mq5` (`v2.00`). |
| `POST` | `/api/desk/mt5/ack` | `X-Desk-Token` (`syn_mt5_*`) | Records MT5 EA execution acknowledgement and updates setup lifecycle state & audit log. |
| `POST` | `/api/desk/mt5/telemetry` | `X-Desk-Token` (`syn_mt5_*`) | Ingests live MT5 account balance, equity, margin, open positions, and closed deals, runs a 5-stage active watchdog sweep, persists to Firestore, and broadcasts `desk_telemetry_sync` SSE frames. |
| `GET` & `PUT` | `/api/desk/execution/config` | Owner / Admin | Reads or updates proprietary desk execution configuration (`armingMode`, `riskPerTradePct`, `enableDailyDrawdownHalt`, `aggressiveTradingMode`, `tp1ClosePct`, `moveSlToBeOnTp1`, `symbolMap`, `executionWebhookUrl`). |
| `POST` | `/api/desk/execution/positions/:ticket/action` | Owner / Admin | Queues manual or watchdog position controls (`MOVE_BE`, `TRAIL_SL`, `PARTIAL_CLOSE`, `CLOSE`) onto an open MT5 ticket. |
| `POST` | `/api/desk/execution/watchdog/run` | Owner / Admin | Executes an immediate 5-stage active MT5 protection sweep across open positions and pending limit orders. |
| `POST` | `/api/desk/execution/scan-all` | Owner / Admin | Scans the allowlisted multi-symbol universe with correlation hedging, catalyst fusion, and `0.35x–1.35x` balance-adaptive sizing. |
| `POST` | `/api/desk/execution/token/rotate` | Owner / Admin | Rotates the proprietary desk `syn_mt5_*` authentication token. |
| `POST` | `/api/desk/execution/webhook/test` | Owner / Admin | Sends an SSRF-validated, HMAC-SHA256 signed `syndicate.trade_setup.v2` probe to the configured outbound execution webhook. |
| `POST` | `/api/desk/execution/simulate-setup` | Owner / Admin | Synthesizes a test execution setup from live OHLCV data, verifies 14-column pipe & JSON wire formatting, and records an audit entry. |
| `GET` | `/api/desk/mt5/ea` | Owner / Admin | Downloads pre-wired `SyndicateDeskEA_v2.mq5` or `?format=json` with TradingView alert JSON template. |
| `GET/HEAD` | `/api/mcp/health`, `/healthz`, `/livez`, `/ready`, `/readyz` | Public (Primary Backend) | Industry-standard MCP health and readiness probes exposing transport status, OAuth 2.1 capabilities, and active session counts. |
| `GET/POST` | `/.well-known/oauth-*`, `/api/mcp/oauth/register`, `/authorize`, `/token` | Public / PKCE | RFC 9728 / RFC 8414 / RFC 7591 OAuth 2.1 connector discovery and dynamic client registration for any compliant MCP 2025-06-18 / 2025-03-26 client (`91` live tools, `9` resources, `3` prompts). |

### 13.1 Unified Asset Management & Goal Engine Endpoints (`v4.0.0`)

Mounted from `server.ts` (sanitized public telemetry) and `src/autonomy/engine.ts` (authenticated Cockpit operator controls), backed by `src/server/assetManagementEngine.ts` and the 12th FSI Warehouse domain (`asset_management`):

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/web3/asset-management` | Public | Returns sanitized live Mandate Snapshot: 5-sleeve NAV summary, active Goal KPIs, Profit-Recycling Waterfall percentages, top World-Data Opportunity Radar candidates, `$SNDC8`/`ISO12` guardrail status, and immutable `ISO14` Governance Lock confirmation (zero secrets or private keys). |
| `GET` | `/api/autonomy/asset-management` | Operator | Full Asset Management & Goal Engine state including sleeve balances, live opportunity scores, waterfall allocation history, own-token guardrails, and recent action audit ledger. |
| `PUT` | `/api/autonomy/asset-management/mandate` | Operator | Updates Goal Engine posture (`aggressive_alpha` \| `balanced_growth` \| `defensive_yield`), NAV/profit targets, profit-recycling waterfall weights, and `$SNDC8`/`ISO12` execution caps (`DRY_RUN` vs `LIVE`, max USD/trade, daily ceiling, slippage bps). `ISO14` trading lock cannot be disabled. |
| `POST` | `/api/autonomy/asset-management/scan` | Operator | Triggers an immediate cross-venue **World-Data Opportunity Radar** scan (530+ OHLCV, Polymarket, NOAA, macro news, DexScreener/GeckoTerminal, V3 AMM LP `#6990602`). |
| `POST` | `/api/autonomy/asset-management/cycle` | Operator | Runs a complete `asset_management_mandate` evaluation cycle (NAV recomputation, opportunity ranking, waterfall allocation, and dry-run/guardrailed own-token proposals). |
| `POST` | `/api/autonomy/asset-management/own-token/propose` | Operator | Proposes and guardrail-validates a buyback, LP fee harvest/rebalance, or capped spot operation on `$SNDC8` or `ISO12` (hard-rejects any `ISO14` trade request). |
| `POST` | `/api/autonomy/asset-management/revenue-router/sweep` | Operator | Executes or dry-run simulates a permissionless Base Mainnet `RevenueRouter.distribute()` sweep (`0x8D54…B8F`). |
| `POST` | `/api/autonomy/asset-management/kill-switch` | Operator | Immediately disarms all automated own-token operations back to `DRY_RUN` safe posture. |
| `MCP` | `syndicate_get_asset_management_state`, `syndicate_scan_world_opportunities`, `syndicate_update_asset_mandate`, `syndicate_run_asset_mandate_cycle`, `syndicate_propose_own_token_action`, `syndicate_execute_revenue_router_sweep` | MCP (`read`/`ops`/`trade`) | Programmatic MCP tools + `syndicate://asset-management/mandate` live resource (`9th` MCP resource). |

### 13.2 Execution Error Ledger, Venue Circuit Breakers & Deterministic Session Status (`v4.7.4`)

Mounted by `src/server/deskExecutionRoutes.ts` and backed by `src/server/errorLedger.ts` and `src/server/quant/sessionTimeEngine.ts`:

| Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/desk/health/ledger` | Owner / Operator | Returns the persistent error ledger entries, per-venue failure counts & circuit-breaker pause states (`mt5`, `binance`), and live UTC deterministic session windows for `fx`, `metals`, `indices`, and `crypto`. |
| `POST` | `/api/desk/health/ledger/acknowledge` | Owner / Operator | Acknowledges error ledger entries and/or unpauses a tripped venue circuit breaker (`{ venue?: 'mt5' \| 'binance', acknowledgeAll?: boolean }`). |

### 13.3 SYNDROME Standalone Air-Gapped DeFi OS API (`SYNDROME v2.4.4`)

The standalone **SYNDROME** dApp (`https://syndrome.artifactvirtual.com`, Cloud Run `syndicate-radicals`) exposes its own air-gapped REST and MCP surface (`/api/health`, `/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`) with zero SYNDICATE trading or Firebase credentials. Full schemas live in [`syndrome/docs/API_AND_MCP.md`](../syndrome/docs/API_AND_MCP.md) and [`https://syndrome.artifactvirtual.com/docs/`](https://syndrome.artifactvirtual.com/docs/).

---

## 14. Complete Environment Variables Reference (`.env.example`)

| Category | Variable | Purpose |
| :--- | :--- | :--- |
| **Runtime** | `PORT`, `NODE_ENV`, `APP_URL`, `VITE_APP_URL`, `APP_DOMAIN`, `HUD_ORIGIN`, `DISABLE_HMR` | Server bind (`3000`), canonical origin resolution for OG/Docs/HUD/Webhooks, HMR control. |
| **Security & RBAC** | `SESSION_SECRET`, `API_KEY_SECRET`, `SIWE_SECRET`, `SESSION_TTL_S`, `ADMIN_EMAILS`, `OWNER_EMAILS`, `DISCORD_OWNER_IDS`, `COUNSEL_EMAILS`, `INNER_CIRCLE_EMAILS` | HMAC session/API signing secrets (`>=32` bytes), strict Owner IDs/emails, and server-verified Counsel / Inner Circle / Admin clearance. |
| **Autonomy Cockpit & Primary Backend** | `AUTONOMY_ALLOWED_EMAILS`, `AUTONOMY_BRIDGE_SECRET`, `SYNDICATE_DISPATCH_URL`, `SYNDICATE_ENTRY_MODE` | Operator OAuth allowlist for `/cockpit`, domain-separated HMAC-SHA256 bridge signing secret, and canonical Primary Backend service origin (`syndicate-dispatch`). |
| **Proprietary Desk MT5 & Headless Runner** | `DESK_EXECUTION_SECRET`, `DESK_EXECUTION_WEBHOOK_URL`, `SYNDICATE_DESK_WEBHOOK_URL`, `DESK_ARMING_MODE`, `MT5_RUNNER_URL`, `MT5_RUNNER_SECRET` | Dedicated signing secret for `syn_mt5_*` MT5 EA tokens & HMAC execution webhooks, default startup arming override (`DRY_RUN`/`LIVE`), and Always-On Headless Wine MT5 Runner URL + shared Bearer control secret. |
| **AI Providers** | `DEFAULT_AI_PROVIDER`, `GEMINI_API_KEY`, `GEMINI_API_KEY_1..5`, `GEMINI_API_KEYS`, `GOOGLE_API_KEY`, `GEMINI_MODEL`, `GEMINI_LITE_MODEL`, `GEMINI_REASONING_MODEL`, `GEMINI_TRANSCRIBE_MODEL`, `GEMINI_TTS_MODEL`, `OPENROUTER_API_KEY`, `OPENAI_API_KEY` | Multi-key Gemini rotation, model routing, OpenRouter fallback, Whisper/Gemini audio transcription & TTS. |
| **AI Quotas** | `AI_USER_DAILY_REQUESTS`, `AI_USER_DAILY_TOKENS`, `AI_ANON_DAILY_REQUESTS`, `AI_ANON_DAILY_TOKENS`, `AI_BYOK_USER_DAILY_REQUESTS`, `AI_BYOK_ANON_DAILY_REQUESTS` | Rolling 24h platform and BYOK proxy credit metering (`120` req auth; `300` Counsel; `600` Inner Circle; `5000` Owner/Admin). |
| **Auth / Firebase** | `FIREBASE_PROJECT_ID`, `FIREBASE_DATABASE_ID`, `VITE_FIREBASE_*`, `GOOGLE_CLIENT_ID`, `VITE_GOOGLE_CLIENT_ID`, `RECAPTCHA_SITE_KEY`, `RECAPTCHA_API_KEY`, `RESEND_API_KEY`, `AUTH_FROM_EMAIL` | Firebase Auth/Firestore config (`firebase-applet-config.json`), Google Identity Services, reCAPTCHA Enterprise verification, Resend OTP mail sender. |
| **Discord & Changelog** | `DISCORD_WEBHOOK_URL`, `CHANGELOG_WEBHOOK_SECRET`, `DISCORD_AUTOMATION_ENABLED`, `DISCORD_BOT_TOKEN`, `DISCORD_SYNDICATE_BOT_TOKEN`, `CYANIDE_DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID`, `DISCORD_PUBLIC_KEY`, `DISCORD_GUILD_ID`, `DISCORD_ANNOUNCEMENTS_CHANNEL_ID`, `DISCORD_DESK_SIGNALS_CHANNEL_ID`, `DISCORD_GLOBAL_OUTLOOK_CHANNEL_ID`, `DISCORD_CYANIDE_CHANNEL_ID`, `DISCORD_INNER_CIRCLE_CHANNEL_ID`, `DISCORD_COUNSEL_ROLE_ID`, `DISCORD_INNER_CIRCLE_ROLE_ID` | Server-side Discord release announcements, Ed25519 slash command verification, dual-bot AutoMod/guild ops, role-gated `#cyanide-counsel` & `#inner-circle` channels, and Cyanide routing. |
| **Cron Automation** | `CRON_SECRET`, `CYANIDE_DISCORD_WEBHOOK_URL`, `CYANIDE_AUTO_DISCORD` | Timing-safe shared secret (`>=16` chars) for `POST /api/cron/cyanide` and `POST /api/payments/crypto/process-renewals`. |
| **Multi-Provider Payments & Treasury** | `TREASURY_SAFE_ADDRESS`, `SYNDICATE_TREASURY_WALLET`, `TOKEN_TREASURY_ADDRESS`, `TREASURY_EVM_ADDRESS`, `TREASURY_BNB_ADDRESS`, `TREASURY_SOL_ADDRESS`, `TREASURY_BTC_SEGWIT_ADDRESS`, `TREASURY_BTC_TAPROOT_ADDRESS`, `PADDLE_*`, `LEMONSQUEEZY_*`, `STRIPE_*`, `PAYPAL_*`, `SQUARE_*`, `SADAPAY_*`, `NAYAPAY_*`, `SAFEPAY_*`, `NOWPAYMENTS_*`, `COINBASE_COMMERCE_*`, `PATREON_*` | Canonical multi-chain treasury addresses (`EVM/BNB`, `SOL`, `BTC SegWit/Taproot`) and 12 global, non-US regional, Patreon, and crypto payment rails + webhook signing secrets. |
| **Tradeable ERC-721 Badges** | `BADGE_CONTRACT_ADDRESS`, `BADGE_CHAIN_ID`, `BADGE_SIGNER_PRIVATE_KEY`, `BADGE_ROYALTY_BPS` | Deployed `SyndicateSupportBadge.sol` contract address, EVM chain ID (default `8453` Base), EIP-712 server voucher signer key, and EIP-2981 royalty bps (default `500` = 5%). |
| **Web3 / Radicals** | `VITE_WALLETCONNECT_PROJECT_ID`, `VITE_RPC_URL_*`, `TOKEN_CHAIN_ID`, `TREASURY_EOA_ADDRESS`, `ISO12_ADDRESS`, `ISO14_ADDRESS`, `RADICAL_*`, `SYN_MINT`, `INFURA_API_KEY`, `INFURA_API_KEY_SECRET`, `RPC_URL_*` | Multi-provider Infura + public failover RPCs, `$SNDC8` Solana SPL mint, and verified `ISO12` / `ISO14` / `$RAD` / `SYNBADGE` Base Mainnet contract bindings. |
