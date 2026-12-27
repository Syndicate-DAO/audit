# Syndicate Protocol — Autonomous Multi-Chain Treasury System Whitepaper

**Document Class:** Institutional Treasury Architecture, Security Model & Infrastructure Specification  
**Version:** 2.1 (Base Mainnet Live · 12/12 Wired · Hybrid Cloud Run + Cloudflare Workers Edge)  
**Canonical Registry:** [`/address.book`](../../address.book)  
**Companion Papers:** [I. Individual Token Whitepapers](./01-individual-token-whitepapers.md) · [II. Protocol Flywheel & Liquidity Architecture](./02-protocol-flywheel-whitepaper.md)

---

## 1. Executive Summary

The **Syndicate Autonomous Multi-Chain Treasury System** is a hardened, defense-in-depth capital architecture uniting:
1. **Four-Chain Native Reserve Custody** spanning **Base / Ethereum / BNB Chain (EVM)**, **Solana Mainnet**, **Bitcoin Native SegWit (`bc1q…`)**, and **Bitcoin Taproot (`bc1p…`)**.
2. **Strict Separation of Privilege** isolating the cold/sovereign **Treasury** from three constrained operational roles (**Guardian**, **Organizer**, and **Backend Hot Signer**).
3. **Smart-Contract Enforced Spending Guardrails (`SpendModule`)** combining `ISO14` conviction governance (`Consensus`), a mandatory **48-hour timelock**, per-transaction and rolling 30-day spend caps, a capped `50,000 USDC` treasury allowance, and instant **Guardian Veto**.
4. **Zero-Custody Backend Infrastructure** running on **Dedicated Always-On Compute** (`syndicate-dispatch` + `syndicate-mt5-runner` isolated in `asia-east1`), zero-secret **Cloudflare Workers Global Edge** + `us-central1` public mirrors, and **26 managed runtime secrets** (25/25 active synced)—where the Treasury private key is **never** stored on any server, container, CI runner, or secret store.

---

## 2. Multi-Chain Treasury Reserve Topology

Every canonical address below is EIP-55 checksum-verified and cross-checked in [`/address.book`](../../address.book).

### 2.1 Sovereign Multi-Chain Reserve Vaults

