# SYNDROME DeFi OS — Multi-Chain & Smart Contract Risk Disclosure

> **Version:** `v2026.12` (`SYNDROME v2.4.8`) · **Effective Date:** December 24, 2026  
> **Read carefully before connecting a wallet or signing any on-chain transaction.**

---

## Summary of Key DeFi & Protocol Risks

1. **Smart Contract & Exploit Risk:** Smart contracts (`ISO12`, `ISO14`, `StakingRewards`, `RevenueRouter`, `Consensus`, `SpendModule`, `RadicalPresence`, `SyndicateSupportBadge`) and third-party DEX routers may contain undiscovered defects, economic edge cases, or upgrade risks. On-chain exploits can cause **permanent, total loss of funds**.
2. **Liquidity, Slippage & Impermanent Loss (V3 AMM):** Concentrated liquidity positions (such as the `WETH/ISO12` `1.00%` V3 pool, LP NFT `#6990602`) experience amplified impermanent loss when prices leave range. Low-liquidity pairs may experience severe execution slippage.
3. **MEV, Reorgs & Transaction Failure:** Public mempool transactions can be front-run, back-run, or sandwiched by block builders/searchers. Failed transactions still consume irreversible network gas fees.
4. **Cross-Chain & RPC Divergence Risk:** Multi-chain swaps, bridges, and external price/liquidity feeds (DexScreener, GeckoTerminal, RPC nodes) may lag, return stale quotes, or fail during congestion.
5. **Governance & Custody Transition Risk:** Check [`/docs/radicals/SAFE_MULTISIG_MIGRATION.md`](../../docs/radicals/SAFE_MULTISIG_MIGRATION.md) and [`/docs/audit/`](../../docs/audit/README.md) for current ownership model status. Until a Safe multisig transition is executed on-chain, Treasury-owned contracts remain under single-EOA control (`0x88dB...1312`).
6. **Token Economics & Zero Guaranteed Return:** Holding or staking `ISO12`, `ISO14`, `$SNDC8`, `$RAD SBT`, or `SYNBADGE` carries **no guarantee of yield, price appreciation, liquidity, or redemption value**. `ISO14` is strictly governance-only.
7. **Regulatory Uncertainty (2026 MiCA / SEC / CFTC):** Global digital-asset legislation is actively evolving. Tax reporting, licensing compliance, and legality of interacting with DeFi interfaces in your jurisdiction remain **solely your responsibility**.
8. **IPFS, DNS & Phishing Risk:** Always verify the domain (`syndrome.artifactvirtual.com` or `syndrome-ipfs.artifactvirtual.com`), active CID in `syndrome-ipfs-release.json`, and canonical contract addresses in [`/address.book`](../../address.book) before signing.
9. **WebGPU / Local AI Risk:** **Cyanide Local AI** outputs can be inaccurate or hallucinated and are **not** financial or security advice.

**By proceeding, you accept full, sole responsibility for all risks of self-custodial digital-asset interaction.**
