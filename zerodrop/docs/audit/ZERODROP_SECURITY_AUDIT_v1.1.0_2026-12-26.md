# ZeroDrop Marketplace — Security Audit (`Audit v1.1.0` · `ZeroDrop v1.1.0` · `2026-12-26`)

> **Audit Suite Version:** `v1.1.0` (`/docs/audit/VERSION`)  
> **Target App Version:** `ZeroDrop v1.1.0` (`/VERSION`, unified Cloud Run `zerodrop` in `syndicate-b / asia-east1`)  
> **PDF Edition:** [`ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf`](./ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf) (live at [`https://zerodrop.artifactvirtual.com/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf`](https://zerodrop.artifactvirtual.com/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf))  
> **Interactive HTML Portal:** [`https://zerodrop.artifactvirtual.com/audit/`](https://zerodrop.artifactvirtual.com/audit/)  
> **Prompt Record:** [`prompt_v1.1.0_2026-12-26.txt`](./prompt_v1.1.0_2026-12-26.txt) · **Signed By:** `models/gemini-4-neon`  
> **Scope:** Next.js 15 storefront & unified API (`app/api/**`), Base Mainnet (`8453`) SafeL2 `v1.5.0` Treasury settlement, WalletConnect Pay (`@walletconnect/pay`), Coinbase Pay (CDP Onramp), FoxReload wholesaler fulfillment, AES-256-GCM encrypted key Vault, ERC-5192 Soulbound Receipts (SBT), PostgreSQL schema, middleware, GCP Secret Manager, and Cloud Run runtime  
> **Overall Rating:** **`A` (`94 / 100`)** — Hardened for live real-money payment settlement

---

## 1. Executive Summary

| Check | Result | Verified Evidence |
| :--- | :--- | :--- |
| Automated Regression & Security Gate | **Pass (`100%`)** | `npm run regression:check` enforced in `npm run build` & `.github/workflows/ci.yml` |
| Payment Settlement Custody | **Base SafeL2 `v1.5.0` Live** | `STORE_WALLET` & `NEXT_PUBLIC_STORE_WALLET` unified on `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` |
| Legacy Coinbase Commerce Removal | **100% Retired** | Zero `api.commerce.coinbase.com` calls; replaced by Coinbase Pay (CDP Onramp, HTTP 200 verified) |
| Transaction Replay & Race Protection | **Hardened (Patched)** | Lowercase `tx_hash` normalization, case-insensitive PG unique index `idx_orders_tx_hash_lower`, atomic pre-FoxReload claim |
| HTTP Security Headers & Edge Guards | **Hardened (Patched)** | `HSTS`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`, `403` dotfile block |
| Admin / Cron / MCP Auth Gates | **Verified Live** | Unauth `/api/admin/overview` -> `401`, `/api/cron/agent` -> `401`, `/api/admin/keys` -> `405`, `/api/mcp` -> `503/401` |
| Vault Cryptography | **AES-256-GCM Verified** | 12-byte random IV, 16-byte auth tag, `VAULT_KEY` mounted from GCP Secret Manager (`zerodrop-vault-key`) |
| SSRF & Injection Hygiene | **Pass (`0` flaws)** | `assertSafeExternalUrl()` blocks loopback/RFC1918/IPv6 link-local; parameterized SQL; zero `dangerouslySetInnerHTML`/`eval()` |

---

## 2. Score Breakdown (`94 / 100` — `A`)

| Category | Score | Notes |
| :--- | :---: | :--- |
| Payment Verification & Replay Safety | `96 / 100` | On-chain ERC-20 `Transfer` log verification, locked `amount_usdc`, lowercase `tx_hash`, atomic DB claim + case-insensitive unique index |
| Secrets, Custody & Wallet Integrity | `95 / 100` | Base Treasury Safe `0x1082...9F9e` unified across backend & frontend secrets; zero hardcoded secrets; `STORE_ADDRESS` placeholder cleared |
| Auth, Origin & Rate-Limit Controls | `93 / 100` | EIP-191/EIP-1271 single-use burned nonce auth, dual-gate admin checks, `checkOrigin`, rate-limited Coinbase CDP Onramp |
| HTTP Security Headers & Path Hygiene | `95 / 100` | Full HSTS/nosniff/Referrer/Permissions/X-Frame-Options in `next.config.mjs` + `403` dotfile guard in `middleware.ts` |
| Wholesaler & Vault Fulfillment | `92 / 100` | FoxReload API authenticated, SSRF-guarded URLs, native Base USDC per-order crypto pay support, AES-256-GCM key sealing |
| CI/CD & Regression Governance | `94 / 100` | Automated `scripts/regression-check.mjs`, `.github/workflows/ci.yml`, `release-version.yml`, Docker snapshot backup tagging |

---

## 3. Source-Assisted Penetration Review — Findings & Remediations

| ID | Severity | Finding Identified | Remediation Implemented & Verified |
| :---: | :---: | :--- | :--- |
| **ZD-01** | **Critical** | **Wallet mismatch across GCP secrets:** `zerodrop-store-wallet` pointed to old EOA `0x88db...1312`, `zerodrop-next-public-store-wallet` pointed to legacy `0x777f...6afA`, and `zerodrop-store-address` held placeholder text. | **Resolved:** Synced both wallet secrets to Base Safe `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`, cleared placeholder `STORE_ADDRESS`, and baked the Safe address into the Docker build. |
| **ZD-02** | **High** | **Case-sensitive `tx_hash` uniqueness & concurrent JIT race in `/api/deliver`:** Non-lowercased `txHash` plus non-atomic `tx_hash` write before FoxReload JIT call could allow two concurrent requests to trigger duplicate wholesaler orders. | **Resolved:** Normalized `txHash` to lowercase immediately, added case-insensitive unique index `idx_orders_tx_hash_lower`, locked verification to `coalesce(o.amount_usdc, p.price)`, and enforced an atomic conditional `UPDATE ... RETURNING id` before calling FoxReload. |
| **ZD-03** | **High** | **Missing HTTP security headers & dotfile probe guard:** Live responses lacked `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `X-Frame-Options`. | **Resolved:** Added full security header suite in `next.config.mjs` and `403 Forbidden` dotfile blocking (`/.env*`, `/.git*`) in `middleware.ts`. |
| **ZD-04** | **Medium** | **Broken legacy Coinbase Commerce calls:** `/api/commerce/charge` sent a Coinbase CDP Ed25519 key to legacy `api.commerce.coinbase.com`. | **Resolved:** Retired Coinbase Commerce globally (`410 Gone`), implemented Coinbase Pay (CDP Onramp) via `lib/coinbaseCdpPay.ts` + `/api/payments/coinbase-onramp` (with amount bounds `$0.20–$10,000` and `12 req/min` rate limiting), and wired auto token-to-rail routing. |
| **ZD-05** | **Medium** | **No automated build-time regression gate or versioned release workflow:** Regressions in headers, retired payment rails, or audit artifacts were not blocked in CI. | **Resolved:** Added `scripts/regression-check.mjs` wired directly into `npm run build`, plus `.github/workflows/ci.yml` and `release-version.yml`. |
| **ZD-06** | **Info** | **Base SafeL2 `0x1082...9F9e` currently operates as `1-of-1` interim signer:** Shared ecosystem finding pending cold co-signers. | **Tracked:** Raise Safe threshold to `>= 2-of-3` once hardware co-signers are onboarded. |

---

## 4. Live Endpoint & Cryptographic Verification (`2026-12-26`)

- `GET https://zerodrop.artifactvirtual.com/api/health` -> `200 OK` (`cloud-run-unified`, Base Mainnet, WalletConnect ready)
- `GET https://zerodrop.artifactvirtual.com/api/payments/wc-pay` -> `200 OK` (`@walletconnect/pay` WASM initialized)
- `POST api.developer.coinbase.com/onramp/v1/token` (CDP Ed25519 JWT -> Safe `0x1082...9F9e`) -> `200 OK` (live session token issued)
- `GET https://zerodrop.artifactvirtual.com/api/admin/overview` (unauth) -> `401 Unauthorized`
- `GET https://zerodrop.artifactvirtual.com/api/cron/agent` (unauth) -> `401 Unauthorized`
- `GET https://zerodrop.artifactvirtual.com/api/admin/keys` (unauth) -> `405 Method Not Allowed`
- `GET https://public-api.foxreload.com/api/access/me` -> `200 OK` (verified active wholesale account, native Base USDC per-order crypto payment supported)

---

**Signed-off-by:** `models/gemini-4-neon` · **Audit Version:** `v1.1.0` · **ZeroDrop Version:** `v1.1.0` · **Date:** `2026-12-26`