| Chain / Network | Standard | Canonical Treasury Address | Role & Holdings |
| :--- | :--- | :--- | :--- |
| **Base Mainnet** (`eip155:8453`) *(also Ethereum `eip155:1` & BNB `eip155:56`)* | EVM EOA (EIP-7702 Ready) | `0x88dB13685836D44964Ce0595E75cA045CF931312` | Protocol owner (`StakingRewards`, `RevenueRouter`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`); holds `85,000,000 ISO12`, `1,000,000 ISO14`, V3 AMM LP NFT `#6990602` (`15M ISO12`), USDC & ETH reserves |
| **Solana Mainnet** (`mainnet-beta`) | Ed25519 SPL Vault | `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm` | Primary SOL & SPL reserve; receives `$SNDC8` ecosystem fees and Phantom commercial checkouts |
| **Bitcoin Mainnet** (Native SegWit) | Bech32 (BIP-84) | `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh` | Long-term hard-asset reserve & direct BTC commercial settlement rail |
| **Bitcoin Mainnet** (Taproot) | Bech32m (BIP-86) | `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m` | Next-gen Taproot BTC reserve & ordinals/script-compatible settlement rail |

### 2.2 Isolated Non-Treasury Operational Keys

To guarantee that no single compromised operational key or server can ever drain Treasury funds, operational authority is strictly partitioned across isolated keys:

| Operational Role | Network | Canonical Address | Exact Permissions | Explicit Non-Permissions |
| :--- | :--- | :--- | :--- | :--- |
| **SpendModule Guardian** | Base Mainnet | `0x2b446CcB4c758c01C7D04a16E43758551F629102` | Veto/cancel any queued `SpendModule` proposal during its 48h timelock; emergency `pause()` | **Cannot** initiate spends, mint tokens, move LP NFT `#6990602`, or withdraw Treasury funds |
| **Radicals Event Organizer** | Base Mainnet | `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0` | Create/configure events on `RadicalPresence` (`0x4af3…811e`) | **Cannot** touch Treasury, `SpendModule`, `StakingRewards`, or `RevenueRouter` |
| **Backend Hot Signer & Deployer** | Base Mainnet | `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` | EIP-712 off-chain `$RAD SBT` claim voucher signing (`EVM_SIGNER_PRIVATE_KEY` in GCP Secret Manager); holds near-zero dust ETH only | **Cannot** spend Treasury USDC/ETH, modify `SpendModule`, or alter `Consensus` |
| **Solana Operational Wallet** | Solana Mainnet | `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm` | Routine Solana operational txns & telemetry | Isolated from primary Solana Treasury `DRNG…Cwwm` |

---

## 3. On-Chain Governance & Treasury Execution Guardrails

Capital leaves the Base Mainnet Treasury through **autonomous governance** strictly via a four-stage cryptographic funnel:

```
  ISO14 Holders (90d Half-Life Conviction, 1.0x–4.0x)
       │
       │  1. Create Proposal (>= 10,000 conviction)
       │  2. 5-Day Voting Window (Quorum >= 100,000 conviction)
       ▼
  Consensus (0x7Ba82e759064D14156f8C86A273F2e109A64C481)
       │
       │  3. Approved Proposal Queued in SpendModule
       ▼
  SpendModule (0x06A67B91F7c0df9AfBD023773947886C2EB68062)
       │  ├─ Mandatory 48-Hour Timelock Delay
       │  ├─ Per-Transaction Cap Enforcement
       │  ├─ Rolling 30-Day Spend Cap Enforcement
       │  ├─ Hard Treasury USDC Allowance Ceiling (50,000 USDC)
       │  └─ Guardian Veto Window (0x2b44...9102 can cancel anytime)
       │
       │  4. Execute Transfer After 48h Clear Window
       ▼
  Approved Recipient / Protocol Liquidity / Research Grant
```

### 3.1 Verified Live On-Chain Activation (`12/12` Transactions Confirmed)

All 12 treasury wiring transactions were executed directly from Treasury `0x88dB13685836D44964Ce0595E75cA045CF931312` across Base Mainnet blocks `72490124`–`72490196` and verified on-chain via live read-backs:

| # | Contract | Executed Wiring Action | Confirmed On-Chain State |
| :-: | :--- | :--- | :--- |
| 1 | `StakingRewards` | `setDistributor(RevenueRouter, true)` | `isDistributor(0x8D54…B8F) == true` |
| 2 | `RevenueRouter` | `setStakingVault(StakingRewards)` | `stakingVault == 0x1FB4…906D` |
| 3 | `RevenueRouter` | `setTreasury(Treasury)` | `treasury == 0x88dB…1312` |
| 4 | `RevenueRouter` | `setSplits(5000, 5000)` | `50% Staking / 50% Treasury` (USDC) & `50% Burn / 50% Treasury` (`ISO12`) |
| 5 | `Consensus` | `setExecutor(SpendModule)` | `executor == 0x06A6…8062` |
| 6 | `SpendModule` | `setConsensus(Consensus)` | `consensus == 0x7Ba8…C481` |
| 7 | `SpendModule` | `setGuardian(Guardian)` | `guardian == 0x2b44…9102` |
| 8 | `SpendModule` | `setCaps(...)` | Per-tx + rolling 30d caps + 48h timelock active |
| 9 | Base `USDC` | `approve(SpendModule, 50_000e6)` | Hard allowance ceiling = `50,000.00 USDC` |
| 10 | `RadicalPresence` | `setAttestor(HotSigner, true)` | `isAttestor(0x21B2…15fF) == true` |
| 11 | `RadicalPresence` | `setOrganizer(Organizer, true)` | `isOrganizer(0xDD3D…bCC0) == true` |
| 12 | `SyndicateSupportBadge` | `transferOwnership(Treasury)` | `owner == 0x88dB…1312` |

### 3.2 Defense-in-Depth Failure Analysis

| Threat Scenario | System Mitigation | Blast Radius |
| :--- | :--- | :--- |
| **Malicious Governance Proposal Passes** | Mandatory 48-hour timelock + Guardian (`0x2b44…9102`) unilateral `cancel()` / `pause()` + `50,000 USDC` hard allowance ceiling | **$0** (cancelled before execution; capped even if Guardian is offline) |
| **Cloud Server / Hot Signer Compromised** | Server holds **only** `EVM_SIGNER_PRIVATE_KEY` (`0x21B2…15fF`, zero treasury funds); Treasury key never exists on cloud infrastructure | **$0 Treasury Loss** (attacker can only sign `$RAD SBT` vouchers until attestor is revoked in 1 tx) |
| **Flash-Loan Governance Attack** | `ISO14` assigns `1.0x` to 0-day tokens and snapshots voting power at `proposal.createdAt` | **Impossible** |
| **RPC Provider Outage** | Multi-provider failover in `src/server/rpcConfig.ts` (Infura authenticated primary → public Base/Ethereum/BNB/Solana RPC fallback) | **Zero Downtime** |

---

## 4. Twelve-Rail Commercial & Web3 Payment Pipeline

The Syndicate billing engine (`src/server/billingService.ts` + `src/server/web3Service.ts`) accepts settlement across **12 global payment rails** and reconciles every invoice against verified on-chain or webhook receipts:

1. **Stripe Cards & Subscriptions** (`STRIPE_SECRET_KEY`, HMAC-verified webhooks via `STRIPE_WEBHOOK_SECRET`)
2. **Binance Pay** (`BINANCE_PAY_API_KEY`, `BINANCE_PAY_SECRET_KEY`)
3. **Coinbase Commerce** (`COINBASE_COMMERCE_API_KEY`, `COINBASE_COMMERCE_WEBHOOK_SECRET`)
4. **Base Mainnet Direct USDC** (verified `ERC20 Transfer` log to `0x88dB…1312` or `RevenueRouter`)
5. **Base Mainnet Direct ETH** (verified native tx receipt to `0x88dB…1312`)
6. **Ethereum Mainnet Direct ETH / USDC** (to `0x88dB…1312`)
7. **BNB Smart Chain Direct BNB / USDT** (to `0x88dB…1312`)
8. **Solana Mainnet Direct SOL / USDC** (Phantom Wallet to `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`)
9. **Bitcoin Native SegWit (`bc1q…`)** (on-chain mempool/Blockstream confirmation)
10. **Bitcoin Taproot (`bc1p…`)** (on-chain confirmation)
11. **V3 AMM Protocol-Owned LP Fees** (`1.00%` on `ISO12/WETH` NFT `#6990602`)
12. **EIP-2981 Patronage & Secondary Royalties** (`5.00%` on `SYNBADGE` `0x215E…0e27`)

---

## 5. Production Cloud Infrastructure & Zero-Custody Architecture

Syndicate runs **100% natively on Dedicated Always-On Compute** (`syndicate-b`).

### 5.1 Production Primary Backend Services

| Service | Production URL | Role | Container / Runtime |
| :--- | :--- | :--- | :--- |
| **`syndicate-dispatch`** | `https://syndicate.artifactvirtual.com` | Unified Frontend SPA + Public Docs Portal (`/docs/`) + Stakeholder Portal (`/docs/stakeholders/`) + Token Assets (`/assets/tokens/`) + Express REST API + Cyanide Intelligence Engine + Web3 Indexer + MCP Server | Node 22 + Express + Vite SPA |
| **`syndicate-mt5-runner`** | Always-On MT5 Service | Dedicated 24/7 headless Linux + Wine MetaTrader 5 institutional execution engine (`v3.2.0-mt5-runner`, `LIVE` mode) | Linux + Wine + Xvfb + MT5 Bridge |

### 5.2 Managed Secret Store Governance (15 Managed Secrets)

All runtime API keys, OAuth tokens, signing secrets, and webhook keys are stored exclusively in **Managed Secret Storage** and mounted directly as read-only environment variables at startup:
- **Mounted into `syndicate-dispatch` (12 Secrets):** `INFURA_API_KEY`, `EVM_SIGNER_PRIVATE_KEY` *(isolated hot attestor `0x21B2…15fF` ONLY)*, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DISCORD_BOT_TOKEN`, `DISCORD_CLIENT_SECRET`, `GITHUB_TOKEN`, `BINANCE_API_KEY`, `BINANCE_API_SECRET`, `OPENROUTER_API_KEY`, `RESEND_API_KEY`.
- **Additional Managed Secrets (3 Secrets):** `MT5_RUNNER_SECRET`, `SUPABASE_ANON_KEY`, `BASESCAN_API_KEY` *(CI/local verification)*.
- **Strict Cold-Key Invariant:** The Syndicate Treasury private key (`0x88dB13685836D44964Ce0595E75cA045CF931312`), Guardian private key (`0x2b44…9102`), Solana Treasury seed (`DRNG…Cwwm`), and Bitcoin seeds (`bc1q…` / `bc1p…`) are **NEVER** uploaded to Secret Manager, backend compute, GitHub, or any runtime container.

### 5.3 Multi-Provider RPC Failover (`src/server/rpcConfig.ts`)

Every server-side balance read, payment verification, and contract call routes through `src/server/rpcConfig.ts`:
- **Primary Rail:** Authenticated Infura endpoints (`base-mainnet`, `mainnet`, `bsc-mainnet`, `solana-mainnet`) injected at runtime from GCP Secret Manager (`INFURA_API_KEY`).
- **Automatic Fallback Chain:** Public Base (`https://mainnet.base.org`), Ethereum (`https://eth.llamarpc.com`), BNB (`https://bsc-dataseed.binance.org`), and Solana (`https://api.mainnet-beta.solana.com`) endpoints engage seamlessly if the primary provider rate-limits or times out.

---

## 6. Operational Auditability & Verification

Anyone can independently audit the entire Syndicate Treasury and Protocol state in real time without trusting any centralized dashboard:
1. **Canonical Address Registry:** [`/address.book`](../../address.book) (19/19 EIP-55 checksummed EVM addresses + Solana & Bitcoin addresses + all 12 activation tx hashes + V3 AMM LP NFT `#6990602` tx hashes).
2. **Live Public Telemetry Endpoints:**
   - `GET https://syndicate.artifactvirtual.com/api/health`
   - `GET https://syndicate.artifactvirtual.com/api/web3/radicals`
   - `GET https://syndicate.artifactvirtual.com/api/web3/treasury`
3. **On-Chain Block Explorers:** All 8 Base Mainnet contracts are fully source-verified on [BaseScan](https://basescan.org), and Pool `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` + LP NFT `#6990602` are publicly inspectable on BaseScan and V3 AMM.
