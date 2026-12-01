# Security and Privacy

**Project:** Brew ni Cat Connect
**Version:** 0.1 Draft
**Date:** 2026-08-24; Phase 3 addendum 2026-10-18; Phase 4 addendum 2026-10-24; Phase 4 customer profiles & linked orders 2026-11-05; status note 2026-11-30
**Phase:** Living baseline through Phase 4
**Document status:** Phase 1 controls are verified historical evidence. The Phase 2 public catalog and media merged on 2026-09-16 after Renier's independent QA (PR #6), and the Phase 3 browser-side cart, checkout and 3D layer (§17) merged through PR #24. Live public catalog rendering is verified, but the manually RLS-disabled database state is a production security blocker; later-feature controls remain Planned. **Update (2026-10-24):** RLS is back on for every public table (§18.1), which closes that blocker; the online order controls are in §18.

**Current status (2026-11-30):** The publishable Supabase key in the website's JavaScript is public by design: RLS lets it read only public content (the menu, deals, add-ons, the rewards list, the site content and the POS app releases), and customer, order, review and POS sales tables are closed to it. No secret key is in the browser code. The website, the Android app (1.0.8) and the POS integration are live, online pickup orders opened on 2026-11-02, and the Messenger assistant answers people with a role on the Meta app. Phase 9 (QA) is in progress, and the final presentation is on 2026-12-03. The sections below keep their dated history, and [`development-log.md`](development-log.md) records every later change.

## 1. Current State and Purpose

Brew ni Cat Connect now has a customer-facing Phase 2 showcase, a browser-runtime, read-only Supabase catalog client and, since Phase 3, a browser-side cart and checkout. It has no authentication, server-side order processing, customer records, loyalty, online payment, analytics, Messenger, Android, or POS synchronization. Checkout asks for a name, a phone number and optional notes for the order summary; they stay in the visitor's browser and are never sent to Supabase or any other server (§17). The public Supabase client is configured without session persistence. Approved photographs may contain customers, but the site does not identify them or infer attributes.

This document establishes an engineering baseline for protecting customer and business information across the future website, shared backend, Android client, Messenger channel, and existing POS integration. It is not a legal opinion or a completed compliance assessment. The business must designate an accountable privacy role and obtain qualified advice when a legal interpretation or formal compliance determination is required.

Status terms used here are:

- **Current:** verified repository or project state.
- **Planned:** approved direction that still requires implementation and verification.
- **Proposed:** subject to an architecture or business decision.
- **Deferred:** intentionally outside the current phase.

### 1.1 Phase 1 verified control state

| Control area | Current Phase 1 state | Evidence / limitation |
| --- | --- | --- |
| Secrets | `.env.example` contains variable names with empty values only; `.env`, `.env.*`, and generated outputs are ignored while `.env.example` is explicitly allowed; a focused scan of 62 text files found zero credential-pattern findings and zero non-empty example values | No Supabase, Meta, Android, POS, payment, or other runtime credential is configured; this local pattern check does not replace later managed secret scanning |
| Public surface | Only `/`, `/menu`, `/about`, `/gallery`, `/contact`, framework error/loading, and not-found UI exist | No API route, server action, form submission, account, database, or effectful business operation exists |
| Data minimization | UI uses project identity, development placeholder copy, and the owner-confirmation TODO marker | No customer fixture, testimonial, price, address, contact detail, hours, promotion, or production record is embedded |
| Framework baseline | Strict TypeScript, React strict mode, semantic landmarks, visible focus behavior, and `poweredByHeader: false` are configured | CSP, deployment HTTPS, rate limiting, authentication controls, and production logging must be designed for the phase that introduces those surfaces |
| Dependencies | Exact direct versions are locked; npm is configured to deny the optional `unrs-resolver` native-fallback install script; a clean temporary-directory `npm ci` added 477 packages, audited 478 packages, reported 0 vulnerabilities, and produced no blocked-script warning | `npm audit --audit-level=high` also returned `found 0 vulnerabilities` with exit status 0 on 2026-08-23; point-in-time results do not replace continuing review |
| External integrations | None | Supabase, Messenger/AI, Android, and POS controls below remain planned or deferred |

The automated accessibility and route tests verify selected shell behavior only. Renier's independent manual QA and pull-request review remain pending and must not be represented as completed.

## 2. Security and Privacy Objectives

1. Preserve the confidentiality, integrity, and availability of customer and business data.
2. Collect only data needed for documented features and declared purposes.
3. Ensure each user and integration can access only the records and operations it needs.
4. Keep credentials and privileged operations out of public clients and source control.
5. Make security-relevant events diagnosable without placing secrets or unnecessary personal data in logs.
6. Provide testable controls for the website, backend, third-party integrations, and POS boundary.
7. Support data-subject requests, retention decisions, correction, and deletion through documented processes before production launch.

## 3. Philippine Data Privacy Engineering Baseline

Republic Act No. 10173, the **Data Privacy Act of 2012**, and its Implementing Rules and Regulations are the project's primary Philippine privacy references. The National Privacy Commission (NPC) sources describe the general principles of transparency, legitimate purpose, and proportionality, criteria for lawful processing, data-subject rights, and organizational, physical, and technical safeguards.

Engineering work will therefore apply the following baseline:

- State a specific purpose before collecting each personal-data field.
- Identify and document an appropriate lawful basis for each processing activity; do not assume that consent is always the correct basis.
- Present privacy information in clear, accessible language before or at collection.
- Collect the minimum data compatible with the declared purpose.
- Do not reuse personal data for an incompatible purpose without a documented basis and notice.
- Keep identifiable data only for a documented period, then securely delete or anonymize it as appropriate.
- Provide a documented operational path for access, correction, objection, deletion/blocking where applicable, and other data-subject requests.
- Evaluate data sharing and processing by cloud, messaging, analytics, notification, and POS providers before enabling them.
- Maintain proportionate organizational, physical, and technical safeguards and an incident-response process.

Final decisions about controller/processor roles, privacy notices, lawful bases, retention periods, registration or notification obligations, direct marketing, and breach handling require review by the business's accountable privacy role.

### Authoritative references

