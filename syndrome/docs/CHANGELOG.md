# 07 · SYNDROME Changelog (`v2.x`)

> **Current SYNDROME Release:** `v2.4.8` (`/syndrome/VERSION`)  
> **Parent Ecosystem Release:** SYNDICATE `v4.8.1` (`/VERSION`)  
> **Versioning Policy:** SYNDROME maintains an independent SemVer track (`syndrome-vX.Y.Z`), separate from SYNDICATE core (`vX.Y.Z`).

---

## `[Unreleased]` — `2026-12-24` · IPFS Edge Worker Live, DNSLink, US Mirror & Hardening
- **Live IPFS Edge Worker (`syndrome-ipfs-edge`):** Deployed on **`https://syndrome-ipfs.artifactvirtual.com`** (1st-level subdomain for free Cloudflare Universal SSL) while keeping **`https://syndrome.artifactvirtual.com`** untouched on Cloud Run `asia-east1`.
- **DNSLink Record & Pinata/Filebase Health:** Created `_dnslink.syndrome.artifactvirtual.com` TXT pointing to `v2.4.7` (`bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`); verified 5/5 healthy pinned releases on Pinata (`FRA1`+`NYC1`) and live serving via `ipfs.filebase.io` (`HTTP 200`).
- **Worker Hardening & Stale CID Fix:** Updated hardcoded `DEFAULT_FALLBACK_CID` in `syndrome/edge-worker/worker.ts` from stale `bafybeif7dq...` to `bafybeif7sn...`, prioritized `gateway.pinata.cloud`, and added `checkBlockedPath()` returning `403`/`400` for dotfile/traversal probes.
- **US Scale-to-Zero Mirror:** Deployed `syndicate-radicals-us` (`us-central1`, `https://syndicate-radicals-us-91872922075.us-central1.run.app`), wired behind `syndicate.artifactvirtual.com/radicals-api/*`.
- **Docs Updated:** Synchronized `syndrome/docs/DEPLOYMENT_AND_IPFS.md`, `syndrome/README.md`, `syndrome/edge-worker/README.md`, and `/address.book` against live on-chain Base block `74553255`.

## [2.5.0] - 2026-12-24

### Added
- **Syndrome-docs**: Auto-updating native-theme docs & audit portals, v1.0.0 audits, 2026 legal/licenses & docs archive

---

## `[2.4.8]` — `2026-12-23`
- Updated `syndrome/README.md` (note: original changelog entry was appended out-of-order at bottom; reordered newest-first).

## `[2.4.7]` — `2026-12-23`
- Published IPFS release bundle (`bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`, git `651c3ac`, 118 files / `18,060,729` payload bytes) and updated `syndrome/README.md`.

## `[2.4.6]` — `2026-12-23`
- Updated `syndrome/README.md` (reordered newest-first).

## `[2.4.5]` — `2026-12-23`
- Updated `syndrome/README.md` (reordered newest-first).

## `[2.4.4]` — `2026-12-23` · Independent Versioning, Standalone Docs Portal & Edge `/docs/` Routing
- **Independent SemVer Separation:** Decoupled SYNDROME's version lifecycle from SYNDICATE (`v4.7.4`) into `/syndrome/VERSION` (`2.4.4`) and `syndrome/version.ts`, derived cleanly from SYNDROME's post-separation milestone history (`v2.0.0` → `v2.4.4`).
- **Dual-Product CI Automation:** Upgraded `scripts/sync-version.mjs`, `scripts/publish-syndrome-ipfs.mjs`, `scripts/changelog-discord.mjs`, `.github/workflows/changelog-discord.yml`, and `.github/workflows/syndrome-ipfs-release.yml` so changes under `syndrome/` cut independent `syndrome-vX.Y.Z` releases.
- **Standalone SYNDROME Documentation Suite (`/syndrome/docs/`):** Created root `syndrome/README.md`, local READMEs for every folder inside `syndrome/`, 7 dedicated Markdown manuals, and an interactive `/docs/` portal served by both `syndrome/server.ts` and the `syndrome-ipfs-edge` Cloudflare Worker (`dist-radicals/docs/`).
- **Clear Ecosystem Taxonomy:** Clarified across all documentation that **SYNDICATE** is the parent protocol (never rebranded), **SYNDROME** is the standalone 6-Chain DeFi OS dApp, and **Radicals** is the five-asset token suite.

