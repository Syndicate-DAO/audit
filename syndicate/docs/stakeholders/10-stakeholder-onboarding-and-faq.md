# 10 · Stakeholder Onboarding & Due-Diligence FAQ

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** Investors, Strategic Partners, Token Holders, Auditors

---

## 1. Stakeholder Verification Checklist

Institutional reviewers conducting technical or financial due diligence can independently verify every core claim on-chain and via public endpoints:

1. **Verify Live Version & Build Reproducibility:**
   - Root `/VERSION` (`4.9.1`) matches `package.json`, `src/lib/version.ts`, `/docs/`, `/docs/stakeholders/`, and live `GET /api/health`.
   - Standalone `/syndrome/VERSION` (`2.5.0`) matches `syndrome/version.ts`, `syndrome-ipfs-release.json`, and `https://syndrome.artifactvirtual.com/docs/`.
   - Local test suite (`npm test`), TypeScript static checks (`npm run lint`), and Firestore rules linter (`npx eslint firestore.rules`) execute deterministically in CI.
2. **Verify Multi-Chain Autonomous Treasury Controls & Canonical Address Book:**
   - Inspect [`/address.book`](/address.book) (`https://syndicate.artifactvirtual.com/address.book`) for the single source of truth across all 4 chains, 5 isolated role wallets, 8 Base Mainnet contracts, and V3 AMM LP details.
   - Confirm EVM/BNB (`0x88dB13685836D44964Ce0595E75cA045CF931312`), Solana (`DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`), Bitcoin SegWit (`bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh`), and Bitcoin Taproot (`bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`) directly on BaseScan/Etherscan, Solscan, and Mempool.space, or via the live telemetry widget at the top of this portal.
3. **Verify Base Mainnet (`8453`) 8/8 Verified Contracts & V3 AMM Liquidity:**
   - **ISO12:** `0x793De540a2559940BC702D3D43D7C82c80cb189E` (`85,000,000` in Treasury EOA + `15,000,000` in V3 AMM LP)
   - **V3 AMM `WETH/ISO12` 1.00% Pool:** `0xB008d46061E5BA2b95b8D00E14a32Ebe6A06A68C` · **LP NFT `#6990602`** (owned by Treasury EOA `0x88dB…1312`)
   - **ISO14 / Consensus / SpendModule:** `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` · `0x7Ba82e759064D14156f8C86A273F2e109A64C481` · `0x06A67B91F7c0df9AfBD023773947886C2EB68062`
   - **StakingRewards / RevenueRouter:** `0x1FB45770a122F2bA4F5A39D89D97B4eA425f906D` · `0x8D543fc050dc9e3b4054AF27711C632D26DF9B8F`
4. **Verify `$SNDC8` Live Solana Liquidity:**
   - Solana SPL mint `3ggcVYrZ5ypajrqg76C8GFSLBRKNNmXoTx4rf7Mtjupx` is directly inspectable via Jupiter, DexScreener, and the in-app **Radicals -> SYN** live terminal.
5. **Verify Governance Participation:**
   - Sign in using Google, Email OTP, or Web3 Wallet and open **Governance** (`#governance`) in the sidebar to submit protocol proposals, inspect the full chronological engineering roadmap, and vote with single-line 250-character remarks alongside live Base Mainnet `ISO14` conviction voting.

---

## 2. Executive Q&A

### Q1: How do Stage 1 in-app governance (`#governance`) and Stage 2 Base Mainnet `Isotope[14]` (`ISO14`) work together?
Stage 1 (`#governance`) provides fast, zero-gas product and roadmap signaling for verified SYNDICATE members with server-enforced single-line remarks (`<= 250` chars). Stage 2 is live and Etherscan V2 verified on **Base Mainnet (`8453`)** via `Isotope14` (`0x188C…9929`), `Consensus` (`0x7Ba8…C481`, 7-day half-life conviction), and `SpendModule` (`0x06A6…8062`, `48h` timelock, rolling 30-day caps, `50,000 USDC` allowance ceiling, and Guardian veto `0x2b44…9102`) for binding capital governance.

