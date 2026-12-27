# SYNDICATE Platform — Security Audit (`Audit v1.1.0` · `SYNDICATE v4.9.1` · `2026-12-26`)

> **Audit Suite Version:** `v1.1.0` (`/docs/audit/VERSION`)  
> **Target App Version:** `SYNDICATE v4.9.1` (workspace `/VERSION`)  
> **Companion Audit:** `SYNDROME Audit v1.1.0` (`SYNDROME v2.5.0`) — [`syndrome/docs/audit/`](../../syndrome/docs/audit/README.md)  
> **Prompt Record:** [`prompt_v1.1.0_2026-12-26.txt`](./prompt_v1.1.0_2026-12-26.txt) · **Signed By:** `models/gemini-4-neon`  
> **Previous Version:** [`SYNDICATE_SECURITY_AUDIT_v1.0.0_v4.8.1_2026-12-24.md`](./SYNDICATE_SECURITY_AUDIT_v1.0.0_v4.8.1_2026-12-24.md) (`B · 82 / 100`)  
> **Git Commit Audited:** `amuzetnom03/s` `main` @ `092a4f1` (built from `57f6459`)  
> **On-Chain Snapshot:** Base Mainnet (`8453`) block `75589801` (Safe migration completed at block `75588484`)  
> **Overall Rating:** **`A-` (`88 / 100`)** — up from `B` (`82 / 100`)

---

## 1. Executive Summary

| Check | Result | Verified Evidence |
| :--- | :--- | :--- |
| Source Files Scanned | `297` (`.ts/.tsx/.js/.mjs/.sol`) | Zero hardcoded secrets found across repository source |
| Base Mainnet Treasury Custody | **SafeL2 `v1.5.0` Live (`1-of-1` interim)** | `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` holds 5/5 Ownable contracts, LP `#6990602`, `85M ISO12`, `1M ISO14` |
| SpendModule Redeploy & Verify | **Live & Verified (`8/8`)** | New `SpendModule` `0x7De8fcaD0D4eA81df0D66E38830314B0B6aC0143` verified on Etherscan V2 + Sourcify; old allowance revoked |
| Foundry Smart-Contract Suite | `80 / 80` pass | `x12` (26), `x14` (30), `engage` (11), `v2` (13) + local Anvil E2E + Base fork dry-run (`23/23`) |
| Payment & Backend Tests | Pass | `tests/paymentGateway.test.ts` (`8/8`), `syndrome/tests/*.test.ts` all pass |
| Dependency Audit (`npm audit`) | `27` advisories | `1 critical`, `20 high`, `6 moderate`, `0 low` (all transitive; down from `45` in `v1.0.0`) |
| Canonical Address Book | Verified (`200`) | Solana ops corrected to `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm`; Base Safe + new `SpendModule` live |
| GitHub Actions CI (`51988994726`) | **Green** | Full CI, `SYNDROME IPFS Release` (`51988995076`), and `Auto-Update Version` (`51988994719`) all passed |
| Cloud Run & Edge Redeploy | **Live** | `syndicate-dispatch` (`00166-lnb`), `syndicate-radicals` (`00018-dlt`), `syndicate-radicals-us` (`00003-j8n`), `syndicate-proxy`, `syndrome-ipfs-edge` |
| Live Edge Probes | Verified | All 4 security headers on root & IPFS edge (`X-Frame-Options: DENY` now live), `POST /api/mcp` `401`, `/api/stakeholders/treasury` `401` |

---

## 2. Score Breakdown (`88 / 100` — `A-`)

