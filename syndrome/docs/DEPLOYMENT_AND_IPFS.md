# 06 · Deployment, IPFS Pinning & Cloudflare Edge Worker

> **SYNDROME Release Manifest:** `/syndrome-ipfs-release.json` (`v2.4.7`, git `651c3ac`)  
> **Primary App Domain:** `https://syndrome.artifactvirtual.com` (Cloud Run `asia-east1`)  
> **IPFS Edge Domain:** `https://syndrome-ipfs.artifactvirtual.com` (Cloudflare Worker `syndrome-ipfs-edge`)  
> **US Public Mirror:** `https://syndicate-radicals-us-91872922075.us-central1.run.app` (Cloud Run `us-central1`, scale-to-zero)  
> **DNSLink:** `_dnslink.syndrome.artifactvirtual.com`

SYNDROME uses a **multi-region + decentralized hosting architecture**: its primary app & APIs run on an isolated Cloud Run container (`syndicate-radicals` in `asia-east1` plus a scale-to-zero US mirror in `us-central1`), while its immutable static frontend (including `/docs/`) is pinned to **IPFS** and served globally via a **Cloudflare Edge Worker** on `syndrome-ipfs.artifactvirtual.com`.

---

## 1. Live Production Footprint

| Layer | Identifier / Endpoint | Role |
| :--- | :--- | :--- |
| **Primary App Domain** | `https://syndrome.artifactvirtual.com` (`CNAME ghs.googlehosted.com`, DNS-only) | Primary user & agent entry point served by Cloud Run `asia-east1` |
| **IPFS Edge Domain** | `https://syndrome-ipfs.artifactvirtual.com` (`AAAA 100::`, proxied) | Decentralized IPFS mirror fronted by Cloudflare Universal SSL (1st-level subdomain) |
| **Cloudflare Edge Worker** | `syndrome-ipfs-edge` (`syndrome/edge-worker/worker.ts`, `wrangler.toml`) | Routes `/api/*`, `/.well-known/*`, and `/assets/tokens/*` to Cloud Run; serves SPA & `/docs/` directly from live IPFS CID; blocks dotfiles/traversal (`403`/`400`) |
| **Live DNSLink Record** | `_dnslink.syndrome.artifactvirtual.com` (`TXT`) | Points dynamically to `dnslink=/ipfs/bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` (cached 60s at edge via Cloudflare DoH) |
| **Authoritative Pinned CID** | `bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe` (`v2.4.7`, 18.07 MB) | Immutable `dist-radicals/` bundle (includes `index.html`, hashed JS/CSS assets & `/docs/`) pinned on Pinata (`FRA1` + `NYC1`) and served live by `ipfs.filebase.io` |
| **Cloud Run API (Asia)** | `syndicate-radicals` (`https://syndicate-radicals-kb2wvxgj5q-de.a.run.app`, `asia-east1`) | Runs `syndrome/server.ts` for `/api/radicals/v1/*`, `/api/radicals/v2/*`, `/api/mcp`, and fail-open static fallback |
| **Cloud Run Mirror (US)** | `syndicate-radicals-us` (`https://syndicate-radicals-us-91872922075.us-central1.run.app`, `us-central1`) | Scale-to-zero air-gapped US front door (also reachable via `https://syndicate.artifactvirtual.com/radicals-api/*`) |

---

## 2. How the Cloudflare Edge Worker Routes Requests

`syndrome/edge-worker/worker.ts` executes four deterministic rules on every incoming request to `syndrome-ipfs.artifactvirtual.com/*`:

1. **Path Hardening:** Blocks dotfile probes (except `/.well-known/`), `..` traversal, backslashes, and null bytes with `403`/`400` before routing or fallback.
2. **Dynamic API & MCP Proxy:** Paths matching `/api/*`, `/.well-known/*`, or `/assets/tokens/*` are forwarded transparently to `CLOUD_RUN_ORIGIN` (`syndicate-radicals`) with `X-Forwarded-Host` and `X-Syndrome-Edge-Origin: cloudrun-api-proxy`.
3. **Standalone Docs & Static Assets from IPFS:** `/docs` and `/docs/` resolve to `/docs/index.html`; `/docs/*.md` and `/assets/*` fetch directly from the active IPFS CID across the failover gateway ring (`gateway.pinata.cloud`, `ipfs.filebase.io`, `w3s.link`) with `X-Syndrome-IPFS-CID` and `X-Syndrome-IPFS-Gateway` response headers.
4. **Zero-Downtime Fail-Open Fallback:** If every IPFS gateway times out simultaneously, the Worker automatically falls back to `CLOUD_RUN_ORIGIN` so users never experience an outage.

