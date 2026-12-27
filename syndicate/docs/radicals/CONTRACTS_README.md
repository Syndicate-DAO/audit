# Radicals Contracts Guide

Three **self-contained** Foundry packages plus one standalone ERC-721 membership badge contract. None of the three Foundry packages imports from another; each owns its own dependencies and token. All contracts are **live and 8/8 verified via Etherscan API V2 on Base Mainnet (`8453`)** under a **single autonomous EOA treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`)** — zero multisig or Gnosis Safe dependency.

| Package / File | Instrument | Contracts & Verified Base Mainnet Addresses |
|---|---|---|
| `contracts/x12/` | **Isotope[12] (`ISO12`)** — Value token & real-yield DeFi suite | `Isotope12` (`0x793De540a2559940BC702D3D43D7C82c80cb189E`), `StakingRewards` (`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`), `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`) |
| `contracts/x14/` | **Isotope[14] (`ISO14`)** — Conviction governance & EOA spend guard | `Isotope14` (`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`), `Consensus` (`0x7Ba82e759064D14156f8C86A273F2e109A64C481`), `SpendModule` (`0x06A67B91F7c0df9AfBD023773947886C2EB68062`) |
| `contracts/engage/` | **Radiation (`$RAD` SBT)** — Soulbound proof-of-presence attestations | `RadicalPresence` (`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`) |
| `contracts/SyndicateSupportBadge.sol` | **Support Badges (`SYNBADGE`)** — ERC-721 + EIP-712 + EIP-2981 (5% royalty) | `SyndicateSupportBadge` (`0x215efbf1ba82e4c49eef7dad82cbca7b97400e27`, artifact `contracts/artifacts/SyndicateSupportBadge.json`) |

## Build, Test & Verify

```bash
./contracts/install.sh     # pins OpenZeppelin v5.1.0 + forge-std v1.9.4 into x12, x14, engage; builds & tests
```

Or per package:

```bash
cd contracts/x12 && forge test -v
cd contracts/x14 && forge test -v
cd contracts/engage && forge test -v
```

Verify deployed Base Mainnet contracts via **Etherscan API V2** (`https://api.etherscan.io/v2/api?chainid=8453` — legacy Basescan V1 API is deprecated):

```bash
node contracts/verify-etherscan-v2.mjs
```

Activate Treasury EOA flywheel wiring (`StakingRewards`, `RevenueRouter`, `Consensus`, `SpendModule` caps/guardian/allowance, `RadicalPresence` attestor/organizer, and `SyndicateSupportBadge.acceptOwnership()`):

```bash
TREASURY_PRIVATE_KEY=0x... bash contracts/deployments/base-mainnet-wire-treasury.sh
```

## Status (Live & Verified on Base Mainnet `8453`)

- **Deployed & Verified (8/8):** All 8 contracts deployed to Base Mainnet (`8453`) and verified via **Etherscan API V2** (`contracts/verify-etherscan-v2.mjs` → `8/8 Pass - Verified`, manifest in `contracts/deployments/base-mainnet.json`).
- **Compiled & Tested:** `solc 0.8.24` (`cancun`, optimizer 200 runs) — **67/67 Foundry tests passing** (`ISO12`: 26/26, `ISO14`: 30/30, `$RAD`: 11/11), including **1,024 fuzz runs** and **19 adversarial tests**.
- **EOA-Native `SpendModule`:** No Safe module hook required. Pays ERC-20s from pre-funded balance or `safeTransferFrom(treasury, payee, amount)` using a bounded allowance approved by the Treasury EOA; pays native ETH from its pre-funded ETH budget (`receive()`); supports `sweep()` by `treasury`.
- **Hardened & Scanned:** Scanned with **Slither `0.11.6`** (`contracts/audit/slither-x14-eoa.txt` and `slither-*-postfix.txt`); precision upgraded to `1e36` + `Math.mulDiv` in `StakingRewards`, `Math.mulDiv` in `Consensus._threshold`, first-run `RevenueRouter` fix, zero-address guards across admin/rescue/attestor setters, and `Ownable2Step` + EIP-7702-safe `onERC721Received` on `SyndicateSupportBadge`.
