# Syndicate Protocol — Individual Token Whitepapers

**Document Class:** Formal Cryptoeconomic & Smart Contract Specification  
**Version:** 2.0 (Base Mainnet Live + V3 AMM Liquidity Active)  
**Networks:** Base Mainnet (`eip155:8453`) · Solana Mainnet (`solana:mainnet-beta`)  
**Canonical Registry:** [`/address.book`](../../address.book)  
**Portal:** [https://syndicate.artifactvirtual.com](https://syndicate.artifactvirtual.com)

---

## Executive Overview

The Syndicate Protocol intentionally separates its cryptoeconomic surface into **five distinct, single-responsibility on-chain assets** across Solana Mainnet and Base Mainnet. Monolithic "do-everything" governance tokens routinely suffer from conflicting incentives: speculative velocity erodes governance security, transferability ruins attendance provenance, and yield dilution degrades long-term conviction.

Syndicate solves this by decoupling **five orthogonal functions** into five purpose-built instruments:

| Asset | Standard | Network | Supply | Transferable | Primary Role | Canonical Contract / Mint |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`$SNDC8`** | SPL Token | Solana Mainnet | Market-discovered (Solana DLMM DBC) | Yes | Viral reach, liquidity discovery & acquisition funnel | `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` |
| **`ISO12`** *(Isotope 12)* | ERC-20 + ERC-20Permit | Base Mainnet | `100,000,000` Fixed (Immutable) | Yes | Protocol value capture, yield accrual & burn sink | `0x793De540a2559940BC702D3D43D7C82c80cb189E` |
| **`ISO14`** *(Isotope 14)* | ERC-20 + ERC-20Permit | Base Mainnet | `1,000,000` Fixed (Immutable) | Yes (transfer resets age) | Carbon-14 half-life conviction & governance authority | `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` |
| **`$RAD SBT`** *(RadicalPresence)* | ERC-721 Soulbound | Base Mainnet | Uncapped (event-gated) | **No** (Soulbound) | Verifiable proof-of-attendance & membership reputation | `0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e` |
| **`SYNBADGE`** *(SyndicateSupportBadge)* | ERC-721 + EIP-2981 | Base Mainnet | 4 Tiered Series | Yes (5% Treasury royalty) | Patronage collectibles & secondary-market treasury inflow | `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27` |

Every Base Mainnet contract (`8/8`) is **compiled under Solidity `0.8.24` (`viaIR: true`, `200` optimizer runs)**, **source-verified on BaseScan via Etherscan V2**, and **12/12 treasury-wired** directly on-chain.

---

# Part I: `$SNDC8` — Solana Reach & Discovery Funnel Token

## 1.1 Purpose & Architectural Role

`$SNDC8` is the high-velocity community distribution and cultural discovery asset of the Syndicate ecosystem, deployed natively on **Solana Mainnet**. Rather than forcing new community members to bridge ETH onto an L2 before encountering the Syndicate ecosystem, `$SNDC8` meets retail liquidity where speed, low transaction fees, and social discovery naturally thrive.

`$SNDC8` is explicitly **non-governance** and **non-claimant** on the Base Mainnet treasury. Its economic purpose is twofold:
1. **Top-of-Funnel Acquisition:** Introduce traders, researchers, and quantitative operators to Syndicate's research portal (`syndicate.artifactvirtual.com`), Discord intelligence feeds, and algorithmic infrastructure.
2. **Protocol Fee & Market-Making Inflow:** Creator and pool fees accrued by the Solana Treasury (`DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`) are systematically routed into Syndicate's multi-chain reserve, strengthening backing and liquidity depth for Base Mainnet `ISO12` and protocol operations.

## 1.2 On-Chain Specification

| Parameter | Verified Production Value |
| :--- | :--- |
| **Token Symbol** | `$SNDC8` |
| **Network** | Solana Mainnet (`mainnet-beta`) |
| **SPL Mint Address** | `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` |
| **Launch Venue** | Solana DLMM Dynamic Bonding Curve (DBC) |
| **Solana Treasury Custodian** | `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm` |
| **Solana Operational Key** | `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm` *(isolated non-treasury ops)* |

## 1.3 Live Market Telemetry & Integration

The Syndicate backend (`src/server/web3Service.ts`) continuously indexes `$SNDC8` market state (price, 24h volume, liquidity depth, and holder activity) via DexScreener and Solana RPC failover (`src/server/rpcConfig.ts`), exposing live read-only telemetry at `/api/web3/treasury` and `/api/web3/radicals` for the Radicals Overview, Portfolio, and Treasury dashboards.

## 1.4 Risk Isolation Boundary

Because `$SNDC8` lives on Solana and holds zero smart-contract permission over Base Mainnet `Consensus`, `SpendModule`, or `StakingRewards`, extreme speculative volatility on Solana cannot compromise Base Mainnet governance integrity or treasury solvency.

---

# Part II: `ISO12` (*Isotope 12*) — Base Mainnet Value & Yield Token

## 2.1 Thesis & Physical Metaphor

Named after **Carbon-12** ($^{12}\text{C}$)—the stable, abundant isotope that forms the structural backbone of organic matter—**`ISO12`** is the liquid, revenue-capturing backbone of the Syndicate Protocol on **Base Mainnet**.

Unlike inflationary farm tokens that print continuous emissions to subsidize staking APR, `ISO12` enforces a **strictly fixed, non-mintable supply of `100,000,000 ISO12`** minted atomically at deployment to the Syndicate Treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`). All staking yield is **real yield** funded exclusively by external USDC revenue routed through `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`), paired with a permanent deflationary burn sink whenever `ISO12` itself is received as protocol revenue.

## 2.2 Contract Specification & Invariants

| Parameter | Verified Production Value |
| :--- | :--- |
| **Name / Symbol** | `Isotope 12` / `ISO12` |
| **Contract Address (EIP-55)** | `0x793De540a2559940BC702D3D43D7C82c80cb189E` |
| **Source File** | `contracts/src/ISO12.sol` |
| **Standards** | OpenZeppelin `ERC20`, `ERC20Burnable`, `ERC20Permit` (EIP-2612) |
| **Decimals** | `18` |
| **Initial & Maximum Supply** | `100,000,000 * 10^18` (`100,000,000 ISO12`) |
| **Mint Authority** | **None (Immutable — no `mint()` function exists post-constructor)** |
| **Pause / Freeze / Blacklist** | **None** |
| **Transfer Tax / Fee-on-Transfer** | **0% (Standard clean ERC-20 compatible with V3 AMM & aggregators)** |
| **Owner / Admin Key** | **None (Fully immutable token contract)** |
| **Official Logos** | `public/assets/tokens/iso12-32.png` (32×32 BaseScan) · `public/assets/tokens/iso12.png` (256×256 EIP-747) |

### Core Security Invariants
1. **Supply Monotonicity:** $\text{totalSupply}(t_2) \le \text{totalSupply}(t_1) \le 100{,}000{,}000 \times 10^{18}$ for all $t_2 \ge t_1$. Supply can only ever stay constant or permanently decrease via `burn()` / `burnFrom()`.
2. **Gasless Approvals:** Full EIP-2612 `permit()` support allows single-transaction staking into `StakingRewards` or DEX routing without a prior `approve()` transaction.
3. **Zero Upgradeability:** No proxy pattern, no `delegatecall`, no owner backdoor.

## 2.3 Live Supply Allocation & V3 AMM Market

| Bucket | ISO12 Balance | % of Supply | Holder / Location |
| :--- | ---: | ---: | :--- |
| **Active Circulating DEX Liquidity** | `15,000,000 ISO12` | `15.00%` | V3 AMM Base `WETH/ISO12` 1.00% Pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`) via Treasury LP NFT `#6990602` |
| **Syndicate Multi-Chain Treasury Reserve** | `85,000,000 ISO12` | `85.00%` | `0x88dB13685836D44964Ce0595E75cA045CF931312` |
| **Cumulative Burned** | `0 ISO12` *(live on-chain)* | `0.00%` | Permanently destroyed via `ERC20Burnable.burn()` |
| **Total Fixed Supply** | **`100,000,000 ISO12`** | **`100.00%`** | Immutable on Base Mainnet |