> **SSL Note:** Free Cloudflare Universal SSL covers 1st-level subdomains (`*.artifactvirtual.com`), so the Worker is mounted on `syndrome-ipfs.artifactvirtual.com` instead of 2nd-level `ipfs.syndrome.artifactvirtual.com`.

---

## 3. IPFS Health, Pinata Retention Pruning & Dual-Pinning

- **Retention Pruning (Prevents HTTP 403 Quota Exhaustion):** `scripts/publish-syndrome-ipfs.mjs` automatically enforces `PINATA_KEEP_LATEST=3` for `app=syndrome` pins before and after uploading a new CIDv1 bundle (never unpinning the active release). Run manual cleanup anytime after rotating `PINATA_JWT`:
  ```bash
  PINATA_JWT="<new-token>" PINATA_KEEP_LATEST=3 node scripts/publish-syndrome-ipfs.mjs --prune-only
  ```
- **Automated Secondary Pinning (Filebase):** Set the optional GitHub Actions secret **`FILEBASE_PINNING_TOKEN`** (and optional var `FILEBASE_GATEWAY_DOMAIN`, defaults to `ipfs.filebase.io`). On every publish, the script mirrors the newly pinned CIDv1 to Filebase via `POST https://api.filebase.io/v1/ipfs/pins` and writes both gateways into `address.book` and `syndrome-ipfs-release.json`.
- **Optional Cold Archive (Storacha / Filecoin):** Back up `dist-radicals/` with `@storacha/cli` (`storacha up dist-radicals`) for Filecoin-backed long-term persistence.
- **Last Verified Live Pin:** `v2.4.7` (`bafybeif7sn37ice3ruuuaj74g22624pxkjunj36n4y5vzpi6xpnztnkfhe`, `18,072,196` bytes) served live via `gateway.pinata.cloud` and `ipfs.filebase.io`. Public gateways (`dweb.link`, `ipfs.io`, `w3s.link`) rate-limit (`429`) and are trailing fallbacks only.
- **Security Note:** Keep MFA enabled on Pinata and update GitHub Actions secrets (`PINATA_JWT`, `CLOUDFLARE_API_TOKEN`, optional `FILEBASE_PINNING_TOKEN`) after key rotation.

---

## 4. Automated & Manual Release Workflows

### Pinning a New SYNDROME IPFS Release Locally
```bash
# 1. Sync versions (/syndrome/VERSION -> syndrome/version.ts & docs)
npm run version:sync

# 2. Build, pin to Pinata (+ auto-prune keepLatest=3), mirror to Filebase (if configured) & update address.book
PINATA_JWT="<token>" FILEBASE_PINNING_TOKEN="<optional>" npm run publish:syndrome:ipfs

# 3. Sync Cloudflare DNSLink TXT record
CLOUDFLARE_API_TOKEN="<token>" CLOUDFLARE_ZONE_ID="<zone>" node scripts/sync-cloudflare-dnslink.mjs
```

### Deploying the Cloudflare Edge Worker (After Token Rotation / Header Hardening)
```bash
npx wrangler deploy --config syndrome/edge-worker/wrangler.toml
```

### Deploying the Cloud Run API Container (`syndicate-radicals`)
```bash
bash scripts/deploy-cloudrun-all.sh --radicals-only
```

### GitHub Actions Automation
- **`.github/workflows/syndrome-ipfs-release.yml`:** Triggers on pushes touching `syndrome/` (excluding docs/version metadata), `contracts/`, or `syndrome-v*` tags. Runs `npm run version:sync`, builds `dist-radicals/`, prunes old Pinata pins (`PINATA_KEEP_LATEST=3`), pins the new CIDv1 (plus optional Filebase secondary pin), updates `_dnslink.syndrome.artifactvirtual.com`, deploys `syndrome-ipfs-edge`, and attaches releases with `--latest=false` so **SYNDICATE** remains the repo's `Latest` release.
- **`.github/workflows/changelog-discord.yml`:** Path-aware dual-product CI detects commits touching `syndrome/`, increments `/syndrome/VERSION` only when changed, bumps SYNDICATE independently, creates separate releases (keeping SYNDICATE as `Latest`), and posts embeds to Discord.

---

## Quick Navigation
- Previous: [05 · Standalone API & MCP (`API_AND_MCP.md`)](./API_AND_MCP.md)
- Next: [07 · SYNDROME Changelog (`CHANGELOG.md`)](./CHANGELOG.md)
- Edge Worker Folder Guide: [`syndrome/edge-worker/README.md`](../edge-worker/README.md)
