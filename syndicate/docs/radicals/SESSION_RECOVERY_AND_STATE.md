# Syndicate Radicals — Session Recovery, State Snapshot & Reset Guide

**Last Updated:** `2026-12-19`  
**Purpose:** Preserve **100% of architecture decisions, code changes, audit fixes, verified test results, tool setup, and Base Mainnet launch commands** in the repository so nothing is lost if the container restarts or resets.  
**Secrets Policy:** Contains **zero private keys, API keys, or tokens**. Only public contract/wallet addresses, env var names, and reproducible commands.

---

## 1. Current Status At a Glance

- **LIVE on Base Mainnet (`chainId: 8453`) + Dedicated Always-On Compute (`syndicate-dispatch` & `syndicate-mt5-runner`)**
  - `8/8` contracts deployed & Etherscan V2 verified · `12/12` Treasury flywheel wiring txs confirmed · Live **V3 AMM `WETH/ISO12` 1.00% Pool (`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`)** with Treasury single-sided LP NFT **`#6990602`** (`15M ISO12` + `0 WETH`).
  - Canonical Address Book: [`/address.book`](../../address.book) · Full Whitepapers: [`docs/whitepapers/`](../whitepapers/01-individual-token-whitepapers.md)
- **Custody Model:** **Single Autonomous EOA** (NO Gnosis Safe multisig anywhere in the active stack).
  - Canonical EVM Treasury EOA: **`0x88dB13685836D44964Ce0595E75cA045CF931312`** *(verified `code == 0x` live on Base Mainnet `https://mainnet.base.org`)*
  - Canonical Solana Treasury: `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`
  - Canonical Solana `$SNDC8` Mint (Solana DLMM): `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`
  - Canonical Base Mainnet `USDC`: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (`6` decimals)
  - Canonical Base Mainnet `WETH`: `0x4200000000000000000000000000000000000006` (`18` decimals)
  - Canonical Base Sepolia `USDC`: `0x036CbD53842c5426634e7929541eC2318f3dCF7e` (`6` decimals)
- **Verification Snapshot:**
  - Foundry `1.11.0` (`solc 0.8.24`, `cancun`, optimizer 200 runs): **67/67 tests pass** (`x12`: 26/26, `x14`: 30/30, `engage`: 11/11; **1,024 fuzz runs** + **19 adversarial tests**).
  - Slither `0.11.6`: raw logs saved in `contracts/audit/slither-*.txt` (including `slither-x14-eoa.txt`).
  - Live local Anvil staging (`chainId: 31337`): **all E2E checks passed** directly against impersonated pure EOA `0x88dB13685836D44964Ce0595E75cA045CF931312` (`code=0x`); manifest at `contracts/audit/anvil-deployment.json`.
  - Turnkey orchestrator (`contracts/deploy-base-mainnet.sh`): verified via both `--dry-run` on live Base Mainnet (`8453`) AND full `--network anvil --broadcast` auto-wiring run.
  - Web app build & typecheck: `compile_applet` (`npm run build`) succeeded; `lint_applet` (`tsc --noEmit`) passed with zero errors.

---

## 2. What Resets vs. What Persists on Container Restart

| Persists in Repo | Lost on Container Reset (Rebuild with Commands in §5) |
|---|---|
| All contracts (`contracts/x12/`, `x14/`, `engage/`, `SyndicateSupportBadge.sol`) | `/root/.foundry/bin` (`forge`, `anvil`, `cast`, `chisel`, `solar`) |
| `contracts/artifacts/SyndicateSupportBadge.json` + `src/lib/supportBadgeAbi.ts` | `/usr/local/bin/slither` & `solc-select` (`0.8.24`) |
| `contracts/deploy-base-mainnet.sh` & `contracts/audit/stage-anvil.sh` | Running background `anvil` process (`127.0.0.1:8545`) |
| `contracts/audit/anvil-deployment.json` & all `slither-*.txt` reports | `/tmp/radicals-anvil-state.json` & `/tmp/anvil.log` |
| All backend (`src/server/*`), frontend (`src/radicals/*`), and `.env.example` edits | Shell `PATH` exports (`$HOME/.foundry/bin`) |
| All docs in `docs/radicals/`, `docs/stakeholders/`, `docs/blockchain_architecture_index.json` | Any exported session env vars |

---

## 3. Complete Change Log (Key Decisions & Files Touched)

