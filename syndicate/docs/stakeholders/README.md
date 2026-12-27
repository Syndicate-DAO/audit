# Institutional Stakeholder Data Room

> **Document Classification:** Detached Stakeholder, Investor & Partner Data Room  
> **Release Version:** v2026.12 (`v4.9.1`) · Autonomous Quantitative, Asset Management & Geopolitical Intelligence Suite  
> **Maintained By:** Artifact Virtual (`AV`) · Syndicate Autonomous Systems

---

## Welcome to the Stakeholder Portal

This self-contained documentation portal serves institutional partners, strategic investors, legal & compliance reviewers, security auditors, and ecosystem token holders evaluating **SYNDICATE**.

Every chapter in this directory is structured to meet **2026 institutional due-diligence standards** and is 100% self-contained for independent hosting or static delivery without external relative dependencies.

---

## Data Room Index

| Section | Document | Primary Scope |
|---|---|---|
| **01** | [Executive Charter & Market Thesis](01-executive-charter-and-market-thesis.md) | Market gap, edge intelligence moat, target desk personas, strategic positioning |
| **02** | [Governance Council & ISO14 Transition](02-governance-council-and-x14-transition.md) | Preliminary App Governance signaling vs `Isotope[14]` (`ISO14`) on-chain conviction voting |
| **03** | [Tokenomics & Multi-Chain Treasury](03-tokenomics-and-multi-chain-treasury.md) | `$SNDC8` (Solana/Solana DLMM), `ISO12` + V3 AMM LP `#6990602`, `ISO14`, `$RAD` SBT mechanics and canonical multi-chain treasury addresses |
| **04** | [Protocol Whitepapers](11-protocol-whitepapers.md) | Four standalone technical whitepapers: 96D Vector Engine, `$SNDC8` Solana SPL, `Isotope[12]`, `Isotope[14]` + `$RAD` SBT |
| **05** | [The Value Flywheel](12-protocol-flywheel-and-value-accrual.md) | Closed-loop 6-stage economic flywheel, `RevenueRouter` real-yield splits, Desk profit recycling & bear-regime resilience |
| **06** | [Financial Architecture, Payments & Unit Model](04-financial-architecture-payments-and-unit-economics.md) | 12-rail billing pipeline, subscription tiers, `$2/mo` API Pass, Base Mainnet `ERC-721` badges |
| **07** | [Product & Engineering Roadmap](05-product-and-engineering-roadmap.md) | Full chronological trajectory from `v0.1.0` through `v4.7.4` (Four-Surface Always-On + IPFS Topology, SYNDROME `v2.4.4`, Deterministic Session Engine, Error Ledger, Hawk Defense, Unified Asset Management) and forward tracks |
| **08** | [Technical Architecture & 96D Edge Engine](06-technical-architecture-and-edge-ai.md) | 96D HNSW + BM25 + TF-IDF engine, Primary Backend MCP API (`91` tools / `9` resources), 12-Domain FSI Warehouse, 5-Sleeve Asset Management, Deterministic Session & Hawk Defense, and Air-Gapped SYNDROME IPFS Edge |
| **09** | [Security Posture & External Audit Summary](07-security-posture-and-audit-summary.md) | Identity, SSRF, Firestore RLS & 12-domain FSI `system_warehouse`, MCP Scrypt/OAuth 2.1/Sentinel, Persistent Error Ledger Circuit Breaker, Ed25519 Binance signing, air-gapped SYNDROME & Independent Treasury |
| **10** | [Compliance, Privacy & Risk Disclosures](08-compliance-privacy-and-risk-disclosures.md) | 2026 EU AI Act / GDPR alignment, PII isolation, non-custodial & financial disclaimers |
| **11** | [Production Operations, SLA & Integrations](09-operations-sla-and-integrations.md) | Four-Surface Topology (`syndicate-dispatch`, `syndicate-mt5-runner`, `syndicate-radicals`, SYNDROME IPFS/Edge Worker), Dual-Versioning (`SYNDICATE` + `SYNDROME`), MCP `2025-06-18`, The Desk MT5 & Binance Autonomy |
| **12** | [Stakeholder Onboarding & Due-Diligence FAQ](10-stakeholder-onboarding-and-faq.md) | Verification checklist, on-chain explorer proofs, SYNDICATE vs SYNDROME vs Radicals taxonomy, MCP/FSI/execution due diligence, governance participation, Q&A |

---

## Ecosystem Quick Links

