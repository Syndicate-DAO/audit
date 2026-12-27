# SYNDROME DeFi OS — Security Audit (`Audit v1.1.0` · `SYNDROME v2.5.0` · `2026-12-26`)

> **Audit Suite Version:** `v1.1.0` (`/syndrome/docs/audit/VERSION`)  
> **Target App Version:** `SYNDROME v2.5.0` (`/syndrome/VERSION`, live IPFS CID `bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4`)  
> **PDF Edition:** [`SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf`](./SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf)  
> **Prompt Record:** [`prompt_v1.1.0_2026-12-26.txt`](./prompt_v1.1.0_2026-12-26.txt) · **Signed By:** `models/gemini-4-neon`  
> **Previous Version:** [`SYNDROME_SECURITY_AUDIT_v1.0.0_v2.4.8_2026-12-24.md`](./SYNDROME_SECURITY_AUDIT_v1.0.0_v2.4.8_2026-12-24.md) (`B+ · 87 / 100`)  
> **Scope:** Standalone `syndrome/` application, `syndrome/server.ts`, `syndrome/docs/`, `syndrome/edge-worker/worker.ts`, Base Mainnet (`8453`) Radicals contracts & SafeL2 treasury, IPFS/DNSLink release pipeline, and live endpoints  
> **Git Commit Audited:** `amuzetnom03/s` `main` @ `092a4f1` (built from `57f6459`)  
> **On-Chain Snapshot:** Base Mainnet (`8453`) block `75589801` (Safe migration completed at block `75588484`)  
> **Overall Rating:** **`A` (`93 / 100`)** — up from `B+` (`87 / 100`)

---

## 1. Executive Summary

| Check | Result | Verified Evidence |
| :--- | :--- | :--- |
| Automated SYNDROME Test Suite | Pass (`100%`) | `npx tsx --test syndrome/tests/*.test.ts` (including air-gap boundary & MCP auth checks) |
| Foundry Smart-Contract Suite | `80 / 80` pass | `x12` (26), `x14` (30), `engage` (11), `v2` (13) + Base Mainnet fork dry-run (`23/23`) |
| Hardcoded Secrets | `0` found | Clean scan across `syndrome/src`, `syndrome/server.ts`, `syndrome/edge-worker`, and `syndrome/docs` |
| Base Mainnet Treasury Custody | **SafeL2 `v1.5.0` Live (`1-of-1` interim)** | `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` owns 5/5 Ownable contracts, LP `#6990602`, `85M ISO12`, `1M ISO14` |
| SpendModule Redeploy & Verify | **Live & Verified (`8/8`)** | New `SpendModule` `0x7De8fcaD0D4eA81df0D66E38830314B0B6aC0143` verified on Etherscan V2 + Sourcify; legacy allowance revoked |
| Edge Worker Hardening | **Live (`200` + `403`)** | `syndrome-ipfs-edge` deployed live with `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, `CSP`, and `403` `/.env` block |
| IPFS & DNSLink Release (`51988995076`) | **Green & Synced** | CID `bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4` served live via `ipfs.filebase.io` & `_dnslink.syndrome.artifactvirtual.com` |
| MCP Auth & CORS Enforcement | `401` live | `https://syndrome.artifactvirtual.com/api/mcp` returns `401` on `HEAD` & `POST`; strict origin-checked CORS active |
| Air-Gapped Isolation | Verified | Zero parent platform secrets; dual-region Cloud Run (`syndicate-radicals` `00018-dlt` & `syndicate-radicals-us` `00003-j8n`) live |

---

## 2. Score Breakdown (`93 / 100` — `A`)

