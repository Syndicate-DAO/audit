# ZeroDrop Live End-to-End Settlement Proof (`v1.1.0` · `2026-12-26`)

> **Network:** Base Mainnet (`chainId: 8453`)  
> **Primary Explorer:** [BaseScan (Etherscan for Base)](https://basescan.org) · **Unified API:** `https://api.etherscan.io/v2/api?chainid=8453`  
> **Production Service:** [`https://zerodrop.artifactvirtual.com`](https://zerodrop.artifactvirtual.com) (`zerodrop-00003-flf`, `syndicate-b / asia-east1`)  
> **ZeroDrop Security Audit Portal:** [`https://zerodrop.artifactvirtual.com/audit/index.html`](https://zerodrop.artifactvirtual.com/audit/index.html) (`A · 94/100`)  
> **Official Audit PDF:** [`https://zerodrop.artifactvirtual.com/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf`](https://zerodrop.artifactvirtual.com/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf)

---

## 1. Verifiable On-Chain Addresses & Contracts (Base Mainnet)

| Role | Address | BaseScan / Etherscan Verification |
| :--- | :--- | :--- |
| **Base Treasury Safe (`v1.5.0`, ZeroDrop `STORE_WALLET`)** | `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` | [Address](https://basescan.org/address/0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e) · [USDC Balance (`1.00 USDC`)](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913?a=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e) |
| **Buyer / Test Signer EOA** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | [Address](https://basescan.org/address/0x88dB13685836D44964Ce0595E75cA045CF931312) · [USDC Activity](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913?a=0x88dB13685836D44964Ce0595E75cA045CF931312) |
| **Base Native USDC Token** | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` | [Token](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913) · [Contract](https://basescan.org/address/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913) |
| **Uniswap V3 `SwapRouter02` (Base)** | `0x2626664c2603336E57B271c5C0b26F421741e481` | [Contract](https://basescan.org/address/0x2626664c2603336E57B271c5C0b26F421741e481) |

---

## 2. End-to-End Transaction & Delivery Proof (`$1.000000 USDC`)

All three Base Mainnet transactions below were independently re-verified via `mainnet.base.org` JSON-RPC (`status: 0x1`) and link directly to BaseScan (Etherscan for Base):

| Step | Action | Block & Gas | Full Hash & Verifiable Explorer Link |
| :---: | :--- | :---: | :--- |
| **1** | Base ETH → USDC Liquidity Prep (Swap #1: `0.00072 ETH` → `1.136336 USDC`) | Block [`75635946`](https://basescan.org/block/75635946) · `136,233` gas | [`https://basescan.org/tx/0x7a90b5611ed3975e509ab2550fef6d5f20808aab9ff9fb6b6a3fd42181f6c8d7`](https://basescan.org/tx/0x7a90b5611ed3975e509ab2550fef6d5f20808aab9ff9fb6b6a3fd42181f6c8d7) |
| **2** | Base ETH → USDC Liquidity Prep (Swap #2: `0.00003 ETH` → `+0.047356 USDC`) | Block [`75638529`](https://basescan.org/block/75638529) · `119,107` gas | [`https://basescan.org/tx/0xf69545a8c7fccfee3c90a5a74c7277c192ee0bb04ec68b75ae485b6c9cfd6a27`](https://basescan.org/tx/0xf69545a8c7fccfee3c90a5a74c7277c192ee0bb04ec68b75ae485b6c9cfd6a27) |
| **3** | Live EIP-191 Wallet Auth (`POST /api/auth`) | Off-chain | HTTP `200 OK` (single-use nonce burned, signed `HttpOnly` cookie `s` issued) |
| **4** | Live ZeroDrop Order Creation (`POST /api/order`) | Off-chain | HTTP `200 OK` · Order ID `a9850b99-0682-41d1-9afa-164964bcadf1` · `1,000,000` USDC (`$1.00`) → Safe [`0x1082...9F9e`](https://basescan.org/address/0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e) (`direct_erc20`) |
| **5** | **Live `$1.000000 USDC` Payment → Base Treasury Safe** | Block [`75638836`](https://basescan.org/block/75638836) · `62,159` gas | [`https://basescan.org/tx/0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555d`](https://basescan.org/tx/0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555d) · Safe balance verified **`1.000000 USDC`** |
| **6** | **Live AES-256-GCM Vault Key Delivery (`POST /api/deliver`)** | Off-chain | HTTP `200 OK` · On-chain `Transfer` log verified · Exact Vault decrypt match (`ZD-BASE-SAFE-LIVE-1USD-0AC4C7E31ADE`) |
| **7** | **Live ERC-5192 SVG Soulbound Invoice (`GET /api/receipts/...`)** | Off-chain | HTTP `200 OK` (`image/svg+xml`, `4,234` bytes) · Receipt `sbt_a9850b99068241d1` · Token `#88067948000570` · Proof Hash `0x5018eac1b53a7aa36484fcf9492a2d43432e5f98008f380cb7713b7b1476be21` |
| **8** | **Live Replay Attack Penetration Check (`ZD-02`)** | Off-chain | Re-submitted uppercased `0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555D` on a second order → blocked with **HTTP `409 Conflict`** |
| **9** | **Live FoxReload Wholesaler Lifecycle (`PUBG Mobile 60 UC`, `isMock: true`)** | Off-chain | Order `377b9eeb-45f5-474d-a568-e45bfb3b8761` · `completed` · Wholesale `$0.9252` / Retail `$0.96` / Net Margin `$0.0348` (+3.76%) · `1` code returned |
| **10** | **Deployed `ZeroDropReceiptSBT` (ERC-721 + ERC-5192)** | Block [`75664527`](https://basescan.org/block/75664527) · `1,142,569` gas | Contract [`0x7a51603577b69b088407D136F1201FD196B96f32`](https://basescan.org/address/0x7a51603577b69b088407D136F1201FD196B96f32) · Deploy TX [`https://basescan.org/tx/0x7008dbb18e571a8d49d9bb0b8edc32ae1bdfae41e4326c2f45ca9e9822dddfd2`](https://basescan.org/tx/0x7008dbb18e571a8d49d9bb0b8edc32ae1bdfae41e4326c2f45ca9e9822dddfd2) · Owner: Safe `0x1082...9F9e` · Minter: `0x21B2...15fF` · Cloud Run `zerodrop-00004-7fw` |
| **11** | **Live On-Chain ERC-5192 SBT Invoice Mint #1 (`ZDSBT #1`)** | Block [`75664716`](https://basescan.org/block/75664716) · `233,080` gas | [`https://basescan.org/tx/0xf04656d5f3bf15115bbc73095738f88d3c068cf5a98706f61b4397a3ffcd60dc`](https://basescan.org/tx/0xf04656d5f3bf15115bbc73095738f88d3c068cf5a98706f61b4397a3ffcd60dc) · `ownerOf(1)=0x88dB...1312` · `locked(1)=true` · `transferFrom` reverts `Soulbound()` |

### Etherscan V2 Programmatic Verification Queries (Chain ID `8453`)

- **Settlement TX Receipt (`$1.00 USDC`):** `https://api.etherscan.io/v2/api?chainid=8453&module=proxy&action=eth_getTransactionReceipt&txhash=0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555d`
- **Safe USDC Balance Check:** `https://api.etherscan.io/v2/api?chainid=8453&module=account&action=tokenbalance&contractaddress=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&address=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e&tag=latest`
- **Safe ERC-20 Transfer History:** `https://api.etherscan.io/v2/api?chainid=8453&module=account&action=tokentx&contractaddress=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&address=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e&sort=desc`
- **SBT Contract Source / Code Check (`ZDSBT`):** `https://api.etherscan.io/v2/api?chainid=8453&module=contract&action=getabi&address=0x7a51603577b69b088407D136F1201FD196B96f32`

*(Append `&apikey=<ETHERSCAN_API_KEY>` when querying the Etherscan V2 API directly.)*

---

## 3. Live Security & Infrastructure Snapshot Backups (`2026-12-26`)

- **HTTP Security Headers on `zerodrop.artifactvirtual.com`:** `HSTS` (`max-age=31536000; includeSubDomains; preload`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `X-Frame-Options: SAMEORIGIN`.
- **Retired Legacy Rails & Edge Guards:** `GET /.env` → `403 Forbidden`; `GET /api/commerce/charge` → `410 Gone`; `GET /api/payments/coinbase-onramp` → `200 OK` (`configured: true`, `destinationWallet: 0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`).
- **Git Snapshot Tags:** `backup-v1.1.0-2026-12-26` on `amuzetnom03/s` (`043e43a`) and `artifact-opensource/ZeroDrop` (`34451c2`).
- **Docker Image Backups:**
  - `asia-east1-docker.pkg.dev/syndicate-b/zerodrop/zerodrop:backup-v1.1.0-20261226`
  - `gcr.io/syndicate-b/syndicate-dispatch:backup-v1.1.0-20261226`
  - `gcr.io/syndicate-b/syndicate-radicals:backup-v1.1.0-20261226`
