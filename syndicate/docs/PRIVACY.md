# Privacy Policy & Data autonomy Disclosure

> **Release Version:** v2026.12 (`v4.9.1`)  
> **Effective Date:** December 24, 2026  
> **License:** Proprietary All Rights Reserved — [`/LICENSE`](../LICENSE)  
> **Platform:** Syndicate Quantitative & Geopolitical Intelligence Suite  
> **Entity:** Artifact Virtual (`AV`) · Syndicate Systems

---

## 1. Overview & Cryptographic Autonomy Principle

Syndicate is engineered on a **local-first, cryptographic-autonomy architecture**. We minimize centralized personal data collection while empowering operators with browser-local 96D vector storage (`IndexedDB`), non-custodial Web3 wallet connectivity, and Bring-Your-Own-Key (`BYOK`) inference endpoint routing.

This Privacy Policy details exactly what data is processed locally in your browser, what telemetry or security signals are evaluated during authentication, and how third-party market, Web3, and AI providers interact with your session.

---

## 2. Categories of Data Processed

### 2.1 Authentication, Identity & Anti-Abuse Data (`Admin`, `Member`, `Guest`)
- **Google OAuth & Firebase Email Link (`Member` / `Admin` Clearance):** When authenticating via Google OAuth or Firebase Email Link, Syndicate verifies your Firebase ID token against Google's X.509 certificates and processes basic profile identifiers (`uid`, verified `email`, `displayName`, `photoURL`) stored in `syndicate_members.json` / Firestore and encoded into an `HMAC-SHA256` session token (`syn.*`).
- **Email + Password + OTP Verification:** Registration codes are transmitted via **Resend**, verified in constant time via HMAC-bound 6-digit OTPs, and passwords are stored exclusively as salted `crypto.scryptSync` hashes (`verified_users.json`), never plaintext.
- **Pre-Auth Fraud Defense, reCAPTCHA Enterprise & `syn_dev` Cookie:** Authentication routes (`GET /api/auth/challenge`, `POST /api/auth/recaptcha/verify`) evaluate transient IP/subnet velocity, browser fingerprint consistency, single-use Proof-of-Work challenges, and set an `HttpOnly; Secure; SameSite=None; Partitioned` trusted-device cookie (`syn_dev`) to mitigate credential stuffing and automated bot abuse.
- **Web3 Cryptographic Wallet Connections (`Guest` Clearance):** When signing in via Solana (`Phantom`, `Solflare`) or EVM (`MetaMask`, `Rabby`), Syndicate verifies a gas-free cryptographic message signature (`/api/web3/auth/*`) and reads only your **public wallet address** and public chain activity. **Syndicate never requests, accesses, or stores private keys or seed phrases.**

### 2.2 Local Browser Storage (`localStorage` & `IndexedDB`) & Synchronized Preferences
Stored strictly inside your device's browser sandbox:
1. **96D Vector Knowledge Base (`IndexedDB: syndicate_intel_vector_db_v1`) & OHLCV Cache (`syndicate_v3`):** Local vector embeddings, recon pins, vicinity sweeps, and cached historical candles.
2. **BYOK API Keys & Inference Preferences (`localStorage`):** Custom operator API keys (Gemini, OpenRouter, custom OpenAI-compatible endpoints) are kept locally on your device and attached only to user-initiated requests.
3. **Workspace & UI Preferences:** Active theme (`dark` / `light`), watched symbols (`syndicate_tracked_symbols_v1`), floating Cyanide transparency (`syndicate_mini_chat_opacity`), Pine Script drafts, local journal revisions, Haptic Sensitivity (`low` | `medium` | `high` synced optionally to Firestore `operator_preferences` for signed-in operators), and per-user first-login welcome tutorial dismissal (`syndicate_welcome_tutorial_v1:<userId>`).
4. **Invoices, Receipts & Payments Ledger:** Created multi-chain/direct payment invoices and downloadable HTML receipts reference public transaction hashes, order IDs, selected network/rail metadata, and treasury destination addresses without storing custodial payment card numbers.

### 2.3 Desk Feed, Chart Nodes, Comms (`/ws/comms`) & Referrals
- **Feed & Chart Nodes:** Publishing posts or candlestick annotations transmits the author ID, display handle, timestamp, and content to Syndicate's persistent store (`community_feed.json` / `chart_nodes.json`).
- **Desk Comms & Directory Search:** Verified Google-authenticated members appear in email-prefix directory search (`/api/comms/members/search`, restricted against enumeration by requiring `>=2` characters before `@`). Direct messages, group rooms, contact lists, and live presence (`online`/`idle`/`busy`/`offline`) persist in `comms_store.json` and broadcast over `WS /ws/comms` strictly to authorized conversation participants.
- **Referral Attribution:** Clicking or sharing a `/?ref=CODE` link records optional referral attribution (`referredByCode`) on `syndicate_members.json`.

