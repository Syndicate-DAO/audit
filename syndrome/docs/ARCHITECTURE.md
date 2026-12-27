# 02 · SYNDROME Technical Architecture & Air-Gap Boundaries

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **SYNDICATE Ecosystem:** `v4.9.1` (`/VERSION`)  
> **Boundary Spec:** [`syndrome/tests/syndromeBoundaries.test.ts`](../tests/syndromeBoundaries.test.ts)

---

## 1. End-to-End Runtime Topology

SYNDROME is engineered to run identically in **three deployment modes** — IPFS static gateway + Cloudflare Edge Worker (primary production), standalone Cloud Run container (`syndicate-radicals`), and local Vite dev server (`npm run dev:radicals`):

```text
User Browser (MetaMask / Rabby / Phantom / Solflare / WalletConnect v2)
  │
  ├─► Static SPA + /docs/  ──► Cloudflare Edge Worker (syndrome/edge-worker/worker.ts)
  │                              ├─ Resolves live _dnslink.syndrome.artifactvirtual.com TXT
  │                              ├─ Fetches immutable CID from Pinata / Filebase / w3s.link
  │                              └─ Fails open to Cloud Run static bundle on gateway outage
  │
  ├─► /api/* & /.well-known/* ─► syndicate-radicals (syndrome/server.ts · Cloud Run)
  │                              ├─ /api/radicals/v1/* (OHLCV, Solana quotes, EIP-712 Presence)
  │                              ├─ /api/radicals/v2/* (Aggregator, V3/DLMM pools, Flash, Studio)
  │                              └─ /api/mcp & /api/mcp/sse (Dual-Key SBT + API MCP Server)
  │
  ├─► Direct RPC Failover  ───► Base / Arb / OP / Polygon / BSC / Solana RPC Rings
  │                              (User-overridable via DecentralizedSettingsModal)
  │
  └─► Local AI Inference   ───► WebGPU Web Worker (syndrome/cyanide/webGpuWorker.ts)
                                 (Zero server LLM dependency · Gated by on-chain $RAD SBT)
```

---

## 2. Hard Air-Gap Invariants (CI-Enforced)

Every pull request and release runs `syndrome/tests/syndromeBoundaries.test.ts`, enforcing three strict architectural invariants:

1. **Zero Imports from SYNDICATE Core (`src/`):** No TypeScript file inside `syndrome/` (outside tests) may import from `src/`. SYNDROME maintains its own version module (`syndrome/version.ts`), protocol constants (`syndrome/protocol/constants.ts`), server RPC pools (`syndrome/server/rpcConfig.ts`), and treasury configuration (`syndrome/server/treasuryConfig.ts`).
2. **Legacy Directory Elimination:** `src/radicals/` must not exist — all Radicals dApp code lives exclusively under `/syndrome/`.
3. **Zero-Coupling CSS Theme Layer:** Only `syndrome/main.tsx` may import `./theme/syndrome.theme.css`. Zero CSS imports exist inside `syndrome/{ui,protocol,hooks,cyanide,server}/`. Stripping or swapping `syndrome/theme/` never breaks compilation, wallet state, transactions, Cyanide AI, or MCP endpoints.

---

## 3. Build Pipeline (`syndrome/vite.config.ts`)

Running `npm run build:radicals` executes Vite against `syndrome/vite.config.ts`:
- Sets `base: './'` so every asset URL resolves cleanly from root domains (`https://syndrome.artifactvirtual.com`), IPFS path gateways (`/ipfs/<CID>/`), and IPFS subdomain gateways (`<CID>.ipfs.dweb.link`).
- Emits the production bundle into `dist-radicals/` and promotes `syndrome/index.html` to `dist-radicals/index.html`.
- Automatically copies `syndrome/docs/` into `dist-radicals/docs/` during `closeBundle()`, ensuring the interactive `/docs/` portal and all SYNDROME Markdown chapters ship inside both Cloud Run containers and IPFS CIDs.

---

## 4. Direct RPC Failover & Decentralized Settings

`syndrome/protocol/decentralizedConfig.ts` and `syndrome/protocol/directRpcReads.ts` guarantee sovereign read availability:
- Stores optional user-supplied RPC URLs, preferred IPFS gateway, and custom API origin in `localStorage`.
- Cycles cleanly across public Base, Ethereum, Arbitrum, Optimism, Polygon, BNB, and Solana RPC endpoints if an upstream provider throttles or times out.
- Uses `syndrome/hooks/useLocalCache.ts` for fast stale-while-revalidate UI rendering without Firebase or external database dependencies.

---

## Quick Navigation
- Previous: [01 · Overview (`OVERVIEW.md`)](./OVERVIEW.md)
- Next: [03 · Modules & 19-Suite UI (`MODULES_AND_SUITES.md`)](./MODULES_AND_SUITES.md)
- Parent Ecosystem: [SYNDICATE Architecture](https://syndicate.artifactvirtual.com/docs/#architecture)
