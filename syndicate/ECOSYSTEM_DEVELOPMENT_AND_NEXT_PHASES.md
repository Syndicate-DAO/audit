# Ecosystem Development, Compliance & Next Phases Roadmap (`v1.1.0` · `2026-12-26`)

> **Scope:** Unified strategic roadmap across **SYNDICATE (`v4.9.1`)**, **SYNDROME (`v2.5.0`)**, and **ZeroDrop (`v1.1.0`)**  
> **Organization:** Artifact Virtual (`AV`) · **GCP Project:** `syndicate-b` (`#91872922075`)  
> **Base Mainnet Treasury Safe (`v1.5.0`):** [`0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`](https://basescan.org/address/0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e)  
> **Canonical Address Book:** [`./address.book`](./address.book) · **ZeroDrop Live Proof:** [`./docs/audit/ZERODROP_LIVE_SETTLEMENT_PROOF_v1.1.0_2026-12-26.md`](./docs/audit/ZERODROP_LIVE_SETTLEMENT_PROOF_v1.1.0_2026-12-26.md)

---

## 1. Current Ecosystem Baseline & Verified Snapshot (`2026-12-26`)

| Platform | Version | Audit Version & Score | Live Production URL | Cloud Run Revision | License | Backup Image Tag |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- |
| **SYNDICATE** | `v4.9.1` | `v1.1.0` · **A- (`88/100`)** | [`syndicate.artifactvirtual.com`](https://syndicate.artifactvirtual.com) | `syndicate-dispatch-00168-j2b` | Proprietary (`./LICENSE`) | `gcr.io/syndicate-b/syndicate-dispatch:backup-v1.1.0-20261226` + `:v1.1.0-sbt-20261226` |
| **SYNDROME** | `v2.5.0` | `v1.1.0` · **A (`93/100`)** | [`syndrome.artifactvirtual.com`](https://syndrome.artifactvirtual.com) · [`syndrome-ipfs.artifactvirtual.com`](https://syndrome-ipfs.artifactvirtual.com) | `syndicate-radicals-00019-nt2` · `us-00005-kdf` | Proprietary (`./syndrome/LICENSE`) | `gcr.io/syndicate-b/syndicate-radicals:backup-v1.1.0-20261226` |
| **ZeroDrop** | `v1.1.0` | `v1.1.0` · **A (`94/100`)** | [`zerodrop.artifactvirtual.com`](https://zerodrop.artifactvirtual.com) | `zerodrop-00004-7fw` | Proprietary (`LICENSE` in ZeroDrop repo) | `asia-east1-docker.pkg.dev/syndicate-b/zerodrop/zerodrop:backup-v1.1.0-20261226` |

### Verified Smart Contracts & On-Chain Custody (Base Mainnet `8453`)
- **Base Treasury Safe (`v1.5.0`):** `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` (holds `1.00 USDC` live test settlement, `85M ISO12`, `1M ISO14`, V3 LP NFT `#6990602`; owns all 5 protocol contracts + `ZeroDropReceiptSBT`).
- **`SyndicateSupportBadge` (`SYNBADGE`):** `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27` (`owner` & 5% EIP-2981 royalty = Safe; `voucherSigner` = `0x21B2...15fF`).
- **`RadicalPresence` (`RADP` / `$RAD` SBT):** `0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e` (`owner` = Safe; `isAttestor` = `0x21B2...15fF`; `isOrganizer` = Safe + MPC).
- **`ZeroDropReceiptSBT` (`ZDSBT`, ERC-5192):** `0x7a51603577b69b088407D136F1201FD196B96f32` (BaseScan `Pass - Verified`; `owner` = Safe; `minter` = `0x21B2...15fF`; live Token `#1` minted & locked).

---

## 2. Consents, Legal Notices & Privacy Gaps

| Gap Area | Current State | Required Action / Deliverable | Priority |
| :--- | :--- | :--- | :---: |
| **Cookie / Telemetry Consent Banner** | Minimal/implicit | Add opt-in GDPR/ePrivacy consent banner before firing any non-essential analytics or WalletConnect/third-party telemetry scripts. | **High** |
| **Terms of Service & No-Refund Policy (ZeroDrop)** | Draft docs exist (`docs/TERMS_OF_SERVICE.md`) | Enforce explicit **pre-checkout checkbox** disclosing: (1) digital activation keys are **non-refundable once revealed**, (2) crypto transactions are **irreversible**, (3) buyer confirms **18+ age & regional redeemability** before paying. | **Critical** |
| **Financial & Algorithmic Risk Disclaimers (SYNDICATE)** | Present in docs/footer | Add first-login/checkout modal acknowledgment stating SYNDICATE, Cyanide AI, and MT5 signals are **informational/software tools, not licensed investment advice**, and trading carries total-loss risk. | **Critical** |
| **GDPR / CCPA Data Rights Flow** | Policies documented | Wire self-serve **Export My Data** and **Delete Account & Purge PII** endpoints (handling Firebase Auth, Firestore profiles, ZeroDrop `orders`/`emails`, keeping only anonymized accounting/on-chain hashes required by law). | **High** |
| **Proprietary License Clickwrap** | Strict `LICENSE` files in all 3 repos | Add explicit Terms/Proprietary License acceptance link on API key issuance (`api_pass`), Cockpit onboarding, and developer MCP OAuth consent screens. | **Medium** |
| **Privacy Policy Alignment (Third-Party Processors)** | Partially synced | Explicitly enumerate **Coinbase CDP Onramp**, **WalletConnect Pay**, **FoxReload / BulkEPin / Shop2Topup**, **Neon PostgreSQL**, **Google Cloud / Firebase**, **Cloudflare**, **Pinata / Filebase**, and **Resend** in Privacy Policies across all 3 apps. | **Medium** |

---

## 3. Regulations, Entity Registrations & Tax/Compliance

> *Note: Operational engineering checklist only — confirm final filings with qualified legal and tax counsel in your target operating jurisdiction.*

1. **Entity Structure & Liability Isolation:**
   - Form a dedicated operating entity (e.g., **Wyoming/Delaware LLC**, **UAE RAK DAO / DMCC / IFZA**, or **Singapore Pte. Ltd.**) to hold vendor contracts (FoxReload, Coinbase CDP, Resend, Cloudflare, GCP) and proprietary IP copyrights — keeping personal liability isolated from protocol governance.
   - If token governance (`ISO14` / `Consensus`) decentralizes further, separate the **commercial SaaS/marketplace entity** (SYNDICATE / ZeroDrop) from any **protocol foundation / association** (SYNDROME).
2. **Payment / VASP / Money Transmitter Boundaries:**
   - **Non-custodial posture:** SYNDICATE and ZeroDrop settle buyer funds directly to the merchant Safe (`0x1082...9F9e`) without holding customer fiat or custodial crypto balances — reducing (but not eliminating) MSB/VASP exposure depending on jurisdiction.
   - **Coinbase CDP Onramp:** Leverage Coinbase's licensed fiat-to-crypto onboarding/KYC rail rather than acting as a fiat processor yourself.
   - **Digital gift card / voucher resale (ZeroDrop):** Review **FinCEN Prepaid Access**, **EU PSD2/PSD3 Limited Network Exclusion**, and card-brand rules if adding fiat checkout; set per-wallet/per-day velocity limits to prevent stolen-card/laundering abuse.
3. **Sanctions & OFAC Screening (Recommended Gate):**
   - Before order fulfillment or SBT minting, screen buyer wallets against the free **U.S. Treasury OFAC SDN crypto address list** (synced nightly into memory/DB) and geo-block sanctioned jurisdictions at the Cloudflare edge (`CF-IPCountry`).
4. **Tax, VAT/GST & Digital Goods Accounting:**
   - Implement tax-inclusive/exclusive invoicing metadata (jurisdiction, VAT/GST ID if applicable) and exportable monthly CSV/JSON ledgers tying Base Mainnet TX hashes, USD spot rate at settlement block, wholesale COGS (FoxReload), and net margin.
   - Consult a CPA on corporate tax treatment for crypto-denominated revenue (`USDC`), `ISO12` LP positions, and `ZeroDrop` cost-of-goods-sold deductions.
5. **Trademark & Brand Protection:**
   - Search and optionally file word/logo marks for **Artifact Virtual**, **SYNDICATE**, **SYNDROME**, and **ZeroDrop** (USPTO / EUIPO / WIPO Classes 9, 35, 36, 42) prior to large-scale marketing.

---

## 4. Listings, Distribution & Market Discovery

| Target Platform | Asset / Product | Prerequisite Checklist | Status |
| :--- | :--- | :--- | :---: |
| **BaseScan / Etherscan V2 Token Profile** | `ISO12` (`0x793D...189E`), `ISO14` (`0x188C...9929`), `ZDSBT`, `SYNBADGE`, `RADP` | Official site, verified social links (`X`, `Discord`), contact email, vector SVG / 32×32 PNG logo, supply & whitepaper URL | Ready to Submit |
| **DexScreener / DEXTools / GeckoTerminal** | `WETH/ISO12` V3 Pool (`0xB008...A68C`) | Claim pool profile via wallet signature; add description, links, banners (`1500×500`), logo (`512×512`) | Ready to Claim |
| **CoinGecko & CoinMarketCap** | `ISO12`, `$SNDC8` | Sustained organic trading volume, liquidity depth, multi-wallet holder count, public circulating supply API endpoint (`/api/v2/web3/supply/*`), completed audit links | Phase 2 (Post-Liquidity) |
| **Solana Jupiter Strict List & Solscan / Birdeye** | `$SNDC8` (`3ggcV...jupx`) | Metaplex Token Metadata JSON verified, authority status disclosed (mint/freeze revoked recommended if applicable), PR to Jupiter Token List / Verified UI | Ready to Submit |
| **OpenSea / Basescan NFT Collections** | `SYNBADGE` (`0x215E...0e27`), `ZDSBT` (`0x7a51...6f32`) | Collection banner, description, `contractURI` verified (**done for `SYNBADGE`!**), EIP-2981 5% royalty confirmed (**done!**) | Ready |
| **Mobile Stores (Google Play / Apple App Store)** | SYNDICATE / ZeroDrop Capacitor Builds | Apple Guideline `3.1.5` (crypto) & `3.1.1` (digital goods IAP rules — prefer reader/web checkout clarity), privacy nutrition labels, account deletion flow inside app | Phase 2 |
| **Developer & Merchant Directories** | ZeroDrop API / SYNDICATE MCP | Public OpenAPI spec, GitBook/docs site, Product Hunt launch, Base Ecosystem directory submission (`base.org/ecosystem`) | Ready to Submit |

---

## 5. Token Icon / Logo Registration Checklist

Ensure consistent, canonical logos (`PNG` transparent background, square aspect, crisp contrast on both dark & light themes):

| Asset | Existing Canonical URLs (HTTP `200`) | Formats Needed | Where to Register |
| :--- | :--- | :--- | :--- |
| **`ISO12`** (`0x793De540a2559940BC702D3D43D7C82c80cb189E`) | `https://syndicate.artifactvirtual.com/assets/tokens/iso12-32.png` · `iso12.png` (256×256) | `32×32`, `256×256` PNG + SVG | BaseScan Token Update, **Trust Wallet Assets** (`blockchains/base/assets/`), DexScreener, GeckoTerminal, Uniswap/Aerodrome token list, CoinGecko |
| **`ISO14`** (`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`) | `https://syndicate.artifactvirtual.com/assets/tokens/iso14-32.png` · `iso14.png` (256×256) | `32×32`, `256×256` PNG + SVG | BaseScan Token Update, Trust Wallet Assets, CoinGecko (governance note) |
| **`$SNDC8`** (`3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`) | Canonical logo asset on `syndicate.artifactvirtual.com` | `512×512` PNG + IPFS-pinned JSON metadata | On-chain Metaplex Token Metadata, **Solscan**, **Birdeye**, **Jupiter Verified List**, Phantom/Solflare metadata cache |
| **`ZeroDrop` Brand / `ZDSBT`** | `https://zerodrop.artifactvirtual.com/assets/zerodrop-logo.png` | `512×512` PNG + `1500×500` banner | BaseScan `ZDSBT` profile, OpenSea collection card, WalletConnect Explorer app registry (`cloud.walletconnect.com`) |

---

## 6. Security Hardening & Operational Improvements

1. **Upgrade Base Treasury Safe `0x1082...9F9e` to True Multisig (`>= 2-of-3`):**
   - Add 2 independent hardware/cold co-signers (e.g., Ledger/Trezor + offline recovery key) and increase Safe threshold from `1-of-1` to `2-of-3`.
2. **Eliminate Residual AI Studio Secrets:**
   - Remove `TREASURY_PRIVATE_KEY` and typo `TREASUR_PRIVATE_KEY` from AI Studio Secrets.
   - Fix `CLOUDFLARE_ACCOUNT_ID` in AI Studio Secrets to `c11221211b27b35d542b9df6ccfb35df` (already correct in GCP & GitHub).
3. **Move Plaintext Cloud Run Env Vars to Secret Manager:**
   - Audit `syndicate-dispatch` envs (e.g., `OPENROUTER_API_KEY`, `MCP_SENTINEL_OPENROUTER_API_KEY`, `DISCORD_RADICALS_WEBHOOK_URL`) and bind them via Secret Manager rather than plaintext env vars; **rotate `OPENROUTER_API_KEY`** if ever previously visible in logs/diffs.
4. **Automate Disaster-Recovery Backups:**
   - Weekly scheduled export of Neon PostgreSQL (`ZeroDrop`), Firestore (`syndicate-b` & `zerodrop`), and tagged Docker images (`backup-vX.Y.Z-YYYYMMDD`) retained with lifecycle policy (`last 6`).
5. **Runtime Security Enhancements:**
   - Add OFAC SDN wallet screening + Cloudflare country geofencing + Turnstile/rate-limits on public order/auth endpoints.
   - Add webhook HMAC replay window checks + idempotency ledger across all payment providers.
   - Add automated uptime/anomaly Discord alerting on: Cloud Run `5xx` spikes, FoxReload low balance, `0x21B2...15fF` Base ETH gas `< 0.00005 ETH`, and Safe nonce changes.
6. **Non-Base EVM Treasury Custody:**
   - Deploy matching Safe `v1.5.0` multisigs on Ethereum (`1`), Arbitrum (`42161`), Optimism (`10`), Polygon (`137`), and BNB (`56`), replacing legacy EOA `0x88dB...1312`.

---

## 7. Next-Phase Feature Roadmap

### Phase 1 — Revenue Readiness (Immediate, 1–2 Weeks)
- Fund **FoxReload** wholesale balance (**`$50` min Base USDC crypto top-up** or **`$10` min fiat**) and run one real non-mock `$1` fulfillment test end-to-end.
- Add **Terms / No-Refund / 18+ consent checkbox** on ZeroDrop checkout + **risk disclaimer acknowledgment** on SYNDICATE.
- Submit BaseScan token/contract profiles (`ISO12`, `ISO14`, `ZDSBT`, `SYNBADGE`, `RADP`) + claim DexScreener pool profile (`0xB008...A68C`).
- Pin **ZeroDrop Audit PDF (`v1.1.0`)** and **ERC-5192 SBT receipt metadata/SVGs** to **Filebase/IPFS** so `tokenURI` resolves permanently via `ipfs://` as well as HTTPS.

### Phase 2 — Automation & Growth (Weeks 3–6)
- **Automated Profit-Split Flywheel:** Route a configurable % of **ZeroDrop net profit margin** (USDC on Base Safe) straight into SYNDICATE's **`RevenueRouter` (`0x8D54...9B8F`)** to feed `ISO12` stakers + treasury automatically.
- **Multi-Wholesaler Auto-Failover:** `FoxReload → BulkEPin → Shop2Topup` with live margin guard (`never sell below wholesale + fee + slippage`).
- **Low-Gas & Low-Balance Watchdog:** Automated Discord alerts + optional relayer refill runbook.
- **Public ZeroDrop Affiliate & Reseller API:** Wallet-authenticated partner keys, rev-share payouts in Base USDC, embeddable product widgets.
- **Unified Cross-Ecosystem Identity:** Shared EIP-191 / SIWE wallet session across SYNDICATE, SYNDROME, and ZeroDrop (with holder discounts for `SYNBADGE` / `$RAD` SBT / `ISO12` stakers).

### Phase 3 — Scale & Ecosystem Expansion (Months 2–4)
- **Multi-chain Safe Treasury Rollout** (`ETH / ARB / OP / POL / BNB`) + Safe `2-of-3` / `3-of-5` governance operations.
- **ZeroDrop Gasless Sponsored Checkout (`ERC-4337` / Paymaster):** First-time buyers onboard via Coinbase CDP Onramp + gasless USDC permit (`EIP-2612`) with zero ETH gas required.
- **CoinGecko / CoinMarketCap / Jupiter Strict List** submissions once liquidity & holder thresholds are met.
- **Biometric Passkeys (`WebAuthn`)** + mobile push alerts for trade fills, governance proposals, and digital key deliveries.
- **Independent Third-Party Smart Contract Audit** (e.g., Code4rena / Sherlock / Cantina / boutique auditor) before opening significant external TVL or raising `SpendModule` caps.
