# SYNDROME DeFi OS — Privacy & Local Storage Notice

> **Version:** `v2026.12` (`SYNDROME v2.4.8`) · **Effective Date:** December 24, 2026  
> **Scope:** Non-custodial dApp (`syndrome.artifactvirtual.com` & `syndrome-ipfs.artifactvirtual.com`)

---

## 1. Zero-Custody & Minimal Data Collection

SYNDROME does **not** require traditional account registration, passwords, email collection, or browser-side KYC to view public protocol analytics or connect a non-custodial wallet. **We never request, receive, or store seed phrases or private keys.**

## 2. Public Blockchain Data & Immutability Notice (GDPR Notice)

When you connect a wallet and broadcast transactions on **Base Mainnet, Ethereum, Arbitrum, Optimism, Polygon, BNB Chain, or Solana**, your **public wallet address, token balances, approvals, and transaction history** are permanently recorded on public, immutable blockchains outside Artifact Virtual's control.
- Because public ledgers are immutable, **right-to-erasure requests (e.g., GDPR Art. 17) cannot delete or modify on-chain transaction records.**

## 3. Browser-Local Storage & WebGPU Model Cache

| Storage Layer | Purpose | Retention |
| :--- | :--- | :--- |
| `localStorage` | UI theme, active chain/view preferences, non-sensitive workspace state | Until cleared in browser |
| `IndexedDB` / Cache API | Local WebGPU model weights (`@mlc-ai/web-llm`) for **Cyanide Local AI** | Until cleared in browser |
| In-Memory Session | Optional WalletConnect / EIP-1193 / MCP Bearer tokens | Cleared on tab close / disconnect |

SYNDROME does **not** use third-party advertising pixels, behavioral trackers, or data brokers.

## 4. Network Metadata & Third-Party Infrastructure

To deliver quotes, RPC reads, and decentralized assets, your browser may transmit standard network metadata (IP address, User-Agent, requested CID/path, public wallet address) to:
- **Cloudflare Edge (`syndrome-ipfs-edge`)** — security filtering, dotfile blocking (`403`), and caching
- **Google Cloud Run (`syndicate-radicals` / `syndicate-radicals-us`)** — `/api/radicals/*`, `/api/mcp`, fail-open fallback
- **IPFS Gateways (`gateway.pinata.cloud`, `ipfs.filebase.io`, `w3s.link`)** — content-addressed static assets
- **Public / Provider Blockchain RPCs & WalletConnect Relay** — chain state reads, simulation, and signed tx broadcast

## 5. Your Privacy Choices & Rights (GDPR / UK GDPR / CCPA)

- Disconnect your wallet and clear browser storage (`localStorage` / `IndexedDB`) at any time.
- Route RPC traffic through your own self-hosted RPC node if you want stronger IP privacy.
- **We never sell or rent personal data.** For privacy inquiries: [https://www.artifactvirtual.com](https://www.artifactvirtual.com)
