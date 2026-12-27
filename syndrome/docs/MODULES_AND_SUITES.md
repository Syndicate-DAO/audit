# 03 · Modules & 19-Suite UI Guide

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **Source:** [`syndrome/ui/`](../ui/README.md) & [`syndrome/ui/hud/`](../ui/hud/README.md)

SYNDROME organizes its 6-chain DeFi experience into focused, non-custodial suites mounted inside `RadicalsApp.tsx` and framed by the `TacticalHud` navigation shell.

---

## 1. Core Execution & Protocol Suites

| Suite Component | Navigation Area | Primary Capabilities |
| :--- | :--- | :--- |
| **`Overview.tsx`** | Home / Pulse | Live 5-asset Radicals dashboard (`ISO12`, `ISO14`, `$RAD SBT`, `$SNDC8`, `SYNBADGE`), TVL/pool metrics, quick actions, and live flywheel pulse |
| **`Iso12MarketChart.tsx`** | Market Chart | Live interactive OHLCV candlestick & liquidity chart for `ISO12` (Base V3) and `$SNDC8` (Solana DLMM) backed by `radicalsMarketFeed.ts` |
| **`SwapAggregatorSuite.tsx`** | Swap & Bridge | Universal 6-chain swap & cross-chain bridge quoting (`POST /api/radicals/v2/aggregator/quote`), Base `SwapRouter02` direct `ISO12` execution (`useIso12V3Swap`), and Solana Jupiter swaps |
| **`PoolsRewardsSuite.tsx`** | Pools & Yield | Base Mainnet V3 AMM concentrated liquidity mint/increase/collect (`useIso12V3Liquidity`), `ISO12` real USDC staking (`useIso12Vault`), V3 pool discovery, and Solana DLMM pool browser |
| **`FlashFlywheelSuite.tsx`** | Flash & Flywheel | ERC-3156 `RadicalsFlashVault` (9 bps) live state & dry-run simulation (`POST /api/radicals/v2/flash/simulate`) + real-time `RevenueRouter` fee-split and burn attribution |
| **`TokenStudioSuite.tsx`** | Token Studio | Deterministic multi-chain ERC-20 / permit / burnable deployment estimator (`POST /api/radicals/v2/studio/estimate`) and on-chain deployment wizard with `simulateContract()` verification |
| **`BuyCryptoSuite.tsx`** | Buy / On-Ramp | Non-custodial multi-rail crypto checkout (`syndrome/protocol/buyEngine.ts`): **EIP-681** EVM wallet URIs/QR, **Solana Pay** URIs/QR, WalletConnect Pay, and **Onramper** fiat on-ramp (0.03% protocol fee routing) |
| **`Consensus.tsx`** | Governance (`ISO14`) | Carbon-14 conviction voting (`useIso14Consensus`): inspect live conviction multiplier ($1.0\times \to 4.0\times$), create/vote on proposals, and monitor `SpendModule` 48h timelock queues |
| **`Presence.tsx`** | Identity (`$RAD SBT`) | Event-gated Soulbound presence badge verification & EIP-712 voucher claiming (`useRadiationPresence` + `POST /api/radicals/v1/presence/sign`) |
| **`TreasurySuite.tsx`** | Treasury | Read-only verification of the 4-chain Autonomous Treasury (EVM/BNB, Solana, BTC SegWit, BTC Taproot), LP NFT `#6990602`, and role separation |
| **`ValueSuite.tsx`** | Value & Flywheel | Interactive breakdown of the 6-stage real-yield flywheel, commercial revenue inflows, `RevenueRouter` splits, and burn telemetry |
| **`PortfolioConsole.tsx`** | Portfolio | Unified cross-chain wallet balance & sparkline console (`useCrossChainIdentity` + `/api/radicals/v1/portfolio/sparklines`) across EVM + Solana |
| **`AgenticMcpSuite.tsx`** | Agentic MCP | Self-service `$RAD SBT` wallet challenge/verify flow to issue, inspect, and revoke scoped `syn_rad_mcp_*` agent keys and copy ready-to-use MCP client configs |

---

## 2. Shell, HUD, Motion & Settings Primitives

- **`RadicalsApp.tsx`:** Root SYNDROME application shell coordinating route tabs, wallet providers (`RadicalsWalletProvider`), Cyanide floating orb, and settings drawer.
- **`ui/hud/TacticalHud.tsx`, `LiveIcons.tsx`, `RadGlassPass.tsx`:** High-contrast tactical navigation header, network status indicators, quick ecosystem links (including `/docs/`), and glass pass overlays.
- **`DecentralizedSettingsModal.tsx`:** Allows operators to override RPC endpoints per chain, select IPFS gateways, inspect active CID / version (`SYNDROME v2.4.4`), and clear local caches.
- **`RadicalsIntroOverlay.tsx`, `RadicalsMotionAtoms.tsx`, `motion.ts`, `shared.tsx`:** Reusable motion atoms, accessible intro overlay, formatting helpers, and shared UI cards.

---

## Quick Navigation
- Previous: [02 · Architecture (`ARCHITECTURE.md`)](./ARCHITECTURE.md)
- Next: [04 · Cyanide Local WebGPU AI (`CYANIDE_LOCAL_AI.md`)](./CYANIDE_LOCAL_AI.md)
