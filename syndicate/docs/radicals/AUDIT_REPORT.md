# Radicals Suite Security Audit & Local Testnet Report (Autonomous Single EOA)

**Audit Document Version:** `contracts-v1.0.0` (paired with platform audit suite [`docs/audit/README.md`](../audit/README.md) `v1.0.0`)  
**Date:** 2026-12-19  
**Custody Model:** Single Autonomous EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`, `code=0x`, **zero multisig / zero Gnosis Safe**)  
**Tools:** Foundry `1.11.0` (`solc 0.8.24`, `forge`, `anvil`, `cast`), Slither `0.11.6` (102 detectors on `x14`, 76+ across suite), custom adversarial & flywheel tests  
**Scope:** `contracts/x12/`, `contracts/x14/`, `contracts/engage/`, `contracts/SyndicateSupportBadge.sol`, `src/server/web3/index.ts`, `src/server/treasuryConfig.ts`, `src/server/stakeholderTreasury.ts`, `src/radicals/`  
**Local Testnet:** Active on `http://127.0.0.1:8545` (chainId `31337`, block `76`, manifest in `contracts/audit/anvil-deployment.json`)

## Executive Summary
The complete Radicals suite has been converted from Gnosis Safe multisig custody to a **single autonomous EOA treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`)**, eliminating the `ISafe.execTransactionFromModuleReturnData` dependency in `SpendModule.sol`. All contracts, backend APIs, UI surfaces, deploy scripts, and documentation are updated, verified with **67/67 passing Foundry tests** (**1,024 fuzz runs** + **19 adversarial tests**), scanned with Slither `0.11.6`, and staged live end-to-end on Anvil directly against the impersonated canonical Treasury EOA (`eth_getCode == 0x`).

**Status:** **Deployment-Ready for Base Sepolia Staging (Autonomous EOA)** *(independent third-party audit + KMS/TEE key isolation recommended before mainnet real-value launch).*

## Findings & Fixes Applied
| Severity | File | Finding | Status |
|---|---|---|---|
| **High** | `contracts/x14/src/SpendModule.sol` | Safe module call (`execTransactionFromModuleReturnData`) reverts on a plain EOA treasury. | **Fixed:** Rebuilt as EOA-native spend guard (`treasury` immutable, `onlyTreasury`, `receive()`, ERC-20 pre-funded balance or `safeTransferFrom(treasury, payee, amount)` allowance pull, pre-funded ETH payouts, `sweep()` with zero-address check). Keeps timelock, caps, allowlist, Guardian/Treasury veto, and `nonReentrant`. |
| **High** | `contracts/x12/src/StakingRewards.sol` | `PREC = 1e18` caused 6-decimal USDC reward rounding loss under rapid L2 checkpoints. | **Fixed:** Upgraded `PREC = 1e36` + OpenZeppelin `Math.mulDiv`. Retained `9,999.999966 / 10,000.000000 USDC` across 1,000 consecutive 2-second adversarial claims. |
| **Medium** | `contracts/x12/src/RevenueRouter.sol` | First `distribute()` reverted `"too soon"` when `block.timestamp < minInterval` on fresh chains. | **Fixed:** Allowed initial call when `s.lastRun == 0`; added zero-address guard on `sweep()`. |
| **Medium** | `contracts/x14/test/Consensus.t.sol` | Invalid float literal `1e-9` blocked compilation of `x14`. | **Fixed:** Replaced with WAD `uint256` `1e9`; corrected `bob` maturity timing and 1-wei `Math.mulDiv` assertion. |
| **Medium** | `contracts/engage/test/RadicalPresence.t.sol` | `vm.expectRevert` intercepted `hashPresence` instead of `claim`. | **Fixed:** Pre-computed signatures before `vm.expectRevert`. |
| **Low** | `contracts/SyndicateSupportBadge.sol` | Single-step ownership transfer and missing `onERC721Received` check in `safeTransferFrom`. | **Fixed:** Upgraded to two-step `pendingOwner` + `acceptOwnership()`, added EIP-7702-aware `onERC721Received`, recompiled artifact, and synced `src/lib/supportBadgeAbi.ts`. |
| **Low** | `contracts/x14/src/Consensus.sol` | Divide-before-multiply in `_threshold()`. | **Fixed:** Switched to `Math.mulDiv`. |
| **Low** | `contracts/x12/src/StakingRewards.sol`, `contracts/engage/src/RadicalPresence.sol` | Missing zero-address checks on `reclaimIdle`, `rescue`, `setAttestor`, `setOrganizer`. | **Fixed:** Added `require(... != address(0), "zero")`. |
| **Info** | `src/server/web3/index.ts`, `src/server/treasuryConfig.ts`, `src/server/stakeholderTreasury.ts`, `src/radicals/*` | API & UI assumed Gnosis Safe URLs (`app.safe.global`) and multisig labels; no server-side attestor API existed. | **Fixed:** Added `TREASURY_EOA_ADDRESS` priority, `treasuryControl.mode = "autonomous_eoa"`, explorer address links, EOA labels, `spendModuleAbi` (`treasury()`, `sweep()`), and authenticated `/api/web3/radicals/presence/sign` endpoint. |
| **Medium** | `contracts/*/script/Deploy.s.sol` | `vm.envOr("TREASURY", vm.envAddress("SAFE"))` eagerly evaluated `vm.envAddress("SAFE")`, reverting when only `TREASURY` was set. | **Fixed:** Switched all 3 deploy scripts to `vm.envExists("TREASURY") ? vm.envAddress("TREASURY") : vm.envAddress("SAFE")`. |
| **Low** | `src/server/web3/index.ts` | `/api/web3/radicals/presence/sign` accepted arbitrary caller-supplied `chainId`. | **Fixed:** Enforced strict equality against server `TOKEN_CHAIN_ID` (`400 chain_mismatch`). |
| **Info** | `contracts/deploy-base-mainnet.sh` | No single turnkey Base Mainnet deploy/wiring script covered `x12`, `x14`, `engage`, optional LP farm, and `SyndicateSupportBadge`. | **Added:** Safe-by-default `--dry-run` orchestrator with chainId guard, role-isolation checks, auto-wiring, and zero-secret `.json`/`.env` manifest generation. |

## Test, Static Analysis & Live Mainnet Verification Summary
- **Foundry:** `ISO12` (`contracts/x12`) **26/26** (512 fuzz runs) · `ISO14` (`contracts/x14`) **30/30** (512 fuzz runs, incl. allowance pull, pre-funded ERC-20 budget, native ETH budget, `sweep()`) · `$RAD` (`contracts/engage`) **11/11** — **67/67 total pass**.
- **Slither `0.11.6`:** Raw logs preserved in `contracts/audit/slither-x14-eoa.txt` and `contracts/audit/slither-*-postfix.txt`. On `ISO14`, `arbitrary-send-erc20` and `arbitrary-send-eth` confirm `SpendModule`'s exact intended behavior: pulling strictly from immutable `treasury` or pre-funded ETH balance to a passed, timelocked, capped, vetoable `Consensus` proposal payee under `nonReentrant`.
- **Live Base Mainnet Deployment & Etherscan API V2 Verification (`chainId: 8453`, `2026-12-19`):**
  - All **8/8 contracts deployed** (`0.00007868 ETH` total gas) and **verified via Etherscan API V2** (`https://api.etherscan.io/v2/api?chainid=8453` via `contracts/verify-etherscan-v2.mjs`; Basescan V1 deprecated).
  - 100% of `ISO12` (`100,000,000`) and `ISO14` (`1,000,000`) minted directly to autonomous Treasury EOA `0x88dB13685836D44964Ce0595E75cA045CF931312` (`0` held by deployer).
  - Role isolation configured: Guardian `0x2b446CcB4c758c01C7D04a16E43758551F629102`, Organizer `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0`, Hot Signer `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF`.
