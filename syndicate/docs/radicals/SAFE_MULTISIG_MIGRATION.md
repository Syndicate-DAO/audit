# Base Mainnet Safe 2-of-3 Multisig Migration Runbook

> **Status:** Ready to execute (requires air-gapped Treasury EOA `0x88dB13685836D44964Ce0595E75cA045CF931312` signer — never stored on servers or in git).  
> **Preflight Script:** `node scripts/treasury-multisig-preflight.mjs`

Migrating protocol ownership from a single autonomous EOA (`0x88dB...1312`) to a **Safe 2-of-3 multisig** on Base Mainnet (`8453`) eliminates the single point of failure across all 5 Ownable contracts, LP NFT `#6990602`, `85M` liquid `ISO12`, and `1M` `ISO14`.

---

## 1. Recommended Signer Topology (2-of-3)

1. **Signer A (Hardware Wallet #1):** Primary operator Ledger / Trezor kept offline.
2. **Signer B (Hardware Wallet #2):** Backup Ledger / Trezor in separate physical location (different seed phrase).
3. **Signer C (Recovery / Co-Signer):** Trusted institutional co-signer or geographically separated hardware device.

> Do **not** include hot operational signers (`0x21B2...15fF` or MPC `0xDD3D...bCC0`) as Safe owners.

---

## 2. Step-by-Step Execution

1. **Deploy Safe on Base Mainnet (`8453`)** at [app.safe.global](https://app.safe.global) with threshold `2 of 3`.
2. **Verify Live State & Generate Ordered Calldata (Read-Only):**
   ```bash
   node scripts/treasury-multisig-preflight.mjs --safe 0x<YOUR_SAFE_ADDRESS>
   ```
   Confirm `Safe bytecode check: OK` and inspect every `to` / `data` entry before signing.
3. **Transfer Ownership of All 5 Ownable2Step Contracts (Two-Step Handoff!):**
   All 5 contracts (`StakingRewards`, `RevenueRouter`, `Consensus`, `RadicalPresence`, `SyndicateSupportBadge`) require **both** `transferOwnership(safe)` from Treasury EOA `0x88dB...1312` **and** `acceptOwnership()` from the **Safe (2-of-3)**:
   - First from Treasury EOA `0x88dB...1312`:
     - `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`) → **`setTreasury(safe)`** (execute *while* EOA still owns `RevenueRouter`, before ownership handoff!)
     - `StakingRewards` (`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`) → `transferOwnership(safe)`
     - `RevenueRouter` (`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`) → `transferOwnership(safe)`
     - `Consensus` (`0x7Ba82e759064D14156f8C86A273F2e109A64C481`) → `transferOwnership(safe)`
     - `RadicalPresence` (`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`) → `transferOwnership(safe)`
     - `SyndicateSupportBadge` (`0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27`) → `transferOwnership(safe)`
   - Then from **Safe (2-of-3)** (confirm `pendingOwner() == safe` first):
     - `StakingRewards.acceptOwnership()`
     - `RevenueRouter.acceptOwnership()`
     - `Consensus.acceptOwnership()`
     - `RadicalPresence.acceptOwnership()`
     - `SyndicateSupportBadge.acceptOwnership()`
4. **Update SupportBadge Royalty & RadicalPresence Organizer Roles (From Safe):**
   - Call `SyndicateSupportBadge.setRoyalty(safe, 500)` from the Safe so the 5% EIP-2981 royalty routes directly to the Safe.
   - Call `RadicalPresence.setOrganizer(safe, true)` and optionally `RadicalPresence.setOrganizer(0x88dB13685836D44964Ce0595E75cA045CF931312, false)` (MPC organizer `0xDD3D...bCC0` and hot attestor `0x21B2...15fF` remain intact).
5. **Migrate Liquidity & Reserves** (execute `ISO14` transfer in the same window as `Consensus.acceptOwnership()` so `Consensus.quorumBase()` remains steady!):
   - Uniswap V3 LP NFT `#6990602` via `NonfungiblePositionManager.safeTransferFrom(EOA, safe, 6990602)` (`0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1`)
   - Liquid `ISO12` (`85,000,000 ISO12`) → `safe`
   - Governance `ISO14` (`1,000,000 ISO14`) → `safe`
6. **Handle `SpendModule` (`0x06A67B91F7c0df9AfBD023773947886C2EB68062`):**
   - `SpendModule.treasury` is **immutable** (`0x88dB...1312`).
   - From Treasury EOA: call `USDC.approve(0x06A67B91F7c0df9AfBD023773947886C2EB68062, 0)` to revoke the old `50,000 USDC` autonomous allowance (and sweep any ETH if desired).
   - Deploy a fresh `SpendModule(safe, Consensus, 0x2b446CcB4c758c01C7D04a16E43758551F629102, 172800)` on Base Mainnet.
   - From **Safe (2-of-3)**: call `Consensus.setExecutor(newSpendModule)`, `newSpendModule.setCap(...)`, and `USDC.approve(newSpendModule, ...)` if autonomous governance spends are desired.
7. **Re-Run Preflight & Update Canonical Records:**
   ```bash
   node scripts/treasury-multisig-preflight.mjs
   ```
   Confirm all 5 `owner()` reads, `RevenueRouter.treasury()`, `lp.ownerOf(6990602)`, and token balances show the Safe address. Then update `address.book`, `README.md`, `contracts/deployments/base-mainnet.json`, and Cloud Run (`TREASURY_SAFE_ADDRESS`, `TREASURY_EOA_ADDRESS`, `SYNDICATE_TREASURY_WALLET`).