### Live V3 AMM Concentrated Pool Parameters
- **Pool Address:** `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` (V3 AMM Factory `0x33128a8fC17869897dcE68Ed026d694621f6FDfD`)
- **Pair (`token0 / token1`):** `WETH (0x4200000000000000000000000000000000000006)` / `ISO12 (0x793De540a2559940BC702D3D43D7C82c80cb189E)`
- **Fee Tier:** `10000` (`1.00%`, tick spacing `200`)
- **Treasury LP Position:** NonfungiblePositionManager (`0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1`) **Token ID `#6990602`**
- **Tick Range:** `[-887200, +156400]` — 100% single-sided `ISO12` curve (`15,000,000 ISO12` + `0 WETH`) starting just above initial price (`initTick = +156600`, `1 WETH ≈ 6,320,236 ISO12`, ~$24.75k FDV floor) up to infinite `ISO12` price appreciation.

## 2.4 Real-Yield Staking Mathematics (`StakingRewards.sol`)

`ISO12` holders stake into **`StakingRewards`** (`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`) to receive pro-rata **Base Mainnet native USDC** (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`) streamed by `RevenueRouter`.

To prevent precision loss when distributing 6-decimal USDC across up to $10^{26}$ wei of 18-decimal `ISO12`, the vault uses a **`1e36` fixed-point accumulator** (`PRECISION = 1e36`):

$$\Delta \text{rewardPerTokenStored} = \left\lfloor \frac{\text{usdcAmount} \times 10^{36}}{\text{totalStaked}} \right\rfloor$$

$$\text{earned}(u) = \text{rewards}(u) + \left\lfloor \frac{\text{staked}(u) \times \big(\text{rewardPerTokenStored} - \text{userRewardPerTokenPaid}(u)\big)}{10^{36}} \right\rfloor$$

- **Zero Lockup Friction:** Holders can `stake()`, `withdraw()`, `claimReward()`, or `exit()` at any block without unbonding penalties.
- **Dust-Proof Accounting:** Integer division remainder is retained inside the contract and reconciled cleanly; zero-stake guard rejects distributions when `totalStaked == 0` so rewards can never be permanently orphaned.
- **Role-Gated Funding:** Only authorized distributors (`RevenueRouter` `0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`, wired in Base Mainnet block `72490124`) may call `notifyRewardAmount(uint256)`.

---

# Part III: `ISO14` (*Isotope 14*) — Carbon-14 Half-Life Conviction Governance Token

## 3.1 Thesis & Physical Metaphor

Named after **Carbon-14** ($^{14}\text{C}$)—the radioactive isotope used in radiocarbon dating to prove the true age of matter—**`ISO14`** introduces **time-weighted conviction governance** without forcing users into illiquid lock contracts.

Standard ERC-20 token voting (`1 token = 1 vote`) is structurally vulnerable to flash-loan borrowing, short-term mercenary accumulation, and last-minute vote buying. Vote-escrow (`veToken`) models solve flash loans but trap capital in multi-year illiquid vaults.

`ISO14` resolves this trade-off natively inside the token transfer hook: **tokens remain 100% liquid at all times, but voting power grows continuously with uninterrupted holding duration and resets proportionally on transfer.**

## 3.2 Contract Specification & Invariants

| Parameter | Verified Production Value |
| :--- | :--- |
| **Name / Symbol** | `Isotope 14` / `ISO14` |
| **Contract Address (EIP-55)** | `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` |
| **Source File** | `contracts/src/ISO14.sol` |
| **Standards** | OpenZeppelin `ERC20`, `ERC20Permit` (EIP-2612) + On-Chain Conviction Engine |
| **Decimals** | `18` |
| **Fixed Total Supply** | `1,000,000 * 10^18` (`1,000,000 ISO14`, 100% minted to Treasury at deploy) |
| **Half-Life Constant ($T_{1/2}$)** | `HALF_LIFE = 90 days` (`7,776,000 seconds`) |
| **Maximum Multiplier ($M_{\max}$)** | `4.0x` (`1.0x` base + up to `3.0x` asymptotic age bonus) |
| **Official Logos** | `public/assets/tokens/iso14-32.png` (32×32 BaseScan) · `public/assets/tokens/iso14.png` (256×256 EIP-747) |

## 3.3 Exact Conviction Mathematics

Every holder $u$ stores a weighted acquisition timestamp $\tau_u$ (`weightedTimestamp[u]`).

### Continuous Conviction Multiplier
For a holding age $\Delta t = t - \tau_u \ge 0$, the exact asymptotic half-life curve is:

$$M(\Delta t) = 1 + 3 \cdot \left(1 - \left(\frac{1}{2}\right)^{\Delta t / T_{1/2}}\right)$$

To guarantee deterministic, gas-efficient, overflow-safe execution on the EVM without floating-point approximation drift, `ISO14.sol` decomposes $\Delta t$ into whole 90-day half-lives $n = \lfloor \Delta t / T_{1/2} \rfloor$ and fractional remainder $r = \Delta t \bmod T_{1/2}$ using a piecewise-linear intra-period interpolation scaled to `1e18` (`WAD`):

$$\text{decayFactor}(\Delta t) = \frac{10^{18}}{2^n} \cdot \left(1 - \frac{r}{2 \cdot T_{1/2}}\right) \quad \text{(capped at } n \ge 60 \implies 0\text{)}$$

$$C(u, t) = B_u \cdot \left(1 + 3 \cdot \frac{10^{18} - \text{decayFactor}(\Delta t)}{10^{18}}\right)$$

### Conviction Schedule Over Time

| Uninterrupted Hold Duration | Half-Lives ($n$) | Conviction Multiplier | Voting Power per `1,000 ISO14` |
| :--- | :---: | :---: | :---: |
| `0 days` (Just Acquired / Flash Loan) | `0.0` | `1.000x` | `1,000` |
| `30 days` (1 Month) | `0.333` | `1.500x` | `1,500` |
| `90 days` (1 Half-Life) | `1.0` | `2.500x` | `2,500` |
| `180 days` (2 Half-Lives) | `2.0` | `3.250x` | `3,250` |
| `270 days` (3 Half-Lives) | `3.0` | `3.625x` | `3,625` |
| `360 days` (4 Half-Lives) | `4.0` | `3.8125x` | `3,812.5` |
| `720 days` (8 Half-Lives) | `8.0` | `3.988x` | `3,988` |
| Asymptote ($t \to \infty$) | $\infty$ | `4.000x` | `4,000` |

### Anti-Gaming Weighted Timestamp Update on Transfer
When an address with existing balance $B_{\text{old}}$ and weighted timestamp $\tau_{\text{old}}$ receives $\Delta B$ newly transferred `ISO14` at block timestamp $t_{\text{now}}$, the contract updates $\tau_{\text{new}}$ via exact balance-weighted averaging:

$$\tau_{\text{new}} = \frac{B_{\text{old}} \cdot \tau_{\text{old}} + \Delta B \cdot t_{\text{now}}}{B_{\text{old}} + \Delta B}$$

- **Attack Vector Defeated ("Dust Aging"):** An attacker cannot age `1 wei` of `ISO14` for two years and later transfer `500,000 ISO14` into that wallet to inherit a `4.0x` multiplier—the weighted timestamp immediately snaps to $t_{\text{now}}$.
- **Sender Preservation:** When a holder sends a partial balance out, their remaining untouched tokens keep their original $\tau_{\text{old}}$; if balance reaches `0`, $\tau$ resets cleanly to `0`.
- **Flash-Loan Proof:** Borrowed tokens acquired in the same block have $\Delta t = 0$, and `Consensus.sol` snapshots conviction strictly at `proposal.createdAt` (or historical checkpoint), preventing same-block governance attacks.

## 3.4 Governance Execution Authority (`Consensus.sol`)

`ISO14` conviction directly powers **`Consensus`** (`0x7Ba82e759064D14156f8C86A273F2e109A64C481`):
- **Proposal Threshold:** `10,000` conviction units (`10,000 * 1e18`)
- **Voting Period:** `5 days` (`432,000 seconds`)
- **Quorum Requirement:** `100,000` conviction units (`100,000 * 1e18`)
- **Execution Pipeline:** Passed proposals forward directly to **`SpendModule`** (`0x06A67B91F7c0df9AfBD023773947886C2EB68062`, wired in Base Mainnet block `72490148`), which enforces a mandatory **48-hour timelock**, per-transaction spend cap, 30-day rolling budget cap, and **Guardian veto**.

---

# Part IV: `$RAD SBT` (*RadicalPresence*) — Soulbound Proof-of-Presence NFT

## 4.1 Purpose & Architectural Role

**`RadicalPresence`** (`$RAD SBT`) establishes verifiable, non-transferable on-chain identity and proof-of-attendance for Syndicate workshops, quantitative research sprints, governance summits, and live community drops.

Because financial wealth should never be able to purchase community reputation or attendance history, `$RAD SBT` is **strictly soulbound**: once minted to an attendee's wallet, it cannot be sold, transferred, approved on marketplaces, or swept by bots.

## 4.2 Contract Specification & Security Controls

| Parameter | Verified Production Value |
| :--- | :--- |
| **Name / Symbol** | `RadicalPresence` / `RAD` |
| **Contract Address (EIP-55)** | `0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e` |
| **Source File** | `contracts/src/RadicalPresence.sol` |
| **Standards** | `ERC721`, `ERC721URIStorage`, EIP-712 Signed Voucher Minting |
| **Transferability** | **Strictly Blocked** (`_update` reverts on any non-mint / non-burn transfer) |
| **Owner** | Syndicate Treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`) |
| **Authorized Attestor (Hot Signer)** | `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` *(wired block `72490184`)* |
| **Authorized Organizer** | `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0` *(wired block `72490190`)* |

