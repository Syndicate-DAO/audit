# Feature & Module Reference

Inventory of ZeroDrop subsystems, mapped to their source files and runtime deployment scope.

---

## 1. Public Storefront Subsystem (`/` and `/vercel-storefront/`)

| Feature | Key Modules | Behavior |
| :--- | :--- | :--- |
| Public Landing Page | `components/LandingPageView.tsx`, `components/BackgroundCarousel.tsx`, `components/SiteBackground.tsx`, `lib/siteStore.ts` | Renders hero section, category overview, background media carousel, and storefront entry CTA configured from `admin_settings` |
| Grouped Carousel Marketplace | `components/StoreClient.tsx`, `components/MarketplaceGroupCard.tsx`, `components/MarketplaceCard.tsx`, `lib/catalogGrouping.ts`, `lib/catalogDedupe.ts` | Collapses multi-denomination / multi-region SKUs of the same brand family into a single card with horizontal variant switching |
| Listing Detail & Specs | `app/store/[sku]/page.tsx`, `components/ListingDetailClient.tsx`, `lib/listingEnricher.ts`, `lib/listingHistory.ts` | Displays SKU specifications, variant selector, stock availability, and fulfillment timeline |
| Cart & Multi-Rail Checkout | `components/CartContext.tsx`, `components/CartDrawer.tsx`, `app/checkout/page.tsx`, `components/CheckoutClient.tsx` | Multi-item cart state plus checkout execution via Base USDC, Coinbase Commerce, Stripe, or WalletConnect Pay |
| Wallet Authentication | `components/WalletContext.tsx`, `app/api/auth/route.ts` | EIP-1193 injected wallets + WalletConnect v2 modal (responsive `.wc-modal-header`/`.wc-modal-body`/`.wc-modal-footer` layout) and EIP-191 nonce verification |
| Storefront Agent (Delta Lite -> Delta Sales) | `components/StorefrontAgentBubble.tsx`, `components/LandingFaqChatBubble.tsx`, `components/RichMarkdown.tsx`, `lib/storefrontAgent.ts`, `lib/faqKnowledgeBase.ts`, `app/api/store/agent/route.ts` | Portaled to `document.body` (`z-index: 1000`). Serves FAQ mode before wallet connect and upgrades to authenticated sales/checkout mode after wallet connect |
| Catalog Caching & Pricelists | `lib/catalogCache.ts`, `lib/clientCache.ts`, `lib/catalogPricelist.ts`, `lib/catalogData.ts` | Server TTL cache, client stale-while-revalidate cache, live CSV price resolution (`+12%` default markup, `$0.99` floor), and canonical image resolution |
| SBT Receipts | `lib/sbtReceipt.ts` | Non-blocking Soulbound receipt verification/minting metadata attached to delivered orders |

---

## 2. Owner Workspace Subsystem (Cloud Run Root `/` Only)

| Feature | Key Modules | Behavior |
| :--- | :--- | :--- |
| Dual-Gate Access Control | `lib/core.ts` (`requireAdmin`, `getSessionState`), `components/FirebaseProvider.tsx`, `app/api/auth/firebase/route.ts` | Enforces both Firebase Google verified admin email (`fa`) and `STORE_WALLET` EIP-191 signature (`s`) |
| Workspace Operations Console | `components/AdminWorkspace.tsx`, `app/page.tsx`, `app/workspace/` | Inventory vault management, order audit, pricing overrides, site config editor, diagnostics, and 3-column KPI summary grids (`.zd-kpi-grid`, `.bhq-kpi-strip`, `.ws-kpi-grid`) |
| Business HQ | `app/business/`, `app/api/admin/business/` | Financial margin tracking, business audits (`business_audits`), operational tasks (`business_tasks`), and operator notes (`business_notes`) |
| Wholesale Supplier Engine | `lib/wholesale.ts`, `components/WholesaleAutomationPanel.tsx`, `app/api/admin/wholesale/` | Encrypted credential storage with env fallback (`FOXRELOAD_API_KEY`, etc.), live FoxReload API sync, CSV pricelist export, and secondary provider adapters |
| Workspace AI Agent (Delta) | `components/AgentChatBubble.tsx`, `components/RichMarkdown.tsx`, `lib/agentCore.ts`, `app/api/admin/agent/` | Tool-calling operations agent backed by OpenRouter/Gemini with structured Markdown rendering and commit-graph audit logging |
| Commit Graph & Rollback | `lib/commitGraph.ts`, `app/api/admin/commits/` | Append-only mutation records in PostgreSQL (`agent_commits`) and Firestore (`/commit_nodes`) with compensating rollback support |
| Autonomous Scheduler & MCP | `app/api/cron/agent/`, `app/api/mcp/` | Executes `agent_schedules` into `agent_jobs`, releases expired reservations, and exposes MCP JSON-RPC tooling |
| Outbound Integrations | `lib/integrations.ts` | Post-fulfillment dispatch to Meta Conversions API, n8n webhooks, and SBT minter |

---

## 3. Verification, Telemetry & Separation Infrastructure

| Subsystem | Key Modules | Scope |
| :--- | :--- | :--- |
| Regression Watchdog | `lib/regressionWatchdog.ts` | Monitors 5 domains: `vault_crypto`, `copy_invariants` (8 files), `catalog_divergence`, `mirror_divergence` (32 files), and `deployment_separation` (13 forbidden Vercel paths + manifests + root binary/script guards) |
| Structured System Events | `lib/systemEvents.ts` | Categorizes runtime exceptions, security blocks, and watchdog snapshots into `system_events` with remediation hints |
| Separation Manifests | `/deployment-architecture.json`, `/.aistudio/deployment-separation-index.json`, `/vercel-storefront/DEPLOYMENT_BOUNDARY.json` | Machine-readable topology definitions validated by `verifyDeploymentSeparation()` |
| Android Mobile Wrappers | `/mobile-builds/storefront/`, `/mobile-builds/workspace/`, `/mobile-builds/apks/.gitkeep` | Separate Capacitor Android projects (`com.zerodrop.storefront` and `com.zerodrop.workspace`) with local-only APK outputs |
