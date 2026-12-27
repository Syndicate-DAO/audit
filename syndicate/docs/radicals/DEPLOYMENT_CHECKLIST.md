# Radicals Deployment Checklist & Runbook (Base Mainnet · Autonomous EOA)

## Target Network & Verified Manifest
- **Production:** Base Mainnet (`chainId: 8453`, Explorer: `https://basescan.org`)
- **Verification API:** Etherscan API V2 (`https://api.etherscan.io/v2/api?chainid=8453`; legacy Basescan V1 API is deprecated)
- **Canonical Base USDC:** `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (6 decimals)
- **Canonical Base WETH:** `0x4200000000000000000000000000000000000006` (18 decimals)
- **Canonical Autonomous Treasury EOA:** `0x88dB13685836D44964Ce0595E75cA045CF931312` *(single EOA, zero Gnosis Safe multisig)*

## 1. Deployment & Verification Gates
- [x] `contracts/x12` (`ISO12`), `contracts/x14` (`ISO14`), `contracts/engage` (`$RAD`), and `SyndicateSupportBadge.sol` compiled (`solc 0.8.24`, `cancun`, 200 optimizer runs).
- [x] **67/67 Foundry tests passing** (`ISO12`: 26, `ISO14`: 30, `$RAD`: 11; 1,024 fuzz runs + 19 adversarial tests).
- [x] **Slither `0.11.6`** static analysis verified (`contracts/audit/slither-x14-eoa.txt` and `slither-*-postfix.txt`).
- [x] **All 8 contracts deployed to Base Mainnet (`8453`)** (`0.00007868 ETH` gas spent across 9 txs; 100% of `ISO12` & `ISO14` minted directly to Treasury EOA `0x88dB…1312`).
- [x] **8/8 contracts verified via Etherscan API V2** (`node contracts/verify-etherscan-v2.mjs` → `AllVerified: true`, saved in `contracts/deployments/base-mainnet.json`).
- [x] **15 secrets synced to GCP Secret Manager (`syndicate-b`, 12 mounted on `syndicate-dispatch`)** and multi-provider Infura + public RPC failover wired across 8 chains (`src/server/rpcConfig.ts`).
- [x] **Final Flywheel Activation COMPLETED ON-CHAIN (12/12 txs confirmed):** Executed from Treasury EOA (`0x88dB…1312`) across Base Mainnet blocks `72490124`–`72490196` (`0.00000359 ETH` total gas; all hashes logged in `contracts/deployments/base-mainnet.json` and [`/address.book`](../../address.book)).
- [x] **DEX Liquidity Launch COMPLETED ON-CHAIN (V3 AMM Base Mainnet):** Created & initialized canonical `WETH / ISO12` 1.00% pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`, block `72515030`, `initTick = +156600`) and minted Treasury 1-sided LP NFT **`#6990602`** (`15,000,000 ISO12` + `0 WETH`, range `[-887200, +156400]`, block `72515036`). Verified live quotes via V3 AMM `QuoterV2` (`0.01 WETH -> 61,078.63 ISO12`, `0.10 WETH -> 589,193.99 ISO12`, `1.00 WETH -> 4,353,061.35 ISO12`).

## 2. Live Role Isolation Table (Base Mainnet)

| Role | Address | Assignment |
|---|---|---|
| **`TREASURY` (Master Owner)** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | Holds `85M ISO12` reserve, `1M ISO14`, LP NFT `#6990602` (`15M ISO12`), and contract ownership |
| **`GUARDIAN` (Emergency Veto)** | `0x2b446CcB4c758c01C7D04a16E43758551F629102` | Veto-only key on `SpendModule` (zero spend authority) |
| **`ORGANIZER` (Event Ops)** | `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0` | Creates `RadicalPresence` events & geo-cells |
| **`PRESENCE_ATTESTOR` & `BADGE_VOUCHER_SIGNER`** | `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` | Server hot signer (`EVM_SIGNER_PRIVATE_KEY`, EIP-712 only) |
| **`SOLANA_OPS` (Non-Treasury)** | `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm` | Operational Solana fee/liquidity/bot wallet |

## 3. Final Treasury Flywheel Wiring Command

Run from a machine holding the Treasury EOA key (`0x88dB13685836D44964Ce0595E75cA045CF931312`) once it holds ≥ `0.0001 ETH` on Base Mainnet:

```bash
TREASURY_PRIVATE_KEY=0x... bash contracts/deployments/base-mainnet-wire-treasury.sh
```

**What this executes atomically on Base Mainnet:**
1. `StakingRewards.addRewardToken(USDC, 604800)` & `setDistributor(RevenueRouter, true)`
2. `RevenueRouter.configure(USDC, 5000, 5000, 0, 100e6, 3600)` & `configure(ISO12, 0, 5000, 5000, 100e18, 3600)`
3. `Consensus.setExecutor(SpendModule)`
4. `SpendModule.setGuardian(0x2b446CcB4c758c01C7D04a16E43758551F629102)` + `setCap(USDC, 25_000e6, 50_000e6)` + `setCap(ETH, 2e18, 5e18)` + `USDC.approve(SpendModule, 50_000e6)`
5. `RadicalPresence.setAttestor(0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF)` & `setOrganizer(0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0, true)`
6. `SyndicateSupportBadge.acceptOwnership()` (completes 2-step ownership transfer to Treasury EOA)

## 4. Production Environment Variables (`contracts/deployments/base-mainnet.env`)
```
TOKEN_CHAIN_ID=8453
TREASURY_EOA_ADDRESS=0x88dB13685836D44964Ce0595E75cA045CF931312
ISO12_ADDRESS=0x793De540a2559940BC702D3D43D7C82c80cb189E
RADICAL_VAULT_ADDRESS=0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D
RADICAL_ROUTER_ADDRESS=0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F
ISO14_ADDRESS=0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929
RADICAL_CONSENSUS_ADDRESS=0x7Ba82e759064D14156f8C86A273F2e109A64C481
RADICAL_SPEND_MODULE_ADDRESS=0x06A67B91F7c0df9AfBD023773947886C2EB68062
RADICAL_PRESENCE_ADDRESS=0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e
BADGE_CONTRACT_ADDRESS=0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27
BADGE_CHAIN_ID=8453
SNDC8_MINT=3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx
amm_V3_ISO12_WETH_POOL=0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C
```
*(Fallback constants are also embedded in `src/lib/radicalsDeployments.ts` so the app stays bound to verified Base Mainnet contracts on chain `8453` even without duplicate env overrides.)*

## 5. Live DEX Liquidity State & Post-Launch Operations
1. **Live V3 AMM Pool:** `WETH / ISO12` `1.00%` pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`) is active with Treasury LP NFT **`#6990602`** (`15,000,000 ISO12`, `0 WETH`, tick range `[-887200, +156400]`).
2. **Fee Harvesting:** Treasury (`0x88dB…1312`) can call `collect()` on NonfungiblePositionManager (`0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1`) for NFT `#6990602` anytime to harvest accrued `1.00%` `WETH` and `ISO12` fees and route them into `RevenueRouter`.
3. **Token Info Update:** Submit BaseScan Token Info Update (`https://basescan.org/tokenupdate`) for `ISO12` and `ISO14` using `contracts/sign-basescan-ownership.mjs` and the live 32×32 PNGs at `https://syndicate.artifactvirtual.com/assets/tokens/iso12-32.png` and `iso14-32.png`.
