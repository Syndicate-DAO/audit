# SYNDROME
> DeFi OS

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) <br> **Parent Ecosystem:** SYNDICATE Protocol (`v4.8.1`)  <br>
> **Primary dApp (Cloud Run `asia-east1`):** [`https://syndrome.artifactvirtual.com`](https://syndrome.artifactvirtual.com) <br>  
> **IPFS Edge Mirror (Cloudflare Worker):** [`https://syndrome-ipfs.artifactvirtual.com`](https://syndrome-ipfs.artifactvirtual.com) (`_dnslink.syndrome.artifactvirtual.com` · `v2.4.7`) <br>  
> **Standalone Docs Portal:** [`https://syndrome.artifactvirtual.com/docs/`](https://syndrome.artifactvirtual.com/docs/) (`./docs/index.html`)  <br>




---

## Ecosystem Quick Links

| Destination | Purpose | Link |
| :--- | :--- | :--- |
| **SYNDROME Standalone Docs (`v2.4.8`)** | Complete dApp architecture, 19-suite UI, Cyanide WebGPU AI, API/MCP & IPFS guide | [`./docs/README.md`](./docs/README.md) · [`/docs/`](https://syndrome.artifactvirtual.com/docs/) |
| **SYNDROME Protocol Concept Note** | Five-asset cryptoeconomic design (`ISO12`, `ISO14`, `$RAD SBT`, `$SNDC8`, `SYNBADGE`) | [`./concept_note.md`](./concept_note.md) |
| **SYNDICATE Technical Docs (`v4.8.1`)** | Parent institutional terminal, autonomous trading, MCP & backend docs | [`https://syndicate.artifactvirtual.com/docs/`](https://syndicate.artifactvirtual.com/docs/) |
| **SYNDICATE Stakeholder Data Room** | Governance, tokenomics, financials, security posture & institutional due diligence | [`https://syndicate.artifactvirtual.com/docs/stakeholders/`](https://syndicate.artifactvirtual.com/docs/stakeholders/) |
| **Canonical Address Book** | Verified multi-chain treasury addresses, 8/8 Base Mainnet contracts & LP NFT `#6990602` | [`https://syndicate.artifactvirtual.com/address.book`](https://syndicate.artifactvirtual.com/address.book) |

---

## 1. What SYNDROME Is (And How It Fits in SYNDICATE)

**SYNDROME** is the standalone, air-gapped, non-custodial **6-Chain DeFi Operating System** for the **Radicals** token suite within the **SYNDICATE** ecosystem:

- **SYNDICATE (`v4.8.1`)** is the parent protocol, institutional geopolitical/quantitative terminal, and autonomous execution platform (SYNDICATE was never rebranded).
- **SYNDROME (`v2.4.8`)** is this independent DeFi OS dApp (`syndrome.artifactvirtual.com` on Cloud Run `asia-east1`, mirrored in `us-central1` via `syndicate-radicals-us` and globally on IPFS via `syndrome-ipfs.artifactvirtual.com`), architected with zero imports from the SYNDICATE app (`src/`).
- **Radicals** is the name of the ecosystem's five-asset token suite (`ISO12`, `ISO14`, `$RAD SBT`, `$SNDC8`, `SYNBADGE`) that SYNDROME orchestrates on-chain.

---

## 2. Core Capabilities

1. **Five-Asset Radicals Protocol Engine:**
   - **`ISO12`** (Base ERC-20): Fixed 100M supply, real USDC staking yield via `StakingRewards` + `RevenueRouter`, 50% burn on protocol `ISO12` inflows, and live Base V3 AMM `WETH/ISO12` 1% Pool (`0xB008…A68C`, LP NFT `#6990602`).
   - **`ISO14`** (Base ERC-20): Non-market Carbon-14 conviction governance (`Consensus` + `SpendModule` 48h timelock & Guardian veto).
   - **`$RAD SBT`** (Base ERC-721 Soulbound): EIP-712 event-gated presence badge (`RadicalPresence`) unlocking local Cyanide AI and Agentic MCP keys.
   - **`$SNDC8`** (Solana SPL): Live Solana DLMM / Jupiter execution and real-time OHLCV.
   - **`SYNBADGE`** (Base ERC-721 + EIP-2981): Tiered patronage badges with 5% royalties streaming to Treasury.
2. **6-Chain Execution Suites (Base, Solana, Arbitrum, Optimism, Polygon, BNB):**
   - **Swap & Bridge Aggregator** (`SwapAggregatorSuite`), **Concentrated V3 & Solana DLMM Pools** (`PoolsRewardsSuite`), **ERC-3156 Flash Vault & Flywheel** (`FlashFlywheelSuite`), **Multi-Chain Token Studio** (`TokenStudioSuite`), **Buy Crypto / EIP-681 / Solana Pay / Onramper** (`BuyCryptoSuite`), **Multi-Chain Treasury** (`TreasurySuite`), **Portfolio Console** (`PortfolioConsole`), and **Live ISO12 / $SNDC8 OHLCV Charting** (`Iso12MarketChart`).
3. **Cyanide Local WebGPU / WebLLM AI (`syndrome/cyanide/`):**
   - Runs 100% locally in-browser via WebGPU Web Worker (`webGpuWorker.ts` + `webGpuEngine.ts`) with deterministic intent routing (`localRouter.ts`), interactive 3D orb (`orb/SyndromeOrb.tsx`), and on-chain `$RAD SBT` possession gating (`sbtGateCore.ts`).
4. **Dual-Key Agentic MCP Server (`syndrome/server/syndromeMcp.ts`):**
   - Exposes Streamable HTTP (`/api/mcp`) and SSE (`/api/mcp/sse`) endpoints authenticated via wallet EIP-191 signature + on-chain `$RAD SBT` verification + scoped API tokens.
5. **Decentralized IPFS + Cloudflare Edge Delivery (`syndrome/edge-worker/`):**
   - Built with relative base paths (`base: './'`), pinned to Pinata IPFS (`FRA1`+`NYC1`) and served live via `ipfs.filebase.io` (`syndrome-ipfs-release.json`), resolved via `_dnslink.syndrome.artifactvirtual.com`, and fronted on `syndrome-ipfs.artifactvirtual.com` by `syndrome-ipfs-edge`.

---

## 3. Directory Map (Every Folder Has a Local README)

| Directory / File | Role | Local Guide |
| :--- | :--- | :--- |
| `VERSION` & `version.ts` | Independent SYNDROME SemVer authority (`2.4.8`) synced via `scripts/sync-version.mjs` | [`./docs/CHANGELOG.md`](./docs/CHANGELOG.md) |
| `docs/` | Standalone SYNDROME documentation suite + interactive `/docs/` portal | [`./docs/README.md`](./docs/README.md) |
| `ui/` | 19 React UI suites, tactical HUD, motion primitives & market charts | [`./ui/README.md`](./ui/README.md) |
| `ui/hud/` | Tactical HUD shell, live telemetry icons & glass pass components | [`./ui/hud/README.md`](./ui/hud/README.md) |
| `protocol/` | Contract ABIs, chain constants, V3 math, buy/pay builders & direct RPC readers | [`./protocol/README.md`](./protocol/README.md) |
| `hooks/` | Wagmi/Viem + Solana hooks with mandatory `simulateContract()` preflight | [`./hooks/README.md`](./hooks/README.md) |
| `cyanide/` | Local WebGPU/WebLLM AI engine, `$RAD SBT` gate & deterministic OS actions | [`./cyanide/README.md`](./cyanide/README.md) |
| `cyanide/orb/` | 3D reactive Cyanide orb renderer & AI state context | [`./cyanide/orb/README.md`](./cyanide/orb/README.md) |
| `server/` | Standalone Express API routes (`/api/radicals/v1/*`, v2, `/api/mcp`) | [`./server/README.md`](./server/README.md) |
| `edge-worker/` | Cloudflare Worker (`worker.ts` + `wrangler.toml`) for live DNSLink IPFS + API proxy | [`./edge-worker/README.md`](./edge-worker/README.md) |
| `theme/` | Zero-coupling centralized CSS tokens & animations (imported only in `main.tsx`) | [`./theme/README.md`](./theme/README.md) |
| `assets/` | Static visual media bundled into `dist-radicals/` | [`./assets/README.md`](./assets/README.md) |
| `tests/` | Air-gap boundary assertions, v1/v2 API E2E, Cyanide & MCP tests | [`./tests/README.md`](./tests/README.md) |
| `server.ts` & `vite.config.ts` | Standalone Express host (`/docs/` + `/api/*` + SPA) & IPFS-compatible Vite build | [`./docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) |

---

## 4. Quickstart & Release Commands

Run from the repository root:

```bash
# Run SYNDROME locally (Vite HMR + standalone API server + /docs/ portal)
npm run dev:radicals

# Build standalone production bundle into dist-radicals/ (includes dist-radicals/docs/)
npm run build:radicals

# Run SYNDROME boundary, API, Cyanide & MCP test suites
npx tsx --test syndrome/tests/*.test.ts

# Sync SYNDROME (/syndrome/VERSION) & SYNDICATE (/VERSION) stamps
npm run version:sync

# Pin dist-radicals/ to IPFS (Pinata), update syndrome-ipfs-release.json & Cloudflare DNSLink
npm run release:syndrome:ipfs
```

---

## 5. Independent Versioning Policy

SYNDROME tracks its own SemVer lifecycle inside **`/syndrome/VERSION`** (currently **`2.4.4`**), independent of SYNDICATE's root **`/VERSION`** (**`4.7.4`**). Automated release workflows (`.github/workflows/changelog-discord.yml` and `.github/workflows/syndrome-ipfs-release.yml`) detect changes under `syndrome/` and cut tagged `syndrome-vX.Y.Z` releases without forcing unnecessary SYNDICATE core bumps. See [`./docs/CHANGELOG.md`](./docs/CHANGELOG.md) for the full `v2.0.0` → `v2.4.4` release history.
