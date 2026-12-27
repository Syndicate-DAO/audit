# 01 · SYNDROME Overview & Ecosystem Identity

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **SYNDICATE Ecosystem:** `v4.9.1` (`/VERSION`)  
> **Live dApp:** [`https://syndrome.artifactvirtual.com`](https://syndrome.artifactvirtual.com) · **Parent Ecosystem:** [`SYNDICATE`](https://syndicate.artifactvirtual.com)

---

## 1. Mission & Identity

**SYNDROME** is an air-gapped, non-custodial **6-Chain DeFi Operating System** designed to operate with zero dependence on centralized authentication servers or proprietary databases. Whether accessed through `https://syndrome.artifactvirtual.com` (Cloudflare Edge + live IPFS DNSLink) or pinned directly from an immutable IPFS gateway hash, SYNDROME lets operators swap, provide liquidity, stake for real USDC yield, vote with Carbon-14 conviction weight, deploy multi-chain tokens, verify on-chain `$RAD SBT` identity, and run local WebGPU AI directly from their own wallet.

### Brand & Naming Clarity (SYNDICATE vs SYNDROME vs Radicals)

| Name | Version Track | Exact Role |
| :--- | :--- | :--- |
| **SYNDICATE** | `/VERSION` (`v4.7.4`) | The **parent protocol, institutional geopolitical/quantitative terminal, and autonomous execution platform** (`syndicate.artifactvirtual.com`). SYNDICATE was **never** rebranded. |
| **SYNDROME** | `/syndrome/VERSION` (`v2.4.4`) | This **standalone, air-gapped 6-Chain DeFi OS dApp** (`syndrome.artifactvirtual.com`), hosted on **IPFS + Cloudflare Edge Worker** with an isolated Cloud Run API (`syndicate-radicals`). |
| **Radicals** | Base Mainnet (`8453`) & Solana | The **five-asset token & smart-contract family** (`ISO12`, `ISO14`, `$RAD SBT`, `$SNDC8`, `SYNBADGE`) orchestrated by SYNDROME. |

---

## 2. Supported Execution Networks (6 Chains)

| Network | Chain ID / Cluster | Primary SYNDROME Capabilities |
| :--- | :--- | :--- |
| **Base Mainnet** *(Primary EVM)* | `eip155:8453` | All 8/8 verified Radicals contracts (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `$RAD SBT`, `SYNBADGE`), V3 AMM `WETH/ISO12` 1% Pool (`LP #6990602`), ERC-3156 Flash Vault, SwapRouter02 & Token Studio |
| **Solana Mainnet** *(Primary SVM)* | `solana:mainnet-beta` | `$SNDC8` SPL token live OHLCV, Jupiter swap quotes & transaction building, Solana DLMM pool discovery, Solana Pay QR/URI checkout & SPL balance inspection |
| **Arbitrum One** | `eip155:42161` | Multi-chain swap & bridge routing, V3 pool discovery, Token Studio deployments & portfolio indexing |
| **Optimism** | `eip155:10` | Multi-chain swap & bridge routing, V3 pool discovery & Token Studio deployments |
| **Polygon PoS** | `eip155:137` | Multi-chain swap & bridge routing, V3 pool discovery & Token Studio deployments |
| **BNB Smart Chain** | `eip155:56` | Multi-chain swap & bridge routing, V3 pool discovery & Token Studio deployments |

---

## 3. The Five Orthogonal Radicals Assets

1. **`ISO12` (Base Mainnet ERC-20 — `0x793De540a2559940BC702D3D43D7C82c80cb189E`):** Fixed `100,000,000` supply, zero inflation. Stakers earn **50% of protocol USDC revenue** via `StakingRewards`; protocol `ISO12` inflows are **50% permanently burned** via `RevenueRouter`.
2. **`ISO14` (Base Mainnet ERC-20 — `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929`):** Fixed `1,000,000` non-market governance asset. Holding age compounds voting weight ($T_{1/2} = 90\text{ days} \rightarrow 1.0\times \text{ to } 4.0\times$) inside `Consensus` (`0x7Ba8…C481`) and resets proportionally on transfer, defeating flash-loan governance attacks.
3. **`$RAD SBT` (Base Mainnet ERC-721 Soulbound — `RadicalPresence`):** Non-transferable identity and reputation token minted via EIP-712 attestations. Unlocks **Cyanide Local WebGPU AI** and **Agentic MCP** keys.
4. **`$SNDC8` (Solana SPL — `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx`):** High-velocity Solana community asset routing discovery and liquidity fees into the multi-chain Treasury.
5. **`SYNBADGE` (Base Mainnet ERC-721 + EIP-2981 — `SyndicateSupportBadge`):** 4-tier patronage badges streaming 5% secondary royalties directly to the Treasury.

---

## 4. Non-Custodial & Safe-Signing Guarantees

- **100% Client Wallet Signing:** SYNDROME never holds user private keys, mnemonics, or custodial balances. Every action is signed directly by MetaMask, Rabby, Coinbase Wallet, Phantom, Solflare, or WalletConnect v2.
- **Mandatory `simulateContract()` Preflight:** Every on-chain EVM write hook simulates the call against the active RPC before prompting the user's wallet and waits for `waitForTransactionReceipt()`, preventing blind reverts and wasted gas.
- **Direct RPC Fallback:** Even if the optional `syndicate-radicals` API is unreachable, `syndrome/protocol/directRpcReads.ts` reads core protocol state directly from user-configurable public or custom RPC endpoints inside `DecentralizedSettingsModal`.

---

## Quick Navigation
- Next: [02 · Architecture & Air-Gap (`ARCHITECTURE.md`)](./ARCHITECTURE.md)
- Jump to Parent Ecosystem: [SYNDICATE Technical Docs](https://syndicate.artifactvirtual.com/docs/) · [Stakeholder Data Room](https://syndicate.artifactvirtual.com/docs/stakeholders/) · [Canonical Address Book](https://syndicate.artifactvirtual.com/address.book)
