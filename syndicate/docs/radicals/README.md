# Syndicate Radicals Protocol Documentation

> **Release Version:** v2026.12 (`v4.9.1`) · **SYNDROME Version:** `v2.5.0`  
> **Quick Links:** [SYNDICATE Docs](/docs/) · [Stakeholder Data Room](/docs/stakeholders/) · [SYNDROME DeFi OS Docs](https://syndrome.artifactvirtual.com/docs/) · [Canonical Address Book](/address.book)

All on-chain smart-contract and tokenomics documentation for the **Radicals** token ecosystem (`$SNDC8`, **`ISO12`** Value Token, **`ISO14`** Conviction Governance Token, **`$RAD`** `RadicalPresence` SBT Attestations, and `SyndicateSupportBadge`) is consolidated here.

> **Ecosystem Naming Clarification:** **SYNDICATE** (`https://syndicate.artifactvirtual.com`) is the parent protocol and institutional macro/execution platform. **Radicals** refers specifically to the protocol tokens and smart contracts documented here. **SYNDROME** (`https://syndrome.artifactvirtual.com`, independently versioned at `v2.4.8`) is the standalone, air-gapped 6-Chain DeFi OS dApp built to operate the Radicals ecosystem across Cloud Run (`asia-east1` + `us-central1` mirror) and IPFS/DNSLink via Cloudflare Worker (`https://syndrome-ipfs.artifactvirtual.com`).

The entire Base Mainnet contract suite is **live and 8/8 verified via Etherscan API V2 on Base Mainnet (`chainId: 8453`)** under a **single autonomous EOA treasury (`0x88dB13685836D44964Ce0595E75cA045CF931312`)** — zero Gnosis Safe multisig is required.

## Live Verified Base Mainnet Contracts (`chainId: 8453`)

| Contract | Symbol / Role | Verified Address (Etherscan V2) |
|---|---|---|
| `Isotope12` | **`ISO12`** · Value Token (`100,000,000` fixed) | [`0x793De540a2559940BC702D3D43D7C82c80cb189E`](https://basescan.org/address/0x793De540a2559940BC702D3D43D7C82c80cb189E#code) |
| `StakingRewards` | `ISO12` Revenue Vault (`1e36` precision) | [`0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D`](https://basescan.org/address/0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D#code) |
| `RevenueRouter` | 3-Way Protocol Revenue Splitter | [`0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`](https://basescan.org/address/0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F#code) |
| `Isotope14` | **`ISO14`** · Governance Token (`1,000,000` fixed) | [`0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`](https://basescan.org/address/0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929#code) |
| `Consensus` | Carbon-14 Half-Life Conviction Engine | [`0x7Ba82e759064D14156f8C86A273F2e109A64C481`](https://basescan.org/address/0x7Ba82e759064D14156f8C86A273F2e109A64C481#code) |
| `SpendModule` | Autonomous EOA Spend Guard (`48h` timelock) | [`0x06A67B91F7c0df9AfBD023773947886C2EB68062`](https://basescan.org/address/0x06A67B91F7c0df9AfBD023773947886C2EB68062#code) |
| `RadicalPresence` | **`$RAD` SBT** · Soulbound Attendance (ERC-721) | [`0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e`](https://basescan.org/address/0x4af34f75Bc1f2bbFAD91AAAB3a56d46bd705811e#code) |
| `SyndicateSupportBadge` | `SYNBADGE` · Membership ERC-721 + EIP-2981 (5%) | [`0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27`](https://basescan.org/address/0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27#code) |

## Live V3 AMM Liquidity (`ISO12 / WETH` · Base Mainnet)

- **Pool (`1.00%` Fee Tier, Tick Spacing `200`):** [`0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C`](https://basescan.org/address/0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C) *(created & initialized block `72515030`)*
- **Treasury Concentrated LP NFT:** NonfungiblePositionManager (`0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1`) **Token ID `#6990602`** *(minted block `72515036`; live `ownerOf = Treasury`)*
- **Live Position (Verified Base Block `74553255`):** Seeded with **`15,000,000 ISO12` (`15%`)**, now active two-sided WETH/ISO12 (`tick=156351`, `liquidity=6026681056698766047288`); **`85,000,000 ISO12`** & **`1,000,000 ISO14`** remain liquid in Treasury.
- **Canonical Address Registry:** [`/address.book`](../../address.book) *(23/23 EIP-55 checksummed EVM addresses + Solana & BTC reserves + 15/15 confirmed tx hashes + all live cloud/edge URLs)*

## Assigned Role Separation

| Role | Address | Scope |
|---|---|---|
| **Master Owner / Treasury EOA** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | Owns `85M liquid ISO12`, `1M ISO14`, LP NFT `#6990602`, and contract ownership |
| **Guardian (`SpendModule` Veto)** | `0x2b446CcB4c758c01C7D04a16E43758551F629102` | Live `SpendModule.guardian()`, emergency veto-only (EIP-7702 delegated 23B smart EOA) |
| **Organizer (`RadicalPresence`)** | `0xDD3D35605a5B1468EB559e82dCa68B38253dbCC0` | Live `isOrganizer()=true` (`isAttestor=false`); Binance Agentic Wallet MPC EVM |
| **Backend Hot Signer / Signed Attestor** | `0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` | Live `isAttestor()=true` & `SupportBadge.voucherSigner()` (EIP-712 only, zero treasury access) |
| **Solana Non-Treasury Ops** | `7LWwvii2Axx8u1iLdJVxxwsVDBhCmr1eDi12W99ziNzm` | Operational Solana fee/liquidity/bot signer |

## Document Index

| Document | Purpose |
|---|---|
| [`../whitepapers/01-individual-token-whitepapers.md`](../whitepapers/01-individual-token-whitepapers.md) | **Full Whitepaper I:** Individual Token Whitepapers (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`). |
| [`../whitepapers/02-protocol-flywheel-whitepaper.md`](../whitepapers/02-protocol-flywheel-whitepaper.md) | **Full Whitepaper II:** Protocol Flywheel & Live V3 AMM Single-Sided Liquidity Architecture. |
| [`../whitepapers/03-treasury-system-whitepaper.md`](../whitepapers/03-treasury-system-whitepaper.md) | **Full Whitepaper III:** Autonomous Multi-Chain Treasury System, `SpendModule` Guardrails & Zero-Custody Cloud Architecture. |
| [`FLYWHEEL_AND_TOKENOMICS.md`](./FLYWHEEL_AND_TOKENOMICS.md) | Self-sufficient 2-token flywheel architecture (`ISO12` value + `ISO14` governance), `$SNDC8` reach layer, and `$RAD` community attestations/rewards under autonomous EOA custody. |
| [`CONTRACTS_README.md`](./CONTRACTS_README.md) | Package map (`contracts/x12/`, `contracts/x14/`, `contracts/engage/`, `SyndicateSupportBadge`), dependencies, build/test commands, and Etherscan V2 verification status. |
| [`SECURITY.md`](./SECURITY.md) | Threat model (including single-EOA/keyless custody and EIP-7702 delegated EOAs), contract-by-contract safeguards, known design limits, and mainnet hardening checklist. |
| [`AUDIT_REPORT.md`](./AUDIT_REPORT.md) | Full audit summary: Foundry `1.1.0` / `solc 0.8.24`, Slither `0.11.6`, adversarial test suites (**67/67** passing), EOA-native `SpendModule` conversion, and live Base Mainnet + Etherscan V2 verification. |
| [`DEPLOYMENT_CHECKLIST.md`](./DEPLOYMENT_CHECKLIST.md) | Base Mainnet deployment, `12/12` Treasury activation, live V3 AMM LP launch (`#6990602`), and role isolation verification. |
| [`SESSION_RECOVERY_AND_STATE.md`](./SESSION_RECOVERY_AND_STATE.md) | Complete container-reset recovery doc: verified Base Mainnet addresses, Etherscan V2 verification logs, 15-secret GCP Secret Manager inventory, RPC failover matrix, and live LP state. |

## Related Code & Tooling (Not Moved)
- Canonical registry: [`/address.book`](../../address.book)
- Smart contracts: `contracts/x12/` (`ISO12`), `contracts/x14/` (`ISO14`), `contracts/engage/` (`$RAD`), `contracts/SyndicateSupportBadge.sol`
- Turnkey deploy & verification scripts: `contracts/deploy-base-mainnet.sh`, `contracts/verify-etherscan-v2.mjs`, `contracts/deployments/base-mainnet.json`, `contracts/deployments/base-mainnet-wire-treasury.sh`
- Compiled artifact: `contracts/artifacts/SyndicateSupportBadge.json` (synced with `src/lib/supportBadgeAbi.ts`)
- Token icons: `public/assets/tokens/iso12-32.png`, `iso14-32.png` (32×32 BaseScan) & `iso12.png`, `iso14.png` (256×256 EIP-747 `wallet_watchAsset`)
- Standalone SYNDROME DeFi OS dApp: `syndrome/` ([`syndrome/README.md`](../../syndrome/README.md) · [`syndrome/docs/`](../../syndrome/docs/README.md) · [`https://syndrome.artifactvirtual.com/docs/`](https://syndrome.artifactvirtual.com/docs/))
- SYNDROME IPFS & Edge Worker: `syndrome/edge-worker/`, `syndrome-ipfs-release.json`, `scripts/publish-syndrome-ipfs.mjs`, `scripts/sync-cloudflare-dnslink.mjs`
- Backend APIs & RPC failover: `syndrome/server/*` (air-gapped `/api/radicals/v1/*` + `/api/mcp`) and `src/server/rpcConfig.ts`, `src/server/supportBadges.ts`
