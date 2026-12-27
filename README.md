# Security Audit Bundle
### Syndicate Autonomous Systems

**Audit suite version:** `1.1.0` (see [VERSION](./VERSION))  
**Audit date:** 2026-12-26  
**Publisher:** Artifact Virtual (AV)

**Stakeholder assurance room:** [Open the overview](./index.html) · [Read the source README](./audit/read.html?file=README.md)

This repository is a compact, read-only bundle of published security-audit artifacts. It is **not** a source-code checkout or a substitute for any product repository. The applications, implementation docs, build configuration, and release histories live in their respective repositories; this bundle intentionally does not copy them.

## Product tree

```text
.
├── README.md                         # This bundle's index
├── VERSION                           # Audit suite version only: 1.1.0
├── LICENSE                           # Shared bundle and product copyright notice
├── audit/                            # SYNDICATE community platform audit
├── syndrome/                         # SYNDROME DeFi OS audit
└── zerodrop/                         # ZeroDrop on-chain marketplace audit
```

The three product areas are siblings: **SYNDICATE** is the main community platform; **SYNDROME** is its DeFi OS dApp; **ZeroDrop** is the on-chain marketplace app. ZeroDrop is not part of SYNDROME, and SYNDROME is not nested inside ZeroDrop.

## Audit reports

| Product | Report | PDF | Additional evidence |
| --- | --- | --- | --- |
| SYNDICATE | [Security audit v1.1.0 — SYNDICATE v4.9.1](./audit/SYNDICATE_SECURITY_AUDIT_v1.1.0_v4.9.1_2026-12-26.md) | — | — |
| SYNDROME | [Security audit v1.1.0 — SYNDROME v2.5.0](./syndrome/audit/SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.md) | [PDF](./syndrome/audit/SYNDROME_SECURITY_AUDIT_v1.1.0_v2.5.0_2026-12-26.pdf) | — |
| ZeroDrop | [Security audit v1.1.0 — ZeroDrop v1.1.0](./zerodrop/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.md) | [PDF](./zerodrop/audit/ZERODROP_SECURITY_AUDIT_v1.1.0_2026-12-26.pdf) | [Ecosystem settlement proof](./audit/ECOSYSTEM_LIVE_SETTLEMENT_PROOF_v1.1.0_2026-12-26.md) |

The settlement evidence starts with a ZeroDrop checkout, follows verification, fulfillment, and receipt issuance, and ends at the shared ecosystem treasury. ZeroDrop is the originating app, not the boundary of the treasury route.

`VERSION` describes this **audit bundle only**. Product versions and audit scope are recorded in each report. The reports are dated snapshots; their findings and production observations are not automatically current or independently re-verified by this bundle.

## Source repositories

The full application source and product documentation are maintained separately. This audit bundle does not mirror those repositories or claim to be buildable. Consult each report's scope and repository metadata for the exact audited revision.