### Two-Tier Role Separation & Cryptographic Minting
1. **Event Registration (`Organizer`):** The designated Organizer wallet (`0xDD3D…bCC0`) registers events on-chain with `eventId`, metadata URI, capacity cap (`maxSupply`), and open/close timestamps.
2. **Gas-Free Claim Voucher (`Attestor`):** When a verified attendee checks in through Syndicate's Radicals portal (`POST /api/radicals/events/claim-voucher`), the backend signs an **EIP-712 typed voucher** `(recipient, eventId, nonce, deadline)` using the isolated hot signer (`EVM_SIGNER_PRIVATE_KEY` → `0x21B2…15fF`).
3. **Self-Custodied Mint:** The attendee submits the signed voucher directly to `RadicalPresence.claimWithVoucher(...)` from their own wallet. The contract verifies the EIP-712 signature against `isAttestor`, checks deadline and nonce replay protection, enforces 1-per-wallet-per-event uniqueness, and mints the permanent Soulbound Token.

---

# Part V: `SYNBADGE` (*SyndicateSupportBadge*) — Patronage & Royalty Collectibles

## 5.1 Purpose & Architectural Role

**`SyndicateSupportBadge`** (`SYNBADGE`) provides voluntary, non-dilutive community patronage and supporter recognition on Base Mainnet. Unlike `$RAD SBT`, `SYNBADGE` tokens are **fully transferable ERC-721 collectibles** implementing **EIP-2981 on-chain royalties (`500 bps` / `5.00%`)** routed directly to the Syndicate Treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`).

## 5.2 Contract Specification & Tier Structure

| Parameter | Verified Production Value |
| :--- | :--- |
| **Name / Symbol** | `SyndicateSupportBadge` / `SYNBADGE` |
| **Contract Address (EIP-55)** | `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27` |
| **Source File** | `contracts/src/SyndicateSupportBadge.sol` |
| **Standards** | `ERC721`, `ERC721Enumerable`, `ERC2981` (5% Royalty), `Ownable`, `ReentrancyGuard` |
| **Owner & Royalty Receiver** | Syndicate Treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`) *(transferred block `72490196`)* |
| **Default Royalty** | `500 / 10000` (`5.00%` EIP-2981 to Treasury) |

