# 02 · Governance Council & `ISO14` Transition Architecture

> **Release Version:** v2026.12 (`v4.9.1`) · **Audience:** Governance Participants, Token Holders, Institutional Observers

---

## 1. Two-Stage Governance Model

SYNDICATE separates **immediate product & protocol coordination** from **trustless on-chain capital governance** through a transparent two-stage framework:

### Stage 1 — Application Governance Signaling (`#governance`, Active)
- **Status:** Active off-chain community signaling portal paired with verified **`Isotope[14]` (`ISO14`)** Base Mainnet smart contracts.
- **Purpose:** Allows verified SYNDICATE operators and members to propose, debate, and signal consensus on:
  - **Ticker & Asset Listings:** Requesting priority inclusion across the 530+ OHLCV symbol universe and asset feeds.
  - **Protocol Features:** Voting on new telemetry layers, data connectors, or HUD capabilities.
  - **Experimental / Higher-Risk Requests:** Explicitly flagging high-risk architectural experiments or leveraged strategy integrations with transparent community scrutiny.
  - **Roadmap Priorities:** Ordering engineering sprints across multi-chain contracts, payment gateways, and MT4/MT5 Expert Advisors.
- **Voting & Single-Line Rationale Mechanics:**
  - Authenticated members cast one authoritative ballot per proposal (`Approve`, `Reject`, or `Abstain`).
  - Voters may attach a concise, **single-line remark strictly capped at 250 characters** (`<= 250` chars enforced on both client UI, Express API validation, and Firestore security rules).
  - Vote totals are computed exclusively on the server/subcollection record layer from verified unique member ballots—client-submitted vote counts are never accepted.
- **Signaling Disclaimer:** Votes recorded in Stage 1 represent non-binding community signal and operational priority input; autonomous on-chain transfers execute strictly through Stage 2 (`Consensus.sol` + `SpendModule.sol`).

### Stage 2 — On-Chain Conviction Governance (`Isotope[14]` / `ISO14`, Live & Verified on Base Mainnet `8453`)
- **Verified Base Mainnet Contracts (Etherscan API V2):**
  - **`Isotope14` (`ISO14`):** `0x188Ce12f81e8F7695476C8B6A04ce59BB9F59929` (`1,000,000` fixed supply)
  - **`Consensus`:** `0x7Ba82e759064D14156f8C86A273F2e109A64C481`
  - **`SpendModule`:** `0x06A67B91F7c0df9AfBD023773947886C2EB68062` (bound to Autonomous Treasury EOA `0x88dB13685836D44964Ce0595E75cA045CF931312`; Guardian veto `0x2b446CcB4c758c01C7D04a16E43758551F629102`)
- **Carbon-14 Half-Life Conviction Math:** Inspired by radioactive decay, continuous staking conviction grows asymptotically toward steady-state support (`conviction(t) = S * (1 - alpha^t) + C_0 * alpha^t`) and decays over an adjustable half-life (`halfLifeDays = 7`), preventing sudden flash-loan governance capture.
- **Safety Invariants Built Into `Consensus.sol` & `SpendModule.sol`:**
  - Quorum base explicitly excludes Autonomous Treasury EOA token balances so protocol-owned reserves cannot self-pass votes.
  - `SpendModule.sol` enforces per-transaction and per-period (`perTx` / `perPeriod`) capital caps per asset, mandatory `48h` execution timelock delays (`executableAt`), and isolated Guardian veto capability (`0x2b44…9102`) during emergency anomalies.
  - OpenZeppelin `Ownable2Step`, `ReentrancyGuard`, and `SafeERC20` protections throughout.

---

## 2. Role-Based Clearance Hierarchy (RBAC)

Operational platform access operates alongside token governance under a six-tier role hierarchy verified strictly server-side from cryptographically signed sessions (`syn.*` or RS256 Firebase ID tokens with verified emails):

| Clearance Tier | Entitlement Scope | Governance & Ops Access |
|---|---|---|
| **Guest** | Public landing split-hero globe, market marquee, 3 teaser dispatches | Read-only preview; no proposal or voting write access |
| **Member** | Authenticated via Google, Email OTP, or SIWE Wallet (`Member` / `PRO_TRADER`) | Full workspace, Desk, Flashpoint, Ledger & Preliminary Governance proposal/voting |
| **Counsel** | Paid tier (`$99/mo`) or explicit owner role grant | Unlocks **Cyanide AI** full desk orchestration, Discord Counsel badge & **Desk Bridge** (`MT4/MT5 EA` + webhooks) |
| **Inner Circle** | Paid tier (`$299/mo`) or explicit owner role grant | Consolidated SYNDICATE × Cyanide executive briefs (`/inner_circle_briefs`), priority roadmap review |
| **Admin** | Explicitly verified allowlist (`/admins/{uid}`) | Moderation, proposal status adjudication (`Under Review`, `Approved`, `Deferred`, `Implemented`) |
| **Owner** | Dual hardware-protected founder identities with verified email enforcement | Treasury configuration, role grant issuance (`/role_grants/{uid}`), emergency circuit breakers |

---

## 3. Reputation & Attested Participation (`$RAD` Soulbound Token)

`RadicalPresence.sol` (`$RAD` SBT) issues non-transferable ERC-721 presence credentials via EIP-712 signed claim vouchers:
- Tiers scale deterministically by attested event participation (**Bronze**, **Silver** at `SILVER_AT`, **Gold** at `GOLD_AT`).
- Because `$RAD` cannot be bought, sold, or transferred, future governance interfaces can distinguish long-term active contributors from speculative capital.
