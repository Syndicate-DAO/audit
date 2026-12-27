# Ecosystem Live End-to-End Settlement Proof (`Audit bundle v1.1.0` · `2026-12-26`)

> **Audit bundle version:** [`1.1.0`](../VERSION)  
> **Ecosystem:** SYNDICATE community platform · SYNDROME DeFi OS · ZeroDrop on-chain marketplace  
> **Originating checkout:** ZeroDrop (`https://zerodrop.artifactvirtual.com`)  
> **Shared settlement destination:** Base Mainnet SafeL2 `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`  
> **Network:** Base Mainnet (`chainId: 8453`)  
> **Primary explorer:** [BaseScan](https://basescan.org) · **Etherscan V2 API:** `https://api.etherscan.io/v2/api?chainid=8453`

This evidence follows a live payment from the ZeroDrop marketplace through order creation, payment verification, fulfillment, and receipt issuance to the shared ecosystem treasury. ZeroDrop is the application where this checkout originated; the settlement destination and treasury custody are shared ecosystem infrastructure. This is a dated snapshot of the recorded flow, not a claim that every application component was independently re-tested for this bundle.

## Settlement path

```text
ZeroDrop checkout → wallet authentication → order and payment verification
                  → fulfillment and receipt → Base Mainnet ecosystem treasury Safe
```

## 1. Addresses and contracts

| Role | Address | Explorer |
| :--- | :--- | :--- |
| **Shared Base Treasury Safe (SafeL2 v1.5.0)** | `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e` | [Address](https://basescan.org/address/0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e) · [USDC balance](https://basescan.org/token/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913?a=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e) |
| **Buyer / test signer EOA** | `0x88dB13685836D44964Ce0595E75cA045CF931312` | [Address](https://basescan.org/address/0x88dB13685836D44964Ce0595E75cA045CF931312) |
| **Base native USDC** | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` | [Token contract](https://basescan.org/address/0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913) |
| **Uniswap V3 SwapRouter02 (Base)** | `0x2626664c2603336E57B271c5C0b26F421741e481` | [Contract](https://basescan.org/address/0x2626664c2603336E57B271c5C0b26F421741e481) |

## 2. End-to-end transaction and delivery record (`$1.00 USDC`)

The recorded Base Mainnet transaction receipts were checked through `mainnet.base.org` JSON-RPC and report success (`status: 0x1`). Transaction links below provide the public verification trail.

| Step | Recorded action | Block / result | Transaction or evidence |
| :---: | :--- | :--- | :--- |
| **1** | ETH → USDC preparation, swap 1 (`0.00072 ETH` → `1.136336 USDC`) | Block `75635946` · `136,233` gas | [Transaction](https://basescan.org/tx/0x7a90b5611ed3975e509ab2550fef6d5f20808aab9ff9fb6b6a3fd42181f6c8d7) |
| **2** | ETH → USDC preparation, swap 2 (`0.00003 ETH` → `0.047356 USDC`) | Block `75638529` · `119,107` gas | [Transaction](https://basescan.org/tx/0xf69545a8c7fccfee3c90a5a74c7277c192ee0bb04ec68b75ae485b6c9cfd6a27) |
| **3** | ZeroDrop EIP-191 wallet authentication (`POST /api/auth`) | Off-chain · HTTP `200`; one-time nonce consumed and signed `HttpOnly` cookie issued | Application response recorded in the source evidence |
| **4** | ZeroDrop order creation (`POST /api/order`) | Off-chain · HTTP `200`; order `a9850b99-0682-41d1-9afa-164964bcadf1`; `1,000,000` USDC units (`$1.00`) | Order targeted the shared treasury Safe (`direct_erc20`) |
| **5** | **USDC payment settled to the shared Base Treasury Safe** | **Block `75638836` · `62,159` gas · Safe balance recorded as `1.000000 USDC`** | [Settlement transaction](https://basescan.org/tx/0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555d) |
| **6** | Encrypted vault-key delivery (`POST /api/deliver`) | Off-chain · HTTP `200`; on-chain `Transfer` log and exact vault-decrypt match recorded | Delivery reference `ZD-BASE-SAFE-LIVE-1USD-0AC4C7E31ADE` |
| **7** | ERC-5192 SVG invoice receipt (`GET /api/receipts/...`) | Off-chain · HTTP `200`; `image/svg+xml`, 4,234 bytes | Receipt `sbt_a9850b99068241d1`; token `#88067948000570`; proof hash `0x5018eac1b53a7aa36484fcf9492a2d43432e5f98008f380cb7713b7b1476be21` |
| **8** | Replay check (`ZD-02`) | Off-chain · replayed, uppercased transaction hash rejected with HTTP `409 Conflict` | Duplicate order settlement blocked |
| **9** | FoxReload wholesaler lifecycle (`PUBG Mobile 60 UC`, `isMock: true`) | Off-chain · order completed; wholesale `$0.9252`, retail `$0.96`, margin `$0.0348` (`+3.76%`) | Mock lifecycle returned one code; this was not a live wholesale purchase |
| **10** | `ZeroDropReceiptSBT` deployment (ERC-721 + ERC-5192) | Block `75664527` · `1,142,569` gas | [Contract](https://basescan.org/address/0x7a51603577b69b088407D136F1201FD196B96f32) · [Deployment transaction](https://basescan.org/tx/0x7008dbb18e571a8d49d9bb0b8edc32ae1bdfae41e4326c2f45ca9e9822dddfd2) · Owner: shared Safe · Minter: `0x21B2...15fF` |
| **11** | ERC-5192 soulbound invoice mint #1 | Block `75664716` · `233,080` gas | [Mint transaction](https://basescan.org/tx/0xf04656d5f3bf15115bbc73095738f88d3c068cf5a98706f61b4397a3ffcd60dc) · `ownerOf(1)=0x88dB...1312`; `locked(1)=true`; transfer reverted `Soulbound()` |

## 3. Independent verification queries

For Base chain ID `8453` (append an Etherscan API key when required):

- **Settlement transaction receipt:** `https://api.etherscan.io/v2/api?chainid=8453&module=proxy&action=eth_getTransactionReceipt&txhash=0x8788516b4f9b64927abda29a2ed0b7e3aacd2904504b4b5a06dfe12bbda2555d`
- **Shared Safe USDC balance:** `https://api.etherscan.io/v2/api?chainid=8453&module=account&action=tokenbalance&contractaddress=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&address=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e&tag=latest`
- **Shared Safe USDC transfer history:** `https://api.etherscan.io/v2/api?chainid=8453&module=account&action=tokentx&contractaddress=0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913&address=0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e&sort=desc`
- **Receipt contract ABI:** `https://api.etherscan.io/v2/api?chainid=8453&module=contract&action=getabi&address=0x7a51603577b69b088407D136F1201FD196B96f32`

## 4. Operational context captured with the evidence

- The ZeroDrop production origin was recorded as `https://zerodrop.artifactvirtual.com` (`zerodrop-00003-flf`, `syndicate-b / asia-east1`).
- Reported response headers included HSTS, `nosniff`, Referrer-Policy, Permissions-Policy, and `X-Frame-Options: SAMEORIGIN`.
- `GET /.env` was recorded as `403 Forbidden`; the retired `/api/commerce/charge` route was recorded as `410 Gone`.
- The settlement transaction is on the shared Base treasury address; the checkout, order, delivery, and receipt steps are ZeroDrop application steps in the larger ecosystem route.
- Backup references in the original evidence included Git snapshot tags and container-image tags dated `2026-12-26`. Their current availability is not asserted here.

---

**Evidence date:** `2026-12-26` · **Audit bundle version:** `1.1.0` · **Originating application:** `ZeroDrop v1.1.0`