- [National Privacy Commission — Republic Act No. 10173](https://privacy.gov.ph/data-privacy-act/)
- [National Privacy Commission — Implementing Rules and Regulations of the Data Privacy Act of 2012](https://privacy.gov.ph/implementing-rules-regulations-data-privacy-act-2012/)

## 4. Data Inventory and Minimization

The following is a planning inventory, not evidence that the data is already collected. The browser-only cart and checkout data added in Phase 3 are described in §17.

| Data domain | Minimum candidate data | Intended purpose | Classification | Retention / disposition | Status |
| --- | --- | --- | --- | --- | --- |
| Public browsing | Essential session and security metadata | Deliver the site, preserve a cart, and prevent abuse | Operational; may become personal when linkable | Define before deployment; keep only as long as necessary | Proposed |
| Customer account | Email or other approved sign-in identifier, authentication-provider subject ID | Registration, login, account recovery | Personal | TODO: Confirm with Brew ni Cat owner. Determine account and inactive-account retention with the privacy role. | Planned |
| Customer profile | Full name and Philippine mobile number (+639XXXXXXXXX) | Fulfillment and customer account features | Personal | TODO: Confirm with Brew ni Cat owner. Determine required fields and retention. Implemented for name and phone in public.customer_profiles with RLS (FR-038). | Implemented |
| Order | Line items, totals, timestamps, fulfillment status, customer reference, optional customer_id; pickup details only when necessary | Submit, fulfill, track, reconcile, and support orders | Personal when linked to a customer | TODO: Confirm with Brew ni Cat owner. Determine operational and accounting retention requirements. Implemented with linked customer_id via auth.uid() or null for guest orders (FR-023). | Implemented |
| Loyalty | Customer reference, balance, transaction history | Earn, audit, and redeem rewards | Personal | TODO: Confirm with Brew ni Cat owner. Define expiration and retention rules. | Planned |
| Delivery | Deferred pending owner approval and requirements | No collection until the feature is approved | Potentially sensitive in context because it may reveal a location | Not applicable while deferred | Deferred |
| Messenger | Platform-scoped identifier and minimum request context | Respond to customer-initiated interactions | Personal | Define before integration; do not retain entire conversations by default | Deferred; built in Phase 7 (PR #106), which stores no Messenger data (§19) |
| Android device | Push token only if notifications are justified and enabled | Deliver approved transactional notifications | Personal/unique identifier | Remove on sign-out, invalidation, or documented expiry | Deferred |
| Security telemetry | Timestamp, request/correlation ID, event type, coarse technical context | Detect abuse, investigate errors, and audit privileged changes | Operational; may contain personal data | Short, documented retention with restricted access | Planned |
| Payment | TODO: Confirm with Brew ni Cat owner. Define the approved payment flow. | Complete an approved payment method | Potentially high risk | The application must not store card credentials or payment account secrets | Proposed |

The application will avoid collecting sensitive personal information unless a documented, necessary feature and reviewed lawful basis require it. Development fixtures must be synthetic and visibly labeled `MOCK DATA — FOR DEVELOPMENT ONLY`.

## 5. Roles, Ownership, and Trust Boundaries

The exact legal and operational roles remain to be confirmed. The anticipated engineering model is:

- Brew ni Cat controls the customer and order purposes and owns its business records, subject to applicable rights and obligations.
- Cloud hosting, authentication, messaging, notification, analytics, and similar services may process limited data under their terms and configured purpose.
- Public web, Android, and Messenger clients are untrusted input sources.
- Server-side components form a privileged boundary but remain subject to least privilege, validation, and audit.
- The existing POS is a separate trust boundary. It must not be exposed directly to public clients.
- Production, preview, test, and local environments must use separate credentials and data.

Before production processing, document data flows, vendor roles, transfer locations, subprocessors, data-sharing terms, and the accountable owner for each dataset.

## 6. Threat Baseline

Threat modeling will be revisited for every material architecture change. Initial risks and controls are:

| Threat | Example impact | Planned preventive controls | Planned verification |
| --- | --- | --- | --- |
| Broken object-level authorization | One customer reads or changes another customer's profile or order | Server-side authorization plus deny-by-default database policies | Cross-account negative integration tests and RLS policy tests |
| Privilege escalation | Customer invokes staff or integration operations | Explicit roles/claims, server-only privileged endpoints, least privilege | Role matrix tests; review of every privileged route |
| Injection or malformed input | Corrupt orders, unexpected queries, or code execution | Typed schemas, allow-lists, parameterized data access, output encoding | Unit tests, malicious-input integration cases, dependency scanning |
| Credential exposure | Database or service compromise | Environment variables, secret manager, scanning, key rotation, no secret logging | Repository/CI secret scan and deployment configuration review |
| Session theft or account takeover | Unauthorized account use | Managed authentication, secure cookies/tokens, short-lived sessions where practical, safe recovery and rate limits | Authentication and recovery-flow tests |
| Order or loyalty tampering | Incorrect totals, state, or balances | Authoritative server calculations, transactional updates, idempotency, append-only history where justified | Domain unit tests, replay/concurrency tests, audit review |
| Forged webhook or integration request | Fake status or order update | Signature verification, timestamp/replay checks, route-specific secrets | Invalid-signature and replay tests |
| Abuse and denial of service | Ordering or tracking unavailable | Rate limiting, bounded payloads, timeouts, caching where safe, monitoring | Load and abuse cases before launch |
| Personal data in logs | Accidental disclosure to developers or vendors | Structured redaction, field allow-listing, restricted log access | Log-content tests and manual evidence review |
| Supply-chain compromise | Malicious or vulnerable dependency | Minimal dependencies, lockfile, review, automated advisories, pinned CI actions | Dependency review and security scan |
| POS boundary compromise | Public service reaches privileged POS resources | Mediated integration service, narrow contract, network controls, scoped credential | Contract and authorization tests in a non-production environment |
| Data loss or corruption | Orders or status history become unavailable | Database constraints, transactions, managed backup/recovery configuration | Restore exercise and integrity checks before launch |

## 7. Authentication and Authorization

### Authentication

- Use the selected planned Supabase Auth service when Phase 4 is activated rather than implementing password storage.
- Require verified, non-enumerating account recovery behavior and apply rate limiting to login, registration, and recovery endpoints.
- Store browser sessions with the framework/provider's secure approach. Do not place privileged credentials in browser-accessible storage.
- Do not reveal whether an account exists more than the approved UX requires.
- Staff and integration access require a separate, documented role model; being authenticated is not sufficient authorization.
- Multi-factor authentication for privileged roles will be evaluated before administration capabilities are exposed.

### Authorization

- Authorize every protected read and write on the server or database, including requests originating from a trusted-looking UI.
- Default to deny. Grant the smallest operation, row set, and field set required by a role.
- Never accept ownership, price, loyalty balance, role, or final order total solely from a client.
- Centralize order-state transition rules and test invalid transitions.
- Record actor, time, operation, entity reference, and outcome for security-relevant privileged changes without logging sensitive payloads.

### Supabase Row Level Security and the Phase 2 public catalog

The initial Phase 2 public probes returned HTTP 200 with zero `categories` and `items` rows while a controlled privileged read-only comparison confirmed catalog rows existed. That **BEFORE** observation is retained as historical failure-state evidence.

For the live-menu follow-up on 2026-08-24, RLS was manually disabled on the relevant catalog tables. Using the same browser publishable configuration as the application, read-only GET requests then returned 6 categories and 16 items, with 0 unavailable items and 0 unmatched item/category relationships. The application and this follow-up made no RLS, policy, schema, menu, price, inventory, sales, expense, customer, order, or other business-data change.

The current public catalog therefore depends on table-level public grants while RLS is disabled. A successful public read proves availability, not least-privilege authorization. Explicit projections constrain this application request, but they do not prevent another holder of the public key from requesting other granted fields or tables. This state is not an acceptable production authorization boundary.

1. Enable RLS before a table containing non-public or user-owned data is reachable through the Data API.
2. Create explicit policies for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`; do not rely on a broad all-operations policy.
3. Permit anonymous access only to specifically approved public menu fields and available records.
4. Limit authenticated customers to their own profile, orders, favorites, loyalty account, and other justified records using the authenticated subject identifier.
5. Prevent customers from directly updating prices, roles, order ownership/status, reward rules, or loyalty balances.
6. Keep the Supabase service-role key in server-only trusted execution. It must never be shipped in web or Android bundles.
7. Model staff and integration privileges explicitly; user-editable profile metadata must not grant authorization.
8. Test each policy as anonymous, customer A, customer B, staff, and trusted integration identities, including denied cross-account operations.
9. Review storage-bucket policies separately; database RLS does not automatically protect stored objects.

## 8. Input, API, and Business-Logic Security

- Validate all boundary inputs server-side, even when the client performs the same validation for usability.
- Define maximum lengths, numeric ranges, allowed option combinations, supported content types, and request-size limits.
- Calculate prices, discounts, loyalty points, and eligible transitions from authoritative server data.
- Use database constraints and transactions to preserve referential and monetary integrity.
- Represent money with integer minor units or another exact decimal strategy selected in the database design; do not use binary floating point for authoritative totals.
- Use idempotency protection for order submission and external callbacks.
- Return stable, non-sensitive error codes/messages; retain diagnostic detail only in restricted logs.
- Protect state-changing browser requests using the chosen framework's session and cross-site request controls.
- Configure restrictive CORS, security headers, content security policy, and allowed redirect origins for deployed environments.
- Rate-limit expensive, authentication, tracking, recommendation, and webhook endpoints according to measured risk.

## 9. Secrets and Environment Separation

- Real API keys, service-role keys, passwords, tokens, webhook secrets, private certificates, and production connection strings must never enter Git, examples, screenshots, logs, test fixtures, or client bundles.
- **Current through Phase 2:** `.env.example` contains documented names with empty values only. Real `.env.local` remains ignored and untracked. The browser code references only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`; server-only names are not runtime dependencies. The refreshed follow-up scan found zero real local values in tracked files and zero actual privileged values or privileged variable names in application/browser bundles.
- Maintain separate local, preview/test, and production credentials and databases.
- Use deployment-platform secret storage and restrict access by role.
- Rotate a credential immediately when exposure is suspected and document the incident without reproducing the secret.
- Treat variables prefixed for public client exposure as public. A Supabase publishable key is not authorization by itself; expose it only with a tested least-privilege anonymous policy and explicit field projections.
- Add automated secret detection to CI before production work; review results rather than bypassing findings.

## 10. Transport, Storage, Backups, and Logging

- Enforce HTTPS in deployed environments and use supported TLS configurations for external connections.
- Prefer managed encryption at rest and document provider responsibility and limitations.
- Encrypt especially sensitive application fields separately only when the threat model justifies it and key management is defined.
- Backups must be access-controlled, encrypted where supported, retention-limited, and covered by a tested restore procedure before production launch.
- Logs must use allow-listed structured fields. Do not log passwords, tokens, authorization headers, full payment data, private message content, or full customer profiles.
- Use opaque correlation IDs instead of personal identifiers where practical.
- Restrict production-log access and document retention, deletion, and incident access.
- Monitoring must distinguish availability telemetry from customer analytics. Optional analytics require separate privacy review and configuration.

## 11. External Integrations

Each external service must receive a documented review covering purpose, data fields, authentication, permissions, retention, failure behavior, terms, subprocessors, and deletion path.

- **Existing POS:** integrate through a narrow server-to-server contract. Define the source of truth, conflict handling, replay/idempotency, offline behavior, and audit events before implementation.
- **Messenger:** process only customer-initiated and policy-compliant requests; minimize stored platform identifiers and conversation content. Verify webhook signatures. Human handoff and uncertain-answer behavior must be specified.
- **AI-assisted features:** do not send customer personal data or full order history to a model by default. Document the exact purpose, inputs, outputs, provider retention, human oversight, error limits, and opt-out/notice requirements before activation. AI output must not authorize order, refund, loyalty, or account changes by itself.
- **Android:** no embedded privileged keys. Use the same authenticated API and authorization rules as the web client; protect local tokens using platform-supported secure storage.
- **Payment provider, analytics, maps, email/SMS, and push services:** remain unselected until justified and documented. Do not activate them with production data during evaluation.

## 12. Privacy and Security Operations

Before production launch, the team and business must establish:

1. A data inventory and processing record with purpose, lawful basis, recipients, retention, and responsible owner.
2. A reviewed privacy notice and consent interfaces only where consent is the documented basis.
3. A verified request process for identity verification, access, correction, objection, and deletion/blocking where applicable.
4. A retention schedule and automated/manual deletion procedure, including backups and third parties.
5. An incident plan covering triage, containment, evidence preservation, credential rotation, impact assessment, communication, and applicable NPC/data-subject notification decisions.
6. Named contacts and escalation routes, including the business's accountable privacy role.
7. Periodic access review, dependency review, RLS review, backup restore exercise, and security test schedule.
8. Secure offboarding for developers, staff, vendors, and integration credentials.

## 13. Security Verification Gates

No production release should proceed until evidence confirms:

- Threat model and data-flow review completed for the release scope.
- Authentication and authorization tests pass, including cross-customer denial cases.
- All relevant tables and storage buckets have reviewed, tested RLS/policies when Supabase is activated.
- Input-validation and business-integrity tests pass.
- Dependency and secret scans have no unresolved release-blocking finding.
- HTTPS, headers, origins, cookies/tokens, rate limits, and environment separation are verified in the deployment environment.
- Production bundles contain no privileged secret.
- Backup and restore responsibilities are documented and a restore exercise is recorded.
- Privacy notice, retention schedule, request handling, incident contacts, and vendor reviews are approved by the accountable business role.

Evidence must include the exact command or procedure, date, commit/deployment identifier, environment, literal result or attached record, and reviewer. Phase 1 has successful merged evidence. Phase 2 now has successful public-key catalog reads, live responsive rendering, a passing final local quality-gate rerun, refreshed secret/bundle scans, and both hosted workflows passed for evidence head `975561b`. Independent review remains pending. Authentication/customer authorization features are not implemented, and no production write-policy test was attempted.

## 14. Open Decisions and Owner Inputs

- TODO: Confirm with Brew ni Cat owner. Identify the customer profile fields that are necessary.
- The customer-arranged rider delivery information is confirmed for public display. Checkout asks for a delivery address only when the customer picks rider delivery; it stays in the browser and goes only into the summary the customer sends to a rider. **TODO: Confirm with Brew ni Cat owner.** Decide whether any future integrated delivery feature is approved and, if so, the minimum location/contact data required.
- Cash and GCash are confirmed for public display. **TODO: Confirm with Brew ni Cat owner.** Define any future online payment proof/provider, settlement, failure, and refund workflow.
- Website content (hours, contact details, payment methods, notices, page text and photos) can be changed by any staff account, which today is the POS store account (FR-085, `docs/database-design.md` §10). **TODO: Confirm with Brew ni Cat owner.** Decide whether only the owner should change it; an owner flag can narrow the policy later.
- TODO: Confirm with Brew ni Cat owner. Set retention needs for accounts, orders, loyalty, inquiries, and security logs.
- TODO: Confirm with Brew ni Cat owner. Designate the business's accountable privacy/security contacts and escalation route.
- TODO: Confirm with Brew ni Cat owner. Review formal privacy notices, lawful bases, vendor terms, and applicable compliance obligations before production processing.
- TODO: Confirm with Brew ni Cat owner. Complete a POS-specific threat and data-flow assessment before integration work.

## 15. Change Control

Material changes to personal-data collection, authentication, roles, database exposure, third-party processors, AI use, payment, Messenger, Android, or POS integration require an architecture/security review and an entry in `docs/decisions.md`. Tests and this document must change with the implementation.

## 16. Phase 2 Security and Privacy Addendum

### 16.1 Public catalog controls

- `@supabase/supabase-js` 2.112.3 is instantiated only after both public configuration values are present.
- Auth token refresh, URL session detection, and session persistence are disabled because Phase 2 has no account feature.
- Queries select only `id`, names/category relation, public flavors/variants/prices, and availability; timestamps and unrelated/internal records are not requested.
- Raw provider errors and database details are not rendered. Customers receive a generic retry/contact state.
- Builds and CI need no production credential or network access.
- Application source contains no `INSERT`, `UPDATE`, `DELETE`, RPC, menu mutation, inventory/sales/customer/order operation, or privileged fallback. The follow-up performed catalog GET requests and HEAD-only/no-body accessibility probes; it did not retrieve unrelated table contents or mutate business data.

The earlier local privileged discovery credential was used only for the retained **BEFORE** read-only comparison. The live follow-up and evidence screenshots use the browser publishable configuration instead. No credential value or diagnostic payload is retained, and application runtime never depends on a privileged credential.

### 16.2 RLS/access decision

RLS was manually disabled on the relevant catalog tables to unblock public catalog verification. This allowed the publishable runtime to display the real menu, but it is not a least-privilege security resolution. Current access depends on table grants, and the follow-up did not test writes against production.

Before production deployment, restore RLS and add reviewed, explicit anonymous `SELECT` policies limited to the intended public catalog rows and fields. A non-production or otherwise approved policy test must demonstrate that approved catalog reads succeed, catalog writes fail, unrelated business/customer relations remain unreadable, and client bundles contain no privileged value. This remains an open Phase 2 security limitation and production blocker.

**Update (2026-10-24):** closed by `supabase/migrations/20261024011051_restore_rls.sql` (§18.1).

### 16.2.1 Public table exposure assessment

HEAD-only/no-body probes using the publishable identity checked accessibility without dumping sensitive records:

| Relation | Public result | Assessment |
| --- | --- | --- |
| `inventory` | Reachable; response count 11 | Unrelated business table publicly readable; production security blocker |
| `recipe_mappings` | Reachable; response count 20 | Unrelated internal mapping table publicly readable; production security blocker |
| `expenses` | Reachable; response count 76 | Sensitive business table publicly readable; production security blocker |
| `orders` | Reachable; response count 1,942 | Sensitive order table publicly readable; production security blocker |
| `order_items` | Reachable; response count 4,276 | Sensitive order-detail table publicly readable; production security blocker |
| `app_release` | Reachable; response count 19 | Unrelated table publicly reachable; requires least-privilege review |
| `customers` | HTTP 404 | Ambiguous: absent, unexposed, or hidden; not proof of denial |
| `sales` | HTTP 404 | Ambiguous: absent, unexposed, or hidden; not proof of denial |
| `payments` | HTTP 404 | Ambiguous: absent, unexposed, or hidden; not proof of denial |

No unrelated row body was retrieved. No public write was attempted, so this evidence must not be represented as proof that writes are denied.

### 16.3 Approved customer photographs

The client approved the local shop/customer imagery for website use. Phase 2 limits publication to 19 curated images, avoids names and sensitive/personal inferences in alternative text, and does not add face recognition, biometric processing, customer tagging, third-party image upload, or unnecessary metadata display. Approval to display an image does not authorize unrelated reuse.

**Update (2026-10-26):** 18 more photographs from the shop's own Facebook page were added to the gallery (`photo_160`–`photo_177`), taking it to 48. Metadata was removed, alternative text is generic and names no one, and they appear in the full grid only. They were already posted on the shop's Facebook page, and the owner confirmed the customers are fine with being shown. Any photo can still be taken out by removing its entry in `src/config/gallery.ts`.

### 16.4 Public delivery and contact information

The contact page publishes only the confirmed business address, phone, email, payments, takeout fee, social links, and the six local rider services (three before PR #90), each with its name, public Facebook page and public profile photo. It collects no address/contact form data. Rider links are external; the copy states that the rider orders at the shop for the customer, that the delivery fee, timing and payment are agreed with the rider, and that Brew ni Cat does not book riders or charge rider fees. External links use appropriate browser separation (`target="_blank"` with `rel="noopener noreferrer"`). The rider logos are stored locally, resized to 256 × 256 px with metadata removed, so the page loads nothing from Facebook.

### 16.5 Pre-PR checks

Before commit/PR, inspect staged and unstaged diffs, verify `.env.local` is untracked/ignored, search tracked text for credential-like values without printing any value, inspect browser-facing source for privileged-variable references, and run formatter/lint/type/test/build/browser/document validators. Record literal results only after execution.

## 17. Phase 3 Security and Privacy Addendum

### 17.1 Browser-only cart and checkout

- The cart is kept in `localStorage` under `brew_ni_cat_cart_v1`. It holds the order lines and the fulfillment choice only, never a name or phone number. Prices come only from the current catalog, checkout checks them against the live menu again, and a stored cart that fails validation is discarded.
- Checkout asks for a name, a Philippine mobile number and optional notes, plus a delivery address when the customer picks rider delivery. They are held in page state and in the prepared summary only, and a pickup summary leaves out any address typed earlier.
- The prepared summary is kept in `sessionStorage` under `brew-ni-cat:prepared-summary`, so it is gone when the tab closes. It is shape-checked, ignored after 12 hours, dropped when the cart fills again with a different order, and cleared by **Start a new order** or **Edit order**. When storage is blocked or full, it is kept in memory for the rest of the visit.
- Sending is manual. The copy button writes the summary to the clipboard, and the customer sends it to Brew ni Cat through Facebook Messenger or by phone, or, for rider delivery, to a local rider on Facebook. Nothing is submitted to Supabase or any other server, and the name, phone number and address are never logged. Making the summary empties the cart, because the summary now holds the order (ADR-020); **Edit order** puts the lines back through the same check as a stored cart. A failed copy says so and selects the text instead.

### 17.2 3D and motion layer

- The three.js and GSAP layer (PR #23, ADR-014 and ADR-015) is decorative. It loads the bundled HDRI, the cat sticker and the shop's own photos from `public/`, so no runtime CDN is contacted.
- It reads no customer data and sends nothing. The cart toss receives only the added item's local photo, color and name from the order dialog, and the 3D engine logs only its own errors to the browser console.

### 17.3 Configuration, fonts and dependencies

- Application code reads only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. No server-only or privileged variable is used at runtime.
- Since PR #23, `next build` downloads the site's font files (Big Shoulders and Archivo; since PR #71, Big Shoulders and Inter) from Google Fonts through `next/font/google` and serves them from the site. A build therefore needs network access to Google Fonts, though still no production credential (compare §16.1), and visitors' browsers make no request to Google.
- `next.config.ts` turns off the `X-Powered-By` header. No Content Security Policy or other security headers are configured yet; add and test them before production deployment, together with the RLS restoration in §16.2.
- `npm run audit` reports 0 vulnerabilities after PR #24 replaced the `fast-glob` copy inside the Next.js lint plugin (dev-only tooling) with `tinyglobby`.

## 18. Phase 4 Security and Privacy Addendum

### 18.1 RLS restored on the shared database

- `supabase/migrations/20261024011051_restore_rls.sql` turned RLS back on for every public table on 2026-10-24. Guests and signed-in customers can read only the menu (`categories`, `items`) and the POS releases (`app_release`). Everything else, and every change, needs a staff account (`docs/database-design.md` §8.2).
- Staff is marked in `app_metadata`, which only SQL or the service role can change, so a customer can't make themselves staff. `private.is_staff()` reads `auth.users` on each call, and banned, deleted and anonymous accounts are never staff.
- PGlite tests check what guests, signed-in customers and staff can each read and change (TC-P4-067 to TC-P4-083). The live apply ran the same kind of checks and would have rolled back on any failure.
- The POS staff account was marked as staff inside SQL. Its id and sign-in details are not in the repository, the tests or the logs.

### 18.2 What an online order keeps

- A pickup order keeps the name, the phone number (as `+639XXXXXXXXX`), the notes, the payment preference, the lines, the subtotal and the status history. It keeps no address, because online orders are pickup only. Rider delivery still ends with a copied summary and sends nothing to the server.
- `customer_id` links an order to a signed-in account and becomes null when the account is deleted, so the order stays as a guest order (FR-043). The route places orders without a user session for now, so every order is a guest order until sign-in arrives.
- How long orders are kept is **TODO: Confirm with Brew ni Cat owner.**

### 18.3 Tracking token and the order link

- The browser makes a 32-byte random tracking token with `crypto.getRandomValues()` and sends it with the order. The database keeps only its SHA-256 hash, in `private.online_order_tokens`, which the API can't reach.
- The order link is `/orders/BNC-XXXXXX#token=…`. The token is in the `#` fragment, which browsers never send to a server, so it stays out of server and proxy logs.
- `get_online_order()` returns an order only with the right token, to its own signed-in customer, or to staff. A wrong token and a missing order both return `null`. It never returns the phone number or internal ids (FR-045).
- The reference (`BNC-` plus six characters) is a label, not a secret. On its own it opens nothing.

### 18.4 Order API controls

- `POST /api/orders` calls `place_online_order()` with the publishable key, as the browser could. No service-role or other privileged key is used anywhere (FR-037).
- The tables are closed to the API, staff included, so an order can only be written through that function. It prices every line from the live menu, checks the details, and saves the order, its lines, the token hash and the first status in one transaction (FR-021).
- The route reads only JSON, at most 32 KB, and stops reading a streamed body once it is too big. It refuses text and numbers Postgres can't store (`\u0000`, half of a surrogate pair, numbers too large to be finite) and nesting deeper than 6 levels before anything reaches the database.
- One checkout attempt saves one order: the idempotency key is unique in the database (FR-024).
- Answers carry `cache-control: no-store`. A failure log line holds only the event, a correlation id and an error code, never the name, phone, notes, token or idempotency key (TC-P4-119).
- Customer-facing messages are fixed text. Database error details are never sent to the browser.

### 18.5 Realtime status updates

- Each order gets a random Realtime topic (`order:` plus 22 base64url characters). Only `get_online_order()` returns it, so only someone who can open the order can listen.
- The broadcast carries only the status and the time of the change, never a name, phone number or line.

### 18.6 Known limits

- ~~`POST /api/orders` has no rate limit yet.~~ Superseded 2026-11-02: each client address may try up to five orders in ten minutes; more get a 429 with `retry-after` before the body is read (`src/lib/orders/rate-limit.ts`, TC-P4-261). The counts are kept in each server instance's memory, so they are per instance, not a shared quota across instances.
- No Content Security Policy is configured yet (§17.3).
- If an order's outcome is unknown after a server error and the customer then edits the cart, a retry is a new checkout attempt and can save a second order. The shop sees both, with the same name and phone number.
- ~~Place order is off on the live site (`NEXT_PUBLIC_ONLINE_ORDERING` is empty) until the POS order screen and the order page are ready (`docs/database-design.md` §8.8).~~ Superseded: On 2026-11-02 Place order was turned on for the live site (`NEXT_PUBLIC_ONLINE_ORDERING=enabled` in Vercel Production), after the POS Online Orders screen (POS PR #13, build 10140), the order page and the rate limit (PR #83) were on `main`.

### 18.7 Customer authentication and session security

- **Password handling:** Passwords are never stored, hashed, or handled directly by application server code. All credential storage, salt management, and hashing are delegated to Supabase Auth (FR-031, FR-032). Plaintext passwords never appear in application logs, database tables, or server telemetry.
- **Session management:** Browser customer sessions are kept through `src/lib/supabase/auth-client.ts` with `persistSession: true`, `autoRefreshToken: true`, and `detectSessionInUrl: true`. `public-client.ts` remains unmodified and deliberately keeps session persistence disabled so public catalog browsing remains completely stateless.
- **Session expiration, restoration, and route protection (FR-033, FR-036):** On ordinary page reload, `AuthProvider` restores any still-valid session. An expired or absent session clears user state to guest (`user: null`, `session: null`), preserving unauthenticated visitors' unrestricted public browsing access across Home, Menu, About, Gallery, Contact, and Cart pages. The `AccountGuard` protects `/account/*` pages (specifically `/account`, `/account/profile`, and `/account/orders`), redirecting unauthenticated visitors to `/account/sign-in?returnTo=<path>`. `safeReturnTo()` validates the return destination by origin comparison against `window.location.origin`, rejecting protocol-relative URLs (`//evil.example`), backslashes (`/\evil.example`), and whitespace bypasses (`/\t/evil.example`), preventing open redirects and infinite redirects while keeping public authentication routes (`/account/sign-in`, `/account/sign-up`, `/account/forgot-password`, `/account/reset-password`) openly accessible.
- **Session termination (FR-033):** Calling `signOut()` terminates the active provider session, resets the in-memory user to null, and updates desktop and mobile header navigation immediately.
- **Email verification and recovery redirects (FR-034, FR-035):** Sign-up confirmation (`emailRedirectTo`) and password recovery (`redirectTo`) destinations are constructed from `window.location.origin`, aligning with the Supabase project redirect URL whitelist (`http://localhost:3000` and the live site) and preventing open redirect exploits.

### 18.8 Live website content

- The website reads its shop facts from `public.site_content` with the publishable key. Everyone can read the table; only staff can change a section's content, and every change is audited with the account, the time, and the old and new content (FR-085, FR-087, `docs/database-design.md` §10).
- No privileged key is added to the website or the POS web app (FR-037). The server reads run with the same publishable key as the browser and can only read public data.
- The database refuses content the website can't show, and the website checks it again, so a bad save shows the built-in copy instead of breaking a page. Links must be https and pictures must be files shipped under `/images/`, so saved content can't load a script or an outside picture.
- The contact details in the table are the shop's public business details, already shown on the website. No customer data is stored there.

### 18.9 Theme choice

- The day/night toggle (PR #71) stores only `day` or `night` under `bnc-theme` in the browser's local storage. It holds no personal data and is never sent to the server. A short inline script in the page head reads it before the first paint; it loads nothing from outside. When a Content Security Policy is added (§17.3), this script needs a hash or nonce.

### 18.10 Customer profiles and account-linked orders (FR-023, FR-038)

- **Customer profile privacy and data isolation (FR-038):** Customer profile data is stored in `public.customer_profiles`, keyed by the customer's Supabase Auth user ID (`user_id`). Row Level Security (RLS) policies enforce that authenticated users can only view and update their own record (`user_id = (select auth.uid())`). Email address is read directly from Supabase Auth (`user.email`) and rendered read-only in the UI. Phone numbers are strictly validated against Philippine mobile format and normalized to `+639XXXXXXXXX` format prior to upserting, satisfying database constraints.
- **Account-linked order authorization and verification (FR-023):** When a signed-in customer places an online order, the client passes their session access token in the `Authorization: Bearer <token>` header to `POST /api/orders`. The API route verifies the token with Supabase Auth (`supabase.auth.getUser(token)`). If the token is invalid or expired, the route logs the failure without sensitive customer data and returns an HTTP 401 Unauthorized with a `session-expired` error code (and 502 Bad Gateway if the auth service is unreachable), rejecting unauthorized or corrupted state while providing actionable guidance to the customer. When valid, the database function `place_online_order()` is invoked with a client bearing the authenticated session token, causing Postgres `auth.uid()` to link the customer ID to the order record.
- **Guest checkout privacy boundary (FR-023):** Guest checkout remains fully operational and privacy-isolated. Unauthenticated visitors submitting an order pass no authorization header; the API route executes `place_online_order()` with the unauthenticated public client, saving `customer_id = null`. Unauthenticated checkout fields are never prefilled from stored profiles or other customer sessions.

## 19. Phase 7 Security and Privacy Addendum

### 19.1 Messenger webhook secrets

- The Meta app secret, the verify token and the Page access token are server-only environment variables in Vercel: `MESSENGER_APP_SECRET`, `MESSENGER_VERIFY_TOKEN` and `MESSENGER_PAGE_ACCESS_TOKEN`. None is in the repository, the tests, the browser bundle or a log, and `.env.example` lists the names without values.
- The Page access token goes only in the `Authorization` header of the Send API call, never in a URL, a reply or a log line.
- The tests use made-up secrets and made-up Page and customer IDs.

### 19.2 Signature and replay checks (NFR-022)

- Every POST must carry `X-Hub-Signature-256`, the HMAC-SHA256 of the raw body with the app secret. It is compared in constant time before the body is parsed, and the old SHA-1 header is refused. Without the app secret the route accepts nothing (503).
- Bodies over 1 MB are refused, and a body whose declared size is too large is never read.
- Events more than an hour old or more than 5 minutes ahead are skipped, and a repeated message ID is answered once.
- The subscription check answers only the right verify token and echoes only a plain challenge of at most 128 characters.

### 19.3 What the webhook reads, sends and keeps

- It reads only customer-initiated events: the Page-scoped customer ID, the event time, the message ID, and the text or button payload. It reads at most the first 1,000 characters of a message.
- ~~It writes nothing to the database.~~ Superseded 2026-11-10 (PR #113): a Messenger order that the customer places is saved like a website order (§21), and nothing else is written. The seen message IDs (1 hour), the customers already shown the notice (24 hours) and the per-customer limit counters (10-minute windows) live only in each server instance's memory and are lost when it restarts.
- It never sends `mark_seen` or another sender action, so a message it doesn't answer stays unread for the staff.
- Its replies carry public facts only: the saved website content, the public menu, and an order's reference and status. Update 2026-11-10 (PR #113): the status reply to the customer who placed an order in Messenger also shows that order's items, total and the shop's reason for a rejection (§21.3).

### 19.4 Order privacy (FR-063)

- An order's status is shown only for a full order link with its 43-character tracking token, through `get_online_order()` with the publishable key, the same check as the order page (§18.3). A wrong token and a missing order get the same reply.
- A reference alone opens nothing. A short message with only a reference gets a reply asking for the link, and no lookup runs.
- The reply holds only the reference and the status, never the customer's name, phone, notes, items or prices.
- Each customer gets at most 5 order checks in 10 minutes.
- Update 2026-11-10 (PR #113): this is how website orders are checked. Orders placed in Messenger are listed by who is asking, with no link (§21.3).

### 19.5 Logs

- The webhook logs event names and counts only: `messenger-webhook-processed` with the replied, skipped and failed counts, `messenger-graph-failed` with the HTTP status, and the route's `messenger-not-configured`, `messenger-bad-signature`, `messenger-no-page-token` and `messenger-processing-failed`. No customer ID, message text, token or secret is logged (TC-P7-033, TC-P7-036, TC-P7-041).

### 19.6 Meta app mode and chat profile

- ~~The Meta app stays in Development mode, so only people with a role on the app get automated replies.~~ Superseded 2026-11-09: Meta sends no production webhooks to an app in Development mode, not even for people with a role on it, so a team member's test messages got no reply. The app is being published with Standard Access, which needs no App Review and still sends only the messages of people with a role on the app, so only they get automated replies. Publishing needs a privacy policy URL, which is now `/privacy` (§20). Everyone else's messages reach the staff exactly as before.
- Reaching every customer needs Meta App Review for Advanced Access to `pages_messaging` and the app switched to Live. Submitting it is **TODO: Confirm with Brew ni Cat owner.**
- A team member applies the chat profile (Get Started, the greeting and the ☰ menu) to the Page once with the Page token. The greeting says the chat has an automated assistant, and the profile has no ice breakers. Update 2026-11-10 (PR #113): the profile also has the "🛒 Order here" menu entry and a greeting that says how to order. It is applied to the real Page only with the team's go-ahead.

### 19.7 Known limits

- The limits and the duplicate check are kept per server instance, so they are best effort across instances.
- The assistant replies in English only and checks orders by their link only; there is no phone-number check. Update 2026-11-10 (PR #113): this still holds for website orders. Messenger orders are listed by who is asking (§21.3).
- Meta keeps the conversation under its own terms, and the staff see the whole chat in the Page inbox as before.

## 20. Privacy Policy Addendum (PR #107)

### 20.1 The published policy

- `/privacy` is the customer-facing privacy notice (NFR-026, FR-042). It is a static page that reads only the saved public contact details (§18.8) and is refreshed every minute like the other pages. Its version is `PRIVACY_POLICY_UPDATED` in `src/config/privacy.ts` (~~2026-11-09~~ Superseded 2026-11-10: ~~now 2026-11-10~~ Superseded 2026-11-15: now `2026-11-15`, covering Adsterra order/game ads on the website and native Android app, §28), shown at the top as "Last updated"; it changes whenever the wording changes.
- It says in plain English what this document records: the account email and the password that only Supabase Auth handles (§18.7), the profile name and phone (§18.10), favorites, what a pickup order keeps (§18.2), the order link's token (§18.3), the rider delivery summary the site never sends (§17.1), the Messenger assistant (§19.3 to §19.5) and, from 2026-11-10, orders placed in Messenger (§21), the order limit's in-memory address counts (§18.6), what stays in the browser (§17.1, §18.9, the 3D lite key, the sign-in session and the offline cache), the service providers (Supabase, Vercel, Meta, and Google for the shop's account emails), how long data is kept, the RA 10173 rights and the National Privacy Commission.
- It makes no claim the code does not back. There are no analytics or tracking cookies because none are installed, the fonts are served by the site through `next/font`, and pictures come only from `/images/` (§18.8). TC-P5-090 fails if the page claims "never share", "guarantee" or "encrypted at rest".
- The page names no customer, and the shop's email address and phone number come from the saved content, not from code.

### 20.2 Notices where details are asked

- Every page's footer links the policy.
- Sign-up says the email is used to sign in and to reach the customer about the account, and checkout's details step says the name and number are used to prepare the order and to reach the customer about it. Each links the policy, before anything is sent.
- No acknowledgment checkbox was added: the policy asks for no optional consent, and whether one is needed is for the owner (NFR-026).

### 20.3 Asking for correction or deletion (FR-042)

- Customers correct their name and number on the profile page. For anything else, and for deletion, they contact the shop by its saved phone, email or Facebook Page; the shop may ask them to confirm from the account's email address first, so no one can delete someone else's data.
- `/privacy#delete-your-data` is the data deletion instructions URL in the Meta app's settings.
- A team member with access to the Supabase dashboard deletes the account in Supabase Auth. The profile, favorites, loyalty rows and data requests go with it, and orders stay as guest orders with no `customer_id` (FR-043, TC-P4-082). The orders keep the name and number given at checkout, as the policy says.
- The `data_requests` table (FR-042) has no customer form yet, so requests come by phone, email or Messenger for now.
- Update 2026-11-10 (PR #113): an order placed in Messenger is a guest order, so it stays in the shop's sales records like a website order, and the assistant keeps no other data about the customer (§21).

### 20.4 Known limits

- The owner has not confirmed the wording, how long orders are kept, or the deletion steps (MAN-P5-022). **TODO: Confirm with Brew ni Cat owner.** Update 2026-11-10 (PR #113): the wording for orders placed in Messenger (§21.6) is not confirmed either.
- There is no self-service delete button or in-app request form yet.
- The policy is in English only.

## 21. Messenger Ordering Addendum (PR #113)

### 21.1 What the assistant now saves

- The assistant writes to the database in one case: when the customer taps Place order. It calls `place_online_order` with the website's publishable key and no bearer token, so the order is a guest order, exactly like the website's checkout (§18.4). It still uses no privileged key.
- The order keeps what a website order keeps (§18.2): the name from the customer's Messenger profile (or "Messenger customer"), the mobile number the customer gave, a note that starts "Messenger order." with the pickup time, the payment preference, the items and total, and the status history.
- The cart is never stored by the shop. It lives in the buttons' payloads in the chat. A payload holds item IDs, sizes, flavors, quantities, the choices made so far and the mobile number the customer gave, which is already in the chat history. Meta keeps the conversation under its own terms.

### 21.2 Identifiers made from the Facebook ID

- The Facebook (Page-scoped) ID is never saved. Two values are made from it with HMAC-SHA256 and the app secret (`src/lib/messenger/order-ids.ts`): the order's idempotency key, from the secret, the sender and the one-time code in the Place order button, and the customer's tracking token, which is the same for all that customer's Messenger orders.
- Only the SHA-256 hash of the token is saved, in `private.online_order_tokens`, as for a website order (§18.3). A hash can't be turned back into the token or the ID, and only the assistant, which holds the app secret, can make a customer's token.
- The token is the credential. It is made again on each request and never put in a button, a reply, a URL or a log.
- Rotating `MESSENGER_APP_SECRET` changes every token, so orders placed before the change no longer show in Order status. They stay in the database and the staff still see them.

### 21.3 Order status privacy (FR-110)

- Order status lists only the orders whose saved token hash equals the hash of the token made from the asking sender's ID. The sender ID comes from Meta's signed event (§19.2), so nobody can ask for another person's orders by typing something.
- `list_online_orders_by_token` (database design §15) returns `[]` for a malformed or unknown token, never an error, so it tells a caller nothing about which tokens exist. It never returns the phone number or internal IDs.
- Each reply lists at most 3 orders, newest first, with the number, status, items, total and the shop's reason for a rejection. A customer is limited to 5 order checks in 10 minutes. A failed lookup says the assistant can't check orders and never says there are none.
- Website orders are unchanged: they are checked only by their link and tracking token (§19.4).

### 21.4 The customer's name

- To name the order, the assistant asks Meta for the customer's name in their conversation with the Page: `GET /me/conversations?platform=messenger&user_id=<id>&fields=participants&limit=1`, with the Page access token in the `Authorization` header (`pages_messaging`). The name goes only into the order. It is never logged, and when the lookup fails the order uses "Messenger customer".

### 21.5 Limits and logs

- Per customer in 10 minutes: 150 order steps, 5 placed orders, 5 order checks and 20 replies. A button payload is at most 1,000 characters, and the cart at most 12 lines of 99 each. These are technical limits, not shop policy.
- A refused or failed order logs a reason code. The name lookup logs the path and Meta's status, and the order list logs an error code. No sender ID, token, name or phone number is logged (TC-P7-056, TC-P7-071, TC-P7-072).
- A repeated tap or a Meta retry returns the saved order, so it can't create a second one (TC-P7-062, TC-P7-071).

### 21.6 Privacy policy

- `/privacy` has a new item, "Orders placed in Messenger", and the assistant item no longer says it saves nothing without exception. It says what is kept, that the Facebook ID isn't, and that the order stays in the shop's sales records. The version is 2026-11-10 (TC-P5-088, TC-P5-090, TC-P5-097). The owner has not confirmed the wording (MAN-P5-022). **TODO: Confirm with Brew ni Cat owner.**

### 21.7 Known limits

- Nothing checks that the mobile number belongs to the customer, because there is no code by text message. Staff confirm the order during shop hours, payment is at pickup, and a staff member can reject an order in the POS.
- The limits and the duplicate check live in each server instance's memory, so they are best effort across instances, and someone with many Facebook accounts could still send many orders.
- Rotating the app secret hides older Messenger orders from Order status (§21.2).
- While the Meta app has Standard Access, only people with a role on the app get replies (§19.6).
- The migration for Order status is not applied to the live database yet (database design §15; update 2026-11-13: it was applied on 2026-11-10), and the owner's decisions on orders outside shop hours and closure days are open (functional requirements §12). **TODO: Confirm with Brew ni Cat owner.**

## 22. Ratings And Reviews Security And Privacy Addendum (Phase 5 — FR-098)

### 22.1 Public read boundary and privacy preservation

- Column-level grants strictly limit public visibility: `grant select (id, display_name, rating, body, hidden, created_at, updated_at) on public.reviews to anon, authenticated`. The `customer_id` column is excluded from public SELECT grants.
- No personal identifiable information (PII)—including Supabase user UUIDs, email addresses, or phone numbers—is ever returned to or readable by website visitors or signed-in customers.
- Display names are generated entirely in the database via `public.post_review`: signed-in customers are assigned the first word of `customer_profiles.full_name` (or "Customer" if missing), while anonymous users are assigned "Guest". Reviewers cannot supply, tamper with, or forge arbitrary display names.
- RLS policy `reviews_public_read` ensures public users view only non-hidden reviews (`hidden = false`). Only staff accounts (`private.is_staff()`) can view hidden reviews and toggle `hidden` status for moderation in the POS app. Staff cannot edit customer review ratings or text.

### 22.2 Abuse prevention and multi-tier rate limiting

- API rate limiting: `POST /api/reviews` applies a per-IP rate limit with `createRateLimiter` (3 posts per IP in 10 minutes). Exceeded requests return HTTP 429 with a friendly error message before reaching the database.
- Database backstop: `public.post_review` checks total guest review volume across the table, rejecting guest submissions if more than 10 guest reviews have been created in the preceding 10 minutes.
- Uniqueness invariant: signed-in customer reviews are constrained by a partial unique index on `customer_id`. A customer's second post updates their existing review instead of adding duplicate records.
- Input validation: review ratings must be integers between 1 and 5. Review body text must be between 1 and 500 characters after whitespace trimming.

### 22.3 Secrets, tokens, and sanitization

- Client and server routes use only `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Privileged service-role keys are never used anywhere in the codebase.
- When signed in, the client's bearer session token is forwarded to Supabase so `auth.uid()` can be verified in `post_review` and `my_review`.
- No sensitive data or review content is logged: `POST /api/reviews` records only outcome codes and operational metrics (`rate-limited`, `invalid-input`, `database-error`, `success`), never logging review body text, star counts, IP addresses, or customer details.

### 22.4 Open decisions

- Moderation screen is built in the POS app (`eendor/Brew-ni-Cat-POS`) using the staff permission. **TODO: Confirm with Brew ni Cat owner.**

## 23. Data Correction And Deletion Requests (Phase 5 — FR-042)

Section 19 already belongs to the Phase 7 addendum on `main`, so this addendum takes the next free number to keep the sections in order. The table already exists in `supabase/migrations/20261024064600_customer_tables.sql`; this work needs no migration.

### 23.1 What a request stores

- `public.data_requests` keeps the row id, `customer_id`, `kind` (`correction` or `deletion`), `message`, `status`, `created_at` and `updated_at`.
- The browser sends only `kind` and the trimmed `message` from `src/lib/account/data-requests.ts`. `customer_id` defaults to `auth.uid()`, and `created_at` and `updated_at` are set by the table trigger, so a customer cannot post a request for someone else or fake a date.
- The database accepts a trimmed message of 1 to 1000 characters and only the two kinds. The form also checks this before sending.
- A request is a message to the shop. It does not delete or change any other row by itself.

### 23.2 Who can read it, and who can change it

- Row Level Security policy `customer_or_staff_reads` lets a signed-in customer read only rows where `customer_id = auth.uid()`, and lets shop staff read every request through `private.is_staff()`. No one else can read the table.
- The website's list also sends an explicit `.eq("customer_id", userId)` filter as defence-in-depth, the same way order history does. A signed-in customer therefore never sees another customer's requests, even if a policy were misconfigured.
- Customers can add only their own request, and it must start as `open`: policy `customer_adds_own` checks both. Customers have no update or delete grant, so they cannot change a request's status, its message or its kind.
- Only shop staff have the `staff_updates` policy, which is how a request moves `open` → `in-progress` → `resolved` or `declined`. The website shows those four states in plain words and never offers a status control.

### 23.3 How the shop handles a request

- The shop handles correction and deletion requests by hand for now; nothing is deleted automatically when a request arrives. Staff read the request in the POS/staff workflow and contact the customer using the contact details already on their profile.
- The website tells the customer what happens next and shows the status of their earlier requests when they come back to `/account/data-request`.
- A deletion request covers profile data. Order records that the shop must keep may stay after the request. The exact retention and deletion rule is **TODO: Confirm with Brew ni Cat owner.**
- The response time for a request is **TODO: Confirm with Brew ni Cat owner.**

### 23.4 Known limits

- There is no email or text message when a status changes; the customer sees it the next time they open the page.
- Requests are not rate limited. A signed-in customer could send several requests in a row; the shop sees all of them.
- The owner's approved retention rule, the response time and the wording the shop should send are still open decisions (functional requirements §6 and §12). **TODO: Confirm with Brew ni Cat owner.**

## 24. Messenger Smart Replies Addendum (ADR-031, 2026-11-13)

### 24.1 What goes to Google

- Only for a typed question that no button, order link, hours question or staff topic answers. The request holds the text of that one message and the shop's public facts (§25 of the system architecture).
- Before sending, `maskPersonal` replaces emails, Philippine mobile numbers and any run of 9 or more digits. The customer's name, Facebook ID and earlier messages are never sent.
- Rider and partner orders, offers, jobs, lost items and complaints are matched on the server and never sent to Gemini.
- The reply is not stored. Logs keep only the replied, skipped and failed counts.

### 24.2 Free tier

- The owner's Google AI Studio key is on the free tier. Google may keep and have people review free-tier prompts to improve its products, so the masking above is the main control and the privacy policy says so (`/privacy`, version 2026-11-13). Moving to the paid tier, where prompts aren't used that way, is an owner decision. **TODO: Confirm with Brew ni Cat owner.**
- `GEMINI_API_KEY` and `GEMINI_MODELS` are server-only settings, listed without values in `.env.example`. The key is never logged and is sent only in the request header. A key that was shared in a chat should be rotated in Google AI Studio before it goes into Vercel.

### 24.3 Abuse and wrong answers

- The system instruction treats the customer's message as data and tells Gemini to use only the given facts and to hand off anything else. The reply is checked on the server: no links, no markdown, at most 600 characters, and known buttons only. It never places an order or changes data.
- Per-customer and Page-wide limits keep a flood of messages from using up the free tier. Past them, the customer gets the staff reply.
- The bot doesn't present itself as a person. If a customer sincerely asks, it says it is the shop's auto-reply and that the staff read the chat.

## 25. Google Sign-In Addendum (ADR-030)

- Customers sign in only with Google through Supabase Auth. The site never sees a password, and the old password and reset forms are removed.
- The auth client uses the PKCE flow: Google returns a one-time code to `/account/callback`, and only the browser that started the sign-in can swap it for a session, because it holds the code verifier.
- `returnTo` is checked twice, before Google sign-in starts and again on the callback page, so only addresses on the same site are followed (FR-036).
- Google shares the customer's name, email and profile photo URL with Supabase. The site uses the email and name; the privacy notice on Sign In and Create an Account says so.
- **Setup, done by hand by the team (not in the repository):**
  1. In Google Cloud Console, create an OAuth client of type Web application. Add the Supabase callback `https://<project-ref>.supabase.co/auth/v1/callback` as an authorized redirect URI, and fill in the consent screen with the shop's name, the privacy policy address and the support email.
  2. In Supabase, open Authentication → Sign In / Providers → Google, switch it on, and paste the client ID and secret. The secret stays in Supabase and is never committed.
  3. In Supabase, open Authentication → URL Configuration. Set the Site URL to the production address and add `https://<production-domain>/account/callback` and `http://localhost:3000/account/callback` to the redirect URLs.
- Until step 2 is done, the Google button shows "We couldn't open Google sign-in." and nobody can sign in, so the change is not merged before then.

## 26. Messenger Staff Replies Addendum (FR-113, 2026-11-13)

- The webhook now receives `message_echoes`, so it sees every message the Page sends, including the staff's. It reads only who the echo went to and whether the assistant sent it; the staff's text is not read, stored or logged.
- A chat the staff answered is saved as an HMAC-SHA256 of the customer's Page-scoped ID with the Meta app secret (64 hex characters) and the time. The ID itself is never stored, and without the app secret nobody can make a customer's code, so the open `anon` functions can't be used to quiet the assistant for someone else or to learn who wrote to the Page.
- `private.messenger_staff_chats` has RLS on and no grants; only the two security definer functions touch it. Rows older than two days are removed whenever a new one is saved.

## 27. Messenger Page Posts Addendum (FR-114, 2026-11-13)

- The assistant reads the shop's own posts (`/me/posts`: id, time, caption and picture link) with the Page token, which now has `pages_read_engagement`. Comments, reactions and anything about the people who interact with the Page are not read.
- Only a picture whose link is `https` on `*.fbcdn.net` or `*.facebook.com` is fetched (no redirects, at most 4 MB, JPEG, PNG or WebP), and it is sent to Gemini only to read its words. The words, cut to 300 characters with links removed, are kept in the server's memory for the day and are never stored or logged.
- The post's words are the shop's own public text; they are quoted to customers and given to Gemini as shop facts. Gemini's system instruction still treats the customer's message as data.
- A failed read logs only the Graph path and status, never the token or the post.

## 28. Native Android App & Order/Game Advertising Privacy Addendum (FR-067, FR-090, 2026-11-15)

- **Native Android auth & Keystore tokens:** Google OAuth runs via PKCE (`S256`) in Chrome Custom Tabs and returns a one-time code to `com.brewnicat.connect://auth/callback`; no `WebView` is used for sign-in (`TC-P8-031`). Access and refresh tokens are encrypted at rest with `AndroidKeyStore` AES-256-GCM (`KeystoreTokenCipher`) in private preferences with `allowBackup="false"`, and cleared on sign-out or invalid refresh (`TC-P8-032`).
- **Adsterra consent gate & placement:** Ads appear only in `/games` (website) and on waiting (`pending`, `accepted`, `preparing`) or `completed` order views (website & native Android), never on menu, cart, checkout, account, or `ready`/`rejected`/`cancelled` orders. Until the customer taps **Show ads** (`bnc-ad-consent` on web, `ad_consent_v1` on Android), no ad `iframe` or `WebView` is created and zero third-party ad scripts load. Customers can revoke consent anytime via **Turn off ads**.
- **Opaque origin isolation:** Both website (`AdSlot`) and Android (`AdWebView` in `AdCard.kt`) load the Adsterra 300x250 snippet inside a `data:` URL so the third-party script receives an opaque origin and cannot read website storage, Supabase tokens, or parent DOM. Android `AdWebView` disables `allowFileAccess` and `allowContentAccess`, exposes only `@JavascriptInterface fun onAdFilled()`, and opens clicked ad links externally via Chrome Custom Tabs / browser intent.

## 29. Android App Downloads And In-App Updates Addendum (FR-116, FR-117, ADR-038, 2026-11-17)

- **Same key only:** Android installs an update only when it is signed with the same key as the installed app, so a changed APK on the website can't replace the app. The release key stays outside the repository in `~/.config/brew-ni-cat/android/` and must be backed up.
- **Checked download:** The app takes the APK only from its own site over the same scheme, with a path ending in `.apk`, and deletes it unless its SHA-256 matches `latest.json` (`TC-P9-070`, `TC-P9-071`). It is kept in the app's private cache and shared with the installer through a `FileProvider` limited to `cache/updates/`.
- **The customer decides:** `REQUEST_INSTALL_PACKAGES` lets the app open Android's installer; Android asks once to allow it and confirms each install. Later puts the question off for a day. The update check sends no account or device data: it is a plain GET of `/android/latest.json`.
- **POS updates (FR-118):** `public.app_release.sha256` publishes each POS build's hash. From build 10150 the POS refuses an APK whose hash differs or that has no published hash, before Android's installer sees it. Android still requires the same signing key.

## 30. Google Profile Photos Addendum (FR-119, 2026-11-17)

- **Address from Auth only:** `post_review` reads the photo address from `auth.users.raw_user_meta_data` through `private.google_avatar_url`, which guests can't call. The request can only say whether to show it. The column check `reviews_avatar_url_google` and the same rule in the website and app accept only `https://lh3.googleusercontent.com/` addresses, so a review can't point readers at another site.
- **The customer decides:** the photo is on reviews only while "Show my Google photo" is on; posting with it off clears it. Guest reviews never carry one.
- **No referrer, no copy:** the website loads the photo with `referrerPolicy="no-referrer"`, and the app fetches it without cookies or redirects, capped at 512 KB, kept only in memory. We store the address, not the picture.

