# 03 · Tokenomics & Multi-Chain Treasury Specification

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** Token Analysts, Treasury Auditors, Custodians, Institutional Partners

---

## 1. Four-Instrument Token Architecture (`Radicals`)

Rather than forcing a single speculative asset to absorb incompatible roles (retail discovery, protocol cash-flow distribution, treasury governance, and reputation), **SYNDICATE Radicals** isolates each economic function into its own purpose-built instrument:

| Instrument | Chain & Standard | Verified Contract / Mint Binding | Live Status | Economic Mandate |
|---|---|---|---|---|
| **`$SNDC8`** | Solana `SPL` · **Solana DLMM** | `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` | **Live on Solana DLMM** (Jupiter v1/v2/v3, DexScreener, Solana RPC telemetry) | Ecosystem discovery, community coordination, high-velocity Solana DEX liquidity funnel |
| **`ISO12` (`Isotope[12]`)** | Base Mainnet `ERC-20` + `RevenueRouter.sol` + `StakingRewards` | `Isotope12`: `0x793De540a2559940BC702D3D43D7C82c80cb189E` · `Vault`: `0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D` · `Router`: `0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F` | **Live & Verified on Base Mainnet (`8453`)** via Etherscan V2 | Real-yield value suite routing net protocol fees across stakers (`vaultBps`), Autonomous Treasury EOA (`treasuryBps`), and permanent burn (`burnBps`) |
| **`ISO14` (`Isotope[14]`)** | Base Mainnet `ERC-20` + `Consensus.sol` + `SpendModule.sol` | `Isotope14`: `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` · `Consensus`: `0x7Ba82e759064D14156f8C86A273F2e109A64C481` · `SpendModule`: `0x06A67B91F7c0df9AfBD023773947886C2EB68062` | **Live & Verified on Base Mainnet (`8453`)** via Etherscan V2 | Time-weighted Carbon-14 half-life conviction governance & timelocked EOA spend authorization |
| **`$RAD` (`Radiation`)** | Base Mainnet `ERC-721` Non-Transferable SBT | `RadicalPresence`: `0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e` | **Live & Verified on Base Mainnet (`8453`)** via Etherscan V2 | Non-financial soulbound attendance & verified contribution tiers (`Bronze` 1 / `Silver` 3 / `Gold` 10) |
| **`SYNBADGE`** | Base Mainnet `ERC-721` + `EIP-2981` (5% Royalty) | `SyndicateSupportBadge`: `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27` | **Live & Verified on Base Mainnet (`8453`)** via Etherscan V2 | Payment-verified membership collectibles routing 500 bps secondary royalties directly to Autonomous Treasury EOA |

> For standalone formal technical specifications of each instrument, see **[04 · Protocol Whitepapers](11-protocol-whitepapers.md)** and the full public whitepapers ([Individual Token Whitepapers](/docs/whitepapers/01-individual-token-whitepapers.md), [Protocol Flywheel Whitepaper](/docs/whitepapers/02-protocol-flywheel-whitepaper.md), [Multi-Chain Treasury System Whitepaper](/docs/whitepapers/03-treasury-system-whitepaper.md)). Every verified EIP-55 address and transaction hash is maintained in [`/address.book`](/address.book). For closed-loop economics, see **[05 · The Value Flywheel](12-protocol-flywheel-and-value-accrual.md)**.

---

## 2. `$SNDC8` Solana SPL & Solana DLMM Liquidity Specification

**`$SNDC8`** is SYNDICATE's live Solana SPL reach and liquidity instrument, deployed on **Solana DLMM** to leverage concentrated dynamic liquidity bins and efficient routing through Jupiter:

- **Canonical SPL Mint:** `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`
- **Primary Liquidity Venue:** Solana DLMM (`https://solscan.io/token/3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`)
- **Aggregator & Telemetry Mesh:** Live spot price, market cap, liquidity depth, 24h transaction flow, OHLCV candles, and total supply are indexed across Jupiter Data API v1/v2, Jupiter Price v3, DexScreener, GeckoTerminal (with 429 cooldown protection), and direct Solana mainnet-beta RPC `getTokenSupply` calls.
- **Role Separation:** `$SNDC8` carries zero claim on governance voting or equity ownership. Its purpose is permissionless market reach, rapid onboarding into the SYNDICATE desk ecosystem, and deep Solana execution liquidity.

---

## 3. `Isotope[12]` (`ISO12`) Supply Discipline & Fee Routing

`Isotope[12]` (`ISO12`, Base Mainnet `0x793De540a2559940BC702D3D43D7C82c80cb189E`) is a **fixed-supply (`100,000,000`), zero-inflation, hook-free ERC-20** owned by the Autonomous Treasury EOA from block one:

1. **Zero Mint / Zero Inflation:** No ongoing token emissions are minted to manufacture artificial APY. Every dollar distributed to stakers originates from real commercial inflows (platform subscriptions, API Pass usage, execution bridge tiers, and EIP-2981 badge royalties).
2. **Deterministic Per-Asset Splits (`RevenueRouter.sol` — `0x8D543fc0…9B8F`):**
   - **Staking Vault Share (`vaultBps`):** Streams collected `USDC`, `WETH`, and whitelisted revenue tokens pro-rata to single-sided `ISO12` stakers (`0x1FB45770…906D`) and optional `LP Staking Vault` providers across up to 8 concurrent reward streams using `1e36` share precision (`rewardPerTokenStored`).
   - **Autonomous Treasury EOA (`treasuryBps`):** Routes directly to `0x88dB13685836D44964Ce0595E75cA045CF931312` to fund infrastructure, institutional data feeds, security audits, and core R&D.
   - **Supply Compression (`burnBps`):** Executes scheduled supply reduction governed by configurable `minInterval` and `minAmount` batch thresholds to eliminate dust-griefing and amortize gas.