### Smart Contracts & Deploy Scripts
- **`contracts/x14/src/SpendModule.sol`** *(Rewritten)* — Converted from Gnosis Safe module (`execTransactionFromModuleReturnData`) to **EOA-native autonomous spend guard**:
  - `address public immutable treasury;` (`onlyTreasury`), `receive() external payable {}`.
  - ERC-20 execution pays from pre-funded balance held by `SpendModule` first, else pulls autonomously from `treasury` via `SafeERC20.safeTransferFrom(treasury, p.payee, p.amount)` using a bounded allowance approved by the Treasury EOA.
  - Native ETH execution pays from `SpendModule`'s pre-funded ETH balance.
  - Added `sweep(address asset, address to, uint256 amount)` (`onlyTreasury`, `nonReentrant`, rejects `to == address(0)` and `amount == 0`).
  - Kept all guardrails: `MIN_DELAY = 6 hours`, `MAX_DELAY = 30 days`, `perTx`/`perPeriod` caps (default disabled), fixed call shapes only, `guardian`/`treasury` veto, `nonReentrant`, effects-before-interactions, forbidden payees (`0x0`, `treasury`, `address(this)`, `consensus`).
- **`contracts/x12/src/StakingRewards.sol`** — Upgraded `PREC = 1e18` → `1e36` using OpenZeppelin `Math.mulDiv` (eliminates rapid 2-second L2 rounding loss on 6-dec USDC vs 18-dec ISO12); added zero-address guards on `reclaimIdle`/`rescue`. Note: LP farms reuse a **second deployment** of `StakingRewards.sol` (there is **no** `LpStakingVault.sol`).
- **`contracts/x12/src/RevenueRouter.sol`** — Allowed initial `distribute()` when `s.lastRun == 0`; added zero-address guard on `sweep()`. Uses **3-way split** (`vaultBps + treasuryBps + burnBps = 10_000`).
- **`contracts/x14/src/Consensus.sol`** — Switched `_threshold()` to `Math.mulDiv`. `quorumBase()` dynamically reads `totalSupply - token.balanceOf(owner())` (follows `owner()` if rotated).
- **`contracts/engage/src/RadicalPresence.sol`** — Added zero-address guards on `setAttestor` and `setOrganizer`. Uses `SignatureChecker.isValidSignatureNow` (EOAs, EIP-7702 delegated EOAs, and ERC-1271).
- **`contracts/SyndicateSupportBadge.sol`** — Upgraded to two-step ownership (`pendingOwner`, `OwnershipTransferStarted`, `acceptOwnership()`) and added EIP-7702-aware `_checkOnERC721Received` (skips plain EOAs and 23-byte `0xef0100` delegated EOAs; enforces `0x150b7a02` on real contracts) called in `safeTransferFrom`. Recompiled with `solc 0.8.24 --optimize --optimize-runs 200 --evm-version cancun` → updated `contracts/artifacts/SyndicateSupportBadge.json` and synced `src/lib/supportBadgeAbi.ts` (`49` ABI entries).
- **`contracts/x12/script/Deploy.s.sol`**, **`contracts/x14/script/Deploy.s.sol`**, **`contracts/engage/script/Deploy.s.sol`** — Fixed eager `vm.envOr("TREASURY", vm.envAddress("SAFE"))` bug (which reverted when only `TREASURY` was set) to:
  `address treasury = vm.envExists("TREASURY") ? vm.envAddress("TREASURY") : vm.envAddress("SAFE");`
- **`contracts/deploy-base-mainnet.sh`** *(New)* — Safe-by-default (`--dry-run`) turnkey orchestrator supporting `--network base-mainnet|base-sepolia|anvil`, `--broadcast`, `--verify`. Enforces chainId match, `code == 0x` check on `TREASURY`, distinct role keys on mainnet, deploys all contracts (+ optional `LP_TOKEN_ADDRESS` farm + `SyndicateSupportBadge`), auto-wires when `DEPLOYER == TREASURY` (or initiates `transferOwnership` and generates `<network>-wire-treasury.sh`), and outputs zero-secret `contracts/deployments/<network>.json` + `.env`.
- **`contracts/audit/stage-anvil.sh`** — Stages the full suite on local Anvil directly against impersonated pure EOA `0x88dB13685836D44964Ce0595E75cA045CF931312` (zero `MockSafe`), writes `contracts/audit/anvil-deployment.json`.

