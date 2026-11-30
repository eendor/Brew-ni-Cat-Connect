# Brew ni Cat Connect — Emerging Technologies

**Version:** 0.1 Draft\
**Date:** 2026-10-18; status note 2026-11-30\
**Document status:** Living technology assessment\
**Implementation status:** Phases 1 and 2 are merged; Phase 2 passed Renier's independent QA (PR #6). Phase 2 implements the public showcase and a narrow read-only Supabase catalog client; the publishable runtime now renders 6 categories and 16 items after RLS was manually disabled. This table-grant-based state is not least privilege and is a production security blocker. Phase 3 adds browser-side ordering with no server writes and a three.js (WebGL 2) and GSAP presentation layer (PR #23, §15). Supabase authentication/writes/realtime, Messenger/AI, Android, and POS integration remain Planned or Deferred.

**Current status (2026-11-30):** The website, the Android app (1.0.8) and the POS integration are live, online pickup orders opened on 2026-11-02, and the Messenger assistant answers people with a role on the Meta app. Phase 9 (QA) is in progress, and the final presentation is on 2026-12-02. The sections below keep their dated history, and [`development-log.md`](development-log.md) records every later change.

## 1. Purpose

Brew ni Cat Connect will use modern technology only where it solves a documented customer or operational need. The aim is one maintainable omnichannel platform—not separate databases and duplicated rules for the website, Android application, Messenger assistant, and existing POS integration.

The Version 0.1 direction is:

- **Web:** Next.js App Router, React, and TypeScript.
- **Cloud backend:** Supabase capabilities, introduced incrementally after schema and security design.
- **Realtime:** Supabase Realtime for authorized order-status refresh signals, with polling/manual refresh as the required degraded-mode fallback.
- **Conversational channel:** Meta Messenger Platform through a secured server-side webhook in a later phase.
- **Mobile:** native Android with Kotlin and Jetpack Compose in a later phase.

Exact package and platform versions must be pinned and recorded in `software-and-apis.md` when installed. Business behavior remains subject to confirmed requirements.

## 2. Selection principles

Each technology must demonstrate:

1. **Purpose** — a defined user or business problem.
2. **Fit** — an advantage over a simpler solution for this project.
3. **Shared architecture** — reuse of backend data and business rules.
4. **Security and privacy** — data minimization, least privilege, secure secrets, and appropriate auditability.
5. **Failure behavior** — a usable degraded mode or explicit unavailable state.
6. **Maintainability** — an active ecosystem, suitable license, testability, and a realistic student/team learning cost.
7. **Evidence** — measurable acceptance criteria rather than an “emerging” label alone.

## 3. Technology assessment summary