### Patronage Tiers
`SyndicateSupportBadge` supports four progressively scarce supporter tiers (`Tier 1: Supporter`, `Tier 2: Patron`, `Tier 3: Vanguard`, `Tier 4: Founding Radical`) with transparent on-chain pricing, optional supply caps, and direct ETH/USDC settlement to the Treasury. Every primary mint and every secondary-market trade feeds the Syndicate multi-chain treasury—reinforcing protocol sustainability and `ISO12` real-yield capacity without issuing debt or diluting holders.

---

## Appendix A: Wallet Discovery & Token Verification

Users on Base Mainnet can register `ISO12` and `ISO14` (complete with official 256×256 Syndicate emblems) in one click inside the Radicals Overview UI via **EIP-747 (`wallet_watchAsset`)**, backed by live HTTPS assets served directly from the Primary Backend:
- `https://syndicate.artifactvirtual.com/assets/tokens/iso12.png` (256×256) · `iso12-32.png` (32×32 BaseScan)
- `https://syndicate.artifactvirtual.com/assets/tokens/iso14.png` (256×256) · `iso14-32.png` (32×32 BaseScan)

For complete verified contract addresses, deployment block numbers, and transaction hashes, see [`/address.book`](../../address.book) and [Whitepaper II: Protocol Flywheel & Liquidity Architecture](./02-protocol-flywheel-whitepaper.md).
