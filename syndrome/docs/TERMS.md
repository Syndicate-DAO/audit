# SYNDROME DeFi OS — Terms of Service (Non-Custodial Interface)

> **Version:** `v2026.12` (`SYNDROME v2.4.8`) · **Effective Date:** December 24, 2026  
> **License:** Proprietary All Rights Reserved — [`/syndrome/LICENSE`](../LICENSE) (separate from SYNDICATE)  
> **Related Notices:** [`PRIVACY.md`](./PRIVACY.md) · [`RISK_DISCLOSURE.md`](./RISK_DISCLOSURE.md) · [`SECURITY.md`](./SECURITY.md)

---

## 1. Acceptance & Functional Scope (Interface vs. Protocol)

By connecting a wallet, browsing `https://syndrome.artifactvirtual.com`, accessing the IPFS mirror (`https://syndrome-ipfs.artifactvirtual.com`), or invoking `/api/radicals/*` or `/api/mcp`, you agree to these Terms.

In accordance with **2026 global regulatory standards (including EU MiCA Recital 22 functional decentralization tests)**:
- **Public Smart Contract Layer:** Immutable smart contracts deployed on public blockchains (e.g., Base Mainnet `8453`, Solana `mainnet-beta`) operate autonomously on public ledgers.
- **Interface & Infrastructure Layer:** The SYNDROME web application, IPFS packaging, Cloudflare Edge Worker, RPC routing, token metadata lists, and optional MCP/API endpoints are software interfaces published by **Artifact Virtual (`AV`)**.

## 2. Non-Custodial Software — No Brokerage, CASP, or Fiduciary Role

1. **No Custody:** SYNDROME never takes custody, possession, or control of digital assets, private keys, seed phrases, or signing credentials. All transactions are signed directly in your own wallet (`MetaMask`, `Rabby`, `Coinbase Wallet`, `Phantom`, `Solflare`, or WalletConnect).
2. **No Regulated Advice or Fiduciary Duty:** SYNDROME is **not** a broker-dealer, exchange, investment adviser, custodian, money transmitter, or MiCA-authorized Crypto-Asset Service Provider (CASP). Nothing displayed in SYNDROME—including quotes, route previews, APR estimates, LP metrics, governance data, or **Cyanide Local WebGPU AI** responses—constitutes financial, legal, or tax advice.

## 3. Sanctions Compliance, Restricted Jurisdictions & Wallet Screening

You represent and warrant that:
1. You are **not** located in, incorporated in, or a resident of any jurisdiction subject to comprehensive **OFAC, EU, UK, or UN** economic sanctions, and you are **not** listed on any restricted party list (including the OFAC SDN List).
2. You are **not** interacting with sanctioned smart contracts, mixing services, or illicit proceeds.
3. You will **not** use VPNs, proxies, Tor exit nodes, or alternate gateways to circumvent any geo-restriction, compliance control, or wallet-screening block implemented on the interface.

## 4. On-Chain Transactions, Swaps, V3 LP & Irreversibility

1. All swaps, approvals, stakes, governance votes, `$RAD SBT` claims, and liquidity operations are **final and irreversible** once confirmed on-chain.
2. You assume full responsibility for verifying contract addresses against [`/address.book`](../../address.book), transaction simulation outputs, gas fees, slippage tolerances, token approvals, and network selection before signing.
3. Public-mempool transactions may be subject to **MEV (front-running, back-running, sandwich attacks)**, block reorgs, RPC latency, and validator reordering.

## 5. Decentralized Hosting, IPFS Mirrors & DNSLink

SYNDROME publishes static releases to IPFS and DNSLink (`_dnslink.syndrome.artifactvirtual.com`). Artifact Virtual makes **no guarantee** of continuous uptime across Pinata, Filebase, Cloudflare, or public IPFS gateways. Operators wishing to verify authenticity should compare served files against `syndrome-ipfs-release.json` and `dist-radicals-SHA256SUMS.txt` on the official release page.

## 6. Local Cyanide WebGPU AI Disclaimer

Local AI inference (`@mlc-ai/web-llm`) runs directly in your browser using downloaded model weights. Outputs are probabilistic, may hallucinate or omit critical risks, and must **never** be relied upon as trade execution instructions or legal/tax advice.

## 7. Proprietary Rights, Anti-Phishing, Anti-Scraping & Anti-AI-Training

SYNDROME is **proprietary software** ([`/syndrome/LICENSE`](../LICENSE)). Without written consent you may **not**:
- clone, fork, re-host, or deploy lookalike/phishing interfaces using SYNDROME branding or assets;
- scrape, crawl, or extract data/APIs via automated tools or bypass Edge Worker hardening/rate limits; or
- ingest any SYNDROME code, docs, UI, or assets for **AI/ML/LLM training, fine-tuning, RLHF, or RAG corpora** (express **EU DSM Art. 4 TDM opt-out**).

## 8. Disclaimers, Limitation of Liability & Indemnification

THE INTERFACE IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"** WITHOUT WARRANTIES OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED BY LAW, ARTIFACT VIRTUAL (`AV`) SHALL NOT BE LIABLE FOR SMART CONTRACT BUGS, EXPLOITS, DEPEGS, IMPERMANENT LOSS, BRIDGE FAILURES, MEV, WALLET COMPROMISE, OR DIRECT/INDIRECT/CONSEQUENTIAL LOSSES. You agree to indemnify and hold harmless Artifact Virtual from claims arising from your breach of these Terms or violation of applicable law.

## 9. Severability, Modifications & Contact

If any clause is unenforceable, remaining clauses remain in full force. Updated Terms take effect upon publication with a revised effective date. Contact: [https://www.artifactvirtual.com](https://www.artifactvirtual.com)
