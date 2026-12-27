# Radicals Security Model (Autonomous Single EOA)

## Custody Architecture: Single Autonomous EOA (No Multisig)
Syndicate uses a **single autonomous EOA treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`)** rather than a Gnosis Safe multisig so the protocol can operate autonomously without human signer coordination bottlenecks.

Because a single EOA carries a single-key blast radius, **security moves into two layers**:
1. **On-chain containment (`SpendModule`, caps, timelocks, Guardian veto):** Governance spend proposals never get unrestricted access to treasury funds. `SpendModule` only spends pre-funded ETH/ERC-20 budgets or bounded ERC-20 allowances approved by the EOA, enforcing allowlists, per-tx/per-period caps, a `6h–30d` timelock, and veto rights.
2. **Off-chain key hygiene (keyless / isolated signing):** Keep the autonomous EOA key inside a hardened KMS/TEE/enclave/MPC signer (never hardcoded in source control, never exposed to browsers, never shared with the `PRESENCE_ATTESTOR_PRIVATE_KEY` or `BADGE_SIGNER_PRIVATE_KEY`). Use a **separate Guardian address** solely for emergency vetoing on `SpendModule`.

## EIP-7702 & Smart-Account Delegation
Since EIP-7702, an externally owned account (EOA) can carry a 23-byte delegation designator (`0xef0100 || address`) and execute contract logic in batches with hooks. Three legacy assumptions no longer hold:
1. **"Caller is an EOA, so it cannot run code"**: `tx.origin == msg.sender`, `extcodesize == 0`, and `isContract()` both block legitimate smart-account users and fail to stop attackers.
2. **"Paying an EOA cannot trigger callbacks"**: ETH/token transfers to delegated accounts can execute arbitrary code, re-opening reentrancy through recipients.
3. **"One user = one isolated signer action"**: atomic bundles can borrow, act, and repay within a single transaction.

## Safeguards Implemented Across the Suite
| Rule | Where |
|---|---|
| No `tx.origin`, no `extcodesize`/`isContract`, no caller-type gating. Safety comes from accounting & economics. | All Radicals contracts |
| `nonReentrant` + checks-effects-interactions on every state-changing external call. | All contracts |
| Internal share/balance counters (never `balanceOf(this)`) — donations cannot skew share prices. | `StakingRewards`, `Consensus` |
| Plain fixed-supply ERC-20s: no hooks, no permit, no owner mint. | `Isotope12`, `Isotope14` |
| `1e36` fixed-point precision using OpenZeppelin `Math.mulDiv` — preserves 6-decimal USDC yield even under continuous 2-second L2 checkpoints. | `StakingRewards` |
| Fee-on-transfer protection: stakes credit what arrived; reward funding requires exact receipt. | `StakingRewards` |
| Failing reward tokens never lock principal; bulk claims are best-effort per token. | `StakingRewards` |
| Only Treasury EOA or approved distributors can fund/extend reward periods; first distribution works cleanly on fresh chains (`lastRun == 0`). | `StakingRewards`, `RevenueRouter` |
| Zero-address recipient/role guards on `sweep`, `rescue`, `reclaimIdle`, `setAttestor`, and `setOrganizer`. | `RevenueRouter`, `StakingRewards`, `SpendModule`, `RadicalPresence` |
| 24h stake-maturity clock (`supportDelay`) resets on restake; flash-loans and single-block bundles cannot vote or propose. | `Consensus` |
| Per-second exponential half-life conviction; `quorumBase = totalSupply - treasuryBalance`; per-proposal parameter snapshots; overflow-safe `Math.mulDiv` thresholds. | `Consensus` |
| EOA-native spend guard (no Safe module required): timelocked (`6h–30d`), vetoable (`treasury` or `guardian`), asset-allowlisted, per-tx/per-period capped; pays ERC-20 from pre-funded balance or `safeTransferFrom(treasury, payee, amount)` allowance, pays ETH from pre-funded balance, and supports `onlyTreasury` `sweep()`; forbids paying `0x0`, `treasury`, module, or `Consensus`. | `SpendModule` |
| Soulbound badges: no transfers or approvals, `_mint` without receiver callbacks, EIP-712 + ERC-1271 signatures bound to chain, contract, recipient, event, geo-cell, and deadline; `claimed` stays set after burn/revoke to prevent farming. | `RadicalPresence` |
| Two-step ownership (`pendingOwner` + `acceptOwnership`), EIP-2 low-`s` malleability rejection, nonce replay protection, 10% royalty cap, and EIP-7702-aware `onERC721Received` check. | `SyndicateSupportBadge` |

## Server-Side Attestation Security (`src/server/web3/index.ts`)
- `POST /api/web3/radicals/presence/sign` requires verified authentication **and** operator email allowlist (`OWNER_EMAILS` / `AUTONOMY_ALLOWED_EMAILS` / `PRESENCE_OPERATOR_EMAILS`).
- `PRESENCE_ATTESTOR_PRIVATE_KEY` stays strictly in server-side `process.env` (never exposed to browser clients or logs); returns HTTP `503` cleanly if unset.
- Validates recipient EVM address, numeric `eventId`, `uint64` coarse geo-cell, and future deadline (`<= 14 days`).

## Honest Trade-Offs of Single EOA Custody
- **Single point of control:** Unlike a multisig, compromising the autonomous EOA key gives an attacker admin powers (`setParams`, `setCap`, `sweep`, `pause`, `transferOwnership`). Mitigate by backing the EOA with hardware/KMS/TEE key isolation, strict rate-limited signing policies, minimal hot-wallet ERC-20 allowances to `SpendModule`, and a separate Guardian veto signer.
- **EIP-7702 delegation phishing:** Signing a malicious delegation hands full account control to the attacker.
- **Long-term borrowed governance votes:** Holding borrowed `ISO14` beyond `supportDelay` can build conviction. Half-life decay, the 2× Spend multiplier, timelock, caps, and Guardian/Treasury veto bound the blast radius.

## Completed & Remaining Pre-Mainnet Gates
- [x] Convert `SpendModule.sol`, deploy scripts, tests, API, UI, and docs to pure single autonomous EOA custody (`0x88dB13685836D44964Ce0595E75cA045CF931312`).
- [x] Compile all packages (`solc 0.8.24`, `cancun`) and verify **67/67 Foundry tests passing** (1,024 fuzz runs + 19 adversarial tests).
- [x] Run **Slither `0.11.6`** across all contracts including updated `SpendModule.sol` (`contracts/audit/slither-x14-eoa.txt`).
- [x] Rehearse full suite end-to-end on local Anvil testnet directly against impersonated pure EOA `0x88dB13685836D44964Ce0595E75cA045CF931312` (`code=0x`).
- [x] Upgrade `SyndicateSupportBadge.sol` to two-step ownership + EIP-7702-safe `onERC721Received`.
- [x] Add server-side EIP-712 `RadicalPresence` attestor endpoint (operator-auth gated).
- [ ] Add `Echidna` / `Medusa` invariant fuzz campaigns for multi-week state transitions.
- [ ] Commission an independent third-party audit + public bug bounty.
- [ ] Deploy & rehearse on **Base Sepolia** using the KMS/TEE-isolated autonomous EOA and a separate Guardian signer.
- [ ] Launch mainnet with conservative `SpendModule` caps and bounded ERC-20 allowance.

## Known Design Limits
- `StakingRewards`: rewards cannot stream when `totalSupply == 0`; `reclaimIdle` pulls back unstreamed remainders if all stakers exit mid-period.
- `Consensus`: restaking resets `lastStakeAt` for that account; half-life values come from a fixed precomputed table (`1, 2, 3, 5, 7, 10, 14, 21, 30` days).
- `SpendModule`: period caps use fixed epochs (`block.timestamp / periodLength`). Native ETH payouts require pre-funding `SpendModule` because EVM rules cannot pull native ETH from an EOA via allowance.
- `RadicalPresence`: location is verified off-chain by the attestor; never put exact user GPS coordinates on-chain.