### Tests Created & Updated
- `contracts/x12/test/Adversarial.t.sol` *(New — 7 tests, incl. 1,000 consecutive 2s USDC checkpoint griefing test)*
- `contracts/x14/test/Adversarial.t.sol` *(New — 8 tests, rewritten for plain single EOA treasury + `sweep()` checks)*
- `contracts/engage/test/Adversarial.t.sol` *(New — 4 tests, incl. Bronze/Silver/Gold tiers & malleable signature rejection)*
- `contracts/x14/test/SpendModule.t.sol` *(Updated — 9 tests covering EOA allowance pull, pre-funded ERC-20 budget, native ETH budget, `sweep()`, timelock, caps, veto, reentrant payee)*
- `contracts/x14/test/Consensus.t.sol` — Fixed `1e-9` float literal → `1e9`, `bob` maturity timing, 1-wei `Math.mulDiv` tolerance.
- `contracts/engage/test/RadicalPresence.t.sol` — Pre-computed `_sig(...)` before `vm.expectRevert(...)`.

### Backend, Frontend & Env Template
- **`src/server/treasuryConfig.ts`** — Checks `TREASURY_EOA_ADDRESS` first (keeping `SYNDICATE_TREASURY_WALLET`, `TREASURY_EVM_ADDRESS`, `TREASURY_SAFE_ADDRESS`, `TOKEN_TREASURY_ADDRESS` as fallbacks).
- **`src/server/web3/index.ts`**:
  - `GET /api/web3/radicals`: returns `treasuryControl: { address, mode: 'autonomous_eoa', explorerUrl, isMultisig: false }` and points `safe.appUrl` to block explorer address URL (no `app.safe.global` link).
  - Added `GET /api/web3/radicals/presence/config` (public non-secret status).
  - Added `POST /api/web3/radicals/presence/sign` (requires `requireAuthUser` + `OWNER_EMAILS` / `AUTONOMY_ALLOWED_EMAILS` / `PRESENCE_OPERATOR_EMAILS`, signs EIP-712 `Presence(address to,uint256 eventId,uint64 cell,uint40 deadline)`, rejects mismatched `chainId` with `400 chain_mismatch`, reads `PRESENCE_ATTESTOR_PRIVATE_KEY` from `process.env` only, returns `503` if unset).
- **`src/server/stakeholderTreasury.ts`** — Prioritizes `TREASURY_EOA_ADDRESS`, labels `Autonomous SpendModule`, links explorer URL when `!bestSafe.isSafeContract`.
- **`src/radicals/abi.ts`** — Replaced `safe()` with `treasury()` and added `sweep(address,address,uint256)` on `spendModuleAbi`.
- **`src/radicals/{Overview,Consensus,ValueSuite,Presence}.tsx`** & **`src/components/ProtocolGovernanceSpecModal.tsx`** — Replaced "Treasury Safe" / "Open Safe" / "multisig" labels with "Autonomous Treasury EOA" / "View Treasury".
- **`src/lib/supportBadgeAbi.ts`** — Synced with updated `SyndicateSupportBadge.json` (`49` ABI entries).
- **`.env.example`** — Added `TREASURY_EOA_ADDRESS=0x88dB13685836D44964Ce0595E75cA045CF931312` (commented legacy `TREASURY_SAFE_ADDRESS`), `PRESENCE_ATTESTOR_PRIVATE_KEY=`, `PRESENCE_OPERATOR_EMAILS=`.

### Documentation Moved & Updated
- **Deleted duplicates from `contracts/`:** `/contracts/README.md`, `/contracts/SECURITY.md`, `/contracts/audit/AUDIT_REPORT.md`.
- **Consolidated into `docs/radicals/`:** `README.md`, `CONTRACTS_README.md`, `SECURITY.md`, `FLYWHEEL_AND_TOKENOMICS.md`, `DEPLOYMENT_CHECKLIST.md`, `AUDIT_REPORT.md`, and this file (`SESSION_RECOVERY_AND_STATE.md`).
- **Aligned index/stakeholder docs:** `docs/blockchain_architecture_index.json`, `docs/stakeholders/03-tokenomics-and-multi-chain-treasury.md`, `docs/stakeholders/11-protocol-whitepapers.md` (historical archive under `docs/audit/Syndicate_Security_Audit_Package_2026-11-29/` left untouched).

---

