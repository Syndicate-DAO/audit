# SYNDICATE & SYNDROME — Production Deployment Guide (Admin Only)

> **Classification:** Internal / Maintainer Admin Documentation (excluded from public documentation archive)  
> **Updated:** `2026-12-24` · **SYNDICATE:** `v4.8.1` (remote `v4.8.2`) · **SYNDROME:** `v2.4.8`

---

## 1. Production Topology

| Service | Host / Region | Runtime | Notes |
| :--- | :--- | :--- | :--- |
| **`syndicate-proxy`** | `syndicate.artifactvirtual.com` (Cloudflare Edge) | Workers + Static Assets | Proxies `/api/*` → `syndicate-dispatch`, `/radicals-api/*` → `syndicate-radicals-us` |
| **`syndicate-dispatch`** | `asia-east1` (Cloud Run, `min=1`, `--no-cpu-throttling`) | Express + MCP + Cockpit | Authoritative backend; trading/admin secrets isolated here |
| **`syndicate-mt5-runner`** | `asia-east1` (Cloud Run, `min=1`, `max=1`) | WineHQ + Xvfb + MT5 EA v2 | Private Bearer auth (`MT5_RUNNER_SECRET`) |
| **`syndicate-radicals`** | `syndrome.artifactvirtual.com` (`asia-east1`) | Standalone Express + SPA | Air-gapped service account; zero SYNDICATE secrets |
| **`syndicate-radicals-us`** | `us-central1` (scale-to-zero) | Public US Mirror | Zero trading/admin secrets |
| **`syndicate-web-us`** | `us-central1` (scale-to-zero, `512Mi`) | Hardened Frontend Proxy | Zero trading/admin secrets |
| **`syndrome-ipfs-edge`** | `syndrome-ipfs.artifactvirtual.com` (Cloudflare Edge) | Worker + DNSLink + Fail-open | Serves pinned IPFS CID (`ipfs.filebase.io` / `gateway.pinata.cloud`) |

---

## 2. Pre-Deployment Checklist

```bash
npm run version:sync
npm run version:check
npm run lint
npx eslint firestore.rules
npm test
npm run build
```

Verify secrets (never commit `.env` or secret YAML files):
- **GCP Secret Manager (`syndicate-b`):** `26` managed secrets (trading/admin secrets scoped strictly to `asia-east1` services).
- **GitHub Actions Secrets:** Keep `PINATA_JWT`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`, and optional `FILEBASE_PINNING_TOKEN` rotated and current.

---

## 3. Deploying Each Layer

### Cloud Run (All / Targeted)
```bash
bash scripts/deploy-cloudrun-all.sh                 # Full core deploy
bash scripts/deploy-cloudrun-all.sh --radicals-only # SYNDROME only
```

### Cloudflare Edge Workers
```bash
# SYNDICATE global edge
npx wrangler deploy --config us-edge/cloudflare-worker/wrangler.toml

# SYNDROME IPFS edge (applies Permissions-Policy + HTML X-Frame-Options: DENY)
npx wrangler deploy --config syndrome/edge-worker/wrangler.toml
```

### SYNDROME IPFS Release, Pruning & DNSLink
```bash
# Prune old Pinata app=syndrome pins (default keepLatest=3)
PINATA_JWT="<rotated-token>" PINATA_KEEP_LATEST=3 node scripts/publish-syndrome-ipfs.mjs --prune-only

# Build, pin to Pinata (+ prune), mirror to Filebase (if configured), update address.book
PINATA_JWT="<rotated-token>" FILEBASE_PINNING_TOKEN="<optional>" npm run publish:syndrome:ipfs

# Sync _dnslink.syndrome.artifactvirtual.com TXT record
CLOUDFLARE_API_TOKEN="<token>" CLOUDFLARE_ZONE_ID="<zone>" node scripts/sync-cloudflare-dnslink.mjs
```

### Instant Rollback
- **SYNDICATE Edge:** Toggle `proxied: false` on `CNAME ghs.googlehosted.com` in Cloudflare DNS to route directly to Cloud Run.
- **Cloud Run:** Shift traffic to prior revision (`gcloud run services update-traffic <service> --region=<region> --to-revisions=<rev>=100`).
- **SYNDROME IPFS:** Point `_dnslink.syndrome.artifactvirtual.com` TXT to the prior verified CID in `syndrome-ipfs-release.json`.

---

## 4. Treasury Safe 2-of-3 Multisig Migration
See [`docs/radicals/SAFE_MULTISIG_MIGRATION.md`](./radicals/SAFE_MULTISIG_MIGRATION.md) and run the read-only inspector:
```bash
node scripts/treasury-multisig-preflight.mjs --safe 0x<SafeAddress>
```
Never store Treasury EOA or Safe signer keys on servers, CI, or local `.env` files.