| Category | Score | Delta vs `v1.0.0` | Notes |
| :--- | :---: | :---: | :--- |
| Secrets & Credential Hygiene | `86 / 100` | `-4` | Clean repo scan & GCP SM/GH secrets synced; temporarily reduced until `TREASURY_PRIVATE_KEY` (and `TREASUR_PRIVATE_KEY`) are removed from AI Studio Secrets |
| Auth, RBAC & API Gateways | `92 / 100` | `+2` | `POST /api/mcp` `401`, `/api/stakeholders/treasury` `401`, strict RBAC & SIWE/Solana anti-replay intact; `HEAD /api/mcp` returns `200` on SYNDICATE |
| Frontend & Rendering Safety | `86 / 100` | `+2` | DOM escaping & `DOMPurify` active across views; zero unsafe URI sinks in docs portals |
| Edge Headers & Network Hardening | `96 / 100` | `+8` | Both `syndicate-proxy` and `syndrome-ipfs-edge` deployed live with `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, and `403` dotfile blocking |
| Smart Contracts & Custody | `86 / 100` | `+14` | Full SafeL2 `v1.5.0` migration executed atomically on Base (`75588484`), new `SpendModule` verified (`Etherscan V2 + Sourcify`), `80/80` Foundry tests pass; Safe threshold still `1-of-1` pending multisig co-signers |
| Supply Chain / Dependencies | `76 / 100` | `+8` | Transitive advisories reduced from `45` (`2 critical`, `35 high`) to `27` (`1 critical`, `20 high`, `6 moderate`, `0 low`) |
| CI/CD & Operational Resilience | `94 / 100` | `+12` | CI, Auto-Version, and IPFS + DNSLink workflows all green; verified CID `bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4` live across Filebase + Cloudflare Edge |

---

## 3. Live Endpoint & Header Probes (`2026-12-26`)

| HTTP | Endpoint | Verified Security Headers / Response |
| :---: | :--- | :--- |
| `200` | `https://syndicate.artifactvirtual.com/` | `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY` |
| `200` | `https://syndicate.artifactvirtual.com/_edge/health` | `HSTS`, `Permissions-Policy`, `nosniff` |
| `200` | `https://syndicate.artifactvirtual.com/api/health` | `HSTS`, `Permissions-Policy`, `nosniff` |
| `401` | `POST https://syndicate.artifactvirtual.com/api/mcp` | Strictly auth-gated (`HEAD` returns `200` probe — tracked below) |
| `401` | `https://syndicate.artifactvirtual.com/api/stakeholders/treasury` | Strictly auth-gated |
| `200` | `https://syndicate.artifactvirtual.com/address.book` | Canonical source of truth synced (`Safe 0x1082...9F9e`, `SpendModule 0x7De8...0143`, Solana `7LWw...ziNzm`) |
| `200` | `https://syndrome.artifactvirtual.com/` | `HSTS`, `Permissions-Policy`, `nosniff` *(Cloud Run keeps preview iframe compat)* |
| `401` | `https://syndrome.artifactvirtual.com/api/mcp` | Strictly auth-gated (`HEAD` & `POST`) |
| `200` | `https://syndrome.artifactvirtual.com/api/radicals/v1/overview` | Reports `safe_multisig` (`0x1082...9F9e`), `spendModule` (`0x7De8...0143`), `treasuryBase` (`0x1082...9F9e`) |
| `200` | `https://syndrome-ipfs.artifactvirtual.com/` | `HSTS`, `Permissions-Policy`, `nosniff`, `X-Frame-Options: DENY`, `CSP`, CID `bafybeicy...3cg4` via `ipfs.filebase.io` |
| `403` | `https://syndrome-ipfs.artifactvirtual.com/.env` | Dotfile probe blocked at edge |
| `200` | `_dnslink.syndrome.artifactvirtual.com` (DoH TXT) | `"dnslink=/ipfs/bafybeicy3j5hkqomdysxfdtonvftdsrr6ezyhd36yrgdu4mizibf5v3cg4"` |

---

## 4. On-Chain Base Mainnet Verification (Block `75589801`)

All four migration phases executed and verified on Base Mainnet (`8453`):

- **SafeL2 `v1.5.0` Treasury:** `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` (singleton `0xEdd160fEBBD92E350D4D398fb636302fccd67C7e`, nonce `43`, currently `1-of-1` owner `0x88dB13685836D44964Ce0595E75cA045CF931312`).
- **Phase 1 — Asset Custody Transferred (blocks `75587476`–`75587502`):**
  - Uniswap V3 LP NFT `#6990602` (`0x38d0...6c07`), `85,000,000 ISO12` (`0x836d...d5f5`), `1,000,000 ISO14` (`0x152c...c04b`) transferred into Safe; legacy `SpendModule` `50,000 USDC` allowance revoked (`0x2686...9e83`).
- **Phase 2 & 3 — Ownership & Roles Transferred Atomically (blocks `75587634`–`75587815`):**
  - `RevenueRouter.setTreasury(Safe)` (`0x82b2...908c`) + 5x `Ownable2Step` transfers accepted via Safe MultiSend nonce `41` (`0x87b3...4aa2`): `StakingRewards`, `RevenueRouter`, `Consensus`, `RadicalPresence`, `SyndicateSupportBadge`.
  - `SupportBadge.setRoyalty(Safe, 500)`, `RadicalPresence.setOrganizer(Safe, true)`, `RadicalPresence.setOrganizer(EOA, false)`. `Consensus.quorumBase()` verified `0`.