## 4. Slither `0.11.6` Findings Reference (All Expected Design Choices)
Saved logs: `contracts/audit/slither-{x12,x14,engage}.txt`, `contracts/audit/slither-{x12,x14,engage}-postfix.txt`, `contracts/audit/slither-support-badge{,-postfix}.txt`, `contracts/audit/slither-x14-eoa.txt`.
- `SpendModule.execute()` (`arbitrary-send-erc20`, `arbitrary-send-eth`): `from` is **immutable `treasury`**; `payee`/`amount` come strictly from a passed, timelocked, capped, vetoable `Consensus` proposal under `nonReentrant` + effects-before-interactions.
- `Consensus.setExecutor` / `SpendModule.setGuardian` (`missing-zero-check`): `address(0)` intentionally disables them.
- `block.timestamp` alerts: intentional for timelocks, reward streaming windows, and per-second half-life conviction.
- `StakingRewards._claimAllBestEffort`: bounded loop (`MAX_REWARD_TOKENS = 8`), isolated try-call per token.
- `SyndicateSupportBadge.tokenURI`: `abi.encodePacked` concatenates base URL + decimal tokenId string (no hash collision risk).

---

## 5. Container Reset Recovery Commands (Run After Any Restart)

### A. Reinstall Foundry (`forge`, `anvil`, `cast`) & Slither (`solc 0.8.24`)
```bash
# Foundry
curl -L https://foundry.paradigm.xyz | bash
export PATH="$HOME/.foundry/bin:$PATH"
foundryup

# Slither + solc 0.8.24 (if re-running static analysis)
pip install slither-analyzer solc-select
solc-select install 0.8.24 && solc-select use 0.8.24
```

### B. Re-Run All 67 Foundry Tests
```bash
export PATH="$HOME/.foundry/bin:$PATH"
( cd contracts/x12 && forge test --summary )     # expects 26/26
( cd contracts/x14 && forge test --summary )     # expects 30/30
( cd contracts/engage && forge test --summary )  # expects 11/11
```

### C. Restart Local Anvil & Re-Stage Full Suite Against Pure EOA `0x88dB…1312`
*(Note: never use `pkill -f "anvil ..."` — use `pgrep -x anvil` so the shell never kills itself.)*
```bash
export PATH="$HOME/.foundry/bin:$PATH"
for p in $(pgrep -x anvil 2>/dev/null || true); do kill "$p" 2>/dev/null || true; done
sleep 1
rm -f /tmp/radicals-anvil-state.json /tmp/anvil.log
setsid anvil --host 127.0.0.1 --port 8545 --chain-id 31337 --accounts 10 --balance 10000 \
  --dump-state /tmp/radicals-anvil-state.json > /tmp/anvil.log 2>&1 < /dev/null &
sleep 1
bash contracts/audit/stage-anvil.sh
```

### D. Recompile `SyndicateSupportBadge.sol` (Only If Edited)
```bash
solc --optimize --optimize-runs 200 --evm-version cancun --combined-json abi,bin contracts/SyndicateSupportBadge.sol
# Sync ABI into src/lib/supportBadgeAbi.ts and artifact into contracts/artifacts/SyndicateSupportBadge.json
```

### E. Base Mainnet One-Script Deployment (`chainId: 8453`)
```bash
# 1. Safe dry-run (default — 0 txs sent, checks live Base RPC + EOA code):
bash contracts/deploy-base-mainnet.sh

# 2. Live broadcast + Basescan verification (4 distinct role addresses enforced):
DEPLOYER_PRIVATE_KEY=0x... \
GUARDIAN=0x... \
PRESENCE_ATTESTOR=0x... \
BADGE_VOUCHER_SIGNER=0x... \
ORGANIZER=0x... \
BASESCAN_API_KEY=... \
  bash contracts/deploy-base-mainnet.sh --broadcast --verify
```
*(Optional: set `LP_TOKEN_ADDRESS=0x...` to deploy a second `StakingRewards` LP farm in the same run; add `--network base-sepolia` for chain `84532`.)*

---

