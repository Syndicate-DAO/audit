# ZeroDrop Changelog

## [1.1.0] - 2026-12-26
### Security & Hardening
- **Retired Coinbase Commerce globally** across all routes, UI, aggregator, and docs (zero `api.commerce.coinbase.com` calls remain).
- **Fixed case-sensitive `tx_hash` replay & JIT FoxReload race condition** in `/api/deliver` via lowercase normalization, atomic pre-fulfillment claim, and PostgreSQL unique index `idx_orders_tx_hash_lower`.
- **Enforced locked order amount verification** (`coalesce(o.amount_usdc, p.price)`) on delivery.
- **Added full HTTP security header suite** in `next.config.mjs` (`HSTS`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`) and `403` dotfile probe blocking in `middleware.ts`.
- **Rate-limited & bounded** `POST /api/payments/coinbase-onramp` (`12 req/min`, `$0.20–$10,000`).

### Payments, Treasury & Automation
- **Synced Treasury settlement** (`STORE_WALLET` & `NEXT_PUBLIC_STORE_WALLET`) to Base Mainnet SafeL2 `v1.5.0` (`0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`).
- **Added Coinbase Pay (CDP Onramp)** using Ed25519 JWT signing settling Base USDC directly to the Base Treasury Safe at 0% USDC fee.
- **Added Auto Token-to-Rail Checkout Router** (`USDC`, `USDT`, `ETH`, `Card / CB`).
- **Added FoxReload native per-order crypto settlement** (`paymentProvider: 'crypto'`, Base USDC) with treasury margin retention.
- **Published Security Audit `v1.1.0`** (Markdown, PDF, and interactive HTML viewer at `/audit/`).
- **Added automated Regression Guard (`scripts/regression-check.mjs`) and GitHub Actions CI + Version Release workflows.**