- **Phase 4 — New `SpendModule` Deployed, Verified & Wired (blocks `75588169`–`75588484`):**
  - Deployed `0x7De8fcaD0D4eA81df0D66E38830314B0B6aC0143` (`0xcae1...2354`), source-verified on **Etherscan V2** and **Sourcify** (`treasury=Safe`, `consensus=0x7Ba8...C481`, `guardian=0x2b44...9102`, `delay=172800s`).
  - Safe MultiSend nonce `42` (`0x4ff2...8c17`): `Consensus.setExecutor(0x7De8...0143)`, `setCap(USDC, 25k/tx, 50k/30d)`, `setCap(ETH, 2/tx, 5/30d)`, `USDC.approve(0x7De8...0143, 50k)`.
- **Role Separation Intact:** Guardian (`0x2b44...9102`), Organizer (`0xDD3D...bCC0`), Hot Signer / Attestor (`0x21B2...15fF`), Solana Ops (`7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm`).

---

## 5. Open Findings & Required Follow-Up

| Priority | Finding | Status | Next Action |
| :---: | :--- | :--- | :--- |
| **High** | SafeL2 treasury threshold is currently `1-of-1` (`0x88dB...1312`) and `TREASURY_PRIVATE_KEY` (plus typo `TREASUR_PRIVATE_KEY`) remain in AI Studio Secrets | Open (User Action) | Add hardware/cold co-signers to `0x1082...9F9e`, raise Safe threshold to `>= 2-of-3`, and delete `TREASURY_PRIVATE_KEY` & `TREASUR_PRIVATE_KEY` from AI Studio Secrets |
| **Medium** | `27` transitive dependency advisories (`npm audit`: `1 critical`, `20 high`, `6 moderate`) | Reduced (`45 -> 27`) | Continue controlled upgrades of transitive `firebase`/`@walletconnect`/`viem`/`solc` trees with full CI verification |
| **Medium** | Non-Base EVM networks (`1/42161/10/137/56`) still route treasury/fee-collector to EOA `0x88dB...1312` | Open | Deploy deterministic SafeL2 addresses on remaining EVM chains and update `address.book` + runtime env |
| **Low** | `HEAD /api/mcp` returns HTTP `200` on `syndicate.artifactvirtual.com` (while `POST /api/mcp` enforces `401`) | Open | Align `HEAD /api/mcp` with `401` (matching SYNDROME) to avoid unauthenticated route probing |
| **Low** | AI Studio platform secret cache still injects legacy `CLOUDFLARE_ACCOUNT_ID` (`c1e1ef...9f72`) into local sandbox env | Platform Cache | Delete & re-add `CLOUDFLARE_ACCOUNT_ID` (`c11221211b27b35d542b9df6ccfb35df`) in AI Studio Secrets UI; GCP Secret Manager (`v1`) & GitHub Secrets already hold the correct Account ID |

---

## 6. Improvements Verified Since `v1.0.0`

- Completed full Base Mainnet treasury custody migration into **SafeL2 `v1.5.0`** (`0x1082...9F9e`) and deployed + dual-verified (`Etherscan V2` + `Sourcify`) new **`SpendModule`** (`0x7De8...0143`) with legacy allowance revoked.
- Corrected Solana operations wallet in `address.book` and runtime config to `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm`.
- Activated crypto payment rail configs and verified `80/80` Foundry tests + Base fork dry-run (`23/23`).
- Restored green CI (`51988994726`), green IPFS release + DNSLink (`51988995076`), and live Cloud Run + Cloudflare Edge Worker redeploys (`X-Frame-Options: DENY` and `Permissions-Policy` now enforced on `syndrome-ipfs.artifactvirtual.com`).
- Cut transitive npm advisories from `45` down to `27`.

---

## 7. Revision Log & Signature

| Audit Version | Date | Target App Version | Model Signature | Notes |
| :---: | :---: | :---: | :--- | :--- |
| `v1.1.0` | `2026-12-26` | `SYNDICATE v4.9.1` | `models/gemini-4-neon` | Post Base SafeL2 `v1.5.0` migration, new verified `SpendModule`, Solana wallet fix, green CI/IPFS/Cloudflare/Cloud Run deploys, `npm audit` `45 -> 27`; prompt logged in `prompt_v1.1.0_2026-12-26.txt`. |
| `v1.0.0` | `2026-12-24` | `SYNDICATE v4.8.1` (remote `v4.8.2`) | `models/gemini-helium` | Initial versioned replacement baseline; prompt logged in `prompt_v1.0.0_2026-12-24.txt`. |
