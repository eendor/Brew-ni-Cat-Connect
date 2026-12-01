# Brew ni Cat Connect — System Architecture

**Version:** 0.1 Draft\
**Date:** 2026-10-18; status note 2026-11-30\
**Document status:** Living architecture baseline\
**Implementation status:** Phases 1 and 2 are merged; Phase 2 passed Renier's independent QA (PR #6). Phase 2 implements the public showcase and typed browser-runtime Supabase catalog reads; the publishable runtime renders 6 categories/16 items. Phase 3 adds client-side ordering (a `localStorage` cart, checkout and a copy-to-send order summary, with no server writes) and the three.js and GSAP experience layer (§18). RLS is manually disabled and unrelated business tables are publicly reachable, so production security hardening remains blocked. Server-side orders, customer data, authentication, realtime, Messenger, Android, and POS integration remain Planned or Deferred.

**Current status (2026-11-30):** The website, the Android app (1.0.8) and the POS integration are live, online pickup orders opened on 2026-11-02, and the Messenger assistant answers people with a role on the Meta app. Phase 9 (QA) is in progress, and the final presentation is on 2026-12-03. The sections below keep their dated history, and [`development-log.md`](development-log.md) records every later change.

## 1. Architecture objective

Brew ni Cat Connect is a customer-facing omnichannel platform that complements the existing Brew ni Cat POS. Its website, future Android application, future Messenger assistant, and controlled POS integration should use a shared backend and one set of validated business rules. It is not a replacement or reimplementation of the POS.

The design prioritizes:

- mobile-first public and ordering experiences;
- one canonical customer-facing catalog/order/loyalty model;
- server-side validation for every business effect;
- least-privilege access and explicit trust boundaries;
- incremental delivery, beginning with documentation and a web foundation;
- replaceable, versioned integration boundaries; and
- accurate behavior under retries, partial failure, and offline conditions.

## 2. Context view

```mermaid
flowchart TB
    Customer((Customer))
    Staff((Authorized shop staff))
    Web[Responsive website\nNext.js / React / TypeScript]
    Android[Future native Android app\nKotlin / Compose]
    Messenger[Future Messenger channel]
    Shared[Shared application/backend boundary]
    Supabase[(Planned Supabase\nAuth + PostgreSQL + Realtime)]
    Adapter[Future POS integration adapter]
    POS[Existing Brew ni Cat POS\nexternal to this project boundary]
    Meta[Meta Messenger Platform\nexternal service]

    Customer --> Web
    Customer --> Android
    Customer --> Messenger
    Staff --> POS
    Web --> Shared
    Android --> Shared
    Messenger --> Meta
    Meta --> Shared
    Shared --> Supabase
    Shared <--> Adapter
    Adapter <--> POS
```

**Current reality:** Phase 2 retains the Phase 1 Next.js foundation and replaces placeholders with real Home, Menu, About, Gallery, and Contact routes. It adds approved local media, factual business configuration, and a typed read-only Supabase catalog adapter. The app has no authentication, customer/order data, write operation, ordering service, realtime, Messenger, Android, or POS synchronization. Current publishable catalog reads return and render 6 categories/16 items; loading, empty, and error states remain implemented/tested fallbacks.

### 2.1 Phase 1 as-built boundary

```mermaid
flowchart LR
    Browser[Customer browser] --> Next[Next.js App Router public shell]
    Next --> Routes[Static public routes\n/ /menu /about /gallery /contact]
    Next --> Components[React layout/UI components\nheader, mobile navigation, footer]
    Components --> Tokens[Tailwind CSS + project-owned tokens]

    Vitest[Vitest + Testing Library] --> Components
    Playwright[Playwright Chromium] --> Next
    CI[GitHub Actions validation] --> Checks[audit, format, docs, lint, type-check, unit tests, build]
```

The only client-side state in this increment controls the accessible mobile navigation. The routes render development placeholders and confirmed project identity only. There are no effectful business operations, cookies introduced by application code, customer records, API routes, server actions, or external-service calls.

## 3. Proposed container and trust-boundary view

```mermaid
flowchart TB
    subgraph TB0[Trust Boundary 0 — Untrusted public/customer devices]
        Browser[Browser / installed web experience]
        Mobile[Future Android client]
    end

    subgraph TB1[Trust Boundary 1 — External platform]
        Meta[Meta Messenger Platform]
    end

    subgraph TB2[Trust Boundary 2 — Brew ni Cat Connect server environment]
        NextServer[Next.js server runtime\npublic rendering + backend-for-frontend]
        AppServices[Application services\nvalidation, authorization, pricing, orders, loyalty]
        Webhook[Future Messenger webhook\nsignature validation + normalization]
        Integration[Future POS integration service\nversioning + idempotency + reconciliation]
        Jobs[Future controlled background jobs/outbox worker\nonly if required]
    end

    subgraph TB3[Trust Boundary 3 — Managed cloud data platform]
        Auth[Supabase Auth]
        DB[(PostgreSQL with constraints and RLS)]
        RT[Realtime subscriptions]
        Storage[Storage\nonly if requirements justify it]
    end

    subgraph TB4[Trust Boundary 4 — Existing shop system]
        POSAPI[Approved POS integration boundary]
        POSDB[(Existing POS data\nnever public)]
    end

    Browser -->|HTTPS; public or user session| NextServer
    Mobile -->|Future HTTPS; user session| AppServices
    Meta -->|Future signed HTTPS webhook| Webhook
    Webhook --> AppServices
    NextServer --> AppServices
    AppServices -->|Scoped user/server access| Auth
    AppServices -->|Validated queries/transactions| DB
    Browser -.->|Future authorized subscription| RT
    Mobile -.->|Future authorized subscription| RT
    DB -->|Approved change events| RT
    RT -.->|Authorized notification| Browser
    RT -.->|Authorized notification| Mobile
    AppServices -.->|Approved asset operations| Storage
    AppServices -->|Outbox/commands when required| Jobs
    Jobs --> Integration
    Integration <-->|Future authenticated versioned contract| POSAPI
    POSAPI --> POSDB
```

Arrows show logical data flow, not a final deployment topology. Direct client-to-Supabase access may be used for specifically approved operations only when RLS and policy tests enforce the same authorization guarantees. Privileged operations, external integrations, pricing, order creation, and loyalty mutation remain server-controlled.

## 4. Component responsibilities and status