3. **Permissionless Trigger & Safe Withdrawals:** Anyone may invoke `distribute()` once threshold conditions are met. Users can always withdraw staked principal even if reward routing is paused (`paused withdraw` guarantee).

---

## 4. `Isotope[14]` (`ISO14`) Conviction & Anti-Capture Economics

`Isotope[14]` (`ISO14`, Base Mainnet `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`) separates long-term governance alignment from short-term market liquidity:

- **Fixed Supply (`1,000,000`) & Treasury-Excluded Quorum:** Treasury-held `ISO14` is excluded from quorum denominators so the treasury cannot self-pass spend proposals.
- **Anti-Flash-Loan Maturity (`1d supportDelay`):** Newly acquired or newly staked `ISO14` cannot accrue conviction for 24 hours, neutralizing single-block flash-loan and borrow-vote governance attacks.
- **Carbon-14 Exponential Half-Life Conviction (`Consensus.sol` — `0x7Ba82e75…C481`):** Support grows asymptotically toward stake weight while held and decays smoothly upon withdrawal (`halfLifeDays = 7`), requiring sustained capital commitment rather than momentary snapshots.
- **Dual Thresholds:** `3%` effective supply conviction for signaling proposals; `6%` effective supply conviction for treasury spend execution, with `45d` proposal expiry.
- **Hardwired `SpendModule` Guardrails (`0x06A67B91…8062`):** Every passed spend passes through mandatory `48h` timelock delay, per-transaction caps, rolling 30-day spend ceilings, and a non-spending Guardian veto (`0x2b446CcB4c758c01C7D04a16E43758551F629102`).

---

## 5. `$RAD` (`Radiation`) Soulbound Reputation Economics

- **Non-Transferable ERC-721 SBT (`0x4af34f75…811e`):** Zero secondary-market price speculation, zero transfer hooks (`_update` reverts on non-mint/non-burn transfers), and permanent user-controlled `selfBurn()`.
- **Privacy-Preserving EIP-712 Attestations:** Verifies operator presence and event participation using coarse geographic cells with zero raw GPS coordinates stored on-chain (Organizer: `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0`, Hot Attestor: `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF`).
- **Tiered Progression:** `Bronze` (1 verified presence) -> `Silver` (3) -> `Gold` (10), unlocking verified contributor recognition across governance signaling and institutional channels.

---

## 6. Canonical Multi-Chain Treasury Registry

All commercial subscription revenues, Direct Crypto Treasury settlements, EIP-2981 NFT royalties (500 bps / 5%), and Radicals protocol splits route to one unified multi-chain treasury ownership cluster.

| Network Family | Canonical Address | Supported Settlement Assets | Chain / Format Scope |
|---|---|---|---|
| **EVM (Ethereum & L2s)** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | `ETH`, `USDC`, `USDT`, `POL`, `ISO12`, `ISO14`, `ERC-721 Royalties` | Ethereum (`1`), Base (`8453`), Arbitrum (`42161`), Optimism (`10`), Polygon (`137`) |
| **BNB Smart Chain** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | `BNB`, `USDC`, `USDT` | BSC Mainnet (`56`) |
| **Solana** | `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm` | `SOL`, `USDC-SPL`, `$SNDC8` | Solana `mainnet-beta` |
| **Bitcoin (SegWit)** | `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh` | `BTC` | BIP-84 Native SegWit (`bech32`) |
| **Bitcoin (Taproot)** | `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m` | `BTC` | BIP-86 Taproot (`bech32m`) |

---

## 7. Base Mainnet Verification, Live V3 AMM Liquidity & Security Posture

- **8/8 Verified on Base Mainnet (`8453`) & 12/12 Treasury-Wired:** All contracts (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`) passed **67/67 Foundry tests** (1,024 fuzz runs + 19 adversarial tests), **Slither `0.11.6`** static analysis, **Etherscan API V2** source verification, and all **12/12 Treasury flywheel activation transactions** (Base blocks `72490124`–`72490196`).
- **Live Single-Sided V3 AMM Liquidity (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`):** Canonical `WETH / ISO12` `1.00%` fee pool initialized at tick `+156600` (`1 WETH ≈ 6,320,236 ISO12`, ~$24.75k FDV floor), backed by Treasury LP NFT **`#6990602`** (`15,000,000 ISO12` + `0 WETH` across tick range `[-887200, +156400]`), leaving **`85,000,000 ISO12`** and **`1,000,000 ISO14`** in Treasury reserve.
- **EOA-Native Spend Guard & Zero-Custody Compute Isolation:** `SpendModule.sol` eliminates Gnosis Safe module dependencies and executes passed governance spend proposals behind a `48h` timelock, rolling 30-day caps, `50,000 USDC` allowance ceiling, and Guardian veto (`0x2b44…9102`). All web & API workloads run on Dedicated Always-On Compute (`syndicate-dispatch` + `syndicate-mt5-runner`, 15 managed runtime secrets) with independent Treasury keys strictly air-gapped from cloud infrastructure. Consolidated protocol documentation lives in [`docs/radicals/`](/docs/radicals/README.md) and [`/address.book`](/address.book).