- **Live Local Anvil E2E (`http://127.0.0.1:8545`, Chain `31337`, Block `76`):**
  - Confirmed `eth_getCode(0x88dB13685836D44964Ce0595E75cA045CF931312) == 0x` (pure single EOA, **no MockSafe deployed**).
  - `RevenueRouter.distribute(USDC)`: `$20,000` → `$10,000` Vault + `$10,000` Treasury EOA; Alice claimed **`$9,999.999999`** yield.
  - `RevenueRouter.distribute(ISO12)`: `1,000 ISO12` → `500 ISO12` permanently burned (`100,000,000 → 99,999,500`).
  - `Consensus.quorumBase()` verified at `310,000 ISO14` (correctly excluding the Treasury EOA's balance).
  - `SpendModule`: Flash-stake reverted; Spend #0 (`10,000 USDC`) reverted before timelock then **pulled autonomously via Treasury EOA allowance** after timelock; Spend #1 (`1 ETH`) **paid from pre-funded ETH budget**; attacker `sweep()` reverted and Treasury EOA `sweep()` reclaimed `1 ETH`.
  - `RadicalPresence`: Event #0 created, EIP-712 proof signed and claimed via relayer (Alice → **Bronze** tier `1`), soulbound transfer reverted.
  - `SyndicateSupportBadge`: EIP-2981 `royaltyInfo(1, 10000)` verified at `500 bps` (`5%`) to `0x88dB…1312`; two-step ownership handoff to `0x88dB…1312` verified (attacker `acceptOwnership` reverted); voucher mint succeeded, unsafe contract rejected, EOA `safeTransferFrom` succeeded.

## Final Operational Gate
Execute `TREASURY_PRIVATE_KEY=0x... bash contracts/deployments/base-mainnet-wire-treasury.sh` from the Treasury EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`, funded with ≥ `0.0001 ETH` on Base Mainnet) to finalize flywheel wiring (`StakingRewards`, `RevenueRouter`, `Consensus`, `SpendModule` caps/guardian/allowance, `RadicalPresence` attestor/organizer, and `SyndicateSupportBadge.acceptOwnership()`), then seed `ISO12` DEX liquidity. See [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md).