| Component | Responsibility | Status in Version 0.1 |
|---|---|---|
| Next.js App Router web application | Public business content, responsive customer UI, route boundaries, later authenticated ordering screens | **Implemented through Phase 3** using Next.js 16.3.8; Phase 2 merged after Renier's independent QA (PR #6) |
| React component layer | Accessible, reusable presentation and interaction components | **Implemented through Phase 3:** shared shell, public sections, gallery, menu catalog/cards/states, factual routes, cart and checkout, and the 3D page wrappers (§18) |
| TypeScript types/configuration | Compile-time types for UI, configuration, catalog mapping, and later integration boundaries | **Implemented for the public UI and menu catalog boundary**; ordering/customer contracts remain later work |
| Tailwind CSS presentation layer | Project-owned design tokens, responsive layout, focus styles, and reduced-motion baseline | **Implemented** using Tailwind CSS 4.3.3; dark Night Shift Glow tokens since PR #23 (ADR-014); light Daylight Glass tokens with frosted glass panels since PR #68 (ADR-022); iOS 27 building blocks and a night theme with a day/night toggle since PR #71 (ADR-023, ADR-024) |
| Client cart and checkout (Phase 3) | Catalog-priced cart domain, persisted cart context, cart drawer/page, and checkout producing a send-to-shop order summary | **Implemented client-side** in PRs #7 and #14, with checkout field validation in `src/lib/ordering/validation.ts` (PR #20); server-side order creation and revalidation (FR-021, FR-024, FR-025) remain planned |
| Motion layer | `ScrollMotion` scroll hook, GSAP motion director, route curtain, overlay presence and the `template.tsx` page wrapper | **Implemented** in PR #16, refined in PRs #17 and #18, moved to GSAP in PR #23 (ADR-015, §18); off under reduced motion |
| Automated verification boundary | Component behavior, route smoke checks, representative-width overflow checks, type/lint/build gates | **Implemented:** Vitest/Testing Library, Playwright (`chromium` and `chromium-3d` projects, §18.3) and GitHub Actions; CI runs every check except Playwright |
| Backend-for-frontend/application service layer | Authenticate/authorize, validate requests, calculate authoritative outcomes, coordinate transactions, expose channel-neutral use cases | Proposed; interfaces evolve with requirements |
| Public Supabase catalog client | Read current approved categories/items through public configuration | **Implemented in Phase 2; live 6-category/16-item response verified** |
| Supabase Auth | Customer identity and session lifecycle | Selected for a later phase; sign-in methods and provider configuration remain undecided |
| PostgreSQL | Canonical customer-facing data, constraints, order snapshots/history, loyalty ledger | Planned for Phase 4; schema not yet approved |
| Row Level Security | Enforce least-privilege database access | **Current blocker:** RLS manually disabled; public table grants expose catalog and unrelated business relations. Restore/test intended-catalog-only policies before production |
| Realtime | Authorized order-status refresh notifications | Planned after canonical states exist |
| Messenger webhook | Verify Meta requests, normalize messages, invoke shared services, return policy-compliant responses | Deferred to Phase 7; built in Phase 7 (PR #106, §22) |
| Conversational assistant | Grounded interpretation/discovery; never transaction authority | Candidate within Phase 7 subject to evaluation |
| Native Android client | Mobile UI consuming the same versioned backend contracts | Deferred to Phase 8 |
| POS integration adapter | Isolate legacy details, map versioned contracts, deduplicate, retry, and reconcile | Deferred to Phase 6 pending POS assessment |
| Background processing | Reliable asynchronous webhook/POS/event work where a requirement needs it | Not selected; add only with documented need |

## 5. Logical layers

The implementation should keep dependencies directed inward toward domain rules:

```text
Channel UI / Transport
        |
        v
Use cases / Application services
        |
        v
Domain rules and typed results
        |
        v
Ports (repositories, identity, messaging, POS)
        |
        v
Adapters (Supabase, Meta, POS, platform APIs)
```

- UI/routes translate user actions into use-case inputs and render typed outcomes.
- Application services coordinate authorization, validation, transactions, and idempotency.
- Domain modules contain testable calculations and state-transition rules without framework coupling.
- Ports describe capabilities; adapters contain provider-specific code.
- No channel owns a separate implementation of pricing, loyalty, or order-transition rules.

This is a proportional modular architecture, not a requirement to create independent microservices. A modular monolith is preferred initially to reduce operational complexity; deployment separation is introduced only for a measured scaling, isolation, or platform constraint.

## 6. Shared backend contract

All channels should ultimately invoke the same channel-neutral use cases:

| Domain capability | Web | Android | Messenger | POS adapter |
|---|---:|---:|---:|---:|
| Read published business/catalog data | Yes | Future | Future | Only as integration requires |
| Manage customer identity/profile | Later | Future | Account linking only if approved | No direct customer session |
| Build/validate cart | Phase 3 client-side cart (PRs #7, #14) | Future | Future guided draft | No |
| Submit an order idempotently | Later | Future | Future confirmed flow | Receives mapped online order |
| Read authorized order state | Later | Future | Future after secure linking | Supplies/receives approved state updates |
| Loyalty/favorites | Later | Future | Only if justified | Only approved integration data |

“Same backend” means shared domain rules, identifiers, and canonical records—not necessarily that every client receives identical endpoints or permissions. Channel-specific adapters may reshape presentation while preserving the same authorization and business invariants.

## 7. Data ownership and sources of truth

Version 0.1 distinguishes business stewardship, system of record, and integration authority. Final legal/controller roles and retention policies require confirmation.

| Data domain | Current / planned system of record | Authority/stewardship | Notes |
|---|---|---|---|
| Public business identity, location, variable-hours notice, and contact/social facts | Phase 2 typed site configuration sourced from the confirmed client brief; future maintenance UI/CMS remains undecided | Brew ni Cat | Publish only confirmed values; promotions and future maintenance workflow remain owner decisions |
| Customer authentication credential material | Supabase Auth when activated in Phase 4 | Authentication provider processes credentials under configured terms; business role requires privacy review | Application must never store plaintext passwords |
| Customer profile | Shared PostgreSQL backend | Customer supplies data; Brew ni Cat intended business steward, subject to confirmation | Collect only fields required by approved features |
| Product/category/public variants and flavors | Existing Supabase `categories` and `items` catalog, read-only in Phase 2 | Brew ni Cat | Publishable reads currently succeed; POS-hardcoded add-ons are not treated as live catalog data; avoid bidirectional edits |
| Published price and availability | Existing Supabase `items.variants_json` and `items.is_available`, read-only in Phase 2 | Brew ni Cat | Live browse values render; RLS-disabled exposure is not least privilege, and a later checkout server must still revalidate authoritative current values |
| Online order request and immutable item/price snapshot | Shared backend initially proposed | Brew ni Cat | POS receives through a controlled interface; final ownership depends on integration design |
| Acceptance and fulfillment status | Authority undecided pending shop/POS workflow analysis | Authorized shop process | Customer-visible backend state must reconcile rather than guess |
| Order status history/audit metadata | Shared backend plus required POS audit | Brew ni Cat | Append/history-oriented; retention to be defined |
| Loyalty ledger and balance | Shared backend proposed | Brew ni Cat | Ledger transactions are authoritative; clients display derived results |
| Messenger event identifiers/content | Minimum server-side records required for processing and policy | Platform/customer/business roles require privacy review | Define minimization and deletion/retention before launch |
| Operational logs | Hosting/database/integration logging stores | Brew ni Cat/project operator as documented | Redact secrets and unnecessary personal data; restrict access |

No POS field-level authority is assumed until the existing POS schema, business process, and failure modes are analyzed and recorded in an architecture decision.

## 8. Primary data flows

### 8.1 Public content/menu read

1. Browser requests a public route over HTTPS.
2. Next.js renders/cache-controls approved published data according to freshness needs.
3. The data layer returns public fields only.
4. Customer receives semantic HTML and progressive client behavior.

Failure: serve a usable error/empty state; never replace unknown business facts with generated content. Availability-sensitive records must not use a cache policy that hides critical changes beyond the approved threshold.

### 8.2 Authenticated customer operation

1. Customer establishes a session with the configured authentication flow.
2. Client sends a request with session proof and an idempotency key for effectful retryable operations.
3. Server validates input, authenticates identity, authorizes resource ownership/role, and invokes a domain use case.
4. Database constraints/RLS provide defense-in-depth.
5. A typed, minimal result returns; logs contain correlation metadata but no credential/secret.

### 8.3 Order creation transaction

```mermaid
sequenceDiagram
    actor Client
    participant API as Application service
    participant Catalog as Catalog repository
    participant DB as PostgreSQL transaction
    participant Outbox as Integration outbox (future)

    Client->>API: Checkout command + idempotency key
    API->>API: Authenticate, authorize, validate shape
    API->>Catalog: Load current products/options/availability
    Catalog-->>API: Canonical current records
    API->>API: Calculate authoritative snapshots/totals
    API->>DB: Begin transaction, check idempotency key
    DB->>DB: Insert order, item snapshots, initial history
    DB->>Outbox: Insert integration event when POS integration exists
    DB-->>API: Commit one order and reference
    API-->>Client: Pending order reference and current status
```

The outbox is a proposed reliability pattern, not an implemented component. Payment behavior remains unspecified pending owner approval.

### 8.4 Status update/realtime

An authorized shop/POS workflow proposes a valid transition. The server checks the expected prior state and actor permission, records new state and history transactionally, then emits/permits an authorized refresh notification. Clients treat notification payloads as hints and fetch canonical state. Stale or invalid transitions do not overwrite newer state.

### 8.5 Messenger

Meta sends a signed event to a server-only webhook. The webhook verifies signature/freshness and deduplicates before invoking shared services. Any assistant is grounded in approved data and has an allowlisted action surface. Order-specific data requires an approved secure linking flow. Platform tokens and webhook secrets never enter client code.

### 8.6 POS synchronization

The integration adapter exchanges only a versioned, minimal contract. It maps stable identifiers, validates messages, deduplicates, retries safely, quarantines unmappable/conflicting records, and supports reconciliation. Neither browser, Android, nor Messenger connects directly to the POS or its database.

As built: the website and the POS app share one Supabase database, and online orders reach the POS through it (§19).

## 9. Authentication and authorization architecture

### 9.1 Authentication

- Supabase Auth is planned for customer identity after Phase 4 design.
- Exact sign-in methods, verification requirements, and account recovery policy are `TODO: Confirm with Brew ni Cat owner.`
- Secure, HTTP-only cookies are preferred where an applicable server-rendered web session design supports them; final session architecture must be documented before implementation.
- Android tokens use platform-protected storage when the app is introduced.
- Messenger platform identity is not automatically equivalent to a Brew ni Cat customer account.
- POS and other integrations use distinct non-human service identities, never customer credentials.

### 9.2 Authorization

- Deny by default.
- Customer may access only their own protected profile, orders, favorites, and loyalty records.
- Shop/staff permissions require a separately defined role model and administration boundary; no admin UI is assumed in Version 0.1.
- RLS protects direct database access paths; application checks protect use-case semantics and privileged operations.
- Service-role keys bypassing RLS stay server-only and are used narrowly.
- Authorization tests cover cross-account reads/writes and role escalation attempts.

## 10. Security and privacy boundaries

| Boundary crossing | Threats | Required controls |
|---|---|---|
| Customer device → web/application service | Tampering, injection, replay, credential abuse, automation | HTTPS, schema validation, server calculations, secure session, CSRF protection where applicable, rate limits, idempotency |
| Customer client → realtime service | Cross-account subscription, metadata leakage, stale events | Authenticated scoped topics/RLS, minimal payload, re-fetch canonical record |
| Meta → Messenger webhook | Forged request, replay, event flood, malicious text | Signature/freshness verification, idempotency, rate limit, schema validation, allowlisted actions |
| Application → Supabase | Excess privilege, secret exposure, SQL/data leak | Environment secrets, separated roles/projects, parameterized access, RLS, audited migrations, log redaction |
| Shared backend → POS adapter | Spoofed service, schema mismatch, duplicates, conflict | Mutual/strong service authentication as supported, versioned schema, stable IDs, idempotency, reconciliation, least privilege |
| Build/deployment → production | Supply-chain compromise, secret leak, unreviewed migration | Lockfile, dependency/license review, protected secrets, CI checks, reviewed migrations, controlled deployment/rollback |

Privacy architecture follows data minimization and purpose limitation. Retention, deletion, data-subject request handling, analytics, incident response, and vendor-processing details will be completed in the security/privacy and deployment phases with consideration for RA 10173. No production personal data belongs in development fixtures, screenshots, commits, or test output.

## 11. Reliability and failure architecture

- **Idempotency:** order creation, loyalty awards/redemptions, inbound webhook events, and POS messages need stable deduplication keys.
- **Transactions:** order + items + initial history and loyalty ledger mutations must preserve atomic invariants.
- **Retries:** use exponential backoff with bounded attempts and jitter; do not retry permanent validation/authorization errors.
- **Outbox/inbox:** use when reliable cross-system event delivery is introduced; do not make a database commit and remote call appear atomic.
- **Reconciliation:** compare shared-backend and POS states by stable identifiers; surface unresolved conflicts for authorized review.
- **Degraded mode:** public pages should remain usable when optional services fail; checkout clearly reports unconfirmed outcomes; realtime falls back to refetch/polling; conversational help falls back to deterministic navigation.
- **Observability:** structured logs, correlation IDs, metrics, and actionable alerts without secrets or unnecessary personal data.
- **Backup/recovery:** define Supabase/database backup availability, restore responsibility, recovery objectives, and restore testing before production.

Exact availability, recovery, performance, and retention targets belong in non-functional requirements and must be tested against realistic capacity.

## 12. Deployment and environment topology

The hosting provider for the Next.js runtime is not selected in Version 0.1. The logical environments are:

| Environment | Purpose | Data rule |
|---|---|---|
| Local development | Developer feedback and unit/component testing | Synthetic fixtures or data labeled `MOCK DATA — FOR DEVELOPMENT ONLY` |
| Test/preview | Integration, review, and automated checks | Isolated synthetic data; no production secrets |
| Production | Customer/business operation after approval | Confirmed business data and minimized customer data |

Each environment should have separate credentials and, where practical, separate backend projects/resources. `.env.example` documents variable names only. Secrets live in approved local/deployment secret stores, are scoped/rotated, and never committed.

Database schema changes use reviewed, version-controlled migrations with a forward/rollback or corrective plan appropriate to the change. Application releases must remain compatible across staged schema/client rollout.

## 13. Repository boundaries

The Phase 2 as-built structure extends the Phase 1 foundation only where the showcase and catalog boundary require it:

```text
src/
  app/                 # App Router layout, public routes, loading/error/not-found states
  components/
    layout/            # site header, mobile navigation, footer
    ui/                # narrow reusable presentation components
  config/              # typed site navigation/project configuration
tests/
  unit/                # Vitest + Testing Library component/page behavior
  e2e/                 # Playwright route, mobile-menu, 404, and width smoke tests
.github/workflows/      # lightweight pull-request/push validation
docs/                   # version-controlled specification and evidence
```

`src/lib/menu`, `src/lib/supabase`, `src/types`, and menu/public UI components now exist for the justified Phase 2 read boundary. Server ordering, customer-domain, mutation, authentication, and broad integration directories remain absent until an approved capability needs them.

Rules:

- Mark server-only modules and prevent import into client bundles.
- Keep provider SDK calls behind adapters rather than throughout UI components.
- Keep validation schemas close to their boundary and domain invariants in domain modules.
- Prefer feature cohesion over deeply generic abstractions.
- Do not add `android/`, Messenger, POS adapter, or database structure before its phase and architecture decision justify it.

## 14. Key architecture decisions and open questions

### Direction established in Version 0.1

1. Use Next.js App Router, React, and TypeScript for the web foundation.
2. Prefer an initial modular monolith over microservices.
3. Plan Supabase for PostgreSQL/auth/realtime, gated by schema, RLS, and privacy design.
4. Keep business rules in shared server/domain modules; clients are not transaction authorities.
5. Build native Android later with Kotlin/Compose against versioned shared contracts.
6. Integrate Messenger later only through a secured server-side webhook.
7. Isolate the existing POS behind an assessed, authenticated adapter; never expose its tables directly.

These decisions are recorded in [`decisions.md`](decisions.md) with context, alternatives, consequences, and status; later architecture changes must keep the records synchronized.

### Open questions

- Hosting/runtime and regional deployment choice for the Next.js application.
- Approved customer authentication methods and required profile data.
- Catalog, price, availability, order acceptance, and fulfillment sources of truth after POS assessment.
- Staff/admin access boundary and role model.
- Payment/pickup/cancellation/loyalty business policies.
- Delivery scope: `TODO: Confirm with Brew ni Cat owner.`
- Final realtime performance/freshness target and polling fallback limits after validating the preliminary NFR-004 target.
- Final backup/restore objectives and incident contacts after validating the preliminary NFR-009 targets.
- Messenger account linking, data retention, human handoff, and whether AI passes a documented value/risk evaluation.
- Android minimum API level, notification scope, and distribution process.

## 15. Architecture validation gates

Before each later phase begins:

1. Link scope to functional and non-functional requirement IDs.
2. Update the context/data-flow diagrams to match the intended increment.
3. Record consequential decisions and threat/privacy considerations.
4. Define typed/versioned interfaces and their ownership.
5. Add success, failure, authorization, retry, and rollback test cases.
6. Run lint, type checking, tests, and production build; record literal results.
7. Review database migrations/RLS/integration contracts where applicable.
8. Update development log and evidence without marking unexecuted work as tested.

The Phase 1 foundation is **Tested and merged**. Phase 2 showcase/catalog code is in **Testing / Review**; live public rows are **Implemented**, verified at five widths, and covered by passing final local follow-up gates plus both hosted workflows for evidence head `975561b`. Independent review remains pending. The current manually RLS-disabled exposure is a production security blocker. Every mutation, customer-data, backend, or additional-channel entry remains **Planned** or **Deferred** until implementation and evidence exist.

## 16. Requirements traceability

| Architecture concern | Functional requirements | Principal non-functional requirements |
|---|---|---|
| Public web and catalog presentation | FR-001–FR-016 | NFR-001, NFR-005, NFR-029–NFR-035 |
| Shared cart, ordering, and tracking services | FR-017–FR-030, FR-044–FR-049 | NFR-002–NFR-010, NFR-015, NFR-038 |
| Supabase authentication, customer data, and RLS | FR-031–FR-043 | NFR-013–NFR-019, NFR-023–NFR-027 |
| Loyalty domain and transaction boundary | FR-050–FR-057 | NFR-006, NFR-014–NFR-015, NFR-021, NFR-025, NFR-038 |
| Messenger webhook/assistant adapter | FR-058–FR-064, FR-100–FR-110 | NFR-018, NFR-022–NFR-028 |
| Android channel adapter | FR-065–FR-070 | NFR-019, NFR-025, NFR-028, NFR-036 |
| POS adapter, mapping, and reconciliation | FR-071–FR-081 | NFR-006, NFR-008, NFR-021–NFR-022, NFR-038 |
| Owner changes in the POS, live website content, mini-games, advertising | FR-082–FR-091, FR-093 | NFR-008, NFR-021, NFR-029–NFR-030, NFR-034 |
| Theme script, toggle and 3D studio colors | FR-092 | NFR-029, NFR-034 |
| Cross-cutting transport, operations, and delivery | Applicable FRs above | NFR-011–NFR-012, NFR-017, NFR-020, NFR-037–NFR-040 |

## 17. Phase 2 As-built Catalog and Media Boundary

```mermaid
flowchart LR
    Visitor[Customer browser]
    Next[Next.js public routes]
    UI[Typed menu and showcase components]
    Mapper[Catalog fetch + defensive mapper]
    PublicClient[Supabase public client]
    RLS{{Existing Data API / RLS boundary}}
    Catalog[(categories + items)]
    Assets[(Approved local logo + 19 curated photos)]

    Visitor --> Next
    Next --> UI
    UI --> Mapper
    Mapper --> PublicClient
    PublicClient -->|SELECT explicit catalog fields| RLS
    RLS --> Catalog
    UI --> Assets
```

### 17.1 Runtime and build behavior

The Menu component begins retrieval after browser render. `getPublicSupabaseClient()` validates only the public URL and publishable-key variables, disables authentication persistence/refresh, and issues explicit `SELECT` projections for `categories` and `items`. `fetchPublicMenu()` centralizes the two reads; `mapMenuCatalog()` converts nullable/untrusted row shapes into immutable application types and rejects malformed names/prices/options.

**Update (2026-11-04, PR #92):** `fetchPublicMenu()` returns `websiteMenu(mapMenuCatalog(...))`, which leaves out the Take-out Box and Cat Treats categories and items because both are sold only at the shop. The Menu, cart and reorder use this list. `loadMenuFacts()` still maps the full menu, so the take-out box fee keeps its POS price.

**Update (2026-11-05, PR #95):** `websiteMenu()` also leaves out Bottled Water, so the Menu, cart and reorder no longer list it. Cat-Tastic Drinks keeps its other drinks, and the POS keeps selling Bottled Water.

Compilation, CI, and static route generation do not contact Supabase. Missing public variables throw a customer-safe configuration error consumed by the menu error state. API errors produce retry; a successful zero-row response produces the empty state. Neither path leaks raw error details.

2026-10-30 (PR #69): rendering a page now reads the saved site content and the menu prices on the server with the same publishable key; see §20. When the public variables are missing, as in the CI validation job, the build makes no Supabase request and uses the fallback copy.

### 17.2 Data ownership and source of truth

- Supabase is authoritative for current category, item, price, variant/flavor, optional combo-description, and availability fields.
- The old poster images are non-authoritative visual references and never feed structured price data.
- The existing POS was inspected as a schema reference only; Brew ni Cat Connect does not expose or modify POS tables.
- The application uses alphabetical category/item order because no database display-order field was discovered.
- POS-hardcoded add-ons are not represented as live public facts.

### 17.3 Access blocker and required change boundary

Initial public credential probes returned HTTP 200 and zero rows; a controlled privileged read-only comparison found six categories and sixteen items. That is retained as **BEFORE** evidence. After RLS was manually disabled, the website publishable identity returned the current 6-category/16-item catalog. The application/follow-up made no database, RLS, or business-data change.

The required production follow-up is to restore RLS and add a separately reviewed public view or explicit minimum-field/row `SELECT` policies. Verification must run as the anonymous/public role and prove that approved catalog fields are readable while internal/customer/business records and all writes remain denied. Current HEAD-only/no-body probes found unrelated business relations publicly reachable, and writes were not tested. The browser must never receive privileged credentials.

### 17.4 Media and privacy boundary

The official logo and 19 selected approved shop/customer images ship from `public/images`. Next.js Image supplies responsive sizing and optimization. Alternative text is generic and factual; it does not name customers or infer personal/sensitive attributes. The application does not add customer-recognition, analytics, upload, or external media-processing services.

## 18. WebGL Experience and Motion Layers (PR #23)

```mermaid
flowchart LR
    Page[Server-rendered page: full static content]
    Gate{WebGL 2 and motion allowed?}
    Dyn[next/dynamic, ssr: false]
    Scenes[Scene modules: plain three.js]
    Ticker[Single gsap.ticker loop + ScrollTrigger]
    Cart[useCart addItem]
    Toss[requestCartToss event]
    Motion[Motion director + route curtain + overlay presence]

    Page --> Gate
    Gate -- no --> Page
    Gate -- yes --> Dyn --> Scenes
    Scenes --> Ticker
    Cart --> Toss --> Scenes
    Page -- data-split / data-rise / data-unveil --> Motion
```

### 18.1 Modules

| Path | Role |
| --- | --- |
| `src/components/three/engine/` | Renderer setup (Neutral tone mapping since PR #70, before it ACES; sRGB; shadows) with per-canvas release, cached HDRI environment (the half-size file on every device) that retries after a failed download, procedural PBR texture generators, post-processing (depth of field, bloom, tone mapping, grain and SMAA over one scene draw a frame) with shader precompiling, leaner shaders for lit materials (`lean-shaders.ts`), shared frame loop, device quality (a lite tier only with `?quality=lite`) and reduced-motion checks, frame budget, and start gates (`whenNear`, `whenIdle`, `whenCurtainSettled`) |
| `src/components/three/scenes/` | One module per scene: home showcase, menu hero, add-to-cart toss, gallery ring, visit sign and street model, ambient page backdrops, state scenes (empty cart, order ready, not found), and the shared product models |
| `src/components/three/canvas/` | Client components that own a `<canvas>`, start and dispose a scene through `useScene`, and connect ScrollTrigger |
| `src/components/three/*.tsx` | Page-level wrappers with the static fallback: `HomeShowcase`, `MenuHero`, `CartFxLayer`, `GalleryRing`, `VisitStage`, `AmbientBackdrop`, `StateScene` |
| `src/components/motion/` | `MotionDirector` (entrances and scroll reveals by data attribute, run before paint on every route), `RouteCurtain` (title-card page transitions), `usePresence` (overlay enter and exit), `ScrollMotion` (header state and hero progress) |

### 18.2 3D per route

| Route | 3D | Static fallback |
| --- | --- | --- |
| `/` | Pinned scroll showcase: PET cup with real refraction, condensation and ice (Matcha, Cat-Feine), takoyaki, fries and Buldak Carbo, with floating ice, tea leaves, coffee beans and bonito flakes; visit sign and street model in "Find us in Kabacan" on a transparent full-bleed canvas, started as the visitor nears it | Five-item photo grid, plain sign type |
| `/menu` | Full-viewport hero: backlit "THE MENU" over turning cups with matcha-green and amber rim light and floating ice, beans and leaves that dolly and fade into the catalog on scroll; plain menu cards with the shop photo across the top; Add to Order throws the item photo into the header cart button (420 ms), which bumps, before the drawer opens | Plain hero heading and the same plain menu cards |
| `/gallery` | Ambient backdrop; curved, draggable ring of the 13 gallery photos without people, with prev/next buttons and a live caption | Full photo grid (always present) |
| `/contact` | Ambient backdrop; flip-able OPEN/CLOSED sign and street model (Pulido Eatery on the left, the small Brew ni Cat unit on its right) | Plain sign type |
| `/about` | Ambient backdrop behind the page heading | Plain heading background |
| `/cart`, `/checkout` | Ambient backdrop; an empty clear cup with drifting ice and beans for an empty cart; on checkout, the cup pouring full of matcha when the order summary is ready | Static icons |
| Not found | The empty cup tipped over on a shadowed floor in front of a backlit "404" | Large "404" type |

### 18.3 Rules

- Each feature uses its own WebGL canvas. The cart canvas (only on `/menu`) sits at 60, above the header, never takes pointer events and is hidden except during a toss. The order dialog and cart drawer sit at 70, the undo toast at 80 and the route curtain at 95.
- Layout is full-bleed: section backgrounds and 3D stages span the viewport; text and grids sit in `Container` (`--shell-max` 90rem of content plus `--shell-pad` fluid gutters). Cart and checkout split into form/items and summary columns from 900 px.
- On the home page the showcase stage starts under the translucent header (negative top margin equal to the header height) so the heading, actions and item controls fit in the first screen; a bottom scrim keeps that copy at AA contrast over the glows.
- Scenes pause when off screen or when the tab is hidden, release their WebGL context on unmount or when they fail part-way through starting, and compile their shaders before they show. Scenes far down a page start when they come within 800 px of the viewport; the cart toss starts when the browser is idle.
- Page transitions and frame pacing (PR #63): while the route curtain covers the page, the shared loop skips every scene's frame. The new page's hero scene (home showcase, menu hero, ambient backdrop) builds behind the curtain and holds it closed until it has drawn its first frame (`useCurtainHold`, 1.8 s at most), so the page opens with its 3D in place; other scenes start only after the curtain has fully opened (`whenCurtainSettled`). Every scene compiles its shaders and draws once out of sight (`warmUp`) before it shows; production renderers skip three.js's blocking shader error checks. The frame budget counts frames slower than 20 ms. When more than a quarter of a second's frames miss it steps down one stage at a time and lets each stage settle before it measures again: in the home showcase and the menu hero, first shadows redrawn every third frame, then no depth of field, then the pixel ratio a step at a time (1.5×, 1.25×, 1×, never below 1×), and only then no glow. The ambient backdrop starts at the depth of field, and the menu stage's one stage draws its glass smaller and every other frame. A scene started later in the same visit begins at the stage earlier scenes reached. Desktop draws at a pixel ratio of at most 1.5 (1.75 before PR #63); `?quality=high` turns the budget off. The first stage keeps the shadows and redraws them every third frame, because switching a light's shadow off rebuilds every lit material's shader. Shadow maps are drawn at most once a frame (`shadowPacer`), and a canvas drawn through post-processing doesn't multisample, since the effects' own target is already antialiased.
- Since 2026-11-18 every device starts with the full tier, phones and integrated or software GPUs included, and a device still too slow with every stage taken keeps what it has left; lite notes saved by older versions are cleared. The lite tier (ADR-014) is only for `?quality=lite`: lite scenes draw straight to the canvas at a pixel ratio of 1 with no post-processing, shadow maps or refraction.
- Phones draw the full showcase at up to 2×, with half-size generated maps. Every scene lights with the half-size HDRI, whose path sits in `engine/assets.ts` without three.js. A first visit to the home page starts the 3D early: the HTML preloads the HDRI (only where the visitor's motion setting allows the 3D), and the page's script starts downloading the 3D code as soon as it runs instead of after hydration. The showcase builds only what its first view needs (the cup, the first two titles and three floaters), downloads the HDRI and the cup sticker while it builds, lets the page respond between its heavy steps, uploads its textures while the shaders compile, and starts the intro after two drawn frames. Once the stage has faded in and the page is idle, it builds the other products, titles and floaters, compiles them out of sight and warms them up on a later frame (2026-11-25).
- State scenes paint the color of the panel they sit on, with a soft studio light behind the clear cup, so the canvas edge disappears.
- Textures for photos load through the Next image optimizer (`/_next/image`), so no extra image copies ship.
- The motion director only touches elements marked with data attributes; it waits for the route curtain on client-side navigations and does nothing under reduced motion. A flag set before first paint holds animated content until the director takes over, with a 3 s CSS failsafe.
- Playwright runs functional journeys with reduced motion (static render) and a separate `chromium-3d` project with software WebGL for the 3D and motion checks; that project runs its tests one after another.

## 19. POS Integration As Built (FR-071)

Recorded on 2026-10-28 for PR #62, from the POS app repository (version 1.1.0) and a read-only look at the live database. It is the integration analysis FR-071 asks for before the POS order screen is built.

### 19.1 POS tables

The shop runs the POS app on one Android tablet. The app keeps the shop's data on the device and syncs it with these tables in the shared Supabase database:

| Table | What it holds | Who writes it |
| --- | --- | --- |
| `categories`, `items` | The menu, with sizes in `variants_json` and flavors | The POS app; the website only reads them |
| `inventory`, `recipe_mappings` | Stock counts, and how much stock each item size uses | The POS app |
| `orders`, `order_items` | POS sales and their lines | The POS app; from Phase 6 also completed online orders (§19.5) |
| `expenses` | Shop expenses | The POS app |
| `app_release` | Published POS builds | The team, by hand |

The website writes only its own tables (`online_orders`, `online_order_items`, `online_order_status_history`, `online_order_tracking` and the customer tables in the database design §8).

### 19.2 Sync and identifiers

- The tablet uploads its rows every 15 minutes (`SyncWorker`, WorkManager) with upserts. Its whole stock count replaces the cloud copy, so stock can only be changed on the tablet.
- A POS sale id is `device bucket × 1 000 000 000 + local id`, where the bucket comes from a hash of the device id. Ids stay below 1e15. A line id is `sale id × 1000 + line index`.
- The app also pulls sales saved under other device ids (the live data has some from earlier installs and test devices) and skips the ones it has, so a sale is never added twice. A pulled sale does not deduct stock again; the device that made it already did.
- The app also listens to `postgres_changes` on `orders` over Realtime, so a sale from another device shows at once. The 15-minute sync catches anything it missed.

### 19.3 Sign-in

The app signs in once with the POS staff account (Supabase Auth password sign-in), keeps the refresh token on the tablet and refreshes the access token before it expires. The account is marked staff in `app_metadata.role`, which the RLS policies check through `private.is_staff()` (database design §8.2). The app has no secret or service-role key (FR-037).

### 19.4 Releases

A new POS build is published by uploading the signed APK and adding a row to `app_release` (version code, version name, APK link, notes, mandatory). The tablet reads the newest row and, when its version code is higher than its own, downloads the APK and opens the Android installer. The steps are in the POS repository's `RELEASE_INSTRUCTIONS.md`. The update prompt shows the newest row's notes. From build 10145 the notes are written in English, in full sentences.

### 19.5 Online orders in the POS (Phase 6)

- `public.online_orders` is in the `supabase_realtime` publication, so the tablet hears about new orders the way it hears about sales. Realtime applies the RLS policy, so only staff receive every order.
- Staff change an order only through `public.set_online_order_status()` (database design §9). The request names the status the staff member saw, so a retry or an out-of-date screen can't overwrite a newer status.
- Completing an order adds one POS sale in the same transaction (ADR-021). The tablet pulls it like a sale from another device, so it shows in the POS sales and reports.
- The tablet that completes the order deducts its stock, once per order reference, because the cloud stock count is replaced by the tablet's next upload.

The Android app's Online Orders screen (POS PR #13) works like this:

- It reads `online_orders` with their lines as the signed-in store account. The existing Realtime socket also joins an `online_orders` channel. An event only tells the screen to read again, so a missed event can't leave a wrong status; a 30 second read and a read after every reconnect cover a socket that dropped.
- A new order plays a chime once per reference, and the dashboard bell shows the count of new orders.
- Each card offers only the steps `private.is_allowed_shop_step()` allows. A rejection asks for a reason; a cancellation may carry one.
- A change is never assumed to have landed. It shows as saving until the database answers, then the list is read again. With no answer it stays on the card with Retry, which reuses the same correlation id, so the database answers `replayed` instead of changing the order twice.
- On Completed the tablet takes the order's ingredients off its stock with the checkout recipe rules. It claims the order reference in its own storage first, so a retry can't deduct twice; if the tablet fails halfway, the stock stays high until the next count (ADR-021).
- The web POS dashboard doesn't have this screen yet.

Field map from a completed online order to its POS sale:

| POS field | Value |
| --- | --- |
| `orders.id` | From 2 000 000 000 000 001 up, above every POS id and below 2^53 |
| `device_id` | `online` |
| `timestamp` | When the order was completed, in epoch milliseconds |
| `subtotal`, `total` | The order's subtotal; `discount_deduction` 0 and `discount_label` empty |
| `payment_method` | `GCASH` when the customer chose GCash, otherwise `CASH` |
| `payment_reference`, `cashier_id` | Empty |
| `cashier_name` | `Online order` |
| `table_label` | `Online BNC-…` (the order reference) |
| `is_served`, `status`, `is_voided` | true, `COMPLETED`, false |
| `order_items.id` | Sale id × 1000 + line number |
| `item_id`, `item_name`, `variant_id`, `variant_name`, `flavor`, `quantity`, `unit_price`, `total_price` | The order line's item, size, flavor, quantity, unit price and line total |

### 19.6 What the integration does not do

- The website never connects to the tablet, and never writes the menu, stock, recipes, expenses or POS sales itself (FR-078).
- Online orders are not edited in the POS: staff accept, reject, prepare, finish or cancel them.
- An online sale is not voided or refunded from the website. If the shop voids it on the tablet, the POS handles it like any other sale.
- Rider and delivery orders are not in the system yet; the owner is still deciding.
- Ingredients used for an order cancelled after Preparing are not deducted; the staff adjust the stock by hand.

### 19.7 Menu catalog editor and BuildConfig configuration (POS PRs #4, #5, #6)

- **Android POS product and category editor (`Brew-ni-Cat-POS` PR #4):** a PIN-protected **Menu Editor** screen (`MenuEditorScreen`, `MenuEditorViewModel`) lets the owner add, edit, and delete categories and products, choose an icon from the 30-icon picker (`FluentIcons.productIconOptions`), configure sizes, flavors, per-size/per-flavor prices, and combo descriptions, and toggle `isAvailable`. Room schema v20 adds `items.isAvailable`, `items.icon`, and `app_config.catalogVersion`. `MenuContentUpdater` only seeds the built-in catalog when the table is empty (`catalogVersion < 1`), so restarting or syncing never overwrites owner edits or restores deleted products (FR-093). `SyncWorker` syncs `categories` and `items` (including `is_available` and `icon`, with automatic fallback if `icon` is not yet on the remote table) and deletes removed catalog rows in Supabase.
- **Web POS product icon picker (`Brew-ni-Cat-POS` PR #5):** the Web POS Menu Catalog Editor (`web/src/app/page.tsx`) uses the same 30 lowercase icon keys (`web/src/lib/product-icons.ts`, `web/src/components/product-icon.tsx`) as the Android POS and `public.items.icon`, with automatic fallback if `icon` is not yet applied on the remote table.
- **Android Supabase `BuildConfig` injection (`Brew-ni-Cat-POS` PR #6):** `DatabaseSeeder`, `AppConfigRepositoryImpl`, and `AppUpdateManager` read `BuildConfig.SUPABASE_URL` and `BuildConfig.SUPABASE_PUBLISHABLE_KEY` injected at build time by `app/build.gradle.kts` from gitignored `local.properties` or environment variables; zero hardcoded Supabase URL or key literals remain in `app/src`.

## 20. Live Website Content (PR #69)

The shop's facts are saved data, not page code (FR-085, FR-086, ADR-017). The table and its rules are in `docs/database-design.md` §10.

### 20.1 Read path

1. The root layout and the Home, About, Gallery and Contact pages call `getSiteContent()` (`src/lib/site-content/load.ts`), and the layout, Home and Contact call `getMenuFacts()` (`src/lib/menu/load-menu-facts.ts`). React's `cache()` makes each a single read per render.
2. Both use `getServerReadClient()` (`src/lib/supabase/server-read-client.ts`): the browser's publishable key, no session, a 4-second timeout, and Next.js keeps each successful answer for 60 seconds. The layout sets `revalidate = 60`, so pages stay static and an owner's change shows within about a minute with no redeploy.
3. Each section is checked by `parseSection()` (`src/lib/site-content/validate.ts`), the same rules the database enforces. A missing, broken or unreadable section falls back on its own to the copy in `src/lib/site-content/fallback-shop.ts` and `fallback-pages.ts`, with one server log line that names the section, never the content.
4. The layout passes the shop facts and menu prices to client components through `ShopFactsProvider` (`src/context/shop-facts-context.tsx`), so the cart, checkout, footer and 3D visit sign need no browser read of their own.
5. Menu prices outside the Menu page (the showcase's "From" prices and the takeout box) come from the live menu. While it can't be read, they are left out or described as priced by the shop, never guessed.

### 20.2 Write path

Staff accounts change the content in the POS web app's Shop settings screen (`Brew-ni-Cat-POS` PR #3, `web/src/components/shop-settings-tab.tsx` and `web/src/lib/site-content.ts`), which checks each section in the browser with the same rules the database enforces and also updates the `Take-out Box` price in `public.items`. Every `site_content` change is checked by the database and recorded in `private.site_content_audit` with who made it and the old and new content (FR-087). The website never writes this table.

### 20.3 Guard

`tests/unit/site-content-source.test.ts` (TC-P4-222) scans `src/` and fails when a price, an opening time, a phone number, an email, the address, a social link or a fixed payment or hours phrase is written in code outside the two fallback files.

## 21. Installable Web App and Offline Page (PR #105)

The customer website can be installed on a phone and shows a clear offline page when the connection drops (FR-068, web part). The Android app Rodnee builds wraps this same site in a Trusted Web Activity.

### 21.1 Manifest and icons

- `src/app/manifest.ts` is the Next.js metadata route at `/manifest.webmanifest`. It sets the full and short names, a one-line description, `id`, `start_url` and `scope` `/`, `display: "standalone"`, the cream `background_color`/`theme_color` (`#f6eee1`), and the 192 and 512 `any` icons plus the 512 `maskable` icon.
- The icons in `public/icons/` were generated once from `public/images/branding/brew-ni-cat-logo.png` with sharp, composited on the cream background; the maskable icon keeps the logo inside 80% of the width so the phone's mask doesn't clip it. The generation script was a one-off and is not committed.
- `src/app/layout.tsx` adds the manifest link, the `appleWebApp` metadata and the apple touch icon.

### 21.2 Service worker

`public/sw.js` is served at `/sw.js`. `next.config.ts` sends it `Cache-Control: no-cache, no-store, must-revalidate` and `Content-Type: application/javascript; charset=utf-8`, so the browser checks for a new worker on every visit.

- **Install:** opens the `bnc-shell-v1` cache, caches `/offline` and the four icons, then calls `skipWaiting()`.
- **Activate:** deletes every cache whose name isn't `bnc-shell-v1`, then calls `clients.claim()`.
- **Navigations:** always go to the network with `cache: "no-store"`. Only a failed navigation falls back to the cached `/offline` page; no other page HTML is ever cached, so a stale price or order state can't be shown.
- **Assets:** cache-first only for same-origin `/_next/static/` and `/icons/`, whose file names change with their content.
- **Left alone:** non-GET requests, other origins (Supabase), `/api/` and Next.js data requests (`RSC: 1` or `_rsc`), so nothing that can change is cached.

### 21.3 Why the offline fallback moves the page into place

A statically generated Next.js page is sent as a loading shell plus a hidden copy of the page that the framework's script moves into place. Offline that script's runtime cannot load, so the hidden copy never appears. When the service worker answers with the cached `/offline` page, it appends a small inline script that moves the hidden content into `<main id="main-content">` and drops the shell, and it sends `Content-Security-Policy: script-src 'unsafe-inline'` so only that inline script runs. External chunks are blocked, so the fallback cannot re-render the requested route or read menu data, prices or API responses.

### 21.4 Registration and install button

- `ServiceWorkerRegistration` is rendered once in the root layout. It registers `/sw.js` only in production, after the window `load` event, and only when `navigator.serviceWorker` exists.
- `InstallAppButton` in the footer listens for `beforeinstallprompt`, cancels the browser's own banner, shows "Install app", calls `prompt()` and hides itself after the choice or after `appinstalled`. It stays hidden when the app already runs installed (`display-mode: standalone` or `navigator.standalone`).

### 21.5 Tests

- `tests/unit/manifest.test.ts`, `tests/unit/install-app-button.test.tsx`, `tests/unit/offline-page.test.tsx`, `tests/unit/service-worker-registration.test.tsx` and `tests/unit/site-footer.test.tsx` cover TC-P8-001 to TC-P8-013.
- `tests/e2e/pwa.spec.ts` covers TC-P8-014 to TC-P8-021 against the production build, including a real offline navigation, the cache contents and a failed Place order retry.
- The top-level Playwright `use` block sets `serviceWorkers: "block"` so a worker can't bypass the Supabase mocks in the other tests; `pwa.spec.ts` sets `serviceWorkers: "allow"` for its own cases.

## 22. Messenger Assistant Webhook (PR #106)

The shop's Facebook Page gets an automated assistant through a server-side webhook (FR-058 to FR-063). It answers button taps, typed button names and order links, and leaves every other message for the staff, who answer in the same chat. It reads the same saved content, menu and order lookup as the website and stores nothing of its own. Update 2026-11-10 (PR #113): it also takes orders and shows their status inside the chat (§24).

### 22.1 Route and signature

`src/app/api/messenger/route.ts` serves `/api/messenger`.

- **GET** answers Meta's subscription check. `checkSubscription` returns `hub.challenge` only for `hub.mode=subscribe` with the matching `MESSENGER_VERIFY_TOKEN`, and only when the challenge is plain text of at most 128 characters; anything else gets 403.
- **POST** takes Meta's signed events, in this order:
  1. No `MESSENGER_APP_SECRET`: 503, and nothing is accepted.
  2. A declared or actual body over 1 MB: 413. A body whose declared size is too large is never read.
  3. `X-Hub-Signature-256` must be `sha256=` and the HMAC-SHA256 of the raw bytes with the app secret, compared with `timingSafeEqual` in `src/lib/messenger/signature.ts`. Otherwise 401.
  4. A body that isn't JSON: 400. A body that isn't `object: "page"`: 404.
  5. No `MESSENGER_PAGE_ACCESS_TOKEN`: 200 so Meta keeps the webhook on, and no replies.
  6. Otherwise 200 `EVENT_RECEIVED` at once. The replies run in Next.js `after()`, so Meta never waits on the database or the Send API.
- Every answer is plain text with `Cache-Control: no-store` and `nosniff`. The route's logs carry an event name only: `messenger-not-configured`, `messenger-bad-signature`, `messenger-no-page-token` or `messenger-processing-failed`.

### 22.2 Events and limits

`src/lib/messenger/events.ts` handles each delivery in order.

- It reads only a customer's message, quick reply or button tap in `entry[].messaging`. It skips the Page's own echoes, delivery and read receipts, handovers, `user_ref` senders and sender IDs that aren't numbers, and it leaves standby events, which belong to another app's conversation.
- It skips events more than an hour old or more than 5 minutes ahead, and answers a repeated message ID once.
- At most 100 events per delivery are handled, and each customer gets at most 20 replies and 5 order checks in 10 minutes. Update 2026-11-10 (PR #113): the steps of an order and placed orders have their own limits (§24.6).
- The seen events, the notice times and the limits live in each server instance's memory. They are best effort: a retry that reaches another instance can get a second reply.
- Each delivery logs one `messenger-webhook-processed` line with the replied, skipped and failed counts, and no customer ID or message text.

### 22.3 Replies and content sources

- The assistant is button-first. Its five main buttons are Menu & prices, Hours & location, How to order, Order status and Talk to staff (Update 2026-11-10, PR #113: there are now six, and "🛒 Order here" comes first, §24). They come as quick replies under each reply and in the ☰ menu, and they also work when typed: a message of at most 60 characters whose words are a button's name, with a greeting or "po" allowed (`src/lib/messenger/intents.ts`).
- Every other message, photo or sticker gets no reply and is never marked as seen, so it stays unread in the Page inbox and the staff's Messenger and Meta Business Suite apps notify them as before (FR-062).
- The first reply to a customer in 24 hours starts with "I'm Brew ni Cat's automated assistant, not a person." (FR-062).
- ~~The assistant takes no orders. How to order links the website, and when Place order is off it asks for the checkout summary in the chat, as the website does (FR-061).~~ Superseded 2026-11-10 (PR #113): the assistant takes orders inside Messenger (§24, FR-100 to FR-110). When Place order is off it says that ordering is paused and takes no order.
- `src/lib/messenger/deps.ts` connects the replies to the website's own reads. Each is read once per delivery and only when a reply needs it:
  - **Hours, notice, address, landmark, map link, payment methods and riders:** the saved website content from `loadSiteContent` (§20), which falls back to the default copy section by section.
  - **Categories, items, prices and flavors:** `fetchPublicMenu`, the same query, mapping and shop-only filter as the Menu page, with prices in the website's peso format. It has a 5-second limit. When the menu can't be read, the reply says so and links `/menu`; it never guesses a price.
  - **Order status:** `fetchOrder`, the `get_online_order` lookup the order page uses, with a 5-second limit. It runs only with the reference and the 43-character tracking token from a full order link. A short message with only a reference gets a privacy reply asking for the link. The reply shows the reference and the status in the order page's words, never the customer's name, phone, notes, items or prices. Update 2026-11-10 (PR #113): this is the path for website orders. Messenger orders are listed by who is asking (§24.4).
- These reads use the website's publishable key and public access; the webhook uses no privileged Supabase key.

### 22.4 Send API and chat profile

- `src/lib/messenger/send.ts` posts each reply to `https://graph.facebook.com/v26.0/me/messages` as `messaging_type: "RESPONSE"`, with the Page access token in the `Authorization` header only, `no-store` and an 8-second timeout. A reply has at most 13 quick replies. A refused or failed send returns false and logs `messenger-graph-failed` with the HTTP status only.
- `src/lib/messenger/profile.ts` builds the Messenger Profile: Get Started, a default greeting that mentions the automated assistant, and the ☰ menu with the five main buttons, with typing still on. Update 2026-11-10 (PR #113): the menu has six buttons with emoji titles, starting with "🛒 Order here", and the greeting says how to order (§24.5). It has no ice breakers. A team member applies it to the Page once with the Messenger Profile API after the merge; the website never sends it.

### 22.5 Settings and the Meta app

- The webhook needs three server-only environment variables in Vercel: `MESSENGER_APP_SECRET`, `MESSENGER_VERIFY_TOKEN` and `MESSENGER_PAGE_ACCESS_TOKEN`. None has a `NEXT_PUBLIC_` prefix, and `.env.example` lists them without values.
- The Meta app stays in Development mode (Standard Access), so only people with a role on the app get replies; everyone else's messages reach the staff exactly as before. Reaching every customer needs Meta App Review for Advanced Access to `pages_messaging` and the app switched to Live, which needs the owner's approval.
- Update 2026-11-09: Meta sends no production webhooks to an app in Development mode, not even for people with a role on it, so the app is being published with Standard Access (no App Review). Only people with a role on the app still get replies. Publishing needs the privacy policy URL that §23 adds.

### 22.6 Tests

- `tests/unit/messenger-signature.test.ts`, `tests/unit/messenger-intents.test.ts`, `tests/unit/messenger-replies.test.ts`, `tests/unit/messenger-events.test.ts`, `tests/unit/messenger-send.test.ts` and `tests/unit/messenger-route.test.ts` cover TC-P7-001 to TC-P7-041. Meta's requests, the content, the menu and the order lookup are mocked, and `tests/unit/messenger-fixtures.ts` uses made-up Page and customer IDs.
- The live checks TC-P7-042 to TC-P7-049 run on the production site after the merge (test cases §40f).

## 23. Privacy Policy Page (PR #107)

The customer website publishes its privacy notice at `/privacy` (NFR-026) with the steps to ask for correction or deletion (FR-042). The same page is the privacy policy URL and, with `#delete-your-data`, the data deletion instructions URL in the Meta app's settings.

### 23.1 Route and content

- `src/app/privacy/page.tsx` is a server page that reads `getSiteContent()` for the area, town, phone, email and Facebook link, so the policy always shows the contact details staff saved (§20). Like the other content pages it is static and refreshed every minute.
- The policy text is fixed in the page. Each topic is a `section` with an id (`who-we-are`, `what-we-collect`, `on-your-device`, `service-providers`, `how-long`, `your-rights`, `delete-your-data`, `contact-us`, `changes`) and `scroll-mt-28`, so a link to a section is not hidden under the sticky header.
- Update 2026-11-10 (PR #108): `ScrollToHash` (`src/components/privacy/scroll-to-hash.tsx`) scrolls to the hash's section once the page has loaded. The browser's own jump could happen before the layout settled, so `/privacy#delete-your-data` sometimes stopped short of its section, and TC-P5-094 failed in CI.
- `src/config/privacy.ts` holds `PRIVACY_POLICY_PATH` and the version date `PRIVACY_POLICY_UPDATED`. Next.js pages may only export page fields, so the constants live outside the page.

### 23.2 Links to the policy

- `SiteFooter` adds a "Privacy Policy" link with a 44 px tap target beside the copyright line on every page.
- `SignUpView` and the details step of `CheckoutView` add a one-line notice with the link, next to the button that sends the details.

### 23.3 Tests

- `tests/unit/privacy-page.test.tsx`, `tests/unit/site-footer.test.tsx`, `tests/unit/account-forms.test.tsx` and `tests/unit/checkout.test.tsx` cover TC-P5-088 to TC-P5-093.
- `tests/e2e/privacy.spec.ts` covers TC-P5-094 and TC-P5-095 against the production build and saves the screenshots in `docs/evidence/phase-5/privacy-policy/` with `CAPTURE_EVIDENCE=1`.

## 24. Ordering Inside Messenger (PR #113)

A customer orders and tracks pickup orders inside the Messenger chat (FR-100 to FR-110, ADR-029). Nothing needs the website: the chat shows the menu with photos, builds the order with buttons, places it, and later lists the customer's own orders. The assistant keeps no state between taps and has no table of its own. A placed order is a normal online order.

### 24.1 Files

- `src/lib/messenger/order-state.ts` holds the order so far and the button payloads that carry it (`ORD:<step>:{"s":[...],"a":[...]}`): the codec, the cart changes (add, remove, clear, payment, pickup) and the mobile number check. A state is at most 560 characters and a payload at most 1,000, which is Meta's limit.
- `src/lib/messenger/order-flow.ts` decides what each tap does: categories, items, sizes, flavors, add-ons, quantity, cart, payment, pickup, summary, Place order and the failure paths. It reads the live menu once per delivery.
- `src/lib/messenger/ordering.ts` builds the reply for each step.
- `src/lib/messenger/order-ids.ts` makes the idempotency key and the tracking token, both with HMAC-SHA256 from the app secret.
- `src/lib/messenger/send.ts` builds the Send API bodies (text, button templates, pictures, cards, quick replies and Messenger's phone-number button) and reads the customer's name from the conversation.
- `src/lib/messenger/deps.ts` places the order with `place_online_order` and lists orders with `list_online_orders_by_token`, both through the website's publishable Supabase client.
- `src/config/menu-boards.ts` says which of the five menu board pictures in `public/images/menu` go with which category, and `public/images/messenger/no-photo.jpg` is the picture for an item without a photo.

### 24.2 The order so far lives in the buttons

- Every button of an order step carries the whole order in its payload, so the server remembers nothing between taps, and another server instance or a restart loses nothing. The cart holds at most 12 lines and 99 of one item. When a state wouldn't fit in a payload, the step says so and offers to start again.
- The codec refuses a payload with a wrong shape, an unknown step or an ID with unexpected characters. A tapped item, size or add-on is checked against the live menu again at every step, so an old button can't order something that was removed or is unavailable.
- The summary carries the time it was shown. Place order works only on a summary no older than 60 minutes, and not more than 5 minutes ahead of the server's clock.

### 24.3 Placing an order

- `placeMessengerOrder` builds the same request as the website's checkout (`PlaceOrderRequest`): a guest pickup order with the customer's name (from Messenger, or "Messenger customer"), mobile number, payment preference, lines and the subtotal the customer saw. It calls `place_online_order` (database design §8.5) with the publishable key. The order's note reads "Messenger order. Pickup: ..." so the staff can see where it came from and when the customer plans to pick it up.
- The idempotency key is a UUID-shaped HMAC of the app secret, the sender's ID and a one-time code that the Place order button carries, so a double tap or a Meta retry returns the saved order instead of a second one. A refusal (price changed, item unavailable, invalid details) is explained and nothing is saved. A server error offers the same button again, which is safe because of the key.
- The order lands in `online_orders` like a website order, so the Android POS, which listens to that table, is notified with no POS change (Phase 6 notification). A live check on the POS app is Not run yet.

### 24.4 Order status in the chat

- The customer's tracking token is the base64url HMAC-SHA256 of the sender's ID with the app secret (43 characters). It is the same for all of a customer's Messenger orders. `place_online_order` saves only its hash, and the Facebook ID is never saved. If the app secret is rotated, orders placed before the change no longer show here (security and privacy §21).
- "📦 Order status", or the typed words, calls `list_online_orders_by_token` (database design §15) with the sender's token and shows up to 3 orders, newest first: the number, a status line in the order page's words, the items, the total, the shop's reason for a rejected order and a Refresh button. Nobody can ask for another person's orders, because the token comes from the sender ID in Meta's signed event.
- An order link pasted in the chat still works for website orders (§22.3).
- When the database function isn't there or the lookup fails, the assistant says it can't check orders. It never says "no orders" for a failed lookup.
- No message is sent when the staff change a status. The customer taps Order status or Refresh.

### 24.5 Pictures, cards and buttons

- Menu items are sent as cards (Meta's generic template, up to 10 per message) with the item's photo from `getMenuItemImage` and `getMenuFlavorImage`, or `no-photo.jpg`, and a button to choose the item. The picture URLs use the website's address, because Meta fetches them.
- A category also shows its menu board pictures, with a note that their prices may be older than the chat's (FR-104, FR-105). No price is read from a picture. A combo or Cat Association option lists everything it comes with (FR-103).
- A link to the website is a button, never part of the text. A text with buttons is sent as a button template (three buttons at most: the website links first, then the first choices), and the other choices stay as quick replies (up to 13 titles of up to 20 characters) on the last message. A picture Meta refuses doesn't stop the rest of the reply.
- Messenger's phone-number button asks for the mobile number. A customer who can't tap it types "order" and the number.
- The chat profile (§22.4) gets the "🛒 Order here" entry and a greeting that says how to order. It is applied to the real Page only with the team's go-ahead.

### 24.6 Limits, logs and settings

- Per customer in 10 minutes: 20 replies, 5 order checks, 150 order steps and 5 placed orders. They are technical limits, not shop policy, and like the other limits they live in each server instance's memory.
- Logs carry codes only. A refused or failed order logs the reason code, the name lookup logs the path and Meta's status, and the order list logs an error code. No sender ID, token, name or phone number is logged.
- There are no new environment variables. The name lookup uses the existing Page access token (`pages_messaging`) in the `Authorization` header, the app secret also makes the order IDs, and `NEXT_PUBLIC_ONLINE_ORDERING` switches ordering on and off, as it does on the website.

### 24.7 Tests

- `tests/unit/messenger-order-state.test.ts`, `tests/unit/messenger-order-flow.test.ts`, `tests/unit/messenger-deps.test.ts`, `tests/unit/messenger-replies.test.ts`, `tests/unit/messenger-events.test.ts` and `tests/unit/messenger-send.test.ts` cover TC-P7-052 to TC-P7-074, and `tests/database/messenger-order-status.test.ts` covers TC-P7-051 on PGlite against the real migrations. `tests/unit/privacy-page.test.tsx` covers TC-P5-097. Meta's requests, the content, the menu and the database are mocked, and the tests use made-up Page and customer IDs.

## 25. Messenger Smart Replies (ADR-031, 2026-11-13)

### 25.1 Order of checks

`answerText` in `src/lib/messenger/events.ts` handles a typed message in this order:

1. An order link, a mobile number for ordering, or a typed button name (§22.3, §24).
2. A sender in a staff quiet period (30 minutes after "Talk to staff" or a staff topic) gets no reply. Buttons still work.
3. `handoffTopic` (`src/lib/messenger/handoff.ts`): a partner or rider order, a bulk or event order or reservation, hiring, a lost item or a concern gets `handoffReply`, which adds when the shop opens if it is closed. An offer (ice and other supplies included) gets no reply and stays unread.
4. `typedHoursQuestion` gets `openNowReply`: `openStatusText` (`src/lib/messenger/shop-time.ts`) in Manila time, then the hours and location.
5. Otherwise `answerQuestion` asks Gemini through `deps.askAssistant`, or sends `questionForStaffReply` when there is no key, a limit is reached or Gemini fails.

A like or sticker (`sticker_id` on the message or an attachment) gets `likeReply`, and another attachment gets `attachmentReply`. An empty message is still skipped.

### 25.2 Gemini client

- `createGeminiAssistant` in `src/lib/messenger/assistant.ts` posts to `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent` with the key in the `x-goog-api-key` header, `no-store`, JSON output with a response schema, temperature 0.4 and at most 400 output tokens.
- It goes round every model in `DEFAULT_GEMINI_MODELS` (15 models a free-tier key could use on 2026-11-13, `gemini-3.1-flash-lite` first; or the list in `GEMINI_MODELS`) until one gives a usable answer. A busy (503), rate-limited (429), failing, empty or slow (12 seconds) model is skipped. After each round it waits (0.5 s, doubling, at most 8 s, or the 429's retry delay) and starts again, all within 45 seconds. A model that answers 404 or 400 rests for a day, and a 429 model rests for its retry delay, so later messages skip it. Gemma models get the instructions in the message and their JSON is read out of a code fence. The webhook replies in `after()`, so Meta doesn't wait; the route allows 60 seconds.
- `shopFacts` builds the facts from the saved site content (open status, closure, hours, notice, address and landmark, payments, rider partners, cat rules), the takeout box price, the menu with today's prices and sold-out items, and `SHOP_FAQ`. No shop fact is written in the code: the address and landmark come from the site content (FR-086).
- `parseSmartAnswer` checks the JSON, removes links and markdown, cuts the reply to 600 characters and keeps at most three known buttons.
- `smartReplyAssistant` in `deps.ts` turns Gemini on only when `GEMINI_API_KEY` is set. Both settings are server only.

### 25.3 Limits

- Gemini: 8 calls per customer in 10 minutes (`SMART_REPLY_LIMIT`) and 8 a minute for the Page (`SMART_REPLY_PAGE_LIMIT`), on top of the 20 replies per customer in 10 minutes (§22.2).
- The limits and quiet periods are in each instance's memory and are reset with `resetMessengerState`.

### 25.4 Tests

- `tests/unit/messenger-smart-replies.test.ts`, `tests/unit/messenger-events.test.ts`, `tests/unit/messenger-replies.test.ts` and `tests/unit/messenger-deps.test.ts`. No test calls Gemini; each passes its own `fetch` or `askAssistant`.
