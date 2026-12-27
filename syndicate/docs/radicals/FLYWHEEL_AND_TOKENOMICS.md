# Radicals Flywheel & Tokenomics Architecture

## Core Mandate
**Syndicate operates independently as a fully autonomous enterprise** while generating real commercial cash flow (subscriptions, API Pass, execution bridge tiers, and EIP-2981 Support Badge royalties) to sustain itself and its community. A **single autonomous EOA treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`)** owns the protocol with zero multisig coordination overhead, while `SpendModule` enforces strict on-chain timelocks, caps, and veto guardrails on governance-driven spending.

```
Commercial Revenue (USDC / WETH / Badge Royalties)
        │
        ▼
  RevenueRouter (ISO12) ──► 50% StakingRewards Vault (real yield to ISO12 stakers)
        │
        └──► 50% Autonomous Treasury EOA (0x88dB…1312)
                   ├──► Operations & infrastructure (autonomous self-sufficiency)
                   ├──► LP Staking Farm rewards (2nd StakingRewards instance)
                   ├──► ISO12 buybacks → RevenueRouter (50% permanent burn / 50% Treasury EOA)
                   └──► Bounded allowance / ETH budget ──► SpendModule (EOA-native guard)
                                                              ▲
                                                              │ timelocked · capped · vetoable
                                                       ISO14 Consensus
                                                              │
                                                      RadicalPresence ($RAD SBT)
                                                      (EIP-712 proof-of-presence attestations → Bronze / Silver / Gold)
```

## Instrument Separation (Live & Verified)

| Instrument | Network / Standard | Live Verified Address | Role | Key Property |
|---|---|---|---|---|
| **`$SNDC8`** | Solana SPL (Solana DLMM) | `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` | Ecosystem discovery & reach | Live on Solana DLMM; decoupled from governance & treasury claims. |
| **`ISO12` (`Isotope[12]`)** | Base Mainnet ERC-20 (`StakingRewards` + `RevenueRouter`) | [`0x793De540…189E`](https://basescan.org/address/0x793De540a2559940BC702D3D43D7C82c80cb189E#code) | Self-sustaining value engine | `100,000,000` fixed supply, zero mint authority. Stakers earn real revenue in up to 8 tokens at `1e36` precision. |
| **`ISO14` (`Isotope[14]`)** | Base Mainnet ERC-20 (`Consensus` + `SpendModule`) | [`0x188Ce12f…9929`](https://basescan.org/address/0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929#code) | Protocol governance & spend guard | `1,000,000` fixed supply; 24h stake maturity + Carbon-14 half-life conviction. Spend proposals require 2× threshold, 48h timelock, and caps. |
| **`$RAD` (`Radiation`)** | Base Mainnet Soulbound ERC-721 (`RadicalPresence`) | [`0x4af34f75…811e`](https://basescan.org/address/0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e#code) | Community attestations & engagement rewards | Non-transferable EIP-712 proofs (zero on-chain GPS). Attendance tiers: **Bronze (1)**, **Silver (3)**, **Gold (10)**. |
| **`SYNBADGE`** | Base Mainnet Tradeable ERC-721 + EIP-2981 (`SyndicateSupportBadge`) | [`0x215efbf1…0e27`](https://basescan.org/address/0x215efbf1ba82e4c49eef7dad82cbca7b97400e27#code) | Membership collectibles & royalty revenue | Voucher-minted only after verified payment; 5% secondary royalty routed directly to Treasury EOA (hard cap 10%). |

## Flywheel Parameters (Base Mainnet Baseline)
- **`RevenueRouter` (`USDC`):** `vaultBps = 5000` (50%), `treasuryBps = 5000` (50%), `burnBps = 0`, `minAmount = 100 USDC`, `minInterval = 3600s` (1h).
- **`RevenueRouter` (`ISO12` buybacks):** `vaultBps = 0`, `treasuryBps = 5000` (50%), `burnBps = 5000` (50% permanent burn), `minAmount = 100 ISO12`, `minInterval = 3600s`.
- **`StakingRewards` Vault & LP Farm:** 7-day streaming duration (`604,800s`), `PREC = 1e36` with `Math.mulDiv`. LP farms reuse a **second deployment** of `StakingRewards.sol`.
- **`Consensus` (`ISO14`):** `halfLifeDays = 7`, `passBps = 300` (3% signal), `spendMultiplierBps = 20000` (6% spend), `minSupporters = 3`, `maxLifetimeDays = 45`, `supportDelay = 86400s` (24h).
- **`SpendModule` (EOA-Native):** `delay = 48h`, Guardian `0x2b446CcB4c758c01C7D04a16E43758551F629102`, `USDC` cap `25,000 / tx` and `50,000 / 30d` (with bounded `USDC.approve(spendModule, 50_000e6)` from the Treasury EOA), `ETH` cap `2 / tx` and `5 / 30d` (pre-funded into `SpendModule`).

## How Community Engagement Connects to Rewards
- Organizer (`0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0`) creates events on `RadicalPresence` with a coarse `uint64` geo-cell and time window (`<= 14 days`).
- After verifying attendance off-chain, the backend calls `POST /api/web3/radicals/presence/sign` (operator-auth gated) to produce an EIP-712 proof signed by `PRESENCE_ATTESTOR` (`0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF`).
- Members (or any relayer) call `claim(...)` to mint their soulbound badge and advance from **Bronze → Silver → Gold**.
- `ISO14` governance can approve `Spend` budgets to reward verified `Bronze`/`Silver`/`Gold` community members from the Treasury EOA allowance or pre-funded `SpendModule` budget without ever compromising the soulbound nature of `$RAD`.