## 6. Last Verified Local Anvil Snapshot (`contracts/audit/anvil-deployment.json`)
- **Timestamp:** `2026-12-19T10:33:57Z` · **RPC:** `http://127.0.0.1:8545` · **Chain ID:** `31337` · **Custody:** `autonomous_eoa` (`isMultisig: false`)
- **Treasury EOA:** `0x88dB13685836D44964Ce0595E75cA045CF931312` (`code=0x`)
- **Verified E2E outcomes:** `RevenueRouter` USDC `$20k → $10k Vault / $10k Treasury EOA`; Alice yield `$9,999.999999`; `ISO12` supply `100,000,000 → 99,999,500` after burn; `Consensus.quorumBase()` = `310,000 ISO14` (excludes Treasury EOA); flash-stake reverted; pre-timelock blocked; `SpendModule` pulled `10,000 USDC` via EOA allowance & paid `1 ETH` from pre-funded budget; attacker `sweep()` blocked & Treasury `sweep()` reclaimed `1 ETH`; `RadicalPresence` EIP-712 Bronze claim ok & soulbound transfer blocked; `SyndicateSupportBadge` `500 bps` royalty to `0x88dB…1312`, two-step ownership handoff ok, voucher mint ok, unsafe contract rejected, EOA `safeTransferFrom` ok.

---

## 7. Required Server Env Vars After Base Mainnet Deploy
Paste public addresses from `contracts/deployments/base-mainnet.env` into Primary Backend (`syndicate-dispatch`):
- `TOKEN_CHAIN_ID=8453`
- `TREASURY_EOA_ADDRESS=0x88dB13685836D44964Ce0595E75cA045CF931312`
- `ISO12_ADDRESS`, `RADICAL_VAULT_ADDRESS`, `RADICAL_LP_VAULT_ADDRESS` *(optional)*, `RADICAL_ROUTER_ADDRESS`
- `ISO14_ADDRESS`, `RADICAL_CONSENSUS_ADDRESS`, `RADICAL_SPEND_MODULE_ADDRESS`
- `RADICAL_PRESENCE_ADDRESS`, `BADGE_CONTRACT_ADDRESS`, `BADGE_CHAIN_ID=8453`
- `SNDC8_MINT=3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`

Store these **only in secret manager** (never commit or paste into docs):
- `PRESENCE_ATTESTOR_PRIVATE_KEY` (must match `PRESENCE_ATTESTOR` address)
- `PRESENCE_OPERATOR_EMAILS` (comma-separated allowed signers)
- `BADGE_SIGNER_PRIVATE_KEY` (must match `BADGE_VOUCHER_SIGNER` address)

---

## 8. LIVE Base Mainnet Deployment & 8/8 Etherscan V2 Verification (`chainId: 8453`, `2026-12-19`)

**Manifest:** `contracts/deployments/base-mainnet.json` · **Env:** `contracts/deployments/base-mainnet.env` · **Wiring script:** `contracts/deployments/base-mainnet-wire-treasury.sh` · **Verifier:** `contracts/verify-etherscan-v2.mjs`  
**Custody:** Single autonomous EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`, `code=0x`)  
**Deployer / Hot Signer:** `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` (9 txs, total gas cost: **`0.00007868 ETH`**, remaining: **`0.00010285 ETH`**)  
**Assigned Non-Treasury Roles:**
- **Guardian (`SpendModule` emergency veto):** `0x2b446CcB4c758c01C7D04a16E43758551F629102`
- **Organizer (`RadicalPresence` event ops):** `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0`
- **Backend Hot Signer (`PRESENCE_ATTESTOR` & `BADGE_VOUCHER_SIGNER`):** `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` (backed by `EVM_SIGNER_PRIVATE_KEY`)
- **Solana Non-Treasury Ops:** `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm`

| Contract | Live Base Mainnet Address | Etherscan V2 Verification | Status / Owner |
|---|---|---|---|
| `Isotope12` (`ISO12`) | [`0x793De540a2559940BC702D3D43D7C82c80cb189E`](https://basescan.org/address/0x793De540a2559940BC702D3D43D7C82c80cb189E#code) | **Pass - Verified** | `100,000,000` minted to Treasury EOA (`0` in deployer) |
| `StakingRewards` (`Vault`) | [`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`](https://basescan.org/address/0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D#code) | **Pass - Verified** | Owner: Treasury EOA |
| `RevenueRouter` (`Router`) | [`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`](https://basescan.org/address/0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F#code) | **Pass - Verified** | Owner: Treasury EOA |
| `Isotope14` (`ISO14`) | [`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`](https://basescan.org/address/0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929#code) | **Pass - Verified** | `1,000,000` minted to Treasury EOA (`0` in deployer) |
| `Consensus` | [`0x7Ba82e759064D14156f8C86A273F2e109A64C481`](https://basescan.org/address/0x7Ba82e759064D14156f8C86A273F2e109A64C481#code) | **Pass - Verified** | Owner: Treasury EOA |
| `SpendModule` | [`0x06A67B91F7c0df9AfBD023773947886C2EB68062`](https://basescan.org/address/0x06A67B91F7c0df9AfBD023773947886C2EB68062#code) | **Pass - Verified** | Treasury: `0x88dB…1312` (immutable), Delay: `48h`, Guardian: `0x2b44…9102` (live), Caps & 50k USDC allowance active |
| `RadicalPresence` | [`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`](https://basescan.org/address/0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e#code) | **Pass - Verified** | Owner: Treasury EOA · Attestor `0x21B2…15fF` & Organizer `0xDD3D…bCC0` active |
| `SyndicateSupportBadge` | [`0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27`](https://basescan.org/address/0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27#code) | **Pass - Verified** | Owner: Treasury EOA (`acceptOwnership()` confirmed in block `72490196`) |

**GCP Secret Manager (`syndicate-b`, 15 Managed Secrets · 12 Mounted on `syndicate-dispatch`):**
- Mounted on `syndicate-dispatch`: `INFURA_API_KEY`, `EVM_SIGNER_PRIVATE_KEY` *(isolated hot attestor `0x21B2…15fF` only — NEVER Treasury)*, `GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `DISCORD_BOT_TOKEN`, `DISCORD_CLIENT_SECRET`, `GITHUB_TOKEN`, `BINANCE_API_KEY`, `BINANCE_API_SECRET`, `OPENROUTER_API_KEY`, `RESEND_API_KEY` (plus `syndicate-infura-api-key-secret`, `syndicate-sol-signer-private-key`, `syndicate-basescan-api-key` for verification/ops).

