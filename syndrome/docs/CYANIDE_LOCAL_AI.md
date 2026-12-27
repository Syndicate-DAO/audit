# 04 · Cyanide Local WebGPU / WebLLM AI

> **SYNDROME Version:** `v2.5.0` (`/syndrome/VERSION`) · **Source:** [`syndrome/cyanide/`](../cyanide/README.md) & [`syndrome/cyanide/orb/`](../cyanide/orb/README.md)

Unlike cloud-hosted chat wrappers that leak prompts to third-party servers or stop working on static IPFS mirrors, **SYNDROME Cyanide** executes **locally inside the user's browser** using WebGPU-accelerated WebLLM inference and a deterministic DeFi intent router.

---

## 1. Architecture Components

| Module | Path | Responsibility |
| :--- | :--- | :--- |
| **WebGPU Worker** | `syndrome/cyanide/webGpuWorker.ts` | Dedicated Web Worker running `@mlc-ai/web-llm` model loading, streaming token generation, and progress telemetry off the main UI thread |
| **WebGPU Engine** | `syndrome/cyanide/webGpuEngine.ts` | Client bridge managing worker lifecycle, WebGPU adapter detection, model caching in browser IndexedDB/CacheStorage, and graceful fallback when WebGPU is unavailable |
| **Deterministic Router** | `syndrome/cyanide/localRouter.ts` | Fast zero-latency parser that resolves protocol lookups, contract addresses, suite navigation, quote intents, and treasury queries deterministically before falling back to generative inference |
| **OS Actions** | `syndrome/cyanide/osActions.ts` | Safe, non-custodial UI navigation and pre-fill actions (e.g., jumping to `SwapAggregatorSuite`, opening `Consensus`, pre-filling an `ISO12` stake amount — never auto-signing a transaction) |
| **`$RAD SBT` Gate Core** | `syndrome/cyanide/sbtGateCore.ts` & `useRadSbtGate.ts` | Verifies on-chain possession of a Base Mainnet `$RAD SBT` (`RadicalPresence`) before unlocking full local Cyanide WebLLM execution |
| **Floating Orb & Window** | `SyndromeFloatingOrb.tsx`, `SyndromeCyanideWindow.tsx`, `orb/SyndromeOrb.tsx` | Interactive 3D audio/state-reactive Cyanide orb (`orbCore.ts`, `syndromeAiState.tsx`) docked over the SYNDROME OS |

---

## 2. Privacy & Non-Custodial Guardrails

1. **Zero Server Prompt Leakage:** Prompts, portfolio context, and local model weights remain strictly on the user's device.
2. **No Silent Signing:** `osActions.ts` can navigate tabs and pre-populate swap/stake forms, but **every blockchain mutation still requires explicit user confirmation** inside their connected wallet after `simulateContract()` verification.
3. **On-Chain Access Control:** `$RAD SBT` gating (`sbtGateCore.ts`) checks `RadicalPresence.balanceOf(wallet)` directly on Base Mainnet (with RPC failover) — zero centralized whitelist database required.

---

## Quick Navigation
- Previous: [03 · Modules & 19-Suite UI (`MODULES_AND_SUITES.md`)](./MODULES_AND_SUITES.md)
- Next: [05 · Standalone API & MCP (`API_AND_MCP.md`)](./API_AND_MCP.md)
