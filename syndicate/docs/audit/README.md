# SYNDICATE Security Audit Suite — `v1.1.0` (`2026-12-26`)

> **Audit Suite Version:** `v1.1.0` (`/docs/audit/VERSION`)  
> **Target App Version:** `SYNDICATE v4.9.1` (workspace `/VERSION`)  
> **Companion Product Audit:** Independently versioned under [`/syndrome/docs/audit/`](../../syndrome/docs/audit/README.md) (`SYNDROME Audit v1.1.0` / `SYNDROME v2.5.0`)  
> **Signed By:** `models/gemini-4-neon` · Commit `092a4f1` · Base Mainnet block `75589801`

Versioned audit history is preserved in place; `v1.1.0` supersedes `v1.0.0` as the active baseline.

## Document Manifest (Latest — `v1.1.0`)

| Scope | File | Version | Format | Rating |
| :--- | :--- | :---: | :--- | :--- |
| **SYNDICATE Security Audit** | [`SYNDICATE_SECURITY_AUDIT_v1.1.0_v4.9.1_2026-12-26.md`](./SYNDICATE_SECURITY_AUDIT_v1.1.0_v4.9.1_2026-12-26.md) | `v1.1.0` | Markdown | **A- (88 / 100)** |
| **Audit Prompt & Signature Log** | [`prompt_v1.1.0_2026-12-26.txt`](./prompt_v1.1.0_2026-12-26.txt) | `v1.1.0` | Plain Text | Signed |
| **SYNDROME PDF Mirror** | [`SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf`](./SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf) | `v1.1.0` | A4 PDF | **A (93 / 100)** |
| **ZeroDrop Live Settlement Proof** | [`ZERODROP_LIVE_SETTLEMENT_PROOF_v1.1.0_2026-12-26.md`](./ZERODROP_LIVE_SETTLEMENT_PROOF_v1.1.0_2026-12-26.md) | `v1.1.0` | Markdown | Verified (`$1.00 USDC` on Base) |
| **Smart-Contract Historical Report** | [`../radicals/AUDIT_REPORT.md`](../radicals/AUDIT_REPORT.md) | `contracts-v1.0.0` | Markdown | `2026-12-19` Foundry/Slither |
| **Stakeholder Summary** | [`../stakeholders/07-security-posture-and-audit-summary.md`](../stakeholders/07-security-posture-and-audit-summary.md) | `v4.9.1` | Markdown | Overview |

## Revision History

| Audit Version | Date | App Version | Commit | Rating | Summary |
| :---: | :---: | :---: | :---: | :---: | :--- |
| `v1.1.0` | `2026-12-26` | `v4.9.1` | `092a4f1` | **A- (88/100)** | Live Base SafeL2 `v1.5.0` migration (`75588484`), new dual-verified `SpendModule` (`0x7De8...0143`), `80/80` Foundry tests, Solana ops fix (`7LWw...`), green CI/IPFS/Cloudflare/Cloud Run deploys, `npm audit` `45 -> 27`. |
| `v1.0.0` (archived in git) | `2026-12-24` | `v4.8.1` (remote `v4.8.2`) | `2a9bfee` | **B (82/100)** | Superseded baseline preserved under git tag history; local working copy pruned to keep `v1.1.0` clean. |
