# SYNDICATE & SYNDROME — Maintainer & Operations Guide (Admin Only)

> **Classification:** Internal / Maintainer Admin Documentation (excluded from public documentation archive)  
> **Updated:** `2026-12-24` · **Repo:** `amuzetnom03/s` (`main`)

---

## 1. Dual-Product Release & Versioning Workflow

| Product | Version File | Audit Suite Version File | Release Tag Format | GitHub `Latest`? |
| :--- | :--- | :--- | :--- | :---: |
| **SYNDICATE** (Main Platform) | `/VERSION` | `/docs/audit/VERSION` | `vX.Y.Z` | **YES** |
| **SYNDROME** (DeFi OS dApp) | `/syndrome/VERSION` | `/syndrome/docs/audit/VERSION` | `syndrome-vX.Y.Z` | NO (`--latest=false`) |

### Automated CI Workflows (`.github/workflows/`)
- **`ci.yml`:** Runs `version:check`, `tsc --noEmit`, `eslint firestore.rules`, `npm test`, and `npm run build`.
- **`changelog-discord.yml`:** Detects path changes independently; bumps SYNDICATE and (only when `syndrome/` changes) SYNDROME, creating two releases while keeping **SYNDICATE** as `Latest`.
- **`syndrome-ipfs-release.yml`:** Runs on real `syndrome/` / `contracts/` changes or `syndrome-v*` tags; enforces `PINATA_KEEP_LATEST=3`, supports optional `FILEBASE_PINNING_TOKEN` secondary pinning, syncs DNSLink, deploys `syndrome-ipfs-edge`, and publishes release assets with `--latest=false`.
- **`android-apk.yml` & `ios-ipa.yml`:** Guarded to `workflow_dispatch`-only until `android/app/` and `ios/` are checked in.

> **Tip:** Always run `npm run version:sync` before committing manual `README.md` or versioned doc edits so `ci.yml`'s `version:check` never flags drift after an auto-release commit.

---

## 2. Local-First Firestore Replica Maintenance (`src/server/firestoreReplica.ts`)

- Defaults to **local-first SWR mode** (`SYNDICATE_FIRESTORE_CLOUD_SYNC=false`) with O(1) secondary indexes (`collectionIndex`, `collectionSortedCache`, `pendingPaths`), LRU caches (`2000` docs / `250` collections), checksum deduplication, dirty-tracked disk flushes, and batch helpers (`readReplicaDocsBatch`, `mirrorServerDocsBatch`).
- Re-enable cloud Firestore sync only when needed via `SYNDICATE_FIRESTORE_CLOUD_SYNC=true` (or Cockpit toggle).
- Benchmark / verify anytime: `npx tsx --test tests/firestoreReplicaAndOutbox.test.ts tests/cockpitHawkTasksReplicaMcp.test.ts`.

---

## 3. Running Versioned Security Audits

When performing a new audit pass:
1. Bump `/docs/audit/VERSION` (SYNDICATE) and/or `/syndrome/docs/audit/VERSION` (SYNDROME) independently.
2. Delete outdated unversioned/superseded files if requested; never leave duplicate stale reports.
3. Generate matching `prompt_vX.Y.Z_YYYY-MM-DD.txt` with exact prompt text and model signature.
4. Regenerate the 1-page A4 `SYNDROME_SECURITY_AUDIT_vX.Y.Z_vA.B.C_YYYY-MM-DD.pdf` including the **Audit Prompt & Model Signature** section and mirror it to `docs/audit/`.
5. Update `docs/audit/README.md`, `syndrome/docs/audit/README.md`, and `docs/stakeholders/07-security-posture-and-audit-summary.md`.

---

## 4. Secret Rotation & Incident Checklist

1. Rotate compromised/expiring tokens in **Google Secret Manager**, **GitHub Actions Secrets** (`PINATA_JWT`, `CLOUDFLARE_API_TOKEN`, optional `FILEBASE_PINNING_TOKEN`), **Pinata**, and **Cloudflare**.
2. Confirm zero plaintext secrets exist in git history/worktree or temp files.
3. Redeploy affected Cloud Run / Worker services so runtime instances pick up rotated tokens.
4. Record the incident and verification checks in the next versioned audit entry.

---

## 5. Historical Backups & Archives

- Sanitized full-platform snapshot release: GitHub Release `backup-2026-12-24` (`--latest=false`, SHA-256 verified).
- Earlier `2026-12-18` snapshot zips are recoverable from git commit `c796bde` on `amuzetnom03/s`.
- Public documentation archive zip in root **must exclude** `docs/index.html`, `syndrome/docs/index.html`, `docs/stakeholders/**`, and all admin/deployment/maintainer docs.