| Category | Score | Notes |
| :--- | :---: | :--- |
| Secrets & Air-Gap Isolation | `96 / 100` | Clean source & bundle scan, isolated service account, zero custody keys in runtime or IPFS bundle |
| Auth, CORS & MCP Security | `94 / 100` | `401` on unauthenticated `HEAD`/`POST` `/api/mcp`, `$RAD SBT` + API dual-key gate, strict origin-checked CORS |
| XSS & Docs Rendering | `92 / 100` | Escaped template helpers, URL scheme allowlist, live manifest SHA-256 verification across docs & audit portals |
| Edge Headers & Path Hardening | `96 / 100` | Live `syndrome-ipfs-edge` Worker enforces `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, `CSP`, and `403` dotfile blocking |
| Decentralized Availability / IPFS | `92 / 100` | GitHub Action `51988995076` green; CID `bafybeicy...3cg4` pinned & live on Filebase + Cloudflare DNSLink + dual-region Cloud Run fallback |
| Smart-Contract Custody & Verification | `88 / 100` | `8/8` Base contracts verified (`Etherscan V2` + `Sourcify`), `80/80` Foundry tests, SafeL2 `v1.5.0` migration complete; threshold still `1-of-1` pending co-signers |

---

## 3. Live Endpoint & Header Probes (`2026-12-26`)

| HTTP | Endpoint | Notes / Headers |
| :---: | :--- | :--- |
| `200` | `https://syndrome.artifactvirtual.com/` | `HSTS`, `Permissions-Policy`, `nosniff` *(Cloud Run keeps preview iframe compat)* |
| `200` | `https://syndrome.artifactvirtual.com/api/radicals/v1/overview` | Reports `safe_multisig` (`0x1082...9F9e`), `spendModule` (`0x7De8...0143`), `treasuryBase` (`0x1082...9F9e`) |
| `401` | `https://syndrome.artifactvirtual.com/api/mcp` | Strictly auth-gated on both `HEAD` & `POST` |
| `200` | `https://syndrome-ipfs.artifactvirtual.com/` | `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, `CSP`, CID `bafybeicy...3cg4` via `ipfs.filebase.io` |
| `403` | `https://syndrome-ipfs.artifactvirtual.com/.env` | Dotfile probe blocked at edge before routing/fallback |
| `200` | `https://syndrome-ipfs.artifactvirtual.com/api/health` | Proxied cleanly via `cloudrun-api-proxy` |
| `200` | `_dnslink.syndrome.artifactvirtual.com` (DoH TXT) | `"dnslink=/ipfs/bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4"` |

---

## 4. Open Findings & Required Actions

| Priority | Finding | Status | Action Required |
| :---: | :--- | :--- | :--- |
| **High** | Base Mainnet SafeL2 (`0x1082...9F9e`) threshold is currently `1-of-1` (`0x88dB...1312`) | Open (User Signer) | Add hardware/cold co-signers to `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` and raise threshold to `>= 2-of-3` |
| **Medium** | Non-Base EVM `feeCollector` / treasury routes (`1/42161/10/137/56`) still point to EOA `0x88dB...1312` | Open | Deploy SafeL2 on remaining EVM networks and update canonical deployment registry & `address.book` |
| **Low** | Parent workspace carries `27` transitive dependency advisories (`npm audit`: `1 critical`, `20 high`, `6 moderate`, down from `45`) | Tracked | Continue coordinated transitive updates (`@walletconnect`, `viem`, `solc`) in parent workspace |
| **Info** | Primary `syndrome/server.ts` omits `X-Frame-Options: DENY` intentionally | By Design | Preserves preview framing; public IPFS edge Worker (`syndrome-ipfs.artifactvirtual.com`) enforces `X-Frame-Options: DENY` on HTML live |

---

## 5. Safeguards Confirmed

1. **Base Mainnet SafeL2 `v1.5.0` & New `SpendModule` Live** — `0x1082...9F9e` holds 5/5 Ownable contracts (`StakingRewards`, `RevenueRouter`, `Consensus`, `RadicalPresence`, `SyndicateSupportBadge`), V3 LP NFT `#6990602`, `85M ISO12`, and `1M ISO14`; new `SpendModule` (`0x7De8...0143`, `48h` timelock, `25k/50k USDC` & `2/5 ETH` caps, Guardian veto `0x2b44...9102`) is verified on Etherscan V2 & Sourcify with legacy allowance revoked.
2. **Full Edge Header Hardening Live** — `syndrome-ipfs.artifactvirtual.com` now serves `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, `CSP`, and `403` dotfile blocking.
3. **Verifiable IPFS + DNSLink Pipeline Green** — GitHub Action `51988995076` published CID `bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4` and synced `_dnslink.syndrome.artifactvirtual.com` with `server.js` excluded from static pins.
4. **Input & Scheme Validation** — `syndrome/docs/index.html` and `syndrome/docs/audit/index.html` escape HTML via `esc()`, reject unsafe URI schemes (`javascript:`, `data:`), and verify document hashes from `manifest.json`.

---

## 6. Audit Prompt & Model Signature

See [`prompt_v1.1.0_2026-12-26.txt`](./prompt_v1.1.0_2026-12-26.txt) for the full verbatim audit prompt log:

> *"Now in docs/audit you will find the previous audit report. It should be versioned. Update to the latest. Also syndrome, do the same — Purge rhe older CLOUDFLARE_ACCOUNT_ID because i saved the new one and I cant see the older one in the lst. Can you update this?"*

**Signed-off-by:** `models/gemini-4-neon` · **Audit Version:** `v1.1.0` · **SYNDROME Version:** `v2.5.0` · **Date:** `2026-12-26`