### 2.4 Proprietary Desk Account Telemetry & MT5 Execution Bridge (`v2.8.0`)
- **Strictly Proprietary Desk Account Scope:** The **Desk Telemetry** sidebar card and analytics drawer (`GET /api/desk/telemetry`) publish live balance, equity, drawdown, trade ratios, and Cyanide setup history exclusively for **SYNDICATE's own proprietary desk trading account** (with broker account numbers masked).
- **Zero User Brokerage Credentials:** Syndicate never collects, requests, or stores user MetaTrader 5 account numbers, investor passwords, master passwords, or personal brokerage credentials. Any operator who downloads `SyndicateDeskEA_v2.mq5` or configures a Counsel/Inner Circle bridge deploys it entirely inside their own self-hosted MetaTrader 5 terminal.

---

## 3. How We Use Information

We process data solely to:
1. Deliver real-time OHLCV charts, `$SNDC8` / multi-chain token telemetry, tactical setups, and 3D/2D Flashpoint overlays.
2. Enforce pre-auth security gates, rate limits, SSRF protections, and server-resolved clearance levels (`Admin`, `Member`, `Guest`).
3. Execute user-initiated Cyanide AI queries, inline chart/signal generation, speech-to-text, neural TTS, and 96D RAG sweeps.
4. Synchronize Desk Feed posts, chart annotations, and private/group Desk Comms messaging.

**We never sell, rent, or monetize operator personal data, wallet addresses, private DMs, or research journals to third-party data brokers or advertisers.**

---

## 4. Third-Party Services & Infrastructure Providers

Syndicate communicates with the following external infrastructure services during normal operation:
- **Market Data Providers:** Binance Vision, Coinbase Exchange, Kraken, Yahoo Finance, Stooq, Gold-API, and Frankfurter ECB.
- **Solana, `$SNDC8` & EVM Blockchain Providers:** Jupiter Data API (`datapi.jup.ag`), Jupiter Price v3 (`lite-api.jup.ag`), DexScreener, GeckoTerminal, Solana RPC, and EVM JSON-RPC endpoints.
- **Geopolitical & OSINT Feeds:** USGS Earthquake Hazards Program, GDELT Project, and SSRF-validated public intelligence wires.
- **Authentication, Fraud Defense & Email:** Google Firebase Authentication, Cloud Firestore, Google reCAPTCHA Enterprise, and Resend transactional email OTP delivery.
- **AI, Voice & Virtual Browser Services:** Google Gemini API (`@google/genai`), optional OpenAI Whisper STT, OpenRouter / operator BYOK providers, and SSRF-guarded HTTP / Playwright browser extraction targets explicitly requested by the operator.

---

## 5. Operator Data Controls & Account Deletion

1. **Sign Out & Offline Beacon:** Terminate sessions anytime via `Settings -> AUTHENTICATION` (immediately clears session cookies and broadcasts `offline` status to Comms).
2. **Purging Local Caches:** Clear Flashpoint overlays (`CLEAR_OVERLAY`) or purge browser `IndexedDB` (`syndicate_intel_vector_db_v1`, `syndicate_v3`) and `localStorage` at any time.
3. **Account Deletion:** Authenticated operators may revoke session bindings and remove profile state directly from Settings.

4. **GDPR / UK GDPR / CCPA Rights & Retention:** Where applicable, operators may request access, correction, export, or deletion of off-chain account records (note: public blockchain transactions are immutable and cannot be erased). Session tokens expire per policy; security/audit logs are retained only as reasonably required for abuse prevention and legal compliance. Cross-border processing occurs primarily across Google Cloud (`asia-east1`, `us-central1`) and Cloudflare global edge infrastructure.
5. **No AI Training on Private User Data:** Private DMs, operator journals, and member records are never sold or used to train third-party public AI models.

---

## 6. Contact & Steward Disclosure

Syndicate is engineered and maintained by **Artifact Virtual (`AV`)**.
- **Official Portal:** [https://www.artifactvirtual.com](https://www.artifactvirtual.com)
- **SYNDROME dApp Privacy Notice:** [`syndrome/docs/PRIVACY.md`](../syndrome/docs/PRIVACY.md)
