# Security Policy & Verification Guide (`SYNDROME`)

> **Version:** `v1.1.0` (`2026-12-26`) · **App:** `SYNDROME v2.5.0`  
> **Independent Audit Suite:** [`syndrome/docs/audit/README.md`](./audit/README.md) (`v1.1.0` — **A / 93/100**)  
> **PDF Audit Report:** [`SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf`](./audit/SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf)

## Verifying Authentic SYNDROME Releases

1. **Canonical Domains Only:** `https://syndrome.artifactvirtual.com` (primary Cloud Run) and `https://syndrome-ipfs.artifactvirtual.com` (Cloudflare IPFS Edge Worker).
2. **Verify IPFS Bundle Integrity:** Match the served CID against `_dnslink.syndrome.artifactvirtual.com`, `syndrome-ipfs-release.json`, and `dist-radicals-SHA256SUMS.txt`.
3. **Verify Contract Addresses:** Always cross-check against [`/address.book`](../../address.book) before signing approvals or swaps (Base Mainnet SafeL2 Treasury `0x1082C9467488F869Aa64fcb0Dc78CD9BC6319F9e`, SpendModule `0x7De8fcaD0D4eA81df0D66E38830314B0B6aC0143`).
4. **Never Share Seed Phrases:** Artifact Virtual will **never** DM you, ask for seed phrases, or ask you to run unknown wallet "sync/validation" scripts.

## Responsible Disclosure

Report security issues privately via the repository's GitHub Private Vulnerability Reporting or [https://www.artifactvirtual.com](https://www.artifactvirtual.com). Do **not** test destructively against live endpoints or submit public exploit details before remediation.

- **Acknowledgment target:** `72` hours best-effort.
- **License boundary:** Authorized security review only; cloning/phishing/AI ingestion are prohibited under [`/syndrome/LICENSE`](../LICENSE).
