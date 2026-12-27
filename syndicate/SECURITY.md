# Security Policy & Responsible Disclosure (`SYNDICATE`)

> **Version:** `v1.0.0` (`2026-12-24`) · **App:** `SYNDICATE v4.8.1`  
> **Latest Audit Suite:** [`docs/audit/README.md`](./docs/audit/README.md) (`v1.0.0` — **B / 82/100**)  
> **SYNDROME Standalone Security Policy:** [`syndrome/docs/SECURITY.md`](./syndrome/docs/SECURITY.md)

## Supported Versions

| Version | Supported | Notes |
| :--- | :---: | :--- |
| `4.8.x` (current `main`) | Yes | Active production branch (`syndicate.artifactvirtual.com`) |
| `< 4.8.0` | No | Upgrade to latest release |

## Reporting a Vulnerability

Do **not** open public GitHub issues for security vulnerabilities, exposed secrets, or exploit proofs-of-concept.

Report privately through:
1. **GitHub Private Vulnerability Reporting / Security Advisory** on the private repository (preferred), or
2. **Official Steward Portal:** [https://www.artifactvirtual.com](https://www.artifactvirtual.com)

Include: affected file/endpoint/commit, reproduction steps, impact assessment, and suggested fix (optional).

## Out of Scope / Prohibited Testing

- Destructive testing, denial-of-service (`DoS`/`DDoS`), spam, or load flooding against live production hosts (`*.artifactvirtual.com`, Cloud Run, Cloudflare Workers, MT5 runners).
- Social engineering, phishing, or unauthorized access attempts against operator accounts or hardware signers.
- Automated scraping or AI ingestion of source code/docs (prohibited under `/LICENSE`).

## Response Targets & Safe Harbor

- **Initial Acknowledgment:** Best-effort within `72` hours.
- **Triage & Fix:** Critical/High issues prioritized immediately; coordinated disclosure only after remediation is live.
- **Good-Faith Research:** Non-destructive, good-faith vulnerability reporting that respects user privacy and service stability will not trigger legal action by Artifact Virtual.