### Q2: How does SYNDICATE prevent AI compute costs from eroding subscription margins?
Two mechanisms protect unit economics: (a) heavy semantic retrieval (`96D HNSW + BM25 + TF-IDF`) and canvas charting run locally in the user's browser at zero marginal compute cost, and (b) platform Gemini usage operates behind strict daily request/token quotas plus a multi-key pool with optional user **BYOK** keys.

### Q3: Where is SYNDICATE hosted today?
The platform runs across four coordinated production surfaces: three **Dedicated Always-On Compute** containers — **`syndicate-dispatch`** (public SPA, `/docs/`, `/docs/stakeholders/`, `/address.book`, admin-only Cockpit, Express 4 API, 12-Domain FSI Warehouse, MCP `2025-06-18` server, Binance Autonomy, Deterministic Session Engine & Error Ledger), **`syndicate-mt5-runner`** (24/7 Headless Wine MT5 Runner linked directly to dispatch), and **`syndicate-radicals`** (air-gapped SYNDROME API & fallback host) — plus **decentralized IPFS + Cloudflare DNSLink / Edge Worker** serving `https://syndrome.artifactvirtual.com`.

### Q4: How do partners and Counsel / Inner Circle members integrate Cyanide trading signals?
Partners can subscribe to the `$2/mo` Developer API Pass for programmatic access (`/api/v2/*` & SSE streams), or upgrade to **Counsel** (`$99/mo`) / **Inner Circle** (`$299/mo`) for one-click access to **`SyndicateCyanideMirror_MT5.mq5`** (directly from the top right of their upgraded Membership Card profile or `Settings → API & Bridge`), MetaTrader 4 (`.mq4`), TradingView Pine v5 (`.pine`), and **HMAC-SHA256** signal webhooks. The member MT5 EA mirrors Cyanide's active setups read-only with safe alert-only defaults (`InpAutoExecute=false`), automatic broker symbol resolution, equity-% sizing, and TP1 partial breakeven management without touching The Desk's credentials or telemetry.

### Q5: How does SYNDICATE secure programmatic AI / LLM access to its backend via MCP?
The Primary Backend **MCP `2025-06-18` / `2025-03-26`** service (`/api/mcp`, `/api/mcp/sse`, `/api/mcp/health*`, OAuth 2.1 + PKCE + RFC 7591 dynamic client registration) runs natively on `syndicate-dispatch` behind salted `scrypt` `syn_mcp_*` tokens with granular scopes (`read`, `ops`, `trade`), token-bound sessions, and a two-layer defense: an always-on **Layer 1 deterministic firewall** (structurally forbidding account/password/RBAC/secret changes, blocking injections, and redacting egress secrets) plus an optional toggleable **Layer 2 OpenRouter Security Sentinel** (`MCP_SENTINEL_OPENROUTER_API_KEY`) to inspect mutating `ops`/`trade` invocations.

### Q6: How does SYNDICATE prevent community, comms, or subscription data loss across Primary Backend deployments?
The **FSI Always-Synced Firestore Data Warehouse** (`src/server/firestoreWarehouse.ts`) continuously syncs all **12 operational domains** (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) + `manifest` to owner-isolated `system_warehouse/{domainId}` Firestore documents with SHA-256 deduplication, `<820 KB` compaction, cold-start union merge, graceful `SIGTERM` flushing, and always-on (`min-instances=1`, unthrottled CPU) compute.

### Q7: How are SYNDICATE, SYNDROME, and Radicals related?
- **SYNDICATE (`v4.7.4`)** is the parent protocol, institutional intelligence terminal, autonomous trading infrastructure, and ecosystem (SYNDICATE was **never** rebranded).
- **SYNDROME (`v2.4.4`)** is the standalone, air-gapped 6-Chain DeFi OS dApp built inside the SYNDICATE ecosystem (`https://syndrome.artifactvirtual.com`), hosted on **IPFS + Cloudflare Edge Worker** with standalone docs at [syndrome.artifactvirtual.com/docs/](https://syndrome.artifactvirtual.com/docs/).
- **Radicals** is the name of the ecosystem's protocol token suite (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`), not the dApp title. Separating the dApp title (**SYNDROME**) from the token family (**Radicals**) keeps protocol governance, tokenomics, and dApp releases independently versioned and clear.
