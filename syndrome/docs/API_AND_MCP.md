# 05 · SYNDROME Standalone API & Agentic MCP Reference

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **Server Entry:** `syndrome/server.ts`  
> **Production Base URL:** `https://syndrome.artifactvirtual.com` (Edge Worker proxies `/api/*` & `/.well-known/*` to `syndicate-radicals`)

---

## 1. Core Health & Docs Endpoints (`syndrome/server.ts`)

| Method | Path | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Container liveness probe returning `ok`, `service: "syndrome-standalone"`, `version` (`2.4.4`), `ecosystemVersion` (`4.7.4`), and `docsEndpoint: "/docs/"` |
| `GET` | `/api/health` | JSON health alias for reverse proxies and uptime monitors |
| `GET` | `/docs/` | Serves the standalone interactive SYNDROME Documentation Portal (`dist-radicals/docs/` in prod, `syndrome/docs/` in dev) |

---

## 2. Radicals Protocol API v1 (`syndrome/server/radicalsApiV1.ts`)

Mounted at **`/api/radicals/v1`**:

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/radicals/v1/health` | RPC ring health, Base/Solana connectivity & live latency snapshot |
| `GET` | `/api/radicals/v1/config` | Canonical Base Mainnet contract addresses, Solana `$SNDC8` mint, LP NFT `#6990602` & network registry |
| `GET` | `/api/radicals/v1/overview` | Aggregated 5-asset Radicals snapshot (prices, TVL, `ISO12` staking APR, `ISO14` supply & treasury reserves) |
| `GET` | `/api/radicals/v1/portfolio/sparklines` | Multi-chain asset sparkline series for `PortfolioConsole` |
| `GET` | `/api/radicals/v1/iso12/ohlcv` | Live Base Mainnet `ISO12` OHLCV candlesticks (`radicalsMarketFeed.ts`) |
| `GET` | `/api/radicals/v1/sndc8/ohlcv` | Live Solana `$SNDC8` OHLCV candlesticks |
| `GET` | `/api/radicals/v1/solana/balances/:pubkey` | Real-time SOL + `$SNDC8` + SPL token balances for a Solana wallet |
| `GET` | `/api/radicals/v1/solana/quote` | Jupiter v6 swap quote for Solana pairs (`inputMint`, `outputMint`, `amount`, `slippageBps`) |
| `POST` | `/api/radicals/v1/solana/swap` | Builds an unsigned serialized Jupiter swap transaction for client Phantom/Solflare signing |
| `GET` | `/api/radicals/v1/presence/config` | Active `$RAD SBT` event series & `RadicalPresence` domain config |
| `POST` | `/api/radicals/v1/presence/sign` | Issues an EIP-712 `$RAD SBT` claim voucher signed by the isolated Hot Attestor (`0x21B2…15fF`) |

---

## 3. Multi-Chain Execution API v2 (`syndrome/server/radicalsV2Routes.ts`)

Mounted at **`/api/radicals/v2`**:

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/radicals/v2/chains` | Live health, gas, and block metadata for all 6 supported chains |
| `POST` | `/api/radicals/v2/aggregator/quote` | Multi-provider 6-chain swap & bridge route aggregation |
| `GET` | `/api/radicals/v2/aggregator/status` | Cross-chain bridge / swap execution status polling |
| `GET` | `/api/radicals/v2/pools/v3/discover` | Concentrated V3 AMM pool discovery across EVM chains |
| `GET` | `/api/radicals/v2/pools/solana-dlmm` | Solana DLMM pool discovery and APR metrics |
| `POST` | `/api/radicals/v2/studio/estimate` | Multi-chain Token Studio deployment gas & bytecode estimation |
| `GET` | `/api/radicals/v2/studio/discover` | Recently deployed Token Studio contracts & verified templates |
| `GET` | `/api/radicals/v2/flash/state` | `RadicalsFlashVault` (ERC-3156, 9 bps) live availability (`deployed` vs Treasury Preview) |
| `POST` | `/api/radicals/v2/flash/simulate` | Dry-run flash loan fee, liquidity & callback profitability simulation |
| `GET` | `/api/radicals/v2/flywheel/attribution` | Real-time `RevenueRouter` fee splits, `ISO12` burn totals & staking yield attribution |

---

## 4. Dual-Key `$RAD SBT` Agentic MCP Server (`syndrome/server/syndromeMcp.ts`)

SYNDROME exposes its own air-gapped **Model Context Protocol (MCP)** server so external AI agents can query 6-chain DeFi state, simulate swaps/flash loans, and prepare unsigned transactions without ever touching SYNDICATE's backend secrets:

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/radicals/v1/mcp/sbt-status/:address` | Checks whether a wallet holds an active Base Mainnet `$RAD SBT` |
| `GET` | `/api/radicals/v1/mcp/manifest` | Machine-readable SYNDROME MCP tool & auth manifest |
| `POST` | `/api/radicals/v1/mcp/auth/challenge` | Issues a single-use EIP-191 SIWE nonce challenge for an `$RAD SBT` holder |
| `POST` | `/api/radicals/v1/mcp/auth/verify` | Verifies the wallet signature + on-chain `$RAD SBT` balance and mints a scoped Bearer token |
| `GET` | `/api/radicals/v1/mcp/tokens` | Lists active tokens issued to the verified wallet |
| `POST` | `/api/radicals/v1/mcp/tokens/revoke` | Immediately revokes an agent token |
| `GET` | `/.well-known/oauth-protected-resource` | RFC 9728 OAuth protected-resource discovery metadata |
| `POST/GET` | `/api/mcp` | Streamable HTTP MCP transport |
| `GET/POST` | `/api/mcp/sse` & `/api/mcp/messages` | Legacy SSE MCP transport |

---

## Quick Navigation
- Previous: [04 · Cyanide Local WebGPU AI (`CYANIDE_LOCAL_AI.md`)](./CYANIDE_LOCAL_AI.md)
- Next: [06 · Deployment, IPFS & Edge Worker (`DEPLOYMENT_AND_IPFS.md`)](./DEPLOYMENT_AND_IPFS.md)
- Compare with Parent Backend MCP: [SYNDICATE API & MCP Spec](https://syndicate.artifactvirtual.com/docs/#api)