## `[2.4.3]` — `2026-12-22` · EIP-681, Solana Pay & Onramper Buy Crypto Rails
- Upgraded `BuyCryptoSuite.tsx` and `syndrome/protocol/buyEngine.ts` with non-custodial **EIP-681** EVM wallet checkout URIs/QR codes, **Solana Pay** URIs/QR codes, and **Onramper** fiat on-ramp integration with transparent 0.03% protocol fee routing.

## `[2.4.2]` — `2026-12-22` · Cloudflare Edge Worker Hardening & Live DNSLink Failover
- Hardened `syndrome/edge-worker/worker.ts` and `wrangler.toml` with 60-second Cloudflare DoH DNSLink caching (`_dnslink.syndrome.artifactvirtual.com`), multi-gateway IPFS failover (`ipfs.filebase.io`, `w3s.link`, `gateway.pinata.cloud`), and automatic Cloud Run fail-open fallback.

## `[2.4.1]` — `2026-12-21` · Automated IPFS Release Workflow & Relative Base Bundle
- Added `.github/workflows/syndrome-ipfs-release.yml`, `scripts/publish-syndrome-ipfs.mjs`, and `/syndrome-ipfs-release.json` manifest tracking for reproducible Pinata IPFS releases (`base: './'`).

## `[2.4.0]` — `2026-12-21` · Full 19-Suite Tactical DeFi OS UI & Air-Gap Enforcement
- Delivered the complete 19-file UI suite (`Overview`, `SwapAggregatorSuite`, `PoolsRewardsSuite`, `FlashFlywheelSuite`, `TokenStudioSuite`, `BuyCryptoSuite`, `TreasurySuite`, `ValueSuite`, `Consensus`, `Presence`, `PortfolioConsole`, `AgenticMcpSuite`, `DecentralizedSettingsModal`, `Iso12MarketChart`, `ui/hud/TacticalHud`).
- Enforced zero `src/` coupling and single-import CSS theme isolation via `syndrome/tests/syndromeBoundaries.test.ts` and `syndrome/tests/syndromeV3Overhaul.test.ts`.

## `[2.3.0]` — `2026-12-20` · Standalone Radicals v1/v2 APIs & Dual-Key `$RAD SBT` MCP Server
- Launched `syndrome/server/radicalsApiV1.ts`, `radicalsV2Routes.ts`, and `syndromeMcp.ts` (`/api/mcp`, `/api/mcp/sse`, EIP-191 SIWE + on-chain `$RAD SBT` reverse-auth) on the dedicated `syndicate-radicals` Cloud Run container.

## `[2.2.0]` — `2026-12-20` · IPFS / Pinata Distribution & Decentralized RPC Settings
- Added `syndrome/protocol/directRpcReads.ts`, `decentralizedConfig.ts`, and `DecentralizedSettingsModal.tsx` so SYNDROME can run directly from an immutable IPFS gateway hash with user-configurable RPC failover.

## `[2.1.0]` — `2026-12-20` · Live ISO12 / `$SNDC8` OHLCV Feed & 6-Chain Swap Aggregator
- Shipped `syndrome/server/radicalsMarketFeed.ts`, `Iso12MarketChart.tsx`, Base `SwapRouter02` direct `ISO12` quotes (`useIso12V3Swap`), V3 concentrated LP hooks (`useIso12V3Liquidity`), and mandatory `simulateContract()` preflight across all write hooks.

## `[2.0.0]` — `2026-12-20` · SYNDROME Standalone Air-Gapped 6-Chain DeFi OS & Cyanide WebGPU AI
- Extracted the Radicals dApp from `src/radicals/` into the air-gapped `/syndrome/` package under the **SYNDROME** dApp title while keeping **Radicals** as the five-asset token family and **SYNDICATE** as the parent protocol.
- Introduced browser-local **Cyanide WebGPU / WebLLM AI** (`syndrome/cyanide/`) with `$RAD SBT` gating, deterministic local router, and 3D reactive `SyndromeOrb`.

---

## `v1.x` Heritage (Embedded Radicals Suite inside SYNDICATE)
- **`v1.0`–`v1.9` (2026-11-21 to 2026-12-19):** Initial 4-tab Radicals suite inside SYNDICATE, live Solana `$SNDC8` terminal, and deployment + 8/8 Etherscan V2 verification of the Base Mainnet (`8453`) Radicals smart-contract stack (`ISO12`, `StakingRewards`, `RevenueRouter`, `ISO14`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`) and V3 AMM `WETH/ISO12` 1% Pool (`LP #6990602`). For full parent ecosystem release notes, see [SYNDICATE Changelog](https://syndicate.artifactvirtual.com/docs/#changelog).