| Technology | Status | Genuine purpose | Primary limitation | Introduction gate |
|---|---|---|---|---|
| Next.js App Router + React + TypeScript | **Implemented and locally verified for the Phase 1 foundation** | Responsive, discoverable business site and later customer ordering UI with shared typed web code | Framework/runtime complexity and dependency updates | Phase 1 shell, lint, types, component/browser tests, and production build verified; feature data and backend remain later work |
| three.js (WebGL 2) and GSAP | **Implemented in PR #23 as a decorative presentation layer** | Physically based 3D scenes, scroll-linked motion and page transitions on the public pages, cart and checkout | GPU and bundle cost on integrated graphics and phones; no meaning or control may depend on the canvas | Static rendering under reduced motion or without WebGL 2; `aria-hidden` canvases with HTML controls (ADR-014, ADR-015) |
| Supabase cloud platform | **Limited Phase 2 public catalog client implemented; wider platform Planned** | Current read-only catalog now; later managed PostgreSQL, authentication, controlled writes, and optional realtime/storage/server functions | Live rows render, but RLS is manually disabled and unrelated business tables are publicly reachable; vendor coupling and key/RLS separation require care | Restore RLS; add/test explicit catalog-only anonymous `SELECT`; later data model/threat/RLS tests |
| Realtime order updates | Planned after ordering/backend | Timely customer-visible order status across supported channels | Connectivity, ordering, and delivery are not guaranteed; adds subscription cost/complexity | Canonical order-state model and authorization implemented first |
| Secured Messenger webhook | Deferred to Phase 7; implemented in Phase 7 (PR #106) as a button-first assistant, with the Meta app in Development mode | Meet customers on an existing channel for menu questions, discovery, guided ordering, and tracking | Platform policies, review, message windows, identity linking, webhook security | Stable shared backend and Meta configuration/approval |
| Conversational/AI assistance | Candidate within Phase 7; not automatically required | Interpret natural-language discovery questions and improve relevant recommendations | Incorrect or ungrounded output, privacy, cost, latency, explainability | Defined use cases outperform deterministic flow; evaluation and fallback approved |
| Native Android with Kotlin/Compose | Deferred to Phase 8 | Native customer experience using the same accounts, ordering, tracking, and loyalty services | A second client increases release/testing burden | Stable versioned backend contract and Android architecture decision |
| POS integration adapter/events | Deferred to Phase 6 | Exchange menu/availability/order/status information without exposing POS internals | Unknown legacy constraints, conflicts, offline behavior, migration risk | Existing POS assessment and source-of-truth contract completed |

## 4. Modern web application

### 4.1 Purpose and system role

Next.js App Router, React, and TypeScript are recommended for the official business website and web ordering client. The stack supports responsive component composition, server-rendered public content where appropriate, route-level loading/error boundaries, and typed shared interfaces.

The web application is both:

- a public presentation channel for confirmed Brew ni Cat content; and
- an authenticated/unauthenticated client of the shared application boundary for later menu and ordering capabilities.

It does not replace the existing POS and must not connect to POS tables or credentials.

### 4.2 Justification

- One stack can support public content and transactional customer workflows.
- TypeScript reduces interface mismatches and supports maintainable automated checks.
- Server-side capabilities can protect integrations and secrets that must never enter a browser bundle.
- The ecosystem supports unit, component, accessibility, and end-to-end testing.

### 4.3 Limitations and controls

- Carefully separate server-only modules from client code.
- Keep dependencies limited and pinned; review licenses and maintenance before addition.
- Avoid shipping unnecessary JavaScript; measure mobile performance.
- Treat framework caching as an explicit design decision for availability-sensitive menu data.
- Use accessible semantic HTML before custom interaction patterns.

### 4.4 Phase 1 as-built state

Phase 1 establishes the web technology boundary without introducing customer-facing business functions prematurely. The repository now contains:

- a Next.js 16.3.2 App Router application at the repository root;
- React 19.2.8 layout and accessible mobile-navigation components;
- strict TypeScript configuration and a typed site-navigation configuration;
- Tailwind CSS 4.3.3 with project-owned warm visual tokens and reduced-motion/focus foundations;
- route-level loading, error, and not-found experiences;
- Vitest/Testing Library component checks and Playwright Chromium smoke/responsive checks; and
- lightweight GitHub Actions configuration for dependency audit, formatting, specification-document validation, lint, types, unit/component tests, and production build.

This increment makes no external API request and stores no menu, order, authentication, loyalty, Messenger, Android, or POS data. Static placeholders use the required owner-confirmation marker where business facts are unknown. The local verification confirms the foundation, not any later emerging-technology integration.

## 5. Cloud computing with Supabase

### 5.1 Purpose and system role

Supabase is planned as the shared cloud data platform because it can provide:

- managed PostgreSQL for customer-facing domain data;
- authentication and session integration;
- Row Level Security (RLS) close to stored data;
- realtime database-change subscriptions where justified;
- object storage if approved content/user assets require it; and
- server-side functions for narrow, validated tasks where the application runtime is not the right boundary.

Capabilities will be adopted only as requirements justify them. Storage and functions are not automatically in scope.

### 5.2 Why it fits

A relational database suits products/options, immutable order snapshots, state history, loyalty ledgers, and integrity constraints. A managed service reduces infrastructure administration for a small business while offering a backend usable by web, Android, Messenger services, and a controlled POS adapter.

### 5.3 Security and privacy

- Public/anonymous client keys are not authorization; RLS and server-side checks enforce access.
- Service-role credentials remain only in protected server environments and are never exposed to a web or Android client.
- Every customer-owned table requires deny-by-default RLS policies and policy tests before production access.
- Collect only fields justified by a requirement and retention policy, with consideration for the Philippine Data Privacy Act of 2012 (RA 10173).
- Separate development, test, and production projects/data.
- Protect database migrations, backups, and administrative access with least privilege and multi-factor authentication where supported.
- Never place credentials, tokens, personal data, or production records in Git or test fixtures.

### 5.4 Limitations and mitigations

| Limitation | Planned mitigation |
|---|---|
| Platform dependency | Keep domain rules in tested application modules and use standard PostgreSQL/migrations where practical |
| RLS complexity | Model access explicitly, use deny-by-default policies, automated role/policy tests, and peer review |
| Network dependency | Clear unavailable states, retry-safe/idempotent writes, monitoring, and documented recovery procedures |
| Cost/usage limits | Establish usage budgets/alerts and avoid unnecessary subscriptions or large assets |
| Schema changes affect multiple clients | Version contracts, use backward-compatible migrations, and stage releases |

## 6. Realtime order status

### 6.1 Purpose

Realtime technology can reduce repeated manual refreshes and keep customers informed when an order moves through approved states such as accepted, preparing, ready, or completed. It may later keep menu availability synchronized where the business process can support accurate updates.

### 6.2 Correct role

Realtime is an advisory delivery channel, not the source of truth. The database and validated application service hold canonical state. A client receiving an event re-fetches the authorized current record, which also protects against missing, duplicate, delayed, or out-of-order events.

### 6.3 Limitations and degraded mode

- Connections can drop on mobile networks or when browsers suspend background tabs.
- Delivery order and exactly-once processing are not assumed.
- Subscriptions consume resources and must be scoped to the authenticated customer/order.
- When unavailable, clients display the last-confirmed time, reconnect with bounded backoff, and may use conservative polling.
- Order creation and state transitions continue to require transactional server-side validation.

### 6.4 Acceptance measures

Before release, tests should demonstrate that an authorized customer receives a current-state refresh, an unrelated customer receives no order event/data, an out-of-order event does not regress state, and reconnecting yields the canonical latest state. Performance targets belong in the non-functional requirements and must be measured rather than presumed.

## 7. Conversational and AI integration

### 7.1 Purpose

The Messenger assistant is planned to support customer-initiated:

- confirmed menu and FAQ inquiries;
- product discovery based on current catalog attributes;
- guided assembly of an order draft;
- secure order tracking after an approved identity-linking step; and
- product recommendations when a documented approach provides genuine value.

The same shared backend supplies catalog, availability, and order information. No parallel chatbot menu/order database is permitted.

### 7.2 Deterministic before generative

Structured menus, buttons, validated forms, retrieval, and rule-based routing should handle deterministic tasks. A conversational model is introduced only when evaluation shows it improves natural-language understanding or discovery beyond those tools.

If used, an AI component may interpret a request or rank eligible catalog items; it must not invent products, prices, ingredients, availability, promotions, policies, preparation times, business facts, or order status. Server-side business rules—not model output—validate and commit any transaction.

### 7.3 Secured Messenger webhook

The future server-side webhook must:

1. validate the provider's signature and request freshness before processing;
2. handle webhook verification using protected configuration;
3. deduplicate/replay-protect events;
4. acknowledge within the platform's timing requirements and queue slower work when appropriate;
5. keep page tokens/webhook secrets out of clients and logs;
6. rate-limit abusive traffic and bound conversation context;
7. minimize stored message content and document retention; and
8. comply with then-current Meta policies before deployment.

Exact Meta platform rules must be verified from current official documentation during Phase 7.

### 7.4 AI risk controls and evaluation

| Risk | Control | Evidence before release |
|---|---|---|
| Invented business facts | Ground responses in approved structured records; return a known-data gap when evidence is absent | Test set includes unknown and unavailable products/business facts |
| Unsafe order action from ambiguity | Require explicit structured confirmation and full server validation | Ambiguous-dialog and duplicate-submit tests |
| Personal-data leakage | Minimize context, redact logs, authorize order lookup, define retention | Privacy review and cross-account authorization tests |
| Prompt manipulation or tool misuse | Treat message text as untrusted data; allowlist tools/actions; validate all arguments | Adversarial test cases and audit logs without secrets |
| Poor recommendations | Restrict candidates to available catalog and disclose recommendation basis where practical | Offline relevance/grounding evaluation with approved sample data |
| Service outage/latency | Fall back to deterministic menu/navigation and clear handoff/status messaging | Dependency failure tests |

Model/provider selection, data-processing terms, cost ceiling, response latency, evaluation threshold, and human-handoff procedure require a later architecture decision. AI is not a Phase 0 or Phase 1 dependency.

## 8. Native Android application

### 8.1 Purpose and system role

A later native Android app using Kotlin and Jetpack Compose may provide mobile-optimized access to authentication, menu, ordering, tracking, loyalty, and customer profile capabilities. It will consume the same versioned application contracts as the website rather than duplicate backend rules.

### 8.2 Justification

- Kotlin is the primary modern language for native Android development.
- Compose supports declarative, reusable UI and testable state management.
- Native integration can support secure local credential storage, notifications, accessibility APIs, and lifecycle-aware connectivity.

### 8.3 Limitations and controls

- A separate client increases testing, accessibility, device compatibility, and release maintenance.
- Offline data may become stale; cached catalog/status must show refresh state, and checkout must revalidate online.
- Tokens use platform-appropriate protected storage and are excluded from logs/backups as applicable.
- Push notifications, if approved, reveal minimal lock-screen content and deep-link only after authorization.
- Android SDK level, architecture, navigation, networking library, persistence, and Play distribution remain deferred decisions.

## 9. Omnichannel integration and the existing POS

### 9.1 Purpose

The intended integration prevents staff from maintaining independent menu/order data for each channel and allows online orders and fulfillment status to pass through controlled business workflows.

### 9.2 Boundary

Public clients and Messenger never access POS internals. A versioned, authenticated adapter/service boundary validates and maps messages between the shared backend and existing POS. The POS assessment must identify authoritative systems before any synchronization code is written.

### 9.3 Required safeguards

- stable identifiers and explicit schema versions;
- idempotent commands/events and transactional outbox/inbox patterns where suitable;
- retry with backoff plus quarantine/dead-letter review;
- validation without guessing mappings or prices;
- event/status history for reconciliation;
- least-privilege service identities and rotated credentials; and
- documented offline/conflict behavior.

The integration mechanism is not selected in Version 0.1 because the existing POS architecture has not yet been assessed.

## 10. Rollout sequence and evidence gates

```mermaid
flowchart LR
    A[Phase 0: specification] --> B[Phase 1: typed tested web foundation]
    B --> C[Public website and menu/order domain]
    C --> D[Secure shared backend and RLS]
    D --> E[Customer tracking and loyalty]
    E --> F[Assessed POS integration]
    F --> G[Messenger webhook and evaluated assistant]
    F --> H[Native Android client]
```

Each transition requires updated requirements, threat/privacy review where relevant, automated tests, build/lint/type-check evidence, documentation, and an architecture decision when the choice is consequential. Later channels must consume proven shared services rather than race ahead of the backend.

## 11. Data minimization by channel

| Channel | Intended minimum data use | Data that must remain server-side |
|---|---|---|
| Public website | Published business/catalog content and anonymous operational telemetry if approved | Administrative credentials, drafts, private customer/order data |
| Authenticated web/Android | Customer's authorized profile, cart, orders, loyalty, and session metadata | Service credentials, other customers' data, internal integration details |
| Messenger | Platform sender reference and conversation data required for supported request, under a defined retention policy | Platform secrets, service-role keys, unrestricted order/customer records |
| POS adapter | Minimum mapped product/order/status fields required by the integration contract | Customer data not required by the POS workflow, public-client credentials |

Specific retention periods and analytics choices are `TODO: Confirm with Brew ni Cat owner.`

## 12. Deferred and rejected-for-now ideas

- Unnecessary IoT devices, QR scanners, receipt printers, blockchain, or unrelated analytics are not part of the current emerging-technology plan.
- A separate database per channel is rejected because it creates inconsistent products, prices, orders, and loyalty balances.
- Generative AI as an order authority is rejected; it may only assist within validated application boundaries.
- Delivery technology is deferred until the owner confirms delivery scope and policy.
- Storage, notifications, analytics, and serverless functions are introduced only if a requirement justifies them.

## 13. Review checklist

Before marking any technology **Implemented** or **Tested**, record its installed version/license, configuration boundary, threat/privacy considerations, test commands and literal results, failure/degraded mode, deployment procedure, monitoring ownership, and rollback/removal approach. Unverified capabilities remain **Planned**.

## 14. Phase 2 Supabase Catalog Increment

Phase 2 brings cloud data into scope only because the existing Supabase catalog is the confirmed source of current menu names and prices. This is a genuine cloud-computing role: one production catalog can serve the POS and future customer channels without transcribing stale posters or creating a second database.

**Purpose and role:** The browser requests approved fields from `categories` and `items` at runtime, then a typed mapper normalizes category membership, pipe-delimited flavors, JSON variants, current prices, optional combo descriptions, and availability. CI/builds do not contact Supabase.

**Credential and trust boundary:** The client accepts only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. It disables session persistence because Phase 2 has no authentication. A privileged key is not imported, bundled, logged, or used as a public fallback.

**Observed access history:** Initial public probes returned HTTP 200 and zero catalog rows while a controlled privileged read-only comparison confirmed six categories and sixteen items. After RLS was manually disabled on the relevant catalog tables, the publishable runtime returned the current 6-category/16-item catalog and the site rendered it. The application did not weaken RLS or mutate business data.

**Current limitation:** Access depends on table grants rather than tested least-privilege RLS. HEAD-only/no-body probes found unrelated business tables publicly reachable. Restoring RLS and adding explicit intended-catalog-only anonymous `SELECT` policies is a production blocker; public writes were not tested.

**Scope limit:** Authentication, customer/order data, writes, realtime, Storage, Edge Functions, loyalty, Messenger, Android, and POS synchronization remain outside Phase 2. Supabase JavaScript 2.112.3 is the only newly installed integration library.

## 15. Phase 3 WebGL and Motion Increment

Phase 3 adds a three.js and GSAP presentation layer in PR #23 (ADR-014 and ADR-015). It is decorative: every page keeps its full HTML content and controls, and the ordering path works without it.

**Purpose and role:** three 0.186.1 renders the home showcase, the menu hero, the gallery ring, the visit stage, the ambient page backdrops and the cart, checkout and not-found state scenes from `src/components/three/`. gsap 3.15.0 (ScrollTrigger and SplitText) drives entrances, scroll reveals, overlay exits and page transitions from `src/components/motion/`. Both run only in the browser: scenes load through `next/dynamic` with `ssr: false` and share the GSAP ticker.

**Accessibility and fallback:** Canvases are `aria-hidden`, and every control is ordinary HTML. Under `prefers-reduced-motion`, or on a device without WebGL 2, the static page renders and nothing animates. Rendering pauses while a canvas is off screen, and the WebGL context is released when a scene unmounts.

**Assets and data:** Models are built in code. The Studio Small 09 HDRI (CC0, Poly Haven), with a half-size copy for phones, and the cat sticker are bundled under `public/three/`, the photo textures are the shop's own local menu and gallery photos, and fonts are self-hosted through `next/font`. No runtime CDN is contacted. The layer fetches no catalog or customer data and sends nothing; the cart toss only receives the added item's local photo, color and name from the order dialog.

**Measured cost:** In the PR #24 click-through on an integrated GPU, the phone and tablet profiles held 60 fps idle and 35–56 fps while scrolling, and the 1440 px desktop profile ran at 22–31 fps. The order-summary scene stalls once for about one second. Frame-budget tuning is in the Backlog, and the physical-phone check (`MAN-P4-007`) is still pending. After the home intro was found to load slowly and stutter on low-end Android phones, phones got a lighter tier on 2026-10-25 (ADR-014, PR #44).

**Menu 3D viewer (PR #32):** each menu card can open a 3D preview of that item. A registry maps the item, its size and its flavor to a model built in code, and the viewer uses the same renderer, studio lighting, post-processing and frame-budget governor as the other scenes. One viewer scene runs at a time, and its WebGL context is released when the dialog closes. The View in 3D button appears only when the 3D layer runs, so the card photo, the static menu and the order dialog remain the full fallback. The viewer adds no dependency and fetches nothing.

**Update (ADR-018):** the View in 3D button and dialog were replaced by live 3D cards drawn through one shared WebGL stage; the registry above now also falls back to a generic model by category.

**Scope limit:** The Phase 3 cart, checkout and order summary added no runtime dependency; `three` and `gsap` are the only Phase 3 runtime additions.