| Portal | Scope | Live Link |
|---|---|---|
| **SYNDICATE Technical Docs (`v4.7.4`)** | Complete engineering, API, architecture, and operator specifications | [/docs/](/docs/) |
| **SYNDROME Standalone Docs (`v2.4.4`)** | Dedicated 6-Chain DeFi OS dApp, Cyanide WebLLM & IPFS Edge documentation | [syndrome.artifactvirtual.com/docs/](https://syndrome.artifactvirtual.com/docs/) |
| **SYNDROME dApp (IPFS + Edge)** | Live decentralized 6-Chain DeFi OS for Radicals tokens (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`) | [syndrome.artifactvirtual.com](https://syndrome.artifactvirtual.com) |
| **Canonical Address Book** | Verified multi-chain treasury addresses, 8/8 Base contracts, and LP NFT `#6990602` | [/address.book](/address.book) |

---

## Platform Headline Snapshot (`v4.7.4` · SYNDROME `v2.4.4`)

- **Four-Surface, Three-Container + IPFS Production Architecture:** Serves the public **SYNDICATE** terminal (`Dexie IndexedDB` L1 + self-healing Blaze Cloud Firestore L2), `/docs/`, `/docs/stakeholders/`, `/address.book`, admin-only Autonomy Cockpit, and backend engines across three Dedicated Always-On Compute services (`syndicate-dispatch`, `syndicate-mt5-runner`, `syndicate-radicals`) plus **decentralized IPFS + Cloudflare DNSLink/Edge Worker hosting** for the air-gapped **SYNDROME** 6-Chain DeFi OS (`syndrome.artifactvirtual.com`). Note: **SYNDICATE** is the parent protocol/platform (never rebranded); **SYNDROME** (`v2.4.4`) is the standalone DeFi OS dApp for **Radicals** tokens (`$SNDC8`, `ISO12`, `ISO14`, `$RAD SBT`, `SYNBADGE`).
- **Deterministic Session & Time Engine, Hawk Rollover Defense & Persistent Error Ledger (`v4.7.x`):** All autonomous entries pass a deterministic multi-venue time & liquidity gate (24/7 operation with automatic daily NY rollover, low-liquidity Asian dead-zone, spread/HTF alignment, and late Friday blocks), **Hawk Position Manager** protects open positions into rollover/Friday windows without violating monotonic trailing stops (ratcheting to `0.5× ATR` or flattening FX/Metals before weekend gaps), and a **Persistent Error Ledger & Venue Circuit Breaker** (`GET /api/desk/health/ledger`) retries transient failures and automatically halts new entries on repeat venue errors while keeping protective stops active.
- **Unified 5-Sleeve Asset Management & Goal Engine:** Continuously unifies live NAV across **MT5 Forex/Commodities**, **Binance Spot/USDT-M Futures**, **Binance Agentic Wallet (W3W)**, **Independent Treasury Vault (read-only)**, and **Protocol Token Ops (`$SNDC8` / `ISO12`)** under an **Aggressive Alpha** fast-catalyst-rotation mandate, paired with an **immutable hard `ISO14` Governance Lock** prohibiting automated market trading on `ISO14`.
- **Active MT5 Position Watchdog, Correlation Hedging & Binance Spot/Futures Autonomy:** Cyanide runs a **30-second 5-stage active MT5 position watchdog**, **signed pairwise correlation hedging** (`0.35x–1.35x` balance-adaptive sizing), operator **Daily Drawdown Halt** and **Aggressive Trading Mode** toggles, and **News/Polymarket/NOAA** catalyst fusion on **The Desk** (`SyndicateDeskEA_v2.mq5`) alongside **Ed25519-signed Binance Spot & USDT-M Futures** execution. Verified **Inner Circle** and **Counsel** members receive a dedicated read-only **Cyanide MT5 Copy-Execution EA (`SyndicateCyanideMirror_MT5.mq5`)**.
- **Primary Backend MCP API Service, Health Probes & OAuth 2.1 Connectors:** Full **MCP `2025-06-18` / `2025-03-26`** Streamable HTTP (`/api/mcp`), legacy SSE (`/api/mcp/sse`), `/api/mcp/health*` readiness probes, and **OAuth 2.1 + PKCE + RFC 7591 dynamic client registration**, exposing **91 live backend tools**, **9 `syndicate://*` resources**, and **3 operator prompts** behind salted `scrypt` `syn_mcp_*` tokens and an optional toggleable **Layer 2 OpenRouter Security Sentinel**.
- **FSI — 12-Domain Always-Synced Firestore Data Warehouse:** Hands-free **12-domain + `manifest`** write-through persistence (`community_feed`, `chart_nodes`, `members_registry`, `role_grants`, `comms_state`, `payment_pipeline`, `badge_registry`, `knowledge_base`, `mcp_control`, `quant_studio`, `agentic_control`, `asset_management`) with SHA-256 deduplication, 3-tier `<820 KB` compaction, cold-start union merge, and graceful `SIGTERM` flush.
- **Live Base Mainnet (`8453`) Protocol & Multi-Chain Treasury (Autonomous EOA — Zero Multisig):**
  - **EVM & BNB Autonomous Treasury EOA:** `0x88dB13685836D44964Ce0595E75cA045CF931312`
  - **Solana (`mainnet-beta`):** `DRNGcGfH3EnMVSsfXqxLwg3xkyzswghNHpmy7q97Cwwm`
  - **Bitcoin Native SegWit (`BIP-84`):** `bc1q6t8cm4z8j6wyhd5eqmrtclv6z4km8k9fg8tmuh`
  - **Bitcoin Taproot (`BIP-86`):** `bc1pq2jkahm0jjrlp2tkzv86pjes3yjm2ggejm7ksuatc76rer2egtzsgzhf5m`
  - **Verified Base Mainnet Stack (`8/8` Verified, `12/12` Wired):** `ISO12` (`0x793D…189E`), V3 AMM `WETH/ISO12` 1% Pool (`0xB008…A68C`) + Treasury LP NFT **`#6990602`** (`15,000,000 ISO12`), `ISO14` (`0x188C…9929`), `RevenueRouter`, `StakingRewards`, `Consensus`, `SpendModule`, `RadicalPresence`, and `SyndicateSupportBadge`.
