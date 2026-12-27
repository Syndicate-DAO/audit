# 04 · Financial Architecture, Payments & Unit Model

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** Finance, Strategic Investors, Payment Partners

---

## 1. Diversified Revenue Architecture

SYNDICATE generates recurring SaaS, developer API, and on-chain collector revenue without relying on speculative token inflation to pay operating bills:

### A. Core Membership & Clearance Tiers
| Tier | Rate | Core Value Delivered | Target Segment |
|---|---|---|---|
| **Backer** | Custom one-time | Permanent Backer designation & collectible ERC-721 support badge | Community supporters |
| **Patron** | `$9 / mo` · `$89 / yr` | Early release previews, roadmap voting, multi-rail & Patreon sync | Full-time discretionary traders |
| **Counsel** | `$99 / mo` · `$999 / yr` | **Cyanide AI** full desk tooling, live **MT5 Cyanide Mirror EA + MT4/MT5/Pine Bridge**, webhook dispatch | Quant & systematic desks |
| **Inner Circle** | `$299 / mo` · `$2,990 / yr` | Consolidated executive SYNDICATE × Cyanide briefings + priority compute + MT5 Cyanide Mirror EA | Funds, family offices & lead analysts |

### B. Universal Developer API Pass
- **Price:** `$2 / mo` entry paywall (`src/server/billingApiKeys.ts`).
- **Mechanism:** Issues scoped `syn_live_*` bearer API keys with programmatic Stripe verification and subscription portal self-management.

### C. ERC-721 Collector Support Badges
- **Asset Class:** Obsidian-aesthetic collector badges paired with each membership tier (`contracts/SyndicateSupportBadge.sol`, Base Mainnet verified `0x215EfBF1BA82E4c49EEf7daD82cbca7B97400e27`).
- **Economic Rights:** 5% (`500 bps`) EIP-2981 secondary-market royalty routed directly to the canonical Autonomous EVM Treasury EOA (`0x88dB13685836D44964Ce0595E75cA045CF931312`).
- **Verification:** Anti-replay EIP-712 server mint vouchers (`0x21B22b5835db1AD2B3C5A0930eF0DFf293EB15fF` Hot Signer) with `chainId`, verifying contract, nonce, deadline, and strict low-s signature validation.

---

## 2. 12-Rail Global & Regional Payment Pipeline

To maximize global conversion across jurisdictions with differing banking restrictions, `src/server/paymentGateway.ts` unifies **12 settlement rails** inside one streamlined checkout modal (`MultiProviderCheckoutModal.tsx`):

1. **Direct Crypto Treasury (Native & ERC-20):** Base, Ethereum, Arbitrum, Optimism, Polygon, BNB Smart Chain (`ETH`, `BNB`, `POL`, `USDC`, `USDT`).
2. **Direct Solana Settlement:** Native `SOL` & `USDC-SPL` verified via Solana RPC confirmation.
3. **Direct Bitcoin Settlement:** Both SegWit (`BIP-84`) and Taproot (`BIP-86`) invoice verification.
4. **Global Merchant of Record & Card Rails:** Stripe, Paddle, Lemon Squeezy, PayPal, Square.
5. **Aggregator Crypto Rails:** NOWPayments, Coinbase Commerce.
6. **Creator & Regional Rails:** Patreon sync + Regional instant transfer rails (SadaPay, NayaPay, Safepay) with signed operator approval workflows.

Every payment generates a persistent **Invoice Record** (`/api/payments/invoices/:id`), dynamic scannable payment URI QR code (`ethereum:`, `solana:`, `bitcoin:`), automated on-chain tx confirmation polling, a **72-hour renewal grace window**, and downloadable printable **HTML Tax/Audit Receipts** (`src/lib/invoiceReceipt.ts`).

---

## 3. Cost Discipline & Unit Economics Safeguards

1. **Edge Offload (`96D Engine`):** Vector indexing, similarity edge construction, canvas charting, and OHLCV downsampling execute client-side at zero marginal cloud compute cost.
2. **Serverless AI Metering:** Platform-funded Gemini API keys run behind a multi-key rotation pool (`GEMINI_API_KEY`..`5` + cooldown circuit breakers) and strict daily per-user / anonymous quotas (`consumeAiQuota()`). Operators with high-volume workflows can bring their own keys (`BYOK`) to eliminate platform COGS.
3. **Zero Paid Market Feed Dependency:** Multi-upstream public/institutional quote & historical OHLCV failover prevents single-vendor data licensing lock-in while serving 530+ instruments.