**RPC Failover (`src/server/rpcConfig.ts`):**
- Server-side Infura primary (with HTTP Basic Auth header) + 3–6 total providers per chain on Base (`8453`), Base Sepolia (`84532`), Ethereum (`1`), Arbitrum (`42161`), Optimism (`10`), Polygon (`137`), BNB Chain (`56`), and Solana (`mainnet-beta`).
- Client-side `fallback([...])` public-only pools in `src/lib/wagmiConfig.ts`, `src/lib/walletWatch.ts`, and `src/components/WalletView.tsx`.

**Frontend, Token Assets & Naming Unification:**
- Deployed token names (`ISO12` and `ISO14`) unified consistently across Radicals tabs, Landing, Governance, Stakeholder Portal, Discord embeds, API payloads, and docs.
- Added `src/radicals/FlywheelAnalyticsChart.tsx` at the top of the Radicals page showing `$SNDC8`, `ISO12`, `ISO14`, and `$RAD` together using the portfolio 72-sample cubic-out 440ms SVG path-morphing animation system.
- Generated Basescan-spec 32×32 PNG (`public/assets/tokens/iso12-32.png`, `iso14-32.png`) and 256×256 PNG (`iso12.png`, `iso14.png`) logos wired into EIP-747 `wallet_watchAsset` buttons.
- Embedded verified Base Mainnet defaults in `src/lib/radicalsDeployments.ts` with direct `#code` Basescan links.

**12/12 Base Mainnet Treasury Activation & Live V3 AMM 1-Sided LP Confirmed (`2026-12-19`):**
- **12/12 Flywheel Wiring:** Executed by Treasury EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`) across blocks `72490124`–`72490196` (`0.00000359 ETH` total gas; all 12 hashes logged in `contracts/deployments/base-mainnet.json` and `/address.book`).
- **Live V3 AMM Base `WETH / ISO12` 1.00% Pool:** Pool `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` created & initialized in block `72515030` (`initTick = +156600`, `1 WETH ≈ 6,320,236 ISO12`); Treasury 1-sided LP NFT **`#6990602`** (`15,000,000 ISO12` + `0 WETH`, range `[-887200, +156400]`) minted in block `72515036`. Verified live quotes via V3 AMM `QuoterV2` (`0.01 WETH -> 61,078.63 ISO12`, `0.10 WETH -> 589,193.99 ISO12`, `1.00 WETH -> 4,353,061.35 ISO12`).
- **Remaining Treasury Balances:** `85,000,000 ISO12`, `1,000,000 ISO14`, `0.00048309 ETH`, LP NFT `#6990602`.
- **Optional Next Action:** Submit `basescan.org/tokenupdate` using `contracts/sign-basescan-ownership.mjs` and the hosted 32×32 PNGs.

