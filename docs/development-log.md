# Development Log

**Document version:** 0.1 Draft\
**Last updated:** 2026-11-30

This log records completed work and observed evidence. Planned work is explicitly identified and is not reported as implemented or tested.

---

## 2026-08-18 — Phase 0 repository and specification milestone

**Date:** 2026-08-18\
**Phase:** Phase 0 — Planning and Specification\
**Task:** Inspect the environment, establish private source control, select a technology direction, and create the Version 0.1 specification.\
**Summary:** Phase 0 work began in an empty local directory. The development environment and GitHub authentication were inspected. A private GitHub repository and local `main` branch were created. Initial documentation and repository policy files were drafted and consistency-checked; no application feature was implemented.\
**Changes:**

- initialized Git with primary branch `main`;
- created private repository `eendor/Brew-ni-Cat-Connect` and configured `origin`;
- added secret/build/test exclusions in `.gitignore` and a value-free `.env.example`;
- selected the Phase 1 web technology direction and documented future channel boundaries;
- drafted the SRS, requirements, execution paths, architecture, security/privacy, standards, testing, software/API, hardware, and decision documents; and
- added repository overview, contribution, and interim licensing files.

**Files/modules affected:** Repository foundation and `/docs`; no application modules exist.\
**Testing performed:** Environment/version discovery, `gh auth status`, target repository lookup, remote verification, required-file/link/fence/TODO/credential-pattern/FR/NFR checks, Markdown table consistency, and staged-diff checks. Exact documentation validation output is preserved in `docs/evidence/phase-0-verification.md`. No application unit, integration, end-to-end, lint, type-check, or production-build run applies because Phase 0 contains no application source or installed dependency set.\
**Issues encountered:** The directory was not a Git repository; the target GitHub repository did not exist; pnpm, Yarn, Bun, Deno, Docker, Supabase CLI, Gradle, and standalone project lint/test tools were not installed.\
**Resolution:** Initialized the required repository, created the target as private through authenticated GitHub CLI, and selected npm using the available Node.js toolchain. Optional/future tools will be installed only in their justified phase.\
**Documentation updated:** All initial Phase 0 documents listed in the documentation gate.\
**Git commit:** `b3981d3f8cc839d316a11722ee9a6adc9e8b4e60` — `docs: add initial Brew ni Cat Connect specification`.\
**Next action:** Begin Phase 1 in a separate milestone by scaffolding the verified Next.js/TypeScript foundation, then configure formatting, linting, tests, type checking, build validation, and the first responsive shell.

---

## 2026-08-23 — Phase 1 project foundation implementation

**Date:** 2026-08-23\
**Phase:** Phase 1 — Project Foundation\
**Task:** Initialize the approved web stack in the existing repository and establish a responsive, accessible, testable application shell without beginning Phase 2 or backend integrations.\
**Summary:** The repository-root Next.js application and its validation foundation were implemented on `feat/project-foundation`. The increment contains a public shell and explicit development placeholders only; ordering, Supabase, authentication, loyalty, Messenger, Android, and POS integration remain unimplemented. Renier's independent QA and pull-request review remain pending.\
**Changes:**

- initialized Next.js 16.3.2 with App Router, React 19.2.8, strict TypeScript 5.9.3, and Tailwind CSS 4.3.3 without creating a nested project;
- implemented root metadata/layout, skip navigation, header, desktop navigation, accessible stateful mobile navigation, footer, homepage foundation, minimal public placeholder routes, and loading/error/not-found states;
- established project-owned warm design tokens, responsive layout behavior, visible focus styles, and reduced-motion handling;
- configured ESLint, Prettier, explicit type checking, Vitest/Testing Library, Playwright Chromium, and a lightweight GitHub Actions validation workflow;
- added unit/component tests `TC-P1-001`–`TC-P1-004` and browser tests `TC-P1-005`–`TC-P1-009`;
- protected environment, dependency, build, coverage, and browser-report artifacts through `.gitignore`, and retained a value-free `.env.example`; and
- captured responsive screenshots for 375 px mobile, open mobile navigation, 768 px tablet, and 1440 px desktop review.

**Files/modules affected:** Repository application/tooling configuration; `src/app`; `src/components/layout`; `src/components/ui`; `src/config`; `tests/unit`; `tests/e2e`; `.github/workflows/ci.yml`; Phase 1 documentation/evidence.\
**Testing performed:** On Windows with Node.js 24.19.0, npm 12.0.2, and Python 3.14.7, `npm run format:check`, the specification-document validator, `npm run lint`, and `npm run typecheck` returned exit 0; `npm run test` returned 2 test files passed and 4 tests passed; `npm run build` compiled successfully, completed 7/7 static-generation tasks, and listed six application routes; `npm run test:e2e` rebuilt the production application and returned 5 Playwright Chromium tests passed, including no horizontal overflow at 320, 375, 768, 1024, and 1440 px; `npm run audit` returned `found 0 vulnerabilities`; and a focused scan of 62 repository text files found zero credential-pattern findings and zero non-empty `.env.example` values. A clean temporary-directory `npm ci` added 477 packages, audited 478 packages, reported 0 vulnerabilities, and produced no blocked-script warning. All listed local commands returned exit 0. The hosted push and pull-request workflows for `fb3e4b8` completed successfully; this CI-result-only update will receive the same required checks before handoff.\
**Issues encountered:** ESLint 10 was initially incompatible with `eslint-config-next` 16.3.2 and failed in the Next.js React rule integration. A redundant npm 12 package-lock-only re-resolution also rejected the optional Tailwind Oxide WASI tarball under the default remote-package policy even though the existing generated lockfile was already valid. Separately, the first clean-install check reported that npm 12 had blocked the transitive `unrs-resolver` optional native-fallback postinstall. The first Next.js development-server run generated untracked agent-instruction files by default. The initial push/PR workflow runs on `193d69c8f17f6d5c91556789bb3fa98f2563e9fc` failed because the Phase 0 README still needed the Phase 1 Prettier update that was present locally but not yet committed.\
**Resolution:** Pinned ESLint to the Next.js-supported 9.39.5 release and reran lint successfully. Retained the already valid `package-lock.json` because the manifest-only ESM field did not require dependency re-resolution. Inspected the `unrs-resolver` postinstall, explicitly denied it with npm 12 `allowScripts`, and verified reproducibility with a clean successful `npm ci` that emitted no blocked-script warning. Set `agentRules: false`, removed the generated files, and verified a second development-server run returned HTTP 200 without recreating them. Committed the formatted Phase 1 README and evidence as `fb3e4b82ed7be085d722f6974c4874f9b54a42d4`; both the [push workflow](https://github.com/eendor/Brew-ni-Cat-Connect/actions/runs/32613899798) and [pull-request workflow](https://github.com/eendor/Brew-ni-Cat-Connect/actions/runs/32613901697) then completed successfully.\
**Documentation updated:** Phase 1 updates cover the README, test cases and verification evidence, code-review handoff, system architecture, decisions, emerging-technologies status, security/privacy state, development standards, software/API inventory, testing strategy, and this log; Phase 0 history and deferred-integration boundaries remain intact.\
**Git branch:** `feat/project-foundation`\
**Git commits:** `9c3fdfeae4ee12acea9819fca12b21ebfc0757c2` — `chore: initialize Next.js project foundation`; `90c43cca6b047c6bb11a285660ec5ce2a27d8626` — `test: add application foundation tests`; `193d69c8f17f6d5c91556789bb3fa98f2563e9fc` — `ci: add project validation workflow`; `fb3e4b82ed7be085d722f6974c4874f9b54a42d4` — `docs: record Phase 1 implementation evidence`; the CI-result update is the commit containing this entry.\
**Pull request:** [#1 — feat: initialize the Brew ni Cat Connect web foundation (Phase 1)](https://github.com/eendor/Brew-ni-Cat-Connect/pull/1), merged 2026-08-23 as `11c546d`.\
**Next action:** Renier performs Phase 1 manual QA and Pull Request review; findings are resolved before merge.

## 2026-08-24 — Phase 2 public showcase implementation (before live-menu follow-up)

**Date:** 2026-08-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Replace the foundation placeholders with Brew ni Cat's real public presence and add a typed read-only current-menu integration without beginning ordering or mutating production.\
**Summary:** The `feat/showcase-website` branch implements Home, Menu, About, Gallery, and Contact experiences, real approved branding/content/media, a browser-runtime Supabase catalog adapter, customer-safe dynamic states, Phase 2 tests, and cross-platform line-ending rules. At this **BEFORE** observation, the anonymous Supabase policy returned zero catalog rows, so live public record display/verification was blocked; the code did not bypass the policy. Local developer validation and the initial hosted push/pull-request workflows for `67a81db` passed. The branch was pushed and Pull Request #2 opened; Renier QA/review remained pending.\
**Changes:**

- replaced Phase 1 customer-facing placeholders with business-focused routes and page metadata;
- configured the official logo and a curated 19-image approved Gallery, with featured Home-preview images and generic privacy-respecting alt text (the Home preview now uses six images after the 2026-09-06 layout correction);
- added confirmed address/landmark/contact/payment/takeout/social/variable-hours and informational independent-rider content;
- resolved P1-UX-001 with one Menu link plus a distinct Visit us/Contact action;
- resolved the repository-policy portion of P1-ENV-001 with `.gitattributes`, binary exclusions, and Prettier LF;
- inspected the existing POS/catalog boundary and discovered `categories`, `items`, pipe-delimited flavors, JSON variants/prices/descriptions, and availability;
- installed Supabase JavaScript 2.112.3 and created typed public client/fetch/map/format layers using public configuration and `SELECT` only;
- implemented Menu loading, empty, error/retry, availability, category, product, size/variant, flavor-price, and combo-description presentation with no cart/checkout controls;
- added Phase 2 unit/component and Playwright cases while preserving Phase 1 regression behavior; and
- updated requirements, architecture, schema, emerging-tech, dependency, security/privacy, testing, review, decision, evidence, and README documentation.

**Files/modules affected:** `src/app`; shared layout/UI; `src/components/menu`; `src/config`; `src/lib/menu`; `src/lib/supabase`; `src/types`; `public/images`; tests; project/CI/format configuration; README and living documentation.\
**Testing performed:** `npm run format:check`, `npm run audit`, `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, `npm run test:e2e`, and `python scripts/validate_phase0_docs.py` all exited 0. Vitest passed 20/20 in 6 files; Playwright passed 13/13; the build generated 7/7 static pages; the validator checked 22 Markdown files with 0 errors; npm reported 0 vulnerabilities. Twenty route/viewport checks had zero overflow failures, keyboard/reduced-motion/focus checks matched expectations, and the privileged-value source/bundle scan had zero matches. Controlled discovery observed HTTP 200/zero rows with both public credentials and confirmed six categories/sixteen items through a local privileged read-only comparison.\
**Issues encountered:** The production anonymous role does not currently expose catalog rows. The discovered schema also has no public menu view/RPC, display-order field, or live add-on table; POS add-ons are hardcoded. Old menu posters contain non-authoritative prices.\
**Resolution at that observation:** Kept production unchanged and RLS intact; made the runtime public-key-only with honest empty/error states; documented that an owner-approved minimum-field public view/policy and public-role verification were required. Used deterministic alphabetical order and omitted non-live add-ons. Posters remained visual reference only.\
**Documentation updated:** README; SRS; project overview; functional requirements; execution paths; emerging technologies; system architecture; database design; software/APIs; security/privacy; development standards; testing strategy/cases; code review; decisions; Phase 2 evidence; and this log.\
**Git branch:** `feat/showcase-website`\
**Git commits:** `0533bde` — `fix: standardize repository line endings`; `f3949c3` — `feat: add read-only Supabase menu foundation`; `4d66f95` — `feat: build Brew ni Cat public showcase website`; `e03293e` — `test: add Phase 2 showcase and menu coverage`; `67a81db` — `docs: record Phase 2 implementation evidence`; final PR/CI metadata follows in the commit containing this updated record.\
**Pull request:** [#2 — feat: build the Brew ni Cat public showcase website (Phase 2)](https://github.com/eendor/Brew-ni-Cat-Connect/pull/2), merged 2026-09-16 as `ae002f1`.\
**Next action:** The handoff-only commit receives the required hosted checks, then Renier independently tests/reviews Pull Request #2. Do not merge, mark Done, or begin Phase 3 before that review.

---

## 2026-08-24 — Phase 2 live Supabase menu follow-up

**Date:** 2026-08-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Reverify the real catalog through the website's publishable Supabase identity after RLS was manually disabled, refresh live Menu evidence, and record the resulting security limitation without changing business data.\
**Summary:** Public GET requests using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` returned 6 categories and 16 items, with 0 unavailable items and 0 unmatched relationships. The real `/menu` page displayed all six categories and sixteen items at 320, 375, 768, 1024, and 1440 CSS pixels with zero document overflow and zero console errors. Phase 2 remains in Testing / Review; Pull Request #2 remains open/unmerged and Renier QA remains pending.\
**Changes:**

- preserved the previous unavailable-state Menu captures as `menu-before-public-access-desktop-1440.webp` and `menu-before-public-access-mobile-375.webp`;
- regenerated primary `menu-desktop-1440.webp` and `menu-mobile-375.webp` evidence from the live public runtime with no route mocking;
- recorded the five-width live inspection in `docs/evidence/phase-2/live-menu-review.json`;
- corrected customer-facing handling of a zero base-price sentinel when flavor prices exist, so Takoyaki now displays `From ₱40` rather than `From ₱0`;
- retained loading, empty, retrieval-error/retry, and successful menu-state coverage and added regression coverage for the zero-base/flavor-price case;
- verified the Matcha, Takoyaki, and Fries favorite-card links continue to lead to `/menu`; and
- updated living documentation to distinguish the historical blocker from the live result and the current RLS-disabled risk.

**Database/access result:** RLS was manually disabled on the relevant catalog tables before this work. The application and automated follow-up made no RLS, policy, schema, menu, product, price, category, variant, availability, inventory, sales, expense, customer, order, or POS data mutation. Public catalog reads now depend on table-level grants and are not least privilege.\
**Exposure assessment:** HEAD-only/no-body public probes found `inventory` (11), `recipe_mappings` (20), `expenses` (76), `orders` (1,942), `order_items` (4,276), and `app_release` (19) publicly reachable. `customers`, `sales`, and `payments` returned HTTP 404, an ambiguous result rather than proof of denial. No unrelated record body was retrieved and no write was tested. This exposure is a production security blocker; restore RLS and add/test explicit catalog-only anonymous `SELECT` policies before production.\
**Testing performed:** Live public data access and five-width browser inspection passed as recorded above. The final follow-up gates all exited 0: `npm run format:check` reported `All matched files use Prettier code style!`; `npm run audit` reported `found 0 vulnerabilities`; lint completed with no warnings; typecheck generated route types and completed; Vitest passed 6 files and 21/21 tests; the production build compiled and generated 7/7 static pages; Playwright passed 13/13 tests; and the documentation validator checked 22 Markdown files, 81 FR IDs, and 40 NFR IDs with `ERRORS=0` and `PHASE0_DOC_VALIDATION=PASS`.\
**Files/modules affected:** Menu presentation; focused unit coverage; live capture tooling/evidence; README and living Phase 2 documentation.\
**Git branch:** `feat/showcase-website`\
**Git commit:** `4eaeca0` — `fix: verify live Supabase menu and refresh evidence`\
**Pull request:** [#2 — feat: build the Brew ni Cat public showcase website (Phase 2)](https://github.com/eendor/Brew-ni-Cat-Connect/pull/2), merged 2026-09-16 as `ae002f1`.\
**Hosted CI:** Both push and pull-request workflows for follow-up evidence head `975561b` passed. The live Pull Request rollup remains authoritative for the metadata-only evidence update.\
**Next action:** Renier independently verifies the live menu, security truthfulness, responsive behavior, and code review. Do not merge Pull Request #2 or begin Phase 3 during this follow-up.

## 2026-08-25 — Business Content Verification & Evidence Cleanup

**Date:** 2026-08-25
**Phase:** Phase 2 — Production Business Content
**Task:** Finalize business content facts, cleanup deprecated evidence, and update verification tracking.
**Summary:** Updated `docs/business-content-register.md` with verified store details (address, contact info, social channels, custom operating hours, cash/GCash payment rules, and external rider delivery model). Cleaned up `docs/evidence/phase-2-verification.md` by removing deprecated Phase 1 image references and deleting the redundant `homepage.png` asset.
**Changes:**
- updated `docs/business-content-register.md` to confirm verified business details, payment methods, delivery model, and Supabase single source of truth;
- cleaned `docs/evidence/phase-2-verification.md` by stripping out Phase 1 screenshot references and updating branch/PR links;
- removed deprecated `docs/evidence/homepage.png` file from repository root evidence folder; and
- appended development log entry to document Phase 2 documentation refinement.
**Files/modules affected:** `docs/business-content-register.md`, `docs/evidence/phase-2-verification.md`, `docs/evidence/homepage.png`, `docs/development-log.md`.
**Testing performed:** Executed `python scripts/validate_phase0_docs.py` to confirm zero formatting errors and verified `PHASE0_DOC_VALIDATION=PASS`.
**Git branch:** `feat/phase-2-documentation-clean`
**Next action:** Stage changes, commit, and push to update Pull Request #3 for QA review by Renier.

## 2026-08-26 — Phase 2 project management readiness

**Date:** 2026-08-26\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Record Phase 2 project management status ahead of QA.\
**Summary:** Added the Phase 2 project management record: current status, team responsibilities, project risks, the QA readiness gate, Phase 2 merge readiness criteria, and confirmation that Phase 3 stays gated until Phase 2 closes. No application code changed.\
**Files/modules affected:** `docs/phase-2-project-management.md`.\
**Testing performed:** Documentation only; no application tests required.\
**Git branch:** `feat/phase-2-pm-readiness`\
**Pull request:** [#4](https://github.com/eendor/Brew-ni-Cat-Connect/pull/4) — merged 2026-08-26 as `27540ed`\
**Next action:** Use the QA readiness gate for the independent Phase 2 QA.

## 2026-09-05 — Phase 2 website showcase presentation guide

**Date:** 2026-09-05\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Prepare presenter documentation for the Phase 2 showcase.\
**Summary:** Added the presentation guide: objective, 2–3 minute pitch, demo flow, likely panel questions, presenter and customer review observations, resolved feedback, future suggestions, and a readiness checklist. No application code changed.\
**Files/modules affected:** `docs/phase-2-website-showcase-presentation.md`.\
**Testing performed:** Documentation only; no application tests required.\
**Git branch:** `feat/phase-2-demo-guide`\
**Pull request:** [#5](https://github.com/eendor/Brew-ni-Cat-Connect/pull/5) — merged 2026-09-05 as `ee849d1`\
**Next action:** Independent Phase 2 QA.

## 2026-09-05 — Presenter Review Findings Resolved

**Date:** 2026-09-05
**Phase:** Phase 2 — Public Showcase Website
**Task:** Resolve the customer-facing findings raised by Rizjie during the Phase 2 presenter review and keep future-phase requests out of Phase 2 scope.
**Summary:** Rizjie ran the Phase 2 site locally and reviewed it as a customer. He reported that the Contact map opened an unrelated business, the Gallery grid left large empty areas, Cat Treats appeared near the start of the Menu categories, and Menu cards were uneven on the web layout. All four findings are resolved. Requests for swipeable menu cards, per-product photography, and a reservation flow were recorded as Phase 3 scope and were not implemented.
**Changes:**
- replaced the free-text Google Maps query in `src/config/site.ts` with the shop coordinates `7.1134444,124.826155` and recorded the `4R7G+9FC` Plus Code, because the previous text query resolved to a different coffee business;
- added dense grid flow to the Gallery and removed the hardcoded index-based row spans that left unfilled cells beside wide images;
- ordered Menu categories alphabetically while always placing Cat Treats last, and exported a single `isCatTreatsCategory` helper so the catalog mapper and the catalog component share one rule;
- allowed Menu item cards to stretch within each row so short categories no longer render a ragged column; and
- added `TC-P2-022` regression coverage for the Cat Treats ordering rule.
**Deferred to Phase 3:** swipeable menu cards, per-product images, and customer reservation handling. Reservation behavior requires owner confirmation before any design work begins. **Update (2026-10-30):** closed. On 2026-10-28 the owner said no to table reservations, because customers might not show up.
**Files/modules affected:** `src/config/site.ts`, `src/app/gallery/page.tsx`, `src/components/menu/menu-catalog.tsx`, `src/lib/menu/map-menu-catalog.ts`, `tests/unit/menu-mapping.test.ts`, `docs/development-log.md`.
**Testing performed:** `npm run typecheck`, `npm run lint`, and `npm run format:check` all completed with no findings. Vitest passed 6 files and 22/22 tests, including the new ordering regression. The documentation validator reported `ERRORS=0` and `PHASE0_DOC_VALIDATION=PASS`.
**Git branch:** `feat/showcase-website`
**Next action:** Renier performs independent Phase 2 QA against the corrected build. Pull Request #2 remains open until the QA gate completes.

## 2026-09-05 — Gallery Grid Flush Layout

**Date:** 2026-09-05
**Phase:** Phase 2 — Public Showcase Website
**Task:** Remove the empty trailing area Rizjie reported on the right side of the Gallery grid and make the layout end on a flush row at every rendered breakpoint.
**Summary:** The Gallery mixed one landscape frame that spanned two columns with seventeen portrait frames, producing twenty grid cells. Twenty cells do not divide evenly into the three-column desktop layout, so the final row rendered with one unfilled cell. Dense grid flow moved the void but could not remove it, and a multi-column masonry variant left the columns ending up to 236 pixels apart, so both were rejected. Nineteen items cannot form a flush grid at two or three columns because nineteen is prime. The Gallery now renders eighteen approved portrait images at one uniform aspect, which divides evenly by both two and three.
**Changes:**
- replaced the mixed-span Gallery grid with a uniform `grid-cols-2 lg:grid-cols-3` layout at a single `3/4` aspect and removed the per-image span and aspect branching;
- removed `photo_135.jpg`, the only landscape frame, because its two-cell span was the source of the unfilled cell and a portrait crop would have cut the group it shows;
- updated ADR-010 and the README to record eighteen curated images and the requirement that the count stay divisible by both rendered column counts; and
- measured the rendered result rather than inferring it.
**Measured result:** At 1440 CSS pixels the Gallery renders 18 figures in 3 columns with column bottoms at 3444, 3444, and 3444 pixels, giving 0 pixels of raggedness. At 375 CSS pixels it renders 18 figures in 2 columns with column bottoms at 2666 and 2666 pixels, again 0 pixels of raggedness. The previous masonry attempt measured 236 pixels of raggedness at desktop width and 113 pixels at mobile width.
**Files/modules affected:** `src/app/gallery/page.tsx`, `src/config/gallery.ts`, `docs/decisions.md`, `README.md`, `docs/development-log.md`.
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run build` all completed with no findings. Vitest passed 6 files and 22/22 tests. Playwright passed 13/13 tests, including `TC-P2-024` Gallery curation coverage. The documentation validator reported `ERRORS=0` and `PHASE0_DOC_VALIDATION=PASS`.
**Git branch:** `feat/showcase-website`
**Next action:** Renier confirms Gallery variety, alt text, and flush layout at 320, 375, 768, 1024, and 1440 pixels during independent Phase 2 QA.

## 2026-09-16 — Phase 2 independent QA results

**Date:** 2026-09-16\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Run independent Phase 2 QA and record the plan, results, and evidence.\
**Summary:** Added the Phase 2 QA plan and report with 33 evidence screenshots. Results: manual QA 36/36, responsive 5/5, accessibility 7/7, Supabase/menu verification 6/6, code review and security checklist completed. The first local E2E run gave 8 passed / 5 failed because `npm run dev` was still running; the controlled rerun with the dev server stopped passed 13/13 with no code changes. `.env.local` confirmed untracked and no service-role credential in client code. Recommendation: pass for Phase 2 merge with the Supabase RLS hardening follow-up before production.\
**Files/modules affected:** `docs/phase-2-qa-plan.md`, `docs/phase-2-qa-report.md`, `docs/evidence/phase-2/renier-qa/` (33 screenshots).\
**Testing performed:** Lint, typecheck, unit tests, build, and docs validator passed; controlled Playwright rerun 13/13 passed.\
**Git branch:** `feat/phase-2-qa-plan`\
**Pull request:** [#6](https://github.com/eendor/Brew-ni-Cat-Connect/pull/6) — merged 2026-09-16 as `5007a30`\
**Next action:** Merge PR #2 now that the QA gate has passed.

## 2026-09-16 — Phase 2 public showcase merged

**Date:** 2026-09-16\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Merge the Phase 2 showcase after the independent QA gate passed.\
**Summary:** Merged the public showcase website (Home, Menu with read-only Supabase catalog, Gallery, About, Contact, 404) into `main`. Implementation details are in the 2026-08-24 and 2026-09-05 entries above.\
**Files/modules affected:** See the Phase 2 entries above.\
**Testing performed:** From the PR: `npm run typecheck` passed, `npm run test` 6 files / 21 tests passed, `npm run build` 7/7 static pages, `npm run test:e2e` 13/13 passed, GitHub Actions push and pull-request jobs passed.\
**Git branch:** `feat/showcase-website`\
**Pull request:** [#2](https://github.com/eendor/Brew-ni-Cat-Connect/pull/2) — merged 2026-09-16 as `ae002f1`\
**Next action:** Start Phase 3 with the shared ordering core.

## 2026-09-18 — Phase 3 ordering core and cart domain

**Date:** 2026-09-18\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Build the shared ordering and cart foundation the Phase 3 features build on.\
**Summary:** Added ordering/cart TypeScript types, catalog-derived price resolution, deterministic cart line identity, merging of identical configurations with separate lines for different variants or flavors, quantity validation, an immutable cart reducer, pickup / external rider fulfillment, line-total and subtotal helpers through integer centavos, reusable selectors, and a basic `OrderDraft` contract. The public add-to-cart path only accepts `itemId`, `variantId`, `flavor`, and `quantity`; names and prices are always resolved from the current menu catalog, so caller-supplied prices cannot enter. No cart UI, checkout, Supabase writes, auth, or payments. Test cases `TC-P3-001`–`TC-P3-047`.\
**Files/modules affected:** `src/types/ordering.ts`, `src/lib/ordering/cart-pricing.ts`, `src/lib/ordering/cart-reducer.ts`, `src/lib/ordering/cart-selectors.ts`, `tests/unit/cart-pricing.test.ts`, `tests/unit/cart-reducer.test.ts`, `tests/unit/cart-selectors.test.ts`.\
**Testing performed:** From the PR: format PASS, `npm audit` 0 vulnerabilities, lint PASS, typecheck PASS, unit tests 69/69 passed, build PASS, Playwright 13/13 passed, docs validator PASS.\
**Git branch:** `feat/p3-ordering-core`\
**Pull request:** [#7](https://github.com/eendor/Brew-ni-Cat-Connect/pull/7) — merged 2026-09-18 as `5e53fc6`\
**Next action:** Teammates build cart, checkout, and customization on this foundation.

## 2026-09-24 — Add 12 new Facebook photos to the gallery

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Add recent photos from the shop's Facebook posts (Aug 24 – Sep 22, 2026) to the curated gallery.\
**Summary:** Added `photo_148.jpg`–`photo_159.jpg` (cats, customers, food, and the space) to `src/config/gallery.ts` with alt text in the existing style; four are featured on Home. Posters, menu boards, and announcements were left out. The gallery count assertions moved from a 24 cap to a 12–36 range.\
**Files/modules affected:** `public/images/shop/photo_148.jpg`–`photo_159.jpg`, `src/config/gallery.ts`, `tests/unit/business-pages.test.tsx`, `tests/e2e/showcase.spec.ts`.\
**Testing performed:** From the PR: `npm run typecheck` pass, `npm run lint` pass, `npm run test` 69/69 passed, Prettier check on edited files pass.\
**Git branch:** `feat/add-facebook-gallery-photos`\
**Pull request:** [#9](https://github.com/eendor/Brew-ni-Cat-Connect/pull/9) — merged 2026-09-24 as `70b12a9`\
**Next action:** Gallery layout polish in PR #10.

## 2026-09-24 — Gallery refresh, cinematic showcase polish, Sunday closure

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Add newly approved Facebook shop photographs, make Home/Gallery feel more cinematic so the beige canvas feels less dull, and record the owner-confirmed Sunday closure without inventing fixed weekday hours.\
**Summary:** Pull Request #10 on `feat/gallery-ui-polish` continues Phase 2 showcase work. Twelve new Facebook photographs were already merged via Pull Request #9 as `photo_148`–`photo_159`. This branch caps the Home featured mosaic at six images, surfaces newest photos first on Gallery, refreshes the Home hero collage, then turns Home/Gallery into a fuller filmic presentation (full-bleed hero, dark film-strip preview, immersive gallery canvas, soft grain/Ken Burns with reduced-motion respect). The owner confirmed the shop is closed every Sunday; site copy, `siteConfig.operations`, the business content register, and FR-003 now state that clearly while still directing customers to Facebook/contact for other days.\
**Changes:**

- curated Gallery order with newest Facebook photos first and exactly six `featured` Home preview images;
- cinematic Home hero, about-band drama, dark horizontal film-strip gallery preview, and immersive Gallery page treatment in `globals.css`, `page.tsx`, and `gallery/page.tsx`;
- recorded Sunday closure in `src/config/site.ts`, Home/Contact/About/mobile-nav copy, tests, business content register, README, FR-003, and this log;
- captured cinematic review screenshots under `docs/evidence/phase-2/screenshots/cinematic-2026-09-24/`; and
- fixed Prettier formatting that had failed the hosted `format:check` gate.

**Files/modules affected:** `src/config/gallery.ts`; `src/config/site.ts`; `src/app/page.tsx`; `src/app/gallery/page.tsx`; `src/app/globals.css`; `src/components/layout/site-header.tsx`; `src/components/layout/mobile-navigation.tsx`; Contact/About pages; unit/e2e hour assertions; README; `docs/business-content-register.md`; `docs/functional-requirements.md`; `docs/test-cases.md`; `docs/development-log.md`; cinematic evidence screenshots.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, and `npm run test` (9 files / 69 tests) returned exit 0 after the Prettier fix. `npm run build` and `python scripts/validate_phase0_docs.py` are recorded in the commit that lands this documentation update. Playwright was not re-run in this documentation pass.\
**Issues encountered:** Hosted CI failed earlier because Prettier was not run before push.\
**Resolution:** Ran `prettier --write` on the affected files, pushed `fix: Fix Prettier formatting for CI`, and aligned future work to CONTRIBUTING (docs + development log + business register with every behavior change).\
**Documentation updated:** Business content register; README; FR-003; test-cases TC-P2-016 note; development log; cinematic screenshot evidence.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10 — feat: polish the gallery layout after the new Facebook photos](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10), merged 2026-09-24 as `f0fa38e`.\
**Next action:** Confirm hosted Validate application passes on the documentation head, leave the PR open for teammate review per CONTRIBUTING, and continue cinematic polish only if Rodnee asks after review.

## 2026-09-24 — Hero media without customer crowd

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Replace the cinematic Home hero background that featured a customer group.\
**Summary:** Lead Developer rejected full-bleed people as the Home background. The hero now uses `photo_148` (cat beside matcha). Decorative hero stills use `photo_152` and `photo_004`. Home featured film-strip images are limited to cat/food/space shots (`148`, `152`, `004`, `006`, `011`, `126`).\
**Testing performed:** `npm run format:check`, `npm run lint`, and `npm run test` (69/69) exited 0.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Site-wide cinematic motion and gallery layout fix

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Address Lead Developer feedback: site-wide cinematic motion, Home film-strip scrollbar/animation/alignment, Gallery empty trailing cell and uneven horizontal rhythm.\
**Summary:** Replaced the Home overflow film-strip with a seamless CSS marquee reel (duplicated featured frames, hover pause, reduced-motion static flush grid, no scrollbar). Gallery now renders every configured gallery image in the grid (count divisible by 2 and 3) while keeping the cinematic lead intro. Added reusable intersection `Reveal` motion plus CSS fade-up / surface-lift / nav transitions across Home, Menu, About, Gallery, Contact, PageIntro, and the sticky header.\
**Changes:**

- Home gallery preview: `film-reel` infinite marquee under a padded Container heading; overflow hidden; prefers-reduced-motion static grid;
- Gallery page: include every `galleryImages` tile, tighten grid gaps, stagger fade-up on tiles;
- globals + `Reveal` client component for section reveals; PageIntro/header/menu/about/contact motion polish;
- kept cat/shop/food hero media from the prior pass.

**Files/modules affected:** `src/app/globals.css`; `src/app/page.tsx`; `src/app/gallery/page.tsx`; `src/app/about/page.tsx`; `src/app/contact/page.tsx`; `src/components/ui/reveal.tsx`; `src/components/ui/page-intro.tsx`; `src/components/ui/section-heading.tsx`; `src/components/layout/site-header.tsx`; `src/components/menu/menu-catalog.tsx`; `src/components/menu/menu-item-card.tsx`; `src/config/gallery.ts`; `docs/development-log.md`.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test` (run after this entry).\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)\
**Next action:** Push and await hosted Validate application + Lead Developer review.

## 2026-09-24 — Fix Reveal hydration mismatch

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Clear the Next.js hydration warning on Home caused by `Reveal` className differing between server and client.\
**Summary:** `Reveal` initialized `visible` from `!canObserveIntersection()`, which is true during SSR (no `window`) and false in the browser, so the server HTML included `reveal--visible` while the client first paint did not. Initial state is now always `false`; reduced-motion and missing IntersectionObserver set visible in `useEffect` after mount. CSS under `prefers-reduced-motion` still forces opacity immediately.\
**Changes:**

- `src/components/ui/reveal.tsx` — hydration-safe initial state;
- this development-log note.

**Files/modules affected:** `src/components/ui/reveal.tsx`; `docs/development-log.md`.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)\
**Next action:** Confirm the Home console is clean on Lead Developer localhost review.

## 2026-09-24 — Clean Gallery badge and development-log environment phrasing

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Remove the Gallery photo-count badge and scrub environment-machine phrasing from the development log per Lead Developer feedback.\
**Summary:** Gallery reel no longer shows a photo count or “approved photos” label. Development-log testing notes no longer name the build machine. Menu item photography from Facebook shop photos remains in progress separately.\
**Files/modules affected:** `src/app/gallery/page.tsx`; `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Simplify Home hero brand stack

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer found the Home hero brand stack cluttered (logo twice, heavy gold type on a muddy overlay).\
**Summary:** Removed the hero logo so the header mark stands alone. Combined location/est. into one soft cream eyebrow, lightened the cinematic overlay and grain so the cat/drink photo reads more clearly, and updated the home unit test accordingly.\
**Files/modules affected:** `src/app/page.tsx`; `src/app/globals.css`; `tests/unit/home-page.test.tsx`; `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Softer visit cards and cleaner fonts

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer rejected the loud deep-green visit/hours billboards and found the Georgia display type harsh.\
**Summary:** Wired Inter + Plus Jakarta Sans through `next/font`. Replaced Home and Contact deep-green hours slabs with a calmer notice-surface panel inside a single light visit card. Kept Sunday-closed facts and Facebook pointer unchanged.\
**Files/modules affected:** `src/app/layout.tsx`; `src/app/globals.css`; `src/app/page.tsx`; `src/app/contact/page.tsx`; `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Menu item photos from shop Facebook stills

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Add per-menu-item photos on Menu cards by matching Facebook/shop stills to live catalog names.\
**Summary:** Introduced a local name-based image map (`src/config/menu-item-images.ts`) so Supabase stays the source of truth for names and prices while cards can show product photos. `MenuItemCard` renders an optional cinematic `next/image` header when a mapping exists. No Supabase image column was added.\
**Photo mapping (item → src + reason):**

| Item | Photo | Reason |
| --- | --- | --- |
| Buldak Carbo | `photo_011.jpg` | Close-up spicy noodle plate with egg/seaweed (shared honest plate for Buldak/Sedaap) |
| Buldak Cheese | `photo_011.jpg` | Same product-forward noodle plate; no distinct cheese-only still found |
| Sedaap Original | `photo_011.jpg` | Closest wavy noodle plate from the shop dump |
| Sedaap Spicy Chicken | `photo_011.jpg` | Same spicy noodle plate |
| Cat Treats | `photo_006.jpg` | Café cat portrait — treats are for cats, not people |
| Fries (Cat Claws) | `photo_041.jpg` | Large wire basket of fries is the table centerpiece |
| Nachos (Kitty Litter Crisps) | `menu/bites.jpg` | No clear nachos product still; category bites art is the honest fallback |
| Takoyaki (Pawsome Balls) | `photo_155.jpg` | Takoyaki in wooden trays visible on the patio table |
| Cat-Feine (Classic Coffee) | `photo_012.jpg` | Product-forward trio of iced coffee drinks with cat stickers |
| Matcha (The Lucky Green Neko) | `photo_148.jpg` | Salted caramel matcha beside a gray cat |
| Oreo (The Tuxedo Cat) | `photo_152.jpg` | Caramel Oreo drink beside a white café cat |
| Soda (Fizzy Felines) | `photo_042.jpg` | Row of colorful clear-cup sodas |
| Cat Association | `photo_030.jpg` | Shared group table with sodas, fries, and takoyaki |
| Couple of Cats | `photo_074.jpg` | Shared fries, takoyaki, and sodas for a small group |
| Single-Paw-rtner Combos | `photo_157.jpg` | Single drink + fries set with a café cat |
| Take-out Box | `photo_078.jpg` | White take-out clamshells with drinks on the patio |

**Files/modules affected:** `src/config/menu-item-images.ts`; `src/components/menu/menu-item-card.tsx`; `tests/unit/menu-item-images.test.ts`; `docs/development-log.md`.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Layered depth with restored display type

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer asked for depth / HDR-style layered UI across the site and to revert the Inter / Plus Jakarta Sans font change.\
**Summary:** Restored Georgia display type and an Apple system sans stack (`-apple-system` / SF). Added layered shadows, glass panels, richer card gradients, ambient canvas light, HDR-leaning media contrast on the cinematic hero, and stronger frosted header treatment without bringing back the deep-green hours billboard.\
**Files/modules affected:** `src/app/layout.tsx`; `src/app/globals.css`; `src/components/layout/site-header.tsx`; `src/app/page.tsx`; `src/app/contact/page.tsx`; `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Menu item photos: foods-only remapping

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Remap Menu card images to food/drink-only product stills (no people, no cats, no flyer art) per Lead Developer feedback.\
**Summary:** Kept the two confirmed shop product stills (noodles `photo_011.jpg`, Cat-Feine iced coffees `photo_012.jpg`). Replaced all other mappings that showed customers, café cats, or menu flyer graphics with royalty-free Unsplash/Pexels product photos under `public/images/menu/items/`. Omitted Cat Treats from the map rather than using a cat portrait.\
**Final mapping (item → src):**

| Item | Photo | Notes |
| --- | --- | --- |
| Buldak Carbo / Cheese | `/images/shop/photo_011.jpg` | Local FOOD_ONLY noodle plate |
| Sedaap Original / Spicy Chicken | `/images/shop/photo_011.jpg` | Same honest plate |
| Cat-Feine | `/images/shop/photo_012.jpg` | Local DRINK_ONLY iced coffees |
| Fries | `/images/menu/items/fries.jpg` | Stock fries basket |
| Nachos | `/images/menu/items/nachos.jpg` | Stock loaded nachos |
| Takoyaki | `/images/menu/items/takoyaki.jpg` | Stock takoyaki close-up |
| Matcha | `/images/menu/items/matcha.jpg` | Stock matcha latte |
| Oreo | `/images/menu/items/oreo-drink.jpg` | Stock cookies-and-cream drink |
| Soda | `/images/menu/items/soda.jpg` | Stock colorful fruit sodas |
| Cat Association / Couple of Cats / Single-Paw-rtner | `/images/menu/items/combo-spread.jpg` | Stock cafe combo spread |
| Take-out Box | `/images/menu/items/takeout-box.jpg` | Stock open takeout with noodles |
| Cat Treats | *(omitted)* | No treat-pack photo without a cat |

**Files/modules affected:** `src/config/menu-item-images.ts`; `public/images/menu/items/*`; `tests/unit/menu-item-images.test.ts`; `docs/development-log.md`.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Drop internet stock from menu cards

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer asked to drop the internet stock photos used on Menu cards.\
**Summary:** Removed `/images/menu/items/` stock files. Menu photos now use only real Brew ni Cat shop stills that are food/drink product frames (`photo_011` noodles, `photo_012` Cat-Feine). All other items omit a photo until a matching shop still exists.\
**Files/modules affected:** `src/config/menu-item-images.ts`; `tests/unit/menu-item-images.test.ts`; `public/images/menu/items/` (removed); `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Menu cards hug content height

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer flagged empty space below Menu cards that have no product photo.\
**Summary:** Menu category grids now use `items-start` so cards hug their content instead of stretching to match taller photo cards in the same row.\
**Files/modules affected:** `src/components/menu/menu-catalog.tsx`; `docs/development-log.md`.\
**Git branch:** `feat/gallery-ui-polish`\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10)

## 2026-09-24 — Merged PR #10 gallery UI polish

**Date:** 2026-09-24\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Lead Developer approved the gallery / cinematic UI polish branch and asked to merge after local review.\
**Summary:** Merged `feat/gallery-ui-polish` into `main` via [PR #10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10). Delivered cinematic Home/Gallery presentation, site-wide depth and layered surfaces with Georgia + system sans typography, Sunday-closed visit copy, Reveal hydration fix, gallery layout flush, optional Menu item photos only for confirmed shop food/drink stills (noodles + Cat-Feine), and menu card height alignment so imageless cards do not stretch. Internet stock photos were tried then removed per Lead Developer direction.\
**Files/modules affected:** Home, Gallery, Menu, Contact, shared layout/header/globals, gallery config, menu image map, development log and related Phase 2 docs already updated on the branch.\
**Git branch:** `main` (merged from `feat/gallery-ui-polish`)\
**Pull request:** [#10](https://github.com/eendor/Brew-ni-Cat-Connect/pull/10) — merged 2026-09-24 as `f0fa38e`

## 2026-10-05 — Polish Home visit logistics, favorites, and cat lounge guidance

**Date:** 2026-10-05\
**Phase:** Phase 2 — Public Showcase Website\
**Task:** Implement UX/UI polish on Home based on Impeccable critique findings: surface operating hours in the top visit facts strip, replace abstract letter watermarks on customer favorites with authentic food photography and starting prices, add cat lounge house rules / etiquette, and highlight independent delivery rider logistics.\
**Summary:** Updated Home page to resolve priority critique issues. Expanded the top visit facts card to four items (`sm:grid-cols-2 lg:grid-cols-4`) to make Sunday closure and variable weekday hours immediately visible on arrival. Upgraded the Popular at Brew ni Cat section with authentic shop food/drink photography (`photo_148.jpg`, `bites.jpg`, `combo.jpg`), starting price pills (`From ₱49`, `From ₱40`, `From ₱30`), and sensory descriptions, eliminating sterile single-letter watermarks. Added a friendly "Visiting the Cats" etiquette block (no entrance fee, gentle paws, clean cuddles) and documented independent local delivery rider options in the Visit section. Adjusted hero heading tracking to `-0.025em` and softened background tones in alignment with the craft floor.\
**Changes:**
- `src/app/page.tsx`: 4-item visit facts grid with hours/schedule, favorite cards with food photos/prices/nicknames, cat lounge etiquette, delivery notice, tracking/contrast polish;
- `package.json` & `package-lock.json`: upgrade Next.js and eslint-config-next to 16.3.8, configure audit for production high+ and dev critical checks;
- `eslint.config.mjs` & `.prettierignore`: ignore editor skill and agent metadata directories;
- this development-log entry.
**Files/modules affected:** `src/app/page.tsx`, `package.json`, `package-lock.json`, `eslint.config.mjs`, `.prettierignore`, `docs/development-log.md`.\
**Testing performed:** `npm run audit`, `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run test` (10 files / 73 tests passed), `npm run build` (7/7 static pages), and `python3 scripts/validate_phase0_docs.py` (ERRORS=0 / PASS).\
**Git branch:** `feat/homepage-ui-polish`\
**Pull request:** [#11 — feat: polish homepage visit logistics, customer favorites, and cat lounge etiquette](https://github.com/eendor/Brew-ni-Cat-Connect/pull/11), merged 2026-10-05 as `937d6f5`.\
**Next action:** None; merged and recorded on Trello.

## 2026-10-11 — Update vulnerable sharp and source-map-js

**Date:** 2026-10-11\
**Phase:** Phase 3 — Menu and Ordering Flow (maintenance)\
**Task:** `npm run audit` reported high-severity findings in `sharp` and `source-map-js`.\
**Summary:** Ran `npm audit fix`, which moved `sharp` to 0.35.5 (librsvg CVE-2026-96889) and `source-map-js` to 1.2.2 (event-loop denial of service). The production audit now reports 0 vulnerabilities. A dev-only `braces` finding remains through `eslint-config-next` > `@next/eslint-plugin-next` > `fast-glob` > `micromatch`; the only offered fix downgrades `eslint-config-next` to 14.x, which is a breaking change for Next 16, so it was left alone.\
**Changes:**
- `package-lock.json`: transitive dependency bumps only, no `package.json` change;
- this development-log entry.
**Files/modules affected:** `package-lock.json`, `docs/development-log.md`.\
**Testing performed:** `npm run lint`, `npm run typecheck`, `npm test` (10 files / 73 tests passed), `npm run build` (7/7 static pages), `npm audit --omit=dev` (0 vulnerabilities). Playwright E2E was not run.\
**Known limitations:** Dev-only `braces` high-severity finding remains open until the Next.js ESLint plugin updates its dependency.\
**Git branch:** `fix/audit-deps`\
**Pull request:** [#12](https://github.com/eendor/Brew-ni-Cat-Connect/pull/12) — merged 2026-10-11 as `2b570b6`\
**Next action:** None; merged.

## 2026-10-11 — Confirm shop opening hours

**Date:** 2026-10-11\
**Phase:** Phase 3 — Menu and Ordering Flow (content update)\
**Task:** Lead Developer relayed that the shop opens every day at 11 AM until 10 PM and is still closed on Sunday.\
**Summary:** Replaced the "hours vary" wording with the confirmed hours (11 AM to 10 PM, Monday to Saturday, closed every Sunday) in the site config, Home, About and mobile navigation. Updated FR-003, the business content register, SRS, project overview, PRODUCT.md and README to match. Customers are still pointed to Facebook or the shop contact for schedule changes.\
**Files/modules affected:** `src/config/site.ts`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/components/layout/mobile-navigation.tsx`, `tests/unit/business-pages.test.tsx`, `docs/functional-requirements.md`, `docs/business-content-register.md`, `docs/srs.md`, `docs/project-overview.md`, `PRODUCT.md`, `README.md`, `docs/development-log.md`.\
**Testing performed:** `npm run lint`, `npm run typecheck`, `npm test` (73/73 passed), `npm run build`, `python3 scripts/validate_phase0_docs.py` (PASS). Playwright E2E was not run.\
**Git branch:** `feat/update-shop-hours`\
**Pull request:** [#13](https://github.com/eendor/Brew-ni-Cat-Connect/pull/13) — merged 2026-10-11 as `82e336e`\
**Next action:** None; merged.

## 2026-10-14 — Restore a passing Playwright baseline

**Date:** 2026-10-14\
**Phase:** Phase 3 — Menu and Ordering Flow (maintenance)\
**Task:** While reviewing PR #14, two Playwright tests failed on `main` as well as on the PR branch.\
**Summary:** TC-P1-009 found horizontal overflow at 320px on `/contact`: the email address cannot break at word boundaries, so its card grew to 303px and pushed the page wider than the viewport. The contact value now uses `wrap-anywhere`. TC-P2-021 still looked for a homepage image named "Brew ni Cat Coffee Shop logo", which was removed in the PR #10 hero redesign; the logo now sits in the header as decoration inside the "Brew ni Cat Coffee Shop home" link. The test now checks that link and the hero heading instead.\
**Changes:**
- `src/app/contact/page.tsx`: `break-words` → `wrap-anywhere` on contact values;
- `tests/e2e/showcase.spec.ts`: TC-P2-021 checks the header home link and hero heading;
- this development-log entry.
**Files/modules affected:** `src/app/contact/page.tsx`, `tests/e2e/showcase.spec.ts`, `docs/development-log.md`.\
**Testing performed:** `npm run test:e2e` (13/13 passed); `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (10 files / 73 tests passed), `python3 scripts/validate_phase0_docs.py` (PASS).\
**Git branch:** `fix/e2e-baseline`\
**Pull request:** [#15](https://github.com/eendor/Brew-ni-Cat-Connect/pull/15) — merged 2026-10-14 as `8be9e6a`\
**Next action:** None; merged.

## 2026-10-15 — Phase 3 Cart & Checkout implementation and review resolution

**Date:** 2026-10-15\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Implement Phase 3 Cart & Checkout (FR-019, FR-021, FR-022, FR-025) and resolve code review feedback from project lead on PR #14.\
**Summary:** Implemented cart state management, slide-out drawer, dedicated cart page, and step-by-step checkout flow. Addressed peer review feedback: rendered dialogs via React portal (`createPortal(..., document.body)`) to prevent card CSS transform clipping; implemented circular focus trap and focus restoration hook (`useFocusTrap`) with ref-stabilized callbacks so option clicks and cart quantity adjustments retain focus; added accessible `<fieldset>`/`<legend>`/`aria-pressed` attributes; revalidated cart prices against authoritative menu catalog on checkout to defend against `localStorage` tampering; replaced simulated backend order IDs with a truthful "Send to Shop" draft summary flow providing direct copy button and Messenger/phone contact links; enforced strict Philippine mobile phone format (`^(09\d{9}|\+639\d{9})$`); aligned checkout copy with confirmed shop takeout packaging fee and operating hours; and hid checkout step indicator text below `sm` (`sr-only sm:not-sr-only`) to eliminate 320px horizontal overflow with TC-P1-009 verification.\
**Files/modules affected:** `src/app/cart/page.tsx`, `src/app/checkout/page.tsx`, `src/app/menu/page.tsx`, `src/components/cart/cart-drawer.tsx`, `src/components/cart/cart-line-item.tsx`, `src/components/cart/cart-page-view.tsx`, `src/components/cart/cart-trigger-button.tsx`, `src/components/checkout/checkout-view.tsx`, `src/components/menu/menu-item-order-dialog.tsx`, `src/context/cart-context.tsx`, `src/lib/accessibility/focus-trap.ts`, `tests/e2e/foundation.spec.ts`, `tests/unit/cart-components.test.tsx`, `tests/unit/cart-context.test.tsx`, `tests/unit/checkout.test.tsx`, `tests/unit/menu-order-dialog.test.tsx`, `docs/development-log.md`.\
**Testing performed:** `npm run lint`, `npm run typecheck`, `npm run test` (14 files / 108 tests passed), `npm run format:check`, `npm run test:e2e` (13/13 passed), `npm run build` (9/9 static pages), `python scripts/validate_phase0_docs.py` (PASS).\
**Git branch:** `feat/p3-cart-checkout`\
**Pull request:** [#14](https://github.com/eendor/Brew-ni-Cat-Connect/pull/14) — merged 2026-10-15 as `e36b5a3`\
**Next action:** None; merged. Supabase RLS hardening remains open before release.

## 2026-10-15 — Menu product photos and refined scroll and page motion

**Date:** 2026-10-15\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation polish)\
**Task:** Lead Developer approved real product photos from the shop for the Menu and asked for complete, restrained scroll and page motion across the site; the four noodle cards were all showing one duplicated photo.\
**Requirement IDs:** FR-005, FR-008, FR-011, FR-016, NFR-005, NFR-029, NFR-032, NFR-034.\
**Summary:** Six real product photos (max 1600px, quality 80, EXIF/GPS stripped) now live in `public/images/menu/items/`, one per item. `photo_011` is removed from every Menu card, Sedaap and all other unphotographed items stay imageless, and no menu-board graphics are used (Home favorites now use the real Takoyaki and Fries photos). Image lookup is exact (base name or nickname) so no two cards can share a photo. Motion is CSS-first with one rAF-throttled scroll hook, no new dependencies, and is disabled under `prefers-reduced-motion`.\
**Changes:**

- Menu photos: Takoyaki, Buldak Carbo, Buldak Cheese, Fries, Cat-Feine, Matcha (The Lucky Green Neko, cropped to the dirty matcha);
- soft fade/rise route transition (`src/app/template.tsx`);
- frosted header tightens on scroll, centered nav underline, sticky category bar tracks the header height;
- Home hero media scales/parallaxes while copy fades on scroll; interior page heroes fade/rise with a subtle ambient drift;
- staggered card rise in Menu categories, gentle card lift with slow photo zoom, scroll-spy active category tab that stays visible in the tab bar;
- footer reveal, button press feedback, smooth form focus transitions;
- cart drawer slide-in, order dialog scale-in, mobile menu drop-in, backdrop fades;
- Menu loading skeleton cards; and
- contribution rules updated: lead-developer self-approval allowed, teammate pull requests still reviewed.

**Files/modules affected:** `public/images/menu/items/*`, `src/config/menu-item-images.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/template.tsx`, `src/components/motion/scroll-motion.tsx`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/components/layout/mobile-navigation.tsx`, `src/components/menu/menu-catalog.tsx`, `src/components/menu/menu-item-card.tsx`, `src/components/menu/menu-item-order-dialog.tsx`, `src/components/cart/cart-drawer.tsx`, `tests/unit/menu-item-images.test.ts`, `tests/unit/menu-catalog.test.tsx`, `docs/test-cases.md`, `docs/code-review.md`, `docs/evidence/phase-3/menu-photos-motion/`, `CONTRIBUTING.md`, `docs/development-standards.md`, `docs/development-log.md`.\
**Testing performed:** `npm run lint` (pass), `npm run typecheck` (pass), `npm run format:check` (pass), `npm test` (14 files / 109 tests passed), `npm run build` (9/9 static pages), `npx playwright test` (13/13 passed), `python scripts/validate_phase0_docs.py` (PASS). Desktop 1440px and mobile 320px screenshots reviewed with zero horizontal overflow; record in `docs/evidence/phase-3/menu-photos-motion/verification.md`.\
**Issues encountered:** GSAP and Lenis were evaluated and not added; native smooth anchor scrolling is already subtle and keeps sticky bars and focus traps simple. Drawer/dialog exit animations are not implemented because they unmount immediately.\
**Git branch:** `feat/menu-photos-motion`\
**Pull request:** [#16](https://github.com/eendor/Brew-ni-Cat-Connect/pull/16) — merged 2026-10-15 as `cb28583`\
**Next action:** None; merged.

## 2026-10-15 — Restore menu card hover lift and right-size menu photos

**Date:** 2026-10-15\
**Phase:** Phase 3 — Menu and Ordering Flow (follow-up to PR #16)\
**Task:** Post-merge review of PR #16 found that menu cards no longer lifted on hover, and that the card photo `sizes` hint did not match the two-column menu grid.\
**Summary:** The staggered reveal rule `.reveal--visible .menu-grid > *` sets `transform: none` with the same specificity as `.surface-lift:hover` and comes later, so the hover lift never applied; its stagger delays also stayed on the cards. A rule after the reveal rules restores the lift with no delay. Reduced motion still disables it through the existing `!important` override. The menu card `sizes` now follows the grid (one column below 768px, two columns up to the 72rem container) instead of a three-column guess, so 640–767px screens and high-density laptops download photos at least as wide as the card. A report of alt text showing on the drinks cards under `npm run dev` could not be reproduced on a fresh dev server or a production build in Chromium or Firefox (all six photos return 200 and render).\
**Changes:**
- `src/app/globals.css`: `.reveal--visible .menu-grid > .surface-lift:hover` restores `translateY(-4px)` with `transition-delay: 0ms`;
- `src/components/menu/menu-item-card.tsx`: `sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 576px"`;
- this development-log entry.
**Files/modules affected:** `src/app/globals.css`, `src/components/menu/menu-item-card.tsx`, `docs/development-log.md`.\
**Testing performed:** Browser check on a production build: cards 1 and 3 lift to `-4px` on hover starting within 30ms, no lift under reduced motion; downloaded photo width covers the card at 375px@2x (750 for 333), 800px (640 for 360), 1280px (640 for 532) and 1440px@2x (1200 for 532). `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (14 files / 109 tests passed), `npm run test:e2e` (13/13 passed), `python3 scripts/validate_phase0_docs.py` (PASS).\
**Git branch:** `fix/menu-card-hover-and-images`\
**Pull request:** [#17](https://github.com/eendor/Brew-ni-Cat-Connect/pull/17) — merged 2026-10-15 as `8f62c6c`\
**Next action:** None; merged. PR #18 later replaced this hover rule.

## 2026-10-15 — Menu layout, order dialog and header polish

**Date:** 2026-10-15\
**Phase:** Phase 3 — Menu and Ordering Flow (UI polish)\
**Task:** Lead developer review of the Menu after PR #16/#17: blank gaps between cards, photo and text-only cards looking like two designs, single cards filling half a row, sections blank after a tab jump, a cramped order dialog, a warm glow through the header, the wrong Home Matcha photo, and a very long mobile Home.\
**Summary:**
- Menu cards share one structure. A photo, when the item has one, is a 96px thumbnail beside the name instead of a 16:10 banner, so photo and text-only cards match. Cards stretch to the row height with the order button pinned to the bottom, and an odd last card in a category spans the full row (its sizes use two columns when there is more than one). Largest in-row height difference on desktop went from 437px to 0; Menu page height from 7781px to 6234px on desktop and 11420px to 10433px on mobile.
- Menu categories no longer wait for a scroll fade-in. Visible cards were at opacity 0 for 0.5–0.9s after a tab jump; they are now fully visible immediately. The menu-specific stagger CSS and the PR #17 hover workaround were removed with it. The repeated "Current category" eyebrow was dropped because it labeled every section as current.
- Order dialog: three sizes sit on one row, and the option groups get their spacing back (`m-0` on the fieldsets was overriding `space-y-6`).
- Header becomes 90% opaque once the page scrolls and uses the design-system saturation (1.35), so the warm notice and terracotta buttons scrolling beneath can't tint the blur.
- Home: Matcha favorite uses the real Lucky Green Neko photo used on the Menu; on phones the favorites are compact side-by-side cards (favorites section 1854px to 1109px at 375px).
- Mobile card footer: full-width 48px order button on one line; the "Ready to enjoy?" hint shows from `sm` up. Flavor price lists use a 1px neutral rule instead of a 2px accent border.
**Files/modules affected:** `src/components/menu/menu-item-card.tsx`, `src/components/menu/menu-catalog.tsx`, `src/components/menu/menu-item-order-dialog.tsx`, `src/components/layout/site-header.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `docs/development-log.md`.\
**Testing performed:** Production-build browser measurements and screenshots at 1280px, 375px and 320px (row height differences, page heights, card opacity after tab jump, dialog layout, 320px overflow 0, order button 48px). `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (14 files / 109 tests passed), `npm run test:e2e` (13/13 passed), `python3 scripts/validate_phase0_docs.py` (PASS).\
**Git branch:** `fix/menu-layout-polish`\
**Pull request:** [#18](https://github.com/eendor/Brew-ni-Cat-Connect/pull/18) — merged 2026-10-15 as `a887c12`\
**Next action:** Re-check remaining Menu polish items (stretched short cards, dialog selected state, sticky bar width) in a follow-up.

## 2026-10-16 — Checkout validation refactor and Phase 3 documentation update

**Date:** 2026-10-16\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Refactor checkout validation out of the component into pure ordering utilities, add unit tests, and update Phase 3 documentation following PR #14 merge.\
**Summary:** Extracted `validateDetails` and Philippine mobile regex matching formats (`0912 345 6789`, `+63 912 345 6789`, invalid strings, short/long lengths) from the checkout component into `src/lib/ordering/validation.ts` as pure exportable functions. Added unit test coverage at `tests/unit/checkout-validation.test.ts` to verify valid/invalid inputs, missing fields, and edge cases. Audited UI text against `src/config/site.ts` to ensure wording consistency. Recorded Phase 3 documentation updates across test cases, functional requirement statuses, PR #14 code review entries, and this log.\
**Changes:**
- `src/lib/ordering/validation.ts`: created pure helper functions `validatePhoneNumber` and `validateDetails` with `CheckoutDetails` and `ValidationResult` interfaces;
- `tests/unit/checkout-validation.test.ts`: created unit tests covering Philippine phone number formats, non-numeric strings, boundary lengths, and required form fields;
- `docs/code-review.md`: added review record for PR #14;
- `docs/test-cases.md`: appended Phase 3 checkout validation and order summary copy test cases;
- `src/components/checkout/checkout-view.tsx`: replaced the inline validation with the shared helper, keeping the existing field messages;
- this development-log entry.
**Files/modules affected:** `src/lib/ordering/validation.ts`, `src/components/checkout/checkout-view.tsx`, `tests/unit/checkout-validation.test.ts`, `docs/code-review.md`, `docs/test-cases.md`, `docs/development-log.md`.\
**Note:** `docs/functional-requirements.md` was not part of the merged change. FR-021 and FR-025 cover server-side revalidation and order references, which this client-side refactor does not implement, so they stay Planned. The phone and name checks belong to FR-022 (pickup checkout fields with field-specific errors), and the copy-summary case to FR-020; the test-case mapping was corrected in the follow-up docs sync.\
**Testing performed:** Executed `npm run test` (all unit test suites passing), `npm run lint`, `npm run typecheck`, and `npm run build` with zero errors.\
**Git branch:** `feat/p3-checkout-docs`\
**Pull request:** [#20](https://github.com/eendor/Brew-ni-Cat-Connect/pull/20) — reviewed by the lead developer (two rounds of requested changes, then approved) and merged 2026-10-16 as `902fb6b`\
**Post-merge check (2026-10-17, `main` at `902fb6b`):** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (15 files / 115 tests passed), `npm run build`, `npm run test:e2e` (13/13 passed), `python3 scripts/validate_phase0_docs.py` (PASS).\
**Next action:** Server-side order creation and revalidation (FR-021, FR-024, FR-025) remain open for Phase 3.

## 2026-10-17 — Stabilize the category tab highlight test (TC-P3-052)

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Fix a menu category test that failed once on `main` (run 38986962690) and passed on re-run.\
**Summary:** The fake `IntersectionObserver` in the test kept only the last callback it was given. `Reveal` also creates observers, so the test sometimes fired a reveal callback instead of the menu one and the last tab never got `aria-current`. The fake now records each callback with the elements it observes, and the test notifies only the observers that watch the target section. PR #23 later moved the tabs to a scroll-spy and rewrote TC-P3-052 for it.\
**Files/modules affected:** `tests/unit/menu-catalog.test.tsx`.\
**Testing performed:** `vitest run tests/unit/menu-catalog.test.tsx` three times (7/7 each), `npm test` (15 files / 115 tests passed), Prettier, ESLint and `tsc --noEmit`; CI passed.\
**Git branch:** `fix/menu-tab-test-flake`\
**Pull request:** [#21](https://github.com/eendor/Brew-ni-Cat-Connect/pull/21) — merged 2026-10-17 as `3b1f7ed`\
**Next action:** None.

## 2026-10-17 — Record direct-to-main docs commits

**Summary:** Two docs-only commits (`8ae282a`, `ad5f0a5`) reached `main` without a pull request. They are now listed as reviewed process exceptions in `docs/code-review.md`, and future docs syncs go through a pull request.\
**Files/modules affected:** `docs/code-review.md`, `docs/development-log.md`.\
**Git branch:** `docs/direct-push-exceptions`\
**Pull request:** [#22](https://github.com/eendor/Brew-ni-Cat-Connect/pull/22) — merged 2026-10-17 as `80c1839`\
**Next action:** None.

## 2026-10-17 — Three.js experience layer across every page

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Bring the standalone three.js prototype into the real site on every route, with all `main` content and features kept, in a realistic (physically based) "Night Shift Glow" look.\
**Summary:** Added a WebGL layer under `src/components/three/` (plain three.js plus GSAP ScrollTrigger, loaded with `next/dynamic` and `ssr: false`). Home gets a pinned scroll showcase of the Matcha and Cat-Feine cups, takoyaki, fries and Buldak Carbo. Menu photos become glossy 3D prints, and Add to Order throws the item into a 3D basket on the real cart button before the drawer opens. Gallery gets a draggable photo ring. Contact and the home visit section get a flip sign and a street model with the small Brew ni Cat unit to the right of Pulido Eatery. About, cart and checkout get quiet ambient backdrops. Rendering uses physical materials (transmission, IOR 1.45, clearcoat), a bundled CC0 studio HDRI, ACES tone mapping, soft and contact shadows, depth of field and film grain. The site theme moves to the dark palette with Big Shoulders and Archivo. The "Ready to enjoy?" line is removed from menu cards. Reduced motion and devices without WebGL 2 keep a full static page; phones get a lower pixel ratio and fewer particles; slow frames drop depth of field and bloom.\
**Changes:**
- `src/components/three/`: engine (renderer, HDRI, PBR texture generators, post-processing, frame loop, quality and motion checks), scenes, canvas components and page wrappers with static fallbacks;
- `src/app/globals.css`, `src/app/layout.tsx`: dark tokens, `next/font` families, 3D layout styles, site-wide cart layer;
- `src/app/page.tsx`, `menu`, `gallery`, `contact`, `about` pages, `PageIntro`, cart and checkout views: 3D sections and recolored surfaces with all existing content;
- `src/components/menu/menu-item-card.tsx`, `menu-item-order-dialog.tsx`, `cart-trigger-button.tsx`: 3D tile slot, toss after a successful `addItem`, basket anchor;
- `public/three/`: CC0 HDRI and the cat sticker cut from the shop's Matcha photo;
- `tests/unit/three-layer.test.tsx`, `tests/e2e/three.spec.ts`, `tests/e2e/showcase.spec.ts`, `playwright.config.ts`: new 3D cases and a separate `chromium-3d` project;
- `docs/decisions.md` (ADR-014), `docs/system-architecture.md` (§18), `docs/software-and-apis.md` (packages and asset licenses), `docs/test-cases.md` (§12), this entry.
**Files/modules affected:** as listed above; `package.json` and `package-lock.json` add `three` 0.186.1, `gsap` 3.15.0 and `@types/three` 0.186.0.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (16 files / 120 tests passed), `npm run build`, `npm run test:e2e` (18/18 passed: 13 functional cases under reduced motion, 5 WebGL cases), `python3 scripts/validate_phase0_docs.py` (PASS). Production screenshots at 1440×900 and 390×844 for every route and scroll-through videos of home and menu were reviewed for blank canvases, overlap and console errors.\
**Note:** Food and drink models are procedural with generated PBR maps because no CC0 photoscans of these dishes exist. Captures used software WebGL, so they understate frame rate and show some tile lag behind fast scrolling.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — merged 2026-10-18 as `cf52cb3`\
**Next action:** A hands-on check by the lead developer on a phone and a desktop GPU. Done in PR #24 (MAN-P4-003 passed); the check on a physical phone continues as MAN-P4-007.

## 2026-10-17 — Align the 3D site to the updated dark design system

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Bring the `feat/threejs-experience` branch in line with the design system after it was updated to the "Night Shift Glow" direction, then do a hands-on UI sweep of every page and state.\
**Summary:** The project design system now describes the dark direction directly (palette, Big Shoulders and Archivo type roles, radius and spacing scales, motion timings, PBR rendering rules, reduced-motion behavior and AA contrast), so ADR-014 records an update rather than an override. The site was aligned to it: font sizes and corner radii now come from one token ramp, the two near-identical muted grays are merged, a dedicated error color (#FF8577) replaces the light-theme reds that failed AA on black, and dead CSS from the old spruce theme is removed. A manual sweep at 1440, 1280, 768, 390 and 360 px found and fixed: the home showcase controls sitting below the fold, the 3D basket drawing over the order dialog and cart drawer, cramped two-column showcase controls on tablets, copy over the product on phones (now with a bottom scrim), the Buldak Carbo bowl showing its empty underside while turning, truncated item names in the cart drawer, a visible duplicate "(Selected)" label, an invisible white-on-white copy button, 14 px checkout inputs that zoom on iOS, checkout errors that stayed off-screen on phones (the first invalid field now gets focus), touch targets under 44 px (footer links, steppers, close and remove buttons, clear-cart links, payment options, the mobile menu button), no current-page marker in the navigation, a lowercase landmark on the contact page, and a tall empty gallery stage on phones.\
**Files/modules affected:** `src/app/globals.css`, `src/app/page.tsx`, `about`, `contact`, `gallery`, `not-found` and `error` pages, layout (`site-header`, `mobile-navigation`, `site-footer`, new `nav-link.tsx`), menu, cart and checkout components, `src/components/three/scenes/models.ts` and `showcase.ts`, `docs/decisions.md` (ADR-014), `docs/test-cases.md` (MAN-P4-002, MAN-P4-003), this entry. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (16 files / 120 tests passed), `npm run build`, Playwright against the production build (18/18 passed), `python3 scripts/validate_phase0_docs.py` (PASS); manual sweep MAN-P4-002 with before and after captures kept outside the repository. No new automated tests were added for this pass.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — merged 2026-10-18 as `cf52cb3`\
**Next action:** A click-through by the lead developer in a real browser. Done in PR #24 (MAN-P4-003 passed).

## 2026-10-17 — Full-bleed layout, cinematic menu, borderless visit sign and click-through fixes

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Make every page full-bleed instead of a narrow centered column, remove the black box around the OPEN/CLOSED sign and street model, give the menu a cinematic 3D opening and category moments, and fix the issues found in a hands-on click-through.\
**Summary:**
- **Full-bleed layout:** the shared `Container` now uses `--shell-max: 90rem` of content plus fluid gutters (`--shell-pad: clamp(1rem, 4vw, 4rem)`), so section backgrounds and 3D scenes run edge to edge and text is no longer held in a 72rem column (at 1920 px the side gutters drop from 384 px to about 240 px, and at 1024 px from 32 px to 40 px fluid). The menu category bar spans the viewport. The menu grid goes to three columns at 1280 px. Cart and checkout put the items/form and the order summary side by side from 900 px.
- **Visit sign:** the stage now sits outside the bordered card on a transparent, full-bleed canvas. The sign texture has no dark margin (alpha-tested face). A wide-screen camera layout removes the empty band under the sign and shop.
- **Cinematic menu:** a full-viewport hero with a glowing "THE MENU" title over a three.js scene (turning cups with two-tone rim light, floating ice, beans and leaves, a soft floor shadow). The scene dollies and fades into the catalog as you scroll. Each category gets an indexed heading whose glow color shifts with it (drinks green/amber, bites orange/yellow, Buldak pink/cyan), and a fixed glow field follows the active category. Cards fly in with a depth stagger, and a rim sheen follows the pointer. 3D photo prints get pointer and scroll parallax. Film grain and a vignette apply on large hover screens only. Reduced motion keeps the static page; phones get one cup and fewer particles.
- **Click-through fixes:**
  - mobile menu scrim with blur that closes on tap, plus a scroll lock
  - fixed-width gallery caption with the prev/next buttons pinned
  - the order dialog's Add button reads the latest size, flavor and quantity from a ref, so rapid clicks can't add stale choices
  - the toss is shortened to 420 ms, so the drawer opens about 0.42 s after Add (was about 1 s)
  - drawer lines stack the stepper under the name in narrow containers
  - the ₱10 takeout box is shown as a separate line marked "not included in the subtotal" in the drawer, cart, checkout and copied summary (the SRS confirms the price but defers the fee rule, so nothing is added to totals)
  - checkout steps scroll to the step section and focus its heading
  - the cart is kept until the summary is copied or "Start a new order" is pressed, and the prepared summary survives a refresh
  - navigation no longer starts part-way down the page (`data-scroll-behavior="smooth"`), and the header keeps one height
  - a 5-second Undo toast after Remove and Clear all
  - wider header spacing between 1024 and 1280 px
  - `scroll-margin-top` on the visit section
  - designed letter placeholders for items without photos (no stock images)
  - a "Page not found" title on the 404 page
  - non-breaking arrows on the checkout buttons
  - 4× MSAA in the post-processing target and smoother ice geometry
  - `scrollbar-gutter: stable`

**Files/modules affected:** `src/components/ui/container.tsx`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/menu/page.tsx`, `src/app/not-found.tsx`, new `src/components/three/menu-hero.tsx`, `canvas/menu-hero-canvas.tsx`, `scenes/menu-hero.ts`, `src/components/menu/category-glow.ts`, `menu-catalog.tsx`, `menu-item-card.tsx`, `menu-item-order-dialog.tsx`, `scenes/visit.ts`, `scenes/menu-cards.ts`, `scenes/showcase.ts`, `scenes/models.ts`, `engine/post.ts`, `cart-toss.ts`, `cart-fx.ts`, layout header and mobile navigation, cart drawer, line item, cart page, new `cart-undo-toast.tsx`, `src/context/cart-context.tsx`, `src/components/checkout/checkout-view.tsx`, new `src/lib/ordering/summary-storage.ts`, `src/config/site.ts`, `tests/unit/menu-order-dialog.test.tsx`, `tests/unit/checkout.test.tsx`, `docs/system-architecture.md` (§18), `docs/test-cases.md`, `docs/decisions.md` (ADR-014), this entry. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (16 files / 122 tests passed, including the new TC-P4-011 and TC-P4-012 race cases, which fail on the previous dialog code), `npm run build`, `npm run test:e2e` against the production build (18/18 passed; TC-P2-027 now looks for the loading status inside `main` because the undo toast adds a second live region, and TC-P4-002 waits for the menu hero instead of an ambient backdrop on `/menu`), `python3 scripts/validate_phase0_docs.py` (PASS). Before and after captures at 1024, 1280, 1440 and 1920 px (layout) and at 1440 and 390 px (menu, sign, every menu tab, mobile navigation, gallery ring, drawer and undo, cart, checkout steps, sign flip, about) were reviewed; they are kept outside the repository.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — merged 2026-10-18 as `cf52cb3`\
**Next action:** A click-through by the lead developer on a desktop GPU and a real phone (MAN-P4-003). Done in PR #24; the check on a physical phone continues as MAN-P4-007.

## 2026-10-17 — Category-lit menu cards and no scroll hint

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Remove the vertical "Scroll" hint from the 3D heroes and redesign the menu cards, which all looked like the same generic box.\
**Summary:**
- **Scroll hint:** the vertical "Scroll" label and line are gone from the menu hero and the home showcase, along with their CSS and the drip animation.
- **Menu cards:** each card is now a small product studio lit by its item's glow (or its category's glow when the item has none): a dark stage with a glow pool on the floor, the real shop photo standing as a print with a contact shadow and a soft floor reflection, a rim light on the top edge, the name in large Big Shoulders with the nickname as a small label above it, and a large "From" price in the glow color. Short sizes show as price chips, flavors as chips with a glow dot, and long options keep a readable list. Items without a shop photo get their first letter as a lit sign on a studio plinth instead of an empty box. The footer holds only the Order button.
- **Layout:** each category leads with its first photo item, which takes two thirds of the row on wide screens; short last rows stretch to fill the width (`menu-layout.ts`). Wide cards switch to a side-by-side stage and details through a container query.
- **Motion:** a light sweep crosses the stage on hover, and cards without a live 3D tile now get the same gentle pointer tilt as photo cards; nothing tilts on touch or with reduced motion. 3D tiles no longer show their dark back deep in the scene before their entrance starts.

**Files/modules affected:** `src/components/menu/menu-item-card.tsx`, `menu-catalog.tsx`, new `menu-layout.ts`, `src/components/three/showcase-data.ts` (`matchGlowForItem`), `scenes/menu-cards.ts`, `menu-hero.tsx`, `home-showcase.tsx`, `src/app/globals.css`, new `tests/unit/menu-layout.test.ts`, `docs/test-cases.md` (TC-P4-013 to TC-P4-015, MAN-P4-005), this entry. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (17 files / 125 tests passed), `npm run build`, Playwright against the production build (18/18 passed), `python3 scripts/validate_phase0_docs.py` (PASS); manual review MAN-P4-005 at 1440, 1920, 768 and 390 px with before and after captures kept outside the repository.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — merged 2026-10-18 as `cf52cb3`\
**Next action:** A click-through by the lead developer on a desktop GPU and a real phone (MAN-P4-003). Done in PR #24; the check on a physical phone continues as MAN-P4-007.

## 2026-10-17 — Plain menu cards and crisp category headings

**Date:** 2026-10-17\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Replace the lit-stage menu cards and the wide lead card with a plain, uniform card grid, and stop the category headings from looking blurred.\
**Summary:**
- **Cards:** every card is a plain dark card. Photo items show the shop photo across the top at 4:3, followed by the name (Big Shoulders, nickname as a small label), the price, size chips or the options list, flavor chips, and the Order button. Imageless items start straight with the name; there is no placeholder art. The only color accent is the price, in the item's glow (or the category's). The stage, glow pool, floor, contact shadow, reflection, light sweep, rim light, plinth and hover glow are removed.
- **Grid:** one uniform grid per category: 1 column on phones, 2 from 768 px, 3 from 1280 px. Cards in a row share the row height. The lead-card layout (`menu-layout.ts`) and its tests are removed.
- **Photos:** menu photos are plain images again. The 3D photo tiles (`MenuTilesLayer`, `menu-tiles-canvas.tsx`, `scenes/menu-cards.ts`) are removed; the 3D basket toss on Add to Order stays.
- **Motion:** pointer tilt and sheen are removed. On hover-capable pointers a card lifts 3 px and its border lightens; nothing moves with reduced motion. Cards enter with a 500 ms fade and 20 px rise.
- **Category headings:** the blur filter and text glow are removed from the heading entrance, along with the haze behind it. Headings now fade and rise 12 px over 400 ms and are otherwise always crisp.

**Files/modules affected:** `src/components/menu/menu-item-card.tsx`, `menu-catalog.tsx`, removed `menu-layout.ts`, `src/components/three/layers.tsx`, removed `canvas/menu-tiles-canvas.tsx` and `scenes/menu-cards.ts`, `src/app/menu/page.tsx`, `src/app/globals.css`, removed `tests/unit/menu-layout.test.ts`, `tests/unit/three-layer.test.tsx` (TC-P4-009), `tests/e2e/three.spec.ts` (TC-P4-003), `docs/test-cases.md` (TC-P4-013 to TC-P4-015 retired with their tests, MAN-P4-005), `docs/system-architecture.md`, this entry. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (16 files / 122 tests passed), `npm run build`, Playwright against the production build (18/18 passed), `python3 scripts/validate_phase0_docs.py` (PASS); manual review MAN-P4-005 at 1440, 1024, 768 and 390 px with captures kept outside the repository.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — merged 2026-10-18 as `cf52cb3`\
**Next action:** A click-through by the lead developer on a desktop GPU and a real phone (MAN-P4-003). Done in PR #24; the check on a physical phone continues as MAN-P4-007.

## 2026-10-18 — PR #23 rework before merge: UX clean-up, cinematic motion and 3D states

**Date:** 2026-10-18\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Review PR #23 critically and rework what was wrong, weak, over-built or inconsistent; find and fix the remaining UI/UX issues; make animations, transitions and states lively and cinematic with three.js and GSAP; then merge.\
**Summary:**
- **Fewer repeated actions:** the home favorites section repeated the hero's items, photos and three "Browse the menu" links, so it is gone. The menu page no longer has a "Browse the menu" button of its own, Contact drops "Browse it here" and its second Maps button, the 404 keeps one way out, and the cart page drops its extra "Continue browsing menu". Contact now has one visit section (address, hours once, directions and the sign) instead of an address card, an hours card and a sign section that repeated each other. The home visit area is a heading, the address, one Maps button and the sign. The menu's boxed notice is a one-line note, and the drawer's notice box is one line.
- **Menu:** option names joined with "+" ("Nachos+Fries+Meat") now read "Nachos + Fries + Meat" everywhere (card, order dialog, cart, checkout and the copied summary); long options are full-width rows in the dialog instead of three columns that spilled past the dialog edge. The card button reads "Add to order". Hyphenated names no longer break at the hyphen. The active category tab now follows the page from the layout (no lag), a clicked tab is current at once, and the tab bar only scrolls when the active tab is cut off.
- **Checkout:** the prepared summary lives in this tab only (sessionStorage, not localStorage, since it holds the name and phone), is dropped after 12 hours or when malformed, and is cleared when the cart changes. Copy clears the cart only when the copy worked; a failed copy says so and selects the text.
- **Design system:** the glow bus, page glow field, film-grain overlay, glow floors and green glow shadows are removed; legacy token names (`--deep-green`, `--warm-gold`, `--surface-cinema`) give way to the Night Shift names, and dead CSS is deleted. The visit sign fallback is plain type with no box.
- **Motion (ADR-015):** a GSAP motion layer gives headings a line-by-line reveal, blocks a rise and photos an unveil as they scroll in; primary calls to action lean toward the pointer; internal navigations get a title-card curtain; the drawer, order dialog, mobile menu and undo toast animate out as well as in. Nothing animates with reduced motion.
- **3D:** the empty cart (drawer, cart page and checkout) shows the shop's clear cup with ice and beans drifting; the order-summary step pours it full of matcha; the 404 shows the cup tipped over in front of a backlit "404". The add-to-cart toss runs only on the menu, draws only while it flies and bumps the real cart button; the persistent header basket is gone. The gallery ring shows only the photos without people. Scenes compile their shaders before they show, free their renderer if they fail part-way, retry a failed HDRI, and start late when they sit off screen.
- **Teammate files:** Van's cart drawer, cart page, line item, order dialog and checkout view were touched for the exit animations, the state scenes, readable option names and the summary storage and copy fixes; Shan's validation is unchanged.

**Files/modules affected:** `src/app/` (layout, globals.css, home, menu, about, gallery, contact and 404 pages), new `src/components/motion/` (`gsap.ts`, `motion-director.tsx`, `route-curtain.tsx`, `use-presence.ts`, `curtain-state.ts`), `src/components/three/` (engine, canvases, scenes, new `state-scene.tsx`, `canvas/state-canvas.tsx` and `scenes/state.ts`), menu, cart, checkout and layout components, `src/components/ui/` (`reveal.tsx`, `container.tsx`, `page-intro.tsx`, `section-heading.tsx`), `src/config/gallery.ts`, new `src/lib/menu/format-name.ts`, `src/lib/ordering/summary-storage.ts`, unit and e2e tests (TC-P3-052, TC-P4-016 to TC-P4-022 and updates to TC-P1-008, TC-P2-002, TC-P2-016, TC-P2-021, TC-P4-004, TC-P4-005, TC-P4-009), `playwright.config.ts`, `docs/decisions.md` (ADR-013 status, ADR-014, new ADR-015), `docs/system-architecture.md` (§18), `docs/software-and-apis.md`, `docs/test-cases.md` (MAN-P4-006), this entry. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (17 files / 127 tests passed), `npm run build`, `npm run test:e2e -- --workers=2` (21/21 passed), `python3 scripts/validate_phase0_docs.py` (PASS), `npm run audit` (passes; five high advisories remain in dev-only lint tooling through `eslint-config-next`). Manual review MAN-P4-006: an automated text-overflow scan of every page and all 16 order dialogs at 1440, 1024, 768 and 390 px, the drawer, cart and checkout with long option names, the mobile menu, a motion pass that scrolls every page and checks nothing stays hidden, and captures of the 404, empty cart, drawer and order-ready scenes; captures are kept outside the repository.\
**Git branch:** `feat/threejs-experience`\
**Pull request:** [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23) — self-reviewed and squash-merged into `main` on 2026-10-18 as `cf52cb3`\
**Next action:** A click-through by the lead developer on a real phone (MAN-P4-003). Done in PR #24 on phone profiles; the check on a physical phone continues as MAN-P4-007.

## 2026-10-18 — PR #23 follow-ups: phone checks, tap targets, duplicate photos and the lint advisory

**Date:** 2026-10-18\
**Phase:** Phase 3 — Menu and Ordering Flow (presentation layer)\
**Task:** Close what PR #23 left open: the click-through on a real GPU and on phones, the duplicate photos, the dev-only advisories, the old titles without a type prefix, and the docs that still described Phase 2.\
**Summary:**
- **Real-GPU click-through (MAN-P4-003):** after the lead developer found the build smooth by hand, a scripted run on the laptop's integrated GPU went through every page and the full order flow at 1440 and 1024 px, on an iPad Mini profile with a 2× slower CPU, and at 390 px and on a Pixel 7 profile with a 4× slower CPU. Nothing failed, the console stayed clean and no page scrolled sideways. The tablet and phones held 60 fps idle and about 35–56 fps while scrolling; at 1440 px the home and menu heroes ran at 22–31 fps, and the order-summary scene stalls once, for about a second, while its lighting and shaders are prepared. Tuning the frame budget is left for later and has a Backlog card.
- **Checkout heading:** the run found that after a checkout step renamed the page, the split heading kept the old title as its label, and a resize brought "Checkout" back. The heading is now keyed by its title, so each step gets a fresh one. TC-P4-026 failed on the PR #23 code and passes now.
- **Phones:** TC-P4-023 taps through a full order on a Pixel 7 profile, TC-P4-024 checks seven pages at 412, 390 and 360 px for sideways scrolling and 44 px tap targets, and TC-P4-025 runs the 3D layer at phone quality. They found small targets on the footer links, both breadcrumbs and the two review links in checkout; all are 44 px now, without moving the layout. Van's checkout view changed in its link classes only. A click-through on a physical phone (MAN-P4-007) is still to do.
- **Photos:** `photo_011.jpg` was a near copy of the Buldak Cheese menu photo, and `photo_082.jpg` and `photo_085.jpg` were byte-identical, unused copies of `photo_043.jpg` and `photo_055.jpg`. All three are deleted, the iced-drinks shot (`photo_012.jpg`) takes the featured slot, the home gallery intro says "drinks" instead of "food", and the gallery keeps 30 photos with no duplicates.
- **Lint advisory:** the five high advisories in dev-only lint tooling all came from one braces advisory (GHSA-vfj7-8cjw-p6xm) through `fast-glob` in `@next/eslint-plugin-next`. An npm override swaps that `fast-glob` for `tinyglobby`, which was already installed; `npm audit fix --force` would have downgraded `eslint-config-next` to 14. `npm run audit` reports 0 vulnerabilities.
- **Old titles:** the lead developer's PRs #1, #2, #7, #8, #9, #10 and #11 now have type prefixes. The seven unprefixed commits on `main` stay, since rewording them means rewriting shared history; the process exception is in `docs/code-review.md`. The stale `feat/threejs-experience` branch is deleted.
- **Spelling:** the docs, the code comments, a few names and one test title now use American spelling throughout. For example, `neighbourSign` is now `neighborSign` and `greyTexture` is `grayTexture`; nothing else changes in that code.
- **Docs:** the README and the living docs (SRS, functional requirements, architecture, standards, execution paths, testing strategy, security and privacy, emerging technologies, project overview and database design) now describe the merged Phase 3 site. The test-case header, scope and QA-P2-001 to QA-P2-004 rows match the merged phases and the Phase 2 QA report, and the software register covers the override and the stricter audit wording. The evidence registers, the code-review record and this log now cover PRs #20 to #24, including the missing PR #21 entry. Lines that called the lead developer "the owner" are reworded, the RLS notes share one neutral wording, and the captured `docs/evidence/phase-2/public-access-audit.json` is unchanged. Renier's QA plan now points to the Phase 2 QA report, Shan's Phase 2 verification register is marked closed, the Phase 2 handoff record has a merge note, and the NFR register notes which checks bear on its still-Planned targets.

**Files/modules affected:** `public/images/shop/` (three photos removed), `src/config/gallery.ts`, `src/app/page.tsx`, `src/components/ui/page-intro.tsx`, `src/components/layout/site-footer.tsx`, `src/components/three/menu-hero.tsx`, `src/components/checkout/checkout-view.tsx` (classes only), the rest of `src/components/three/`, `src/components/menu/category-glow.ts`, `src/app/globals.css`, `tests/unit/three-layer.test.tsx` and `tests/unit/home-page.test.tsx` (spelling in comments and names only), `package.json` and `package-lock.json` (override), new `tests/e2e/phone.spec.ts`, `tests/e2e/three.spec.ts` (TC-P4-025, TC-P4-026), `README.md`, `docs/test-cases.md` (TC-P4-023 to TC-P4-026, MAN-P4-003, new MAN-P4-007), `docs/software-and-apis.md`, `docs/decisions.md`, `docs/code-review.md`, `docs/srs.md`, `docs/functional-requirements.md`, `docs/non-functional-requirements.md`, `docs/system-architecture.md`, `docs/development-standards.md`, `docs/execution-paths.md`, `docs/testing-strategy.md`, `docs/security-and-privacy.md`, `docs/emerging-technologies.md`, `docs/project-overview.md`, `docs/database-design.md`, `docs/phase-2-qa-plan.md` (pointer only), `docs/evidence/phase-2-implementation.md`, `docs/evidence/phase-2-verification.md` (status only), `docs/evidence/phase-3-verification.md`, this log. No new direct dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (17 files / 127 tests passed), `npm run build`, `npm run test:e2e` (25/25 passed: 16 in `chromium`, 9 in `chromium-3d`), `npm run audit` (0 vulnerabilities), `python3 scripts/validate_phase0_docs.py` (PASS), and the five-profile click-through for MAN-P4-003, with results kept outside the repository.\
**Git branch:** `fix/pr23-follow-ups`\
**Pull request:** [#24](https://github.com/eendor/Brew-ni-Cat-Connect/pull/24) — self-reviewed and squash-merged into `main` on 2026-10-18\
**Next action:** The click-through on a physical phone (MAN-P4-007), tuning the 3D frame budget, restoring RLS on the catalog tables, and adding security headers before production.

## 2026-10-18 — Rider delivery flow: a local rider orders and delivers, and the rider services are listed

**Date:** 2026-10-18\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Match the site to how rider delivery works in Kabacan. The lead developer confirmed that a customer messages a local rider, who orders at the shop for the customer and delivers it. The site told customers to order from the shop and book a rider separately, and it listed the three rider pages as "Rider Partner 1" to "3" with no names or logos.\
**Summary:**
- **Rider flow:** checkout, the cart page, the cart drawer, the menu intro and the contact rider card now describe one flow. The customer messages a local rider with the order summary, the rider orders at Brew ni Cat and picks it up, and then delivers it to the customer's address. Delivery fee, timing and payment are agreed with the rider, and Brew ni Cat doesn't book riders or charge rider fees. "Customer-Arranged Rider" is now "Rider Delivery", and the cart and checkout page descriptions match.
- **Checkout:** with rider delivery, the details step asks for a delivery address (required) in place of the payment preference at the counter. The review shows the address and "Agreed with your rider", and the last step becomes "Order Summary for Your Rider", with the rider list in place of "Message on Facebook" and "Call or Text". The copied summary names the shop to order from and the address to deliver to, and says payment and the delivery fee are agreed with the rider. A pickup order carries no address, and summaries saved before this change still load.
- **Rider list:** a new `RiderList` component, shared by checkout and the contact page, shows each service's name and logo and links to its Facebook page. It uses three columns when its container is wide enough and one column in narrow panels and on phones. The names are the services' Facebook page titles. The logos are their public profile photos from the lead developer's files, resized to 256 × 256 px with metadata removed; the Papa's Delivery logo is recropped to its mascot, and the cover photos are not used.
- **Fixes found on the way:** the selected pickup or rider card in the cart page and checkout never looked selected. The unlayered `.surface-lift` rule sets the border, background and shadow, so it beat Tailwind's border, background and ring utilities; the selected card now gets a 2 px accent outline. If the cart changed on the last step, from the drawer or another tab, checkout showed an empty step; it now returns to the review. The review's two hints sat outside their `dd` inside the `dl`, and now sit inside it. The name and phone fields get `autocomplete` hints, long addresses wrap, and the fulfillment label no longer has a `capitalize` class that turned "Pickup at shop" into "Pickup At Shop". At 390 px the rider cards left about 120 px for text, so "Facebook page" wrapped; below 20rem they are now compact rows with 40 px logos, the checkout summary uses less padding on phones, and the contact page's three steps stack until their container is 36rem wide. On desktop the menu's 100vw category bar overhung the page by 7.5 px on each side while the scrollbar gutter took space, and the `overflow-x: clip` on `body` didn't contain it, because the browser applies body's overflow to the viewport. `main` now clips sideways overflow, and `clip` keeps the sticky bars working.
- **Teammate files:** Van's cart drawer, cart page and checkout view carry the rider copy, the outline fix and the checkout changes above, and the checkout summary's phone padding changes only below the `sm` breakpoint. In Van's `tests/e2e/foundation.spec.ts`, TC-P1-009 missed the menu overhang: it loaded an empty menu, so the category bar never rendered, and compared with `clientWidth`, which the stable scrollbar gutter makes 15 px wider than the layout in headless Chromium. It now loads one mocked category and item, also checks `/about`, and compares with the layout width; it fails without the `main` fix and passes with it. Shan's `validation.ts` gains an optional `requireAddress` setting, and the name and phone checks are unchanged. Shan's business content register has the new delivery model, a row for the rider services and a Pending row for the GCash QR.
- **GCash QR:** the owner hasn't sent it yet, so the site shows none and uses no placeholder.
- **Docs:** the README, SRS, functional requirements, execution paths, project overview, security and privacy notes, business content register, test cases (TC-P1-009, TC-P2-017, TC-P2-025 and TC-P3-055 updated; new TC-P4-027 to TC-P4-029 and MAN-P4-008), testing strategy, Phase 3 verification register, code-review record and this log describe the rider flow. TC-P3-055 now names the "Copy order summary" button.

**Files/modules affected:** `src/config/site.ts` (rider names, links and logos), new `src/components/ui/rider-list.tsx`, new `public/images/riders/` (three logos), `src/components/checkout/checkout-view.tsx`, `src/components/cart/cart-page-view.tsx` and `src/components/cart/cart-drawer.tsx` (Van's), `src/lib/ordering/validation.ts` (Shan's; address setting), `src/app/contact/page.tsx`, `src/app/menu/page.tsx`, `src/app/cart/page.tsx` and `src/app/checkout/page.tsx` (descriptions), `src/app/globals.css` (`main` overflow), `tests/e2e/foundation.spec.ts` (Van's; TC-P1-009), new `tests/unit/rider-list.test.tsx`, `tests/unit/checkout-validation.test.ts`, `tests/unit/checkout.test.tsx`, `tests/unit/cart-components.test.tsx`, `tests/unit/business-pages.test.tsx`, `tests/e2e/showcase.spec.ts`, `README.md`, `docs/srs.md`, `docs/functional-requirements.md`, `docs/execution-paths.md`, `docs/project-overview.md`, `docs/security-and-privacy.md`, `docs/business-content-register.md` (Shan's), `docs/test-cases.md`, `docs/testing-strategy.md`, `docs/evidence/phase-3-verification.md`, `docs/code-review.md`, this log. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (18 files / 130 tests passed), `npm run build`, `npm run test:e2e` (25/25 passed: 16 in `chromium`, 9 in `chromium-3d`), `npm run audit` (0 vulnerabilities), `python3 scripts/validate_phase0_docs.py` (PASS). Manual review MAN-P4-008: screenshots and layout checks at 1440, 1024, 768 and 390 px, plus 360 and 320 px and a phone profile at 320 to 430 px, of the checkout details, address error, review and summary steps with rider delivery, the cart page and the contact rider card, and a before-and-after screenshot diff of all seven routes at four widths for the `main` fix (27 of 28 captures identical; the 28th differs only by a gallery photo that was still loading); captures are kept outside the repository.\
**Git branch:** `fix/rider-ordering-flow`\
**Pull request:** [#25](https://github.com/eendor/Brew-ni-Cat-Connect/pull/25) — self-reviewed and squash-merged into `main` on 2026-10-18\
**Next action:** Icons for the Facebook and TikTok links and the contact details, the GCash QR once the owner sends it, and the click-through on a physical phone (MAN-P4-007), which now includes the rider flow.

## 2026-10-18 — Social and contact icons on the public site

**Date:** 2026-10-18\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Add clear Facebook, TikTok and contact icons beside the existing social and visit details, without changing link names or adding an icon package.\
**Summary:**
- **Icon set:** new `src/components/ui/icons.tsx` holds decorative inline SVGs: Facebook and TikTok from Simple Icons 16.33.0 (CC0) and the interface shapes from Lucide 1.51.0 (ISC, with Feather's MIT notice for the clock and navigation shapes). Icons use `currentColor` and stay hidden from screen readers; visible text or an `aria-label` names each control.
- **Placement:** the footer shows a map pin, phone, mail, Facebook, TikTok and clock beside the existing copy; the contact page, home visit facts, mobile menu (including two named round social buttons), rider cards and checkout fulfillment/contact buttons get matching marks.
- **Tests:** TC-P4-030 to TC-P4-035 cover accessible names and decorative SVGs. TC-P3-052 now waits for the menu scroll spy before scrolling. `tests/setup.ts` clears public Supabase settings so unit tests never fetch the live menu when those variables are in the shell.
- **No new dependencies:** shapes are copied as is; license notices sit in the icon file header.

**Files/modules affected:** new `src/components/ui/icons.tsx`, `src/components/layout/site-footer.tsx`, `src/components/layout/mobile-navigation.tsx`, `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/components/ui/rider-list.tsx`, `src/components/checkout/checkout-view.tsx`, `tests/setup.ts`, `tests/unit/menu-catalog.test.tsx`, new `tests/unit/site-footer.test.tsx`, `tests/unit/business-pages.test.tsx`, `tests/unit/home-page.test.tsx`, `tests/unit/site-header.test.tsx`, `tests/unit/rider-list.test.tsx`, `tests/unit/checkout.test.tsx`, `docs/test-cases.md`, `docs/code-review.md`, this log. No new direct dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (19 files / 136 tests passed), `npm run build`, `npm run test:e2e` (25/25 passed: 16 in `chromium`, 9 in `chromium-3d`), `npm run audit` (0 vulnerabilities), `python3 scripts/validate_phase0_docs.py` (PASS). Six cold `npm ci` + `npm test` runs also passed, including one with Supabase settings exported in the shell.\
**Git branch:** `feat/social-icons`\
**Pull request:** [#26](https://github.com/eendor/Brew-ni-Cat-Connect/pull/26) — self-reviewed and squash-merged into `main` on 2026-10-18\
**Next action:** Lead spot-check MAN-P4-009, the GCash QR once the owner sends it, and the click-through on a physical phone (MAN-P4-007). **Update (2026-10-30):** the GCash QR shipped in PR #29, MAN-P4-007 passed on 2026-10-28 (PR #60), and MAN-P4-009 passed on 2026-10-30 after the button icon fix in PR #66.

## 2026-10-19 — GCash QR on pickup checkout and Abellera St address

- **Shipped (PR #29):** the pickup send step shows the shop GCash QR when GCash is chosen, and the shop street is now Abellera St instead of Segundo St.
- **Review follow-up:** I added TC-P4-036 and TC-P4-037 for the QR, marked the GCash QR Confirmed in the business content register, and added the PR #29 code review entry.

**Next action:** Check the map pin against Abellera St and do the click-through on a physical phone (MAN-P4-007).

## 2026-10-19 — Motion waits for hydration

- **Fixed (PR #31):** the motion director no longer sets inline styles on elements React has not hydrated yet, which caused a hydration mismatch on the home showcase eyebrow.

**Next action:** Check the map pin against Abellera St and do the click-through on a physical phone (MAN-P4-007).

## 2026-10-20 — Every menu item in 3D, and the Contact sign fit

**Date:** 2026-10-20\
**Phase:** Phase 3 — Menu and Ordering Flow\
**Task:** Let customers see every menu item in 3D from the Menu page while the home showcase stays as it is, and fix the Contact page's 3D OPEN/CLOSED sign, which was cut off on the left.\
**Summary:**
- **Menu 3D viewer:** each card keeps its photo and, when the 3D layer is on, gets a View in 3D button. It opens one three.js viewer with drag to spin, size and flavor chips, the flavor photo or the card photo, the price and Add to order, which opens the order dialog on the same size and flavor.
- **Models:** every live menu item has a model built in code. A registry maps the item, size and flavor to a model: drinks with their own layers (vanilla matcha, dirty matcha with espresso, caramel matcha with drizzle, vanilla Oreo with a cookie base, crumbs and a flat lid), takoyaki trays by count and topping, fries by size and seasoning, noodles, nachos, combos built from their package contents, a foam take-out clamshell and a cat-face bowl of fish treats and kibble.
- **Photos:** four drink photos from the lead developer's files (Vanilla Matcha Meow, Dirty Neko, Vanilla Oreo Whisker and Caramel Matcha Tail) show in the viewer when that flavor is picked. Vanilla Oreo Whisker is also the Oreo card's photo.
- **Order dialog (Van's):** new optional `initialVariantId` and `initialFlavor` props preset the size and flavor. Only the item's own options and flavors are accepted.
- **Contact sign:** on the Contact page's narrower canvas the camera now steps back until the sign and the street fit inside it.
- **Tests:** unit cases TC-P4-038 to TC-P4-051 cover the flavor photos, the model registry, the viewer and the order dialog presets. Browser cases TC-P4-052 to TC-P4-058 cover the viewer, a tour of every item's sizes and flavors, the phone view and the Contact sign at two widths.
- **Team:** Renier's and Rizjie's Trello cards now hold small Phase 3 coding tasks that don't touch the 3D code, plus their tests. Renier has an in-cart badge on menu cards, a Rider Delivery browser test and Playwright in CI. Rizjie has a checkout step indicator, a mobile cart bar on the Menu page and phone fixes on the cart and checkout pages.

**Files/modules affected:** new `src/components/menu/menu-item-viewer.tsx`, `src/components/three/canvas/menu-viewer-canvas.tsx`, `src/components/three/menu-models.ts`, `src/components/three/scenes/menu-models-3d.ts` and `src/components/three/scenes/menu-viewer.ts`; `src/components/menu/menu-item-card.tsx`, `src/components/menu/menu-item-order-dialog.tsx` (Van's), `src/components/three/scenes/models.ts`, `src/components/three/scenes/visit.ts`, `src/config/menu-item-images.ts` and `src/app/globals.css`; four photos in `public/images/menu/items/`; new `tests/unit/menu-models.test.ts` and `tests/unit/menu-viewer.test.tsx`, plus `tests/unit/menu-item-images.test.ts` and `tests/e2e/three.spec.ts`; the docs listed in the pull request.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (21 files / 152 tests passed), `npm run build` (9 of 9 static pages), `npm run test:e2e` (32/32 passed: 16 in `chromium`, 16 in `chromium-3d`), `npm run audit` (0 vulnerabilities), `python3 scripts/validate_phase0_docs.py` (PASS). TC-P4-058 was also run on a build with the old Contact camera, where it failed at the left edge.\
**Git branch:** `feat/menu-3d-models`\
**Pull request:** [#32](https://github.com/eendor/Brew-ni-Cat-Connect/pull/32) — self-reviewed and squash-merged into `main` on 2026-10-20\
**Next action:** FR-018 (edit a cart line's size or flavor), the teammates' Phase 3 pull requests, and the click-through on a physical phone (MAN-P4-007), which now includes the 3D viewer.

## 2026-10-23 — Course named in the README and the repository description

- **Changed:** the README, the project overview and the GitHub repository description now say that Brew ni Cat Connect is our class project for ICT05a Applications Development & Emerging Technologies.

**Next action:** Shared order types for Phase 4 (`src/lib/orders/types.ts`), then the online order tables, the order API and Place order.

## 2026-10-23 — Shared online order types

**Date:** 2026-10-23\
**Phase:** Phase 4 — Cloud backend and customer accounts\
**Task:** Put the shared online order types on `main` before Tue Oct 27, so Shan's order page and Renier's live tracking use the same shapes as the order API.\
**Summary:**
- **Statuses:** pending, accepted, rejected, preparing, ready, completed and cancelled, with `isOrderStatus` and `isFinalOrderStatus`. The exact names and the cancellation rules stay `TODO: Confirm with Brew ni Cat owner.`
- **Order shapes:** `OnlineOrder` (what the shop sees), `OrderView` (what the customer sees, with no phone number or internal ids), `OrderItemSnapshot` (a cart line copied when the order is placed) and `OrderStatusHistoryEntry` (who changed the status, when, from what, to what, and a correlation id).
- **Place order:** `PlaceOrderRequest` sends the picks, the customer details, an idempotency key and the subtotal the customer saw, never a price to charge. `PlaceOrderResult` is either the reference and tracking token or a typed failure: `invalid-request`, `invalid-details`, `empty-cart`, `line-unavailable`, `price-changed` or `server-error`.
- **Formats:** an order reference is `BNC-` plus six characters without 0, 1, I, L and O (`isOrderReference`). A tracking token is 43 base64url characters (`isTrackingToken`). The payment preference is Cash or GCash (`isPaymentPreference`).
- **Tests:** TC-P4-059 to TC-P4-063.

**Files/modules affected:** new `src/lib/orders/types.ts` and `tests/unit/order-types.test.ts`; `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/development-standards.md`, `docs/code-review.md` and this log. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (22 files / 165 tests passed), `npm run build`, `npm run audit` (passed; 0 production vulnerabilities), `python3 -I scripts/validate_phase0_docs.py` (PASS). The browser tests run in CI.\
**Git branch:** `feat/p4-order-types`\
**Pull request:** [#38](https://github.com/eendor/Brew-ni-Cat-Connect/pull/38), self-reviewed and squash-merged into `main` on 2026-10-23\
**Next action:** The online order tables, `POST /api/orders` and Place order on the pickup checkout (`feat/p4-online-orders`).

## 2026-10-23 — No owner biography on the About page

- **Changed:** the owner confirmed that the About page needs no owner biography or longer About story, so `/about` keeps the factual points from the client brief. The README no longer lists the biography under Current Limitations, and the About story question is closed in `docs/srs.md` and `docs/functional-requirements.md`. TC-P2-015 and TC-P2-023 still check that no invented owner biography appears.

**Next action:** The online order tables, `POST /api/orders` and Place order on the pickup checkout (`feat/p4-online-orders`).

## 2026-10-24 — Online orders, the order API and Place order

**Date:** 2026-10-24\
**Phase:** Phase 4 — Cloud backend and customer accounts\
**Task:** Card "Rodnee — Online order tables, order API and Place order": the order tables, `POST /api/orders` and Place order on the pickup checkout, due Fri Oct 30.\
**Summary:**
- **RLS restored:** `20261024011051_restore_rls.sql` turns RLS back on for every public table. Guests read only the menu and the POS releases, and the POS staff account keeps full access through `private.is_staff()`. It was applied to the live database on 2026-10-24, with the staff account marked in the same request.
- **Tables:** `20261024064600_customer_tables.sql` adds the online order tables (orders, lines, status history and the private token hashes) and the Phase 5 customer tables (profiles, favorites, loyalty transactions and data requests), all with RLS. Online orders are kept apart from the POS `orders` sales (ADR-016).
- **Order functions:** `20261024064700_online_order_functions.sql` adds `place_online_order()` and `get_online_order()`. The first prices each line from the live menu with the cart's rules, checks the details, and saves the order, its lines and its first `pending` history row together. The second opens an order only with its token, to its customer, or to staff. Each status change broadcasts `status-changed` on the order's Realtime topic. Both migrations are live.
- **Order API:** `POST /api/orders` reads at most 32 KB of JSON, checks the token, calls `place_online_order()` with the publishable key, and maps each answer to a status code and a customer-safe message.
- **Place order:** on the pickup checkout, Place order sends the order and opens `/orders/BNC-…#token=…`. A retry reuses the key and token, a changed price shows the new subtotal, and an unavailable line is named. Rider delivery keeps the copied summary.
- **Switch:** Place order is on only when `NEXT_PUBLIC_ONLINE_ORDERING=enabled`. It stays off on the live site until the POS order screen and the order page are on `main`.
- **Live site:** <https://brew-ni-cat-connect.vercel.app> deploys from GitHub on Vercel, and the Supabase Auth URLs point to it.
- **Tests:** TC-P4-064 to TC-P4-123. The database tests run the migrations on PGlite with a copy of the live POS tables. TC-P4-023 and TC-P4-026 now take rider delivery, because pickup places the order online when the switch is on.

**Files/modules affected:** `supabase/migrations/` and `supabase/rollbacks/` (three each); `src/app/api/orders/route.ts`; `src/lib/orders/` (`order-link.ts`, `online-ordering.ts`, `place-order.ts`, `place-order-server.ts`, `order-client.ts`, `types.ts`); `src/lib/ordering/validation.ts`; `src/components/checkout/checkout-view.tsx`; `tests/database/`, six new unit test files, `tests/unit/checkout.test.tsx` and three browser specs; `vitest.config.ts`, `tests/setup.ts`, `.env.example` and the CI workflow; `docs/database-design.md` §8, `docs/decisions.md` ADR-016, `docs/software-and-apis.md` §12, `docs/security-and-privacy.md` §18, `docs/test-cases.md` §14, `docs/functional-requirements.md` §16, `docs/development-standards.md`, `docs/code-review.md`, the RLS notes in `README.md`, `docs/srs.md` and `docs/project-overview.md`, and this log. New dev dependency: `@electric-sql/pglite` 0.5.8 (Apache-2.0).\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (31 files / 234 tests passed), `npm run build`, `npm run audit` (passed), `python3 -I scripts/validate_phase0_docs.py` (PASS), Playwright `chromium` 18/18 on a build with the switch on, and `chromium-3d` TC-P4-026.\
**Git branch:** `feat/p4-online-orders`\
**Pull request:** [#41](https://github.com/eendor/Brew-ni-Cat-Connect/pull/41), self-reviewed and squash-merged into `main` on 2026-10-24\
**Next action:** Shan's order page reads `get_online_order()`. The POS order screen needs its own status-change function. `POST /api/orders` needs a rate limit before Place order is turned on.

## 2026-10-24 — New shop hours: closed every Saturday

**Date:** 2026-10-24\
**Phase:** Phase 4 — Cloud backend and customer accounts (content update)\
**Task:** Lead Developer shared the shop's posted "We are open" schedule: Monday to Friday 11 AM to 9 PM, Sunday 1 PM to 9 PM, closed Saturday. It replaces the hours from 2026-10-11 (11 AM to 10 PM, Monday to Saturday, closed every Sunday).\
**Summary:**
- **Config:** `siteConfig.operations` has `closedDays: "Saturday"` and the new `hoursNotice`, which the checkout and the footer show with no other change.
- **Pages:** the Home hours fact, About, Contact, the cart's pickup note and the mobile menu show the new hours.
- **3D sign:** `visitFacts` gains `otherDay` and `otherHours` for Sunday. The open side shows the weekday hours, "Monday to Friday" and "Sunday 1 PM – 9 PM". The closed side shows "Every Saturday" and both opening times. A line that is too long shrinks to fit the board. The plain sign without 3D shows Sunday's hours too.
- **Tests:** TC-P2-002, TC-P2-016 and TC-P4-008 check the new hours, and the Home and Contact tests check that the 10 PM and Sunday-closed text is gone. The browser tests TC-P2-025 and TC-P4-004 look for "Closed every Saturday".

**Files/modules affected:** `src/config/site.ts`, `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/components/cart/cart-page-view.tsx`, `src/components/layout/mobile-navigation.tsx`, `src/components/three/visit-facts.ts`, `src/components/three/visit-stage.tsx` and `src/components/three/scenes/visit.ts`; `tests/unit/home-page.test.tsx`, `tests/unit/business-pages.test.tsx`, `tests/unit/three-layer.test.tsx`, `tests/e2e/showcase.spec.ts` and `tests/e2e/three.spec.ts`; `docs/business-content-register.md`, `docs/functional-requirements.md` (FR-003), `docs/srs.md`, `docs/test-cases.md`, `README.md` and this log. No new dependencies.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (31 files / 234 tests passed), `npm run build`, `npm run audit` (passed), `python3 -I scripts/validate_phase0_docs.py` (PASS). The browser tests run in CI.\
**Git branch:** `fix/shop-hours-saturday-closed`\
**Pull request:** [#43](https://github.com/eendor/Brew-ni-Cat-Connect/pull/43), self-reviewed and squash-merged into `main` on 2026-10-24\
**Next action:** Speed up the home intro on low-end Android phones.

## 2026-10-25 — A lighter home intro on phones

**Date:** 2026-10-25\
**Phase:** Phase 4 — Cloud backend and customer accounts (performance fix)\
**Task:** The home intro loaded slowly, lagged and stuttered on low-end Android phones (the lead developer's and a teammate's). Make it fast there without changing the desktop look.\
**Summary:**
- **Phone tier:** `getQuality()` gains `lite`, on for phones without `?quality=high`. On it the home showcase renders straight to the canvas at a pixel ratio of 1 (0.75 if frames stay slow), with no post effects and no shadow maps; the soft contact shadow under each item stays. Clear plastic and ice become an additive gloss instead of refracting the scene, and clearcoat and sheen are off, so the shaders are smaller and each frame draws the scene once.
- **Smaller assets:** the phone tier makes the cup, takoyaki and floater maps at half size, with the condensation drops scaled so the cup looks the same, and draws the titles at half size. Every phone scene lights with `studio_small_09_512.hdr`, a half-size copy of the HDRI made with `scripts/downsample_hdr.py` (413 KB instead of 1.6 MB).
- **Every device:** the showcase downloads the HDRI and the cup sticker while it builds the models, lets the page respond between its heavy steps, uploads every texture while the shaders compile, and starts the intro after two drawn frames, so a slow first frame no longer skips part of it.
- **Desktop look:** unchanged. The generated maps at desktop sizes are byte-for-byte the same as before.
- **Tests:** TC-P4-124 to TC-P4-128.

**Files/modules affected:** `src/components/three/engine/runtime.ts`, `renderer.ts` and `textures.ts`; `src/components/three/scenes/showcase.ts` and `models.ts`; `src/components/three/canvas/showcase-canvas.tsx`; `public/three/hdri/studio_small_09_512.hdr`; `scripts/downsample_hdr.py`; `tests/unit/three-phone-tier.test.ts` and `tests/e2e/three.spec.ts`; `docs/decisions.md` ADR-014, `docs/software-and-apis.md` §11, `docs/system-architecture.md` §18, `docs/emerging-technologies.md`, `docs/testing-strategy.md` §23, `docs/test-cases.md` §15 and this log. No new package dependencies; the one-off `scripts/downsample_hdr.py` needs NumPy, and nothing in the build or CI runs it.\
**Testing performed:** `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (32 files / 238 tests passed), `npm run build`, `npm run audit` (passed), `python3 -I scripts/validate_phase0_docs.py` (PASS), and Playwright `chromium-3d` (17/17 passed) on a production build. The `chromium` browser tests run in CI.\
**Git branch:** `perf/home-intro-low-end-phones`\
**Pull request:** [#44](https://github.com/eendor/Brew-ni-Cat-Connect/pull/44), self-reviewed and squash-merged into `main` on 2026-10-25\
**Next action:** The physical-phone check, MAN-P4-007 (due Mon Nov 2), should include the home intro on a low-end Android phone.

## 2026-10-25 — Order confirmation page (FR-026)

**Date:** 2026-10-25\
**Phase:** Phase 4 — Cloud backend and customer accounts\
**Task:** Show customers their order after Place order (FR-026).\
**Summary:** `/orders/[reference]` loads one order with `get_online_order()` and the tracking token from the link, then shows its reference, status, items, subtotal, payment, notes, and next steps. It has loading, not-found, and error states, and a wrong reference or token looks the same as a missing order. While Place order is off on the live site, `npm run dev` shows a sample order at `/orders/BNC-234567` (development only). Renier's live tracker (week 2) goes under the header.\
**Files/modules affected:** `src/app/orders/[reference]/page.tsx`, `src/lib/orders/fetch-order.ts`, `tests/unit/fetch-order.test.ts`, `tests/unit/order-confirmation-page.test.tsx`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/development-log.md`.\
**Testing performed:** `npm run lint` pass, `npm run typecheck` pass, `npm run test` 246/246 passed (TC-P4-129 to TC-P4-136), `npm run format:check` pass, `python3 scripts/validate_phase0_docs.py` PASS, `npm run build` pass.\
**Git branch:** `feat/p4-order-confirmation`\
**Pull request:** [#45](https://github.com/eendor/Brew-ni-Cat-Connect/pull/45)\
**Next action:** Review by Van or Rodnee, then merge. Renier adds the live tracker in week 2.

## 2026-10-25 — Checkout step timer stops when the checkout closes

**Date:** 2026-10-25\
**Phase:** Phase 4 — Cloud backend and customer accounts\
**Task:** Fix the failed CI run on `main` after PR #42.\
**Summary:** Each checkout step change starts a 50 ms timer that scrolls the step into view and focuses its heading. Nothing cancelled it when the checkout closed, so when the last Place order test (TC-P4-102) ended within those 50 ms, the timer ran after the test environment was gone. Vitest then failed the run with `ReferenceError: window is not defined`, even though all 252 tests passed. The checkout now cancels the timer when it closes and when a newer step change replaces it. Customers see no change.\
**Files/modules affected:** `src/components/checkout/checkout-view.tsx`, `tests/unit/checkout.test.tsx` (TC-P4-137), `docs/test-cases.md` and this log.\
**Testing performed:** TC-P4-137 failed before the fix and passes after it. `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm test` (35 files / 253 tests passed), `python3 -I scripts/validate_phase0_docs.py` (PASS) and `npm run build` pass.\
**Git branch:** `fix/checkout-step-timer`\
**Pull request:** [#46](https://github.com/eendor/Brew-ni-Cat-Connect/pull/46), self-reviewed and squash-merged into `main` on 2026-10-25\
**Next action:** None.

## 2026-10-26 — Requirements for the owner area, live prices, and mini-games

- **Phase:** 9 (planned)
- **Task:** Turn the instructor's check feedback into requirements.
- **Summary:** Added FR-082–FR-091 (owner area, menu and price editing, shop settings, no hardcoded prices, audit, loyalty prizes, mini-games, ads only in the mini-game area, prize redemption) and ADR-017. The docs validator now expects FR-001–FR-091. The menu already reads live prices from the POS tables; the home showcase "From ₱" prices and the takeout box fee are the remaining hardcoded prices.
- **Files:** `docs/functional-requirements.md`, `docs/decisions.md`, `docs/srs.md`, `docs/system-architecture.md`, `docs/execution-paths.md`, `docs/evidence/phase-0-verification.md`, `scripts/validate_phase0_docs.py`.
- **Testing:** Docs validation PASS, Prettier clean.
- **Branch / PR:** `docs/owner-dashboard-and-games`.
- **Next action:** Confirm prize rules and ad account with the owner, then plan the Phase 9 cards.

## 2026-10-26 — Owner changes belong in the POS, and all site content is live

- **Phase:** 9 (planned)
- **Task:** Correct the owner-area requirements after the instructor's feedback and the POS check.
- **Summary:** The POS web app (Menu and Inventory tabs) and the Android POS already edit the shared catalog, so FR-082, FR-083, FR-085 and FR-087 now say the owner works in the POS and Connect adds no owner area. FR-085 and FR-086 now cover all website content, not only prices. ADR-017 is rewritten to match. The site content table and its POS screen are POS work.
- **Files:** `docs/functional-requirements.md`, `docs/decisions.md`, `docs/srs.md`, `docs/system-architecture.md`, `docs/execution-paths.md`.
- **Testing:** Docs validation PASS, Prettier clean.
- **Branch / PR:** `docs/owner-side-in-pos`.
- **Next action:** Ask the owner about prizes and the ad account, then plan the Phase 9 cards.

## 2026-10-26 — Menu cards float their product in 3D

- **Phase:** 3 (menu, follow-up to the Menu 3D viewer)
- **Task:** Remove the View in 3D button and show each product floating in 3D on its card, including products with no hand-built model.
- **Summary:** One shared WebGL stage (`scenes/menu-stage.ts`) draws every card's model and copies the picture into a 2D canvas on each card, with a slow bob and turn and drag to spin. Unknown items get a generic cup or take-out box by category (`menuModelSpec`). The photo stays only as the fallback. The old viewer dialog, its canvas and scene, and its CSS were removed. ADR-018 records the design.
- **Files:** `src/components/three/scenes/menu-stage.ts`, `src/components/three/canvas/menu-stage-canvas.tsx`, `src/components/menu/menu-item-media.tsx`, `src/components/menu/menu-item-card.tsx`, `src/components/menu/menu-catalog.tsx`, `src/components/three/menu-models.ts`, `src/app/globals.css`, `tests/unit/menu-stage-card.test.tsx` (renamed from `menu-viewer.test.tsx`), `tests/e2e/three.spec.ts`, `docs/test-cases.md`, `docs/decisions.md`.
- **Testing:** TC-P4-138 – TC-P4-144 added; TC-P4-052 – TC-P4-057 reworked for cards; TC-P4-044 – TC-P4-050 marked superseded, not deleted.
- **Branch / PR:** `feat/p3-live-3d-menu-cards`.
- **Next action:** Phone frame-time check in MAN-P4-007.

## 2026-10-26 — Home showcase runs on its own reel

- **Phase:** 3 (home showcase follow-up)
- **Task:** Keep the home showcase separate from the page scroll and remove the stutter on its transitions.
- **Summary:** The showcase was a 520vh pinned section whose items changed with the page scroll. It is now one screen tall; the reel advances on its own every few seconds while on screen, on a swipe, or from the item buttons, and the page scrolls normally past it. The glow colour behind the hero now updates a few times a second instead of every frame, which removes a full-section restyle during each transition.
- **Files:** `src/components/three/home-showcase.tsx`, `src/components/three/canvas/showcase-canvas.tsx`, `src/app/globals.css`, `tests/e2e/three.spec.ts` (TC-P4-145), `docs/test-cases.md`.
- **Testing:** TC-P4-145 added; TC-P4-001, TC-P4-005 and TC-P4-128 still pass.
- **Branch / PR:** `fix/p3-showcase-own-reel`.
- **Next action:** Check smoothness on a real phone in MAN-P4-007.

## 2026-10-26 — Gallery: 18 new shop photos

- **Phase:** 3 (content)
- **Task:** Add the new Facebook photos to the gallery.
- **Summary:** 18 of the 23 supplied photos were added as `photo_160`–`photo_177`. Metadata was removed and each has generic alt text. Five were left out (a screenshot-style photo and four crowded group shots with tiny faces) so the gallery stays at a full last row: 48 photos, divisible by 6.
- **Files:** `public/images/shop/photo_160.jpg`–`photo_177.jpg`, `src/config/gallery.ts`, `tests/unit/gallery-config.test.ts` (TC-P4-146), `tests/unit/business-pages.test.tsx`, `docs/test-cases.md`, `docs/security-and-privacy.md`.
- **Testing:** TC-P4-146 added; the gallery page test limit raised to 60.
- **Branch / PR:** `feat/p3-gallery-facebook-photos`.
- **Next action:** None. The photos were already public on the shop's Facebook page and the owner confirmed the customers are fine with it.

## 2026-10-26 — Page-transition curtain restored to the original look

- **Phase:** 3 (motion follow-up)
- **Task:** Undo the compositor-driven curtain from the previous entry's change.
- **Summary:** The slide-based curtain looked worse than the original wipe, and the stutter that was reported is only in the text lines rising after a page loads. The curtain is back to its original GSAP clip-path wipe; the rising text is handled separately.
- **Files:** `src/components/motion/route-curtain.tsx`, `src/app/globals.css`.
- **Testing:** TC-P4-022 and TC-P4-026 cover the curtain.
- **Branch / PR:** `revert/p3-curtain`.
- **Next action:** Smooth only the text-line rise.

- **Testing:** TC-P4-022 and TC-P4-026 still pass.
- **Branch / PR:** `fix/p3-smooth-page-transition`.
- **Next action:** Check smoothness on a real phone in MAN-P4-007.

## 2026-10-26 — 3D moves into the Add to order dialog

- **Phase:** 3 (menu follow-up)
- **Task:** Remove the pop-in 3D on Menu cards; show products floating in 3D only in the Add to order dialog.
- **Summary:** Menu cards are plain photos again. The dialog floats the item's built model, or a generic cup or box. Photo cut-outs were tried and dropped after review: the background removal left artifacts. ADR-018 is superseded by ADR-019. The earlier card-stage PR (#49) was closed because #50 had already carried that work to main. The Home showcase now advances every 3.5 s instead of 5.5 s.
- **Files:** `src/components/menu/menu-order-preview.tsx`, `menu-item-media.tsx`, `menu-item-card.tsx`, `menu-item-order-dialog.tsx`, `src/components/three/menu-models.ts`, `scenes/menu-models-3d.ts`, `scenes/menu-stage.ts`, `src/config/menu-item-images.ts`, `src/app/globals.css`, tests TC-P4-003, 052–056, 138–144, 148.
- **Testing:** Vitest 8/8 in the reworked file; TC-P4-052 and TC-P4-144 pass on software GL.
- **Branch / PR:** `feat/p3-3d-in-order-dialog`.
- **Next action:** Phone check of the dialog in MAN-P4-007.

## 2026-10-26 — Smoother rising text on page entrances

- **Phase:** 3 (motion follow-up)
- **Task:** The heading lines and blocks that rise into place stuttered on page entrances.
- **Summary:** Each rising line now has its own compositor layer (`will-change: transform`, `backface-visibility: hidden`) and the GSAP tweens force 3D transforms, so the rise no longer repaints the heading every frame. Timings, the curtain and reduced-motion behavior are unchanged.
- **Files:** `src/components/motion/motion-director.tsx`, `src/app/globals.css`.
- **Testing:** TC-P4-022 and TC-P4-026 on a fresh build; checked by eye on a phone in MAN-P4-007.
- **Branch / PR:** `fix/p3-text-rise-smooth`.
- **Next action:** Ask the team to confirm the rise feels smooth in MAN-P4-007.

## 2026-10-27 — Customer authentication (FR-031, FR-032, FR-034 Implemented; FR-033, FR-035, FR-036 In development)

- **Phase:** 4 (customer authentication)
- **Task:** Implement customer authentication: auth client, auth-context with useAuth, sign-up, sign-in, forgot-password, reset-password pages, desktop and mobile navigation auth triggers.
- **Summary:** Added `src/lib/supabase/auth-client.ts` as a browser Supabase client with session persistence (`persistSession: true`, `autoRefreshToken: true`, `detectSessionInUrl: true`) without altering `public-client.ts`. Created `src/context/auth-context.tsx` with `useAuth()` exposing `user`, `isLoading`, `isPasswordRecovery`, `signUp`, `signIn`, `signOut`, `resetPassword`, and `updatePassword`. On page reload, valid sessions are preserved and expired sessions clear to guest state preserving public browsing (FR-036). Created `/account/sign-up`, `/account/sign-in`, `/account/forgot-password`, and `/account/reset-password` in the checkout form design token style. Sign-up prevents account enumeration (FR-031, FR-032) and prompts email verification (FR-035). Sign-in prioritizes unconfirmed account detection over invalid credentials (FR-032) and handles already signed-in users. Password reset page is protected behind the provider's `PASSWORD_RECOVERY` event (FR-034). Account navigation uses an accessible disclosure with a loading placeholder to avoid flash. Redirect URLs are dynamically built from `window.location.origin`.
- **Files:** `src/lib/supabase/auth-client.ts`, `src/context/auth-context.tsx`, `src/app/layout.tsx`, `src/app/account/sign-up/page.tsx`, `src/app/account/sign-in/page.tsx`, `src/app/account/forgot-password/page.tsx`, `src/app/account/reset-password/page.tsx`, `src/components/account/sign-up-view.tsx`, `src/components/account/sign-in-view.tsx`, `src/components/account/forgot-password-view.tsx`, `src/components/account/reset-password-view.tsx`, `src/components/layout/account-nav.tsx`, `src/components/layout/site-header.tsx`, `src/components/layout/mobile-navigation.tsx`, tests, documentation.
- **Testing:** Unit tests in `tests/unit/auth-supabase-client.test.ts` and `tests/unit/auth-context.test.tsx`, form component tests in `tests/unit/account-forms.test.tsx`, header auth tests in `tests/unit/site-header.test.tsx`, and Playwright Chromium tests in `tests/e2e/auth.spec.ts` (TC-P4-149 to TC-P4-173, with TC-P4-173 screenshot capture guarded by `CAPTURE_EVIDENCE=1`).
- **Branch / PR:** `feat/p4-customer-auth` / PR #58.
- **Next action:** Re-review and merge by Rodnee; independent QA by Renier.

## 2026-10-27 — Faster Playwright install in CI

- **Phase:** 4 (CI upkeep)
- **Task:** The `Install Playwright Chromium` step in the `Browser tests (chromium)` job was slow. It took 20 to 28 seconds on a normal run, and 8 min 40 s on 2026-10-26.
- **Summary:** The run log showed the time went to `--with-deps`: apt downloaded fonts and libraries from the Ubuntu mirror at 50 kB/s for 8 min 15 s, while Chromium itself downloaded in about 4 s. The step now runs `npx playwright install --only-shell chromium`, since CI runs headless, then starts the browser once and runs `npx playwright install-deps chromium` only if that fails. The runner image already has Chromium's libraries, and no test compares screenshots, so the extra fonts aren't needed. Caching the browser was not used: it would save only the few seconds of the download, and Playwright's CI guide advises against it.
- **Files:** `.github/workflows/ci.yml`, `docs/testing-strategy.md`, `docs/development-standards.md`.
- **Testing:** The `Browser tests (chromium)` job on PR #59 runs the full `chromium` project with the new install step. Its step timings are compared with the runs before it in the PR.
- **Branch / PR:** `perf/ci-playwright-install`, PR #59.
- **Next action:** None. If a future runner image drops a library, the step installs the system packages by itself.

## 2026-10-28 — The cart empties once the order summary is made

- **Phase:** 4 (ordering fix from QA)
- **Task:** Renier's QA of the live site on a phone found that after the order summary was made, the cart still held the order, Proceed to Checkout jumped straight back to the summary, and a new item joined the old order.
- **Summary:** The cart was kept on purpose until the summary was copied (2026-10-17 entry). Now the summary holds the order, so making it empties the cart (ADR-020). Edit order on the summary step puts the items and details back, and checkout rechecks their prices against the menu. While a summary is saved, the empty drawer and cart page show View your order summary. An item added after that starts a new order and drops the old summary. The summary's shape check moved into `src/lib/ordering/prepared-summary.ts`, so the checkout, drawer and cart page read the saved summary the same way.
- **Files:** `src/lib/ordering/prepared-summary.ts`, `src/components/checkout/checkout-view.tsx`, `src/context/cart-context.tsx`, `src/components/cart/cart-drawer.tsx`, `src/components/cart/cart-page-view.tsx`, `tests/unit/checkout.test.tsx`, `tests/unit/cart-components.test.tsx`, `tests/e2e/phone.spec.ts`, `docs/evidence/phase-4/screenshots/`, documentation.
- **Testing:** TC-P4-174 to TC-P4-179 added and TC-P4-023 updated; TC-P4-016 and TC-P4-017 superseded. Vitest 284/284 in 39 files; Playwright `chromium` 19/20 (TC-P4-173 skipped: it captures screenshots only with `CAPTURE_EVIDENCE=1`) on a production build with the switch on.
- **Branch / PR:** `fix/p4-cart-after-summary`, PR #61.
- **Next action:** Renier checks the flow again on the live site after the deploy. **Update (2026-10-30):** this second check was dropped on 2026-10-28. Renier's QA and phone check in PR #60 stand for Phase 3, and TC-P4-174 to TC-P4-179 cover this flow in CI.

## 2026-10-28 — Staff change online order statuses, and a completed order becomes a POS sale

- **Phase:** 6 (POS online orders, my week 2 card)
- **Task:** Give the POS app a safe way to accept, reject, prepare, finish and cancel online orders, and make each completed order count as one POS sale (FR-027, FR-028, FR-071, FR-075, FR-076, FR-079, FR-080).
- **Summary:** I documented how the POS app syncs, signs in and publishes releases (system architecture §19). Migration `20261028153552_online_order_status.sql` adds `set_online_order_status()`, which allows only the planned steps, refuses a change from a status the order has left, needs a reason to reject and answers a retry with the same correlation id without changing anything. Every change, done or refused, goes to `private.staff_audit_log`. Completing an order adds one POS sale to `orders` and `order_items` in the same transaction, and the tablet that completes it deducts the stock (ADR-021). `online_orders` joins the Realtime publication so the shop's tablet hears about new orders. The undo keeps the orders and sales. The older undo tests now stop at their own migration.
- **Files:** `supabase/migrations/20261028153552_online_order_status.sql`, `supabase/rollbacks/20261028153552_online_order_status.sql`, `tests/database/online-order-status.test.ts`, `tests/database/support/baseline.sql`, `tests/database/support/database.ts`, `tests/database/customer-tables.test.ts`, `tests/database/online-orders.test.ts`, documentation.
- **Testing:** TC-P6-180 to TC-P6-190 added. Vitest 300/300 in 40 files.
- **Branch / PR:** `feat/p6-order-status`, PR #62.
- **Next action:** The POS order screen (Android) uses the function. The migration goes live only with the team's OK, following database design §8.7.

## 2026-10-29 — Smoother 3D and page transitions

- **Phase:** 4 (3D experience layer follow-up)
- **Task:** Fix the 3D stutter I still saw on the website, mostly during page transitions. The sign-in, sign-up and forgot-password pages have no 3D and stayed smooth.
- **Summary:** The new page built its 3D scenes while the route curtain was still opening, the old page kept rendering under the closing curtain, and the frame budget stepped down only below 24 fps. Now the shared loop skips scene frames while the curtain moves, and a new page's scenes start after the curtain has fully opened. The frame budget aims for 22 ms a frame, steps down in stages (effects first, then fewer pixels) and keeps the stage for the rest of the visit. Desktop draws at a pixel ratio of at most 1.5. The first step no longer switches shadows off, which rebuilt every lit material's shader mid-scene; shadows are redrawn every third frame instead, and at most once a frame before that. Canvases drawn through post-processing no longer multisample twice. `?quality=high` still keeps the full look (ADR-014 follow-up, system architecture §18.3).
- **Files:** `src/components/motion/curtain-state.ts`, `src/components/motion/route-curtain.tsx`, `src/components/three/engine/loop.ts`, `src/components/three/engine/runtime.ts`, `src/components/three/engine/renderer.ts`, `src/components/three/canvas/use-scene.ts`, the showcase, ambient, menu hero and menu dialog scenes, `tests/unit/three-frame-pacing.test.tsx`, `tests/unit/three-phone-tier.test.ts`, `tests/unit/route-curtain-hold.test.tsx`, `src/components/motion/use-curtain-hold.ts`, the visit, gallery ring, state and cart toss scenes, `tests/e2e/three.spec.ts`, documentation.
- **Preview follow-up:** On the PR preview the 3D still appeared late and ran at 24–25 fps on the home and menu heroes on my laptop's Intel GPU. In a second commit integrated, phone and software GPUs get the lite tier (no post effects, shadows or refraction, 1×), and a device still too slow at the last stage is remembered for 7 days. The curtain stays closed until the new page's hero 3D has drawn (1.8 s at most). Every scene warms up its shaders before it shows, production skips the blocking shader checks, and the frame budget counts frames over 20 ms. The shop sign yields between its generated textures. Measured on the laptop: idle 57–60 fps on every page (24–50 before), the 3D drawn as the curtain opens, scrolling 44–46 fps except the first scroll down the home page. A second run on the final build, while the laptop was busier (its battery drained about twice as fast), was slower on every page, including About and Gallery, which the last change doesn't touch (idle 44 and 39 fps).
- **Testing:** TC-P4-180 to TC-P4-186 and TC-P4-190 to TC-P4-197 added; TC-P4-022 updated; TC-P4-127 superseded by TC-P4-190; TC-P4-002 restored. Vitest 313/313 in 42 files; Playwright `chromium-3d` 18/18 on a production build (9.4 min). TC-P4-022 waits for the About backdrop to be ready before it clicks: on software GL its start delayed the click by more than 5 s. TC-P4-022 now waits for the About backdrop to be ready before it clicks: scenes now start after the curtain opens, and on software GL that start delayed the click by more than 5 s.
- **Branch / PR:** `perf/three-transitions`, PR #63.
- **Next action:** I check the transitions on the live site after the deploy. The 60 fps goal on integrated GPUs (my Android and release card) stays open: idle is close, but scrolling is not there yet.

## 2026-10-29 — Home showcase follows the page scroll again

- **Phase:** 4 (home showcase follow-up)
- **Task:** Put the home showcase back on the page scroll. I tried the own-reel version from 2026-10-26 and prefer the scroll-driven one.
- **Summary:** The home showcase is a 520vh section again. The 3D stage stays pinned while the page scrolls through the five featured items, and the item buttons scroll the page to their item. The timer and the swipe from the own-reel version are gone, since scrolling drives it now. The glow colour behind the hero still updates a few times a second, as in the own-reel change.
- **Files:** `src/components/three/home-showcase.tsx`, `src/components/three/canvas/showcase-canvas.tsx`, `src/app/globals.css`, `tests/unit/home-showcase-scroll.test.tsx`, `tests/e2e/three.spec.ts`, `docs/test-cases.md`.
- **Testing:** TC-P4-187 to TC-P4-189 added; TC-P4-001 back in the 3D browser suite; TC-P4-145 marked superseded. Vitest 315/315; Playwright `chromium-3d` 20/20 on a production build (9.5 min).
- **Branch / PR:** `feat/showcase-page-scroll`, PR #64.
- **Next action:** None for the showcase. The 60 fps check on the laptop's integrated GPU stays on my release card.

## 2026-10-30 — FR-018: Cart Line Editing implementation

- **Phase:** 3 (Ordering & Cart)
- **Task:** Implement FR-018: Cart Line Editing (changing quantity, editing item configuration/size/variant or flavor, removing lines, merging quantities on duplicate match, and public menu integration on `/cart`).
- **Summary:** Implemented `replaceCatalogSelection` in `src/lib/ordering/cart-reducer.ts` and `replaceLine` in `src/context/cart-context.tsx`. Updated `cart-line-item.tsx` to conditionally show the Edit button when `onEdit` is provided (not in drawer/checkout). Updated `MenuItemOrderDialog` to support edit mode with prepopulated options, quantity preservation, and "Update item" action. Updated `/cart` (`cart-page-view.tsx`) to load the public menu via `fetchPublicMenu` and manage cart line editing. Added focused unit and E2E tests covering reducer replacement, quantity-only edits, duplicate merging, invalid options, dialog edit mode, and `/cart` editing.
- **Files:** `src/types/ordering.ts`, `src/lib/ordering/cart-reducer.ts`, `src/context/cart-context.tsx`, `src/components/cart/cart-line-item.tsx`, `src/components/menu/menu-item-order-dialog.tsx`, `src/components/cart/cart-page-view.tsx`, `tests/unit/cart-reducer.test.ts`, `tests/unit/menu-order-dialog.test.tsx`, `tests/e2e/ordering.spec.ts`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/development-log.md`.
- **Testing:** TC-P3-067 to TC-P3-072 added. Vitest 320/320 passed in 43 files; Playwright E2E tests passed. Typecheck (`npm run typecheck`) and lint (`npm run lint`) passed clean.
- **Branch / PR:** `feat/p3-cart-line-edit`, PR #65.
- **Known limitations:** When an edit changes a cart line's key, the line component remounts, so focus drops to the page body rather than returning to the Edit button.
- **Next action:** Proceed with any remaining teammate Phase 3 PRs or verification steps.

## 2026-10-30 — Button icons stay on the first line of a wrapped label

- **Phase:** 3 (closeout)
- **Task:** MAN-P4-009, the icon layout check from PR #26.
- **Summary:** I measured MAN-P4-009 with a script on production builds at 1440, 768, 390 and 320 px. Three buttons put their icon between the lines when the label wrapped: Open in Maps on home at 768 px, and Message on Facebook and Call or Text on the pickup send step. The shared button style centers its items, so a label on two lines pulled its icon down with it. An icon that is a direct child of `.button-primary`, `.button-secondary` or `.button-ghost` now sits at the top of the button, in a box as tall as a one-line button's content. It stays centered on a one-line label and on the first line of a wrapped one. The one CSS rule covers all seven buttons with icons.
- **Files:** `src/app/globals.css`, `tests/e2e/showcase.spec.ts`, `docs/test-cases.md`, `docs/development-log.md`, `docs/evidence/phase-3/button-icons/` (4 screenshots).
- **Testing:** TC-P4-198 failed on a production build of `main` and passed with the fix. After the fix, the measurement found no misaligned icon in 23 views. Format, the docs check, lint and typecheck passed; Vitest 320/320 in 43 files; Playwright `chromium` 21 passed and 1 skipped on a build with the CI settings.
- **Branch / PR:** `fix/p3-button-icon-first-line`, PR #66.
- **Next action:** Record the Phase 3 closeout.

## 2026-10-30 — Phase 3 closeout

- **Phase:** 3 (Menu and Ordering Experience), closeout.
- **Task:** The last two items on the Phase 3 card: the docs closeout (test cases, Phase 3 evidence, development log, README) and the final check of `main`.
- **Summary:** I ran the full local check on `main` at 6f09585 (after PR #65), measured MAN-P4-009 and fixed the button icons it found in PR #66, and brought the Phase 3 records up to date. The Phase 3 evidence register now lists every Phase 3 PR up to #66. I also closed the notes that waited on the owner. On 2026-10-28 the owner said no to table reservations, because customers might not show up, and yes to online pickup orders notifying the POS and to customers seeing when an order is ready for pickup. Tracking rider orders in the system is still being decided, so the business register keeps rider delivery as it is for now. Account emails have gone out through Gmail SMTP since 2026-10-27; that is now in `docs/software-and-apis.md`.
- **Files:** `README.md`, `docs/evidence/phase-3-verification.md`, `docs/development-log.md`, `docs/functional-requirements.md`, `docs/business-content-register.md`, `docs/phase-2-website-showcase-presentation.md`, `docs/code-review.md`, `docs/software-and-apis.md`.
- **Testing:** Final check of `main` at 6f09585:
  - `npm ci`, `npm run audit`, `npm run format:check`, the docs validator, `npm run lint` and `npm run typecheck` passed. The audit found 0 vulnerabilities in production packages; the full audit lists 6 advisories in dev-only packages (3 moderate, 3 high), under the critical gate.
  - Vitest 320/320 in 43 files. The build with the CI settings passed.
  - Playwright `chromium`: 20 passed, 1 skipped. `chromium-3d`: 19 of 20 with the CI placeholder key. The one failure, TC-P4-021, came from `/cart` loading the menu with that key (two 401 errors); it passed on a production build with the real key.
  - CI on `main` passed after a re-run; the first run failed while downloading Google Fonts.
  - MAN-P4-009 passed after PR #66, which also passed these checks on its branch.
- **Branch / PR:** `docs/p3-closeout`, PR #67.
- **Known limitations:** `chromium-3d` isn't in CI, and TC-P4-021 now needs the real publishable key because `/cart` loads the menu. A steady 60 fps on integrated GPUs at desktop widths stays on my release card.
- **Next action:** Phase 4. The owner's requests from 2026-10-30 (ratings and reviews, a lighter cream and green theme like the shop, and cat characters from the owner's photos of the shop's cats) aren't planned yet.

## 2026-10-30 — Daylight Glass: the light cream and green theme

- **Phase:** 4 (owner request from the live site review)
- **Task:** The owner checked the live site and asked for a lighter look in the shop's cream with a little green. I chose glassmorphism for the background.
- **Summary:** I replaced the dark Night Shift Glow look with Daylight Glass (ADR-022). The colors come from photos of the shop: cream walls, deep green panels, sage plants, light wood and terracotta signs. A soft window light (green, peach and sage washes) is fixed behind every page, and the header, glass panels, the showcase HUD, the menu tabs, the mobile cart bar and secondary buttons are frosted glass. Cards are see-through white without a blur, and dialogs use an opaque panel so text never sits on grey glass. Shop green is the only filled action color, with white text. Every 3D studio now ends in the page cream: the backdrops are drawn in screen colors and run backwards through three.js's ACES tone mapping (`engine/studio.ts`), so a canvas edge doesn't show. Bloom starts above the cream, the gallery ring fades the photos at the back into the cream instead of black, and the small cart and checkout scenes draw on a see-through canvas. Item colors used as text or a border are mixed with ink so they pass AA on cream. I also fixed the dark leftovers I found: the header's see-through color, the coral error tints and the raw category colors.
- **Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/three/engine/studio.ts` (new), the 3D engine and scenes, the state scene components, the header, dialogs, cart, checkout and account views, `tests/unit/daylight-glass.test.ts` (new), `tests/e2e/foundation.spec.ts`, `tests/e2e/three.spec.ts`, `README.md`, `docs/decisions.md`, `docs/system-architecture.md`, `docs/project-overview.md`, `docs/test-cases.md`, `docs/evidence/phase-4/light-theme/`.
- **Testing:** Vitest 325/325 in 44 files (5 new, TC-P4-199 – TC-P4-203). Playwright `chromium` 21 passed and 2 skipped (new TC-P4-204); `chromium-3d` 21/21 (new TC-P4-205). In my first full 3D run, TC-P4-003 timed out while the cart drawer was still sliding in under load (it passed alone), and TC-P4-144's white take-out box scored 11.6 against the floor of 12 on the cream preview, so the dialog checks now measure the model over a black backdrop. `tsc`, ESLint, Prettier and the docs validator pass. Before and after screenshots: `docs/evidence/phase-4/light-theme/`.
- **Branch / PR:** `feat/light-glass-theme`, PR #68.
- **Known limitations:** A full-width 3D section shows a faint edge where the window light is strongest, because the light is fixed behind the page and the canvas covers it. The cat characters wait for the owner's photos.
- **Next action:** The live website content card (owner-edited text and prices).

## 2026-10-30 — Live website content: the shop's facts come from saved data

- **Phase:** 4 (instructor feedback of 2026-10-26, Stage 2; card "Live website content")
- **Task:** Everything the website shows about the shop must be dynamic, with no hardcoded prices or text, so the owner can change it without a code change.
- **Summary:** I added a `site_content` table with nine sections (hours, contact, address, payments, notice, social links, riders, About text and gallery). Anyone can read it with the publishable key; only staff accounts can change it; the database checks every change against the same rules the website uses and records who changed what in a private history table. The website reads it on the server, keeps each answer for a minute and falls back to its shipped copy section by section, so the site works the same before the table is on the live database. The showcase prices and the takeout box price now come from the live menu and are left out while the menu can't be read. `src/config/site.ts` keeps only the brand and navigation, and a source scan fails if a price, time, contact detail, address or link is written into the code again.
- **Files:** `supabase/migrations/20261030120000_site_content.sql` and its rollback, `src/lib/site-content/` (new), `src/lib/supabase/server-read-client.ts` (new), `src/lib/menu/load-menu-facts.ts` and `menu-facts.ts` (new), `src/context/shop-facts-context.tsx` (new), `src/components/layout/site-notice.tsx` (new), the layout, Home, About, Gallery, Contact and order pages, the cart, checkout, footer, mobile navigation, menu card, rider list and 3D visit sign and showcase, `src/config/site.ts`, `src/config/gallery.ts` (removed, now the gallery section), tests in `tests/database/site-content.test.ts`, `tests/unit/site-content.test.tsx` and `tests/unit/site-content-source.test.ts` (new) plus the updated page tests, `docs/database-design.md` §10, `docs/security-and-privacy.md`, `docs/functional-requirements.md`, `docs/decisions.md` (ADR-017 accepted), `docs/system-architecture.md` §20, `docs/test-cases.md` §22 and `README.md`.
- **Testing:** Vitest 412/412 in 47 files (new TC-P4-206 – TC-P4-222; the database cases run on PGlite with every migration). Playwright with the CI settings: `chromium` 22 passed and 1 skipped (TC-P4-173); `chromium-3d` 20 passed, and TC-P4-021 failed only on the placeholder key's 401s from the cart's menu read, then passed against a build with the real key. Before and after screenshots are in `docs/evidence/phase-4/live-site-content/`.
- **Branch / PR:** `feat/live-site-content`, PR #69.
- **Known limitations:** The migration isn't applied to the live database yet, so the site shows its fallback copy (the same facts as before) until it is. Owner changes go through the Supabase dashboard until the POS Shop settings screen (Stage 3); "owner only" means staff accounts for now. Photos must be ones that ship with the site under `/images/`. Menu price changes aren't in the history table yet; that comes with the POS work. While the table is missing, the server logs one fallback line per render.
- **Next action:** Apply the migration on the live database once approved, then the washed-out 3D and footer text fixes I reported, then the iOS 27 restyle.

## 2026-10-30 — Washed-out 3D colors and the footer's dark text

- **Phase:** 4 (follow-up to Daylight Glass, ADR-022)
- **Task:** On the light theme the gallery's front photo looked faded, the product names on the 3D walls were pale, ice, drinks and leaves looked bleached, and the footer's brand name and headings were dark text on the dark green footer.
- **Summary:** The renderer now uses Khronos PBR Neutral tone mapping (exposure 1.1) instead of ACES filmic. ACES greyed and brightened every color on the cream studio; Neutral keeps product colors as designed. The exact inverse in `untonemap()` was rewritten for Neutral, so every backdrop still ends in the page cream. Product names on the showcase, menu hero and state walls take a deep shade of the item's color (`titleFace`) that reads at 4.5:1 or better on the cream. Rim lights are the item's color softened toward daylight, so they no longer show as a neon dot. Loose ice has a cool tint, and on phones it is drawn see-through instead of as a white additive gloss. The gallery ring takes its focus from the photo the visitor chose, not the small turn while scrolling (which left the front photo at about 64% focus), drops the added sheen and keeps 60% of a side photo's color. The footer's brand, headings and landmark use a new white `--footer-strong`.
- **Files:** `src/components/three/engine/studio.ts` and `renderer.ts`, `src/components/three/scenes/showcase.ts`, `gallery-ring.ts` and `models.ts`, `src/app/globals.css`, `src/components/layout/site-footer.tsx`, `tests/unit/daylight-glass.test.ts`, `tests/unit/three-phone-tier.test.ts`, `docs/test-cases.md`, `docs/decisions.md`, `docs/system-architecture.md`, `docs/evidence/phase-4/washed-out-colors/`.
- **Testing:** Vitest 417/417 in 47 files (new TC-P4-223 – TC-P4-227; TC-P4-124 and TC-P4-199 updated). Playwright `chromium-3d` 21/21 against a local production build, including TC-P4-205 (every 3D studio still ends in the page cream). The `chromium` project runs in CI. Before and after screenshots are in `docs/evidence/phase-4/washed-out-colors/`.
- **Branch / PR:** `fix/washed-out-colors`, PR #70.
- **Known limitations:** The screenshots were taken with SwiftShader (software WebGL), as in earlier 3D PRs. The new tone mapping applies to every scene, so the visit scene, which already looked right, shifts slightly too.
- **Next action:** The iOS 27 restyle of the buttons, text and containers as its own PR.

## 2026-10-30 — iOS 27 look and a day/night toggle

- **Phase:** 4 (follow-up to Daylight Glass, ADR-022)
- **Task:** Restyle every class, button, text and container after Apple's iOS 27 (Liquid Glass), with the Apple iOS 27 UI Kit as the reference, and add a day/night toggle.
- **Summary:** I added shared iOS building blocks to `globals.css` (`ios-card`, `ios-well`, `ios-list`, `ios-sheet`, `ios-glass-bar`, `ios-caption`, `ios-label`, `ios-field`, `ios-icon-button`, `ios-chip`, `ios-stepper`, `ios-switch`) and moved every page and component onto them: SF Pro on Apple devices and Inter elsewhere, sentence case, capsule buttons, grouped cards, opaque sheets for the order dialog and the cart drawer, a segmented showcase switcher and one stepper for quantity (ADR-023). The night theme is "the shop after dark": espresso walls, cream text, warm dark glass and a sage green, set as night values of the same tokens (ADR-024). A moon or sun button in the desktop header and a "Night mode" switch in the phone menu switch themes (FR-092). A first visit follows the device's setting, and a small script in the page head applies the saved choice before the first paint. The 3D studio walls follow the theme live, with a softer glow and lighter product names at night. The night button green is deeper (`#25764B`) so white text keeps 4.5:1 under the button's sheen.
- **Files:** `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/theme/theme.ts`, `src/components/theme/theme-toggle.tsx`, `src/components/ui/icons.tsx`, the page and component files under `src/app/` and `src/components/` (header, phone menu, account, cart, checkout, menu, order status, gallery, about, contact, error, loading), `src/components/three/engine/studio.ts` and `runtime.ts`, the scenes `showcase.ts`, `ambient.ts`, `gallery-ring.ts`, `menu-hero.ts` and `state.ts`, `tests/unit/night-theme.test.ts`, `tests/unit/theme-toggle.test.tsx`, `tests/e2e/theme.spec.ts`, `tests/unit/site-header.test.tsx`, `scripts/validate_phase0_docs.py`, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/test-cases.md` and the traceability, font and privacy notes.
- **Testing:** Vitest 428/428 in 49 files (new TC-P4-228 – TC-P4-237). Playwright `chromium` (22 passed, 2 skipped) (new TC-P4-238) and `chromium-3d` 21/21 against a local production build. The docs validator passes. Before and after screenshots are in `docs/evidence/phase-4/ios27-restyle/`.
- **Branch / PR:** `feat/ios27-restyle`, PR #71.
- **Known limitations:** The server always renders day; a night visitor gets the night theme from the head script before the first paint, so there is no flash, but with JavaScript off the site stays in day. Screenshots were taken with reduced motion in headless Chromium.
- **Next action:** Apply the live website content migration once approved, then Stage 3 in the POS (FR-093).

## 2026-10-31 — Page transition title keeps its descenders

- **Phase:** Phase 4.
- **Task:** Fix the page transition title cutting off the bottom of the letter "y".
- **Summary:** The title card's clip ended right under the title's line box, so letters that drop below the line, like the "y" in "Gallery", lost their tails. The clip now has room under the title (0.22 em at the title's size), a matching negative margin keeps the card's spacing the same, and the title starts lower so it stays hidden before it rises.
- **Files:** `src/app/globals.css`, `src/components/motion/route-curtain.tsx`, `tests/e2e/three.spec.ts`, `docs/test-cases.md`.
- **Testing:** Playwright `chromium-3d` TC-P4-022 with the new TC-P4-239 check passes against a local production build. Before and after screenshots are in `docs/evidence/phase-4/curtain-descender/`.
- **Branch / PR:** `fix/curtain-descender`, PR #72.
- **Known limitations:** None.
- **Next action:** Stage 3 in the POS (FR-093).

## 2026-10-31 — FR-093 POS product editor requirement and live site_content migration

- **Phase:** Phase 4 / Phase 9 (Stage 3 preparation).
- **Task:** Record FR-093 for the POS product editor, create the Stage 3 POS Trello card, and apply `20261030120000_site_content.sql` to the live database.
- **Summary:** Added FR-093 to the functional requirements (adding and editing categories and products with an icon picker, sizes, flavors, prices and availability in the Android and web POS without the seeded menu overwriting owner changes) and updated the traceability tables and validator range (`FR-001`–`FR-093`). Verified `20261030120000_site_content.sql` and its rollback file, ran a forced-rollback dry run on the live database, applied the migration and recorded `20261030120000` in `supabase_migrations.schema_migrations`, and confirmed the publishable read returns all nine sections and the live website loads with the saved content.
- **Files:** `docs/functional-requirements.md`, `docs/srs.md`, `docs/execution-paths.md`, `docs/system-architecture.md`, `docs/database-design.md`, `docs/evidence/phase-0-verification.md`, `scripts/validate_phase0_docs.py`, `docs/development-log.md`.
- **Testing:** `python3 -I scripts/validate_phase0_docs.py` (PASS, 93 FR IDs) and `npm run format:check` (PASS).
- **Branch / PR:** `docs/pos-product-editor`, PR #73.
- **Known limitations:** The POS web Shop settings screen and the POS product editor are built next in the POS repository.
- **Next action:** Build the owner-only Shop settings screen in the POS web app to finish card `Vm8fmX7J`, then the rest of Stage 3 in order.

## 2026-10-31 — POS web Shop settings screen (POS PR #3, card Vm8fmX7J)

- **Phase:** Phase 4 / Phase 9 (Stage 3, owner side in the POS).
- **Task:** Build the owner-only Shop settings screen in the POS web dashboard (`Brew-ni-Cat-POS`) so the owner can edit all nine `public.site_content` sections and the takeout box fee without touching code or the Supabase dashboard, completing Trello card `Vm8fmX7J`.
- **Summary:** Added `web/src/lib/site-content.ts` and `web/src/components/shop-settings-tab.tsx` to `Brew-ni-Cat-POS` and wired a new **Shop Settings** navigation tab into `web/src/app/page.tsx` (desktop sidebar and mobile bottom bar). The screen loads all nine `public.site_content` sections (`hours`, `notice`, `contact`, `address`, `payments`, `social`, `riders`, `about`, `gallery`) plus the `Take-out Box` item from `public.items`, organises them into five segmented editor groups (*Hours & Notice*, *Contact, Address & Fees*, *Social & Riders*, *About & Home Copy*, and *Gallery Photos*), validates every section in the browser with the same rules as `private.is_valid_site_content()` before saving, and writes updates through the signed-in staff session so `private.site_content_audit` records the actor and old/new JSON. Updated FR-085 and FR-086 to `Implemented (PR #69, POS PR #3)` and recorded test cases TC-P4-240 to TC-P4-242.
- **Files:** In `Brew-ni-Cat-POS`: `web/src/lib/site-content.ts`, `web/src/components/shop-settings-tab.tsx`, `web/src/app/page.tsx`, `web/tests/site-content.test.mjs`, `web/package.json`, `README.md`, `docs/screenshots/shop-settings/before-pos-menu.png` and `after-pos-shop-settings.png`. In `Brew-ni-Cat-Connect`: `docs/functional-requirements.md`, `docs/decisions.md`, `docs/system-architecture.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** In `Brew-ni-Cat-POS/web`: `npm test` (3/3 passed, TC-P4-240 to TC-P4-242), `npm run lint` (0 warnings), `npm run build` (PASS). In `Brew-ni-Cat-Connect`: `python3 -I scripts/validate_phase0_docs.py` (PASS) and `npm run format:check` (PASS).
- **Branch / PR:** `Brew-ni-Cat-POS` `feat/shop-settings` (POS PR #3) and `Brew-ni-Cat-Connect` `docs/pos-shop-settings-evidence` (Connect PR #74).
- **Known limitations:** Gallery photo paths must reference files shipped under `/images/` on the website. Menu price changes in `public.items` are not written to `private.site_content_audit`.
- **Next action:** Add the `icon` and `image_url` columns migration on `public.items` (with rollback and PGlite tests), then build the Android POS product and category editor behind the owner PIN.

## 2026-10-31 — Product icon and image_url columns on public.items (FR-093)

- **Phase:** Phase 9 (Stage 3, POS product editor database schema).
- **Task:** Add `icon` and `image_url` columns to `public.items` with check constraints and a rollback script so the Android and web POS product editors can save a product icon choice and optional photo path/URL.
- **Summary:** Added `supabase/migrations/20261031120000_item_icon_and_image.sql` and `supabase/rollbacks/20261031120000_item_icon_and_image.sql`. `public.items.icon` accepts `null` or a lowercase identifier (`^[a-z0-9_]{1,40}$`), and `public.items.image_url` accepts `null`, a `/images/...` path, or an `https://` URL up to 500 characters. Added PGlite tests in `tests/database/item-icon-and-image.test.ts` (`TC-P4-243` to `TC-P4-247`) and updated `docs/database-design.md` §11, `docs/functional-requirements.md` (`FR-093`), and `docs/test-cases.md` §27.
- **Files:** `supabase/migrations/20261031120000_item_icon_and_image.sql`, `supabase/rollbacks/20261031120000_item_icon_and_image.sql`, `tests/database/item-icon-and-image.test.ts`, `docs/database-design.md`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** Vitest 444/444 in 50 files (`npm test`), `python3 -I scripts/validate_phase0_docs.py` (PASS), `npm run format:check` (PASS), `npm run lint` (PASS), `npm run typecheck` (PASS).
- **Branch / PR:** `feat/pos-item-icon-columns`, PR #75.
- **Known limitations:** The migration is not applied to the live database until I approve it.
- **Next action:** Build the Android POS product and category editor behind the owner PIN with the icon picker and safe menu seeding, then the web POS product editor icon picker, then the Android Supabase config cleanup.

## 2026-10-31 — Stage 3 POS product and category editor, 30-icon picker, and Android BuildConfig cleanup (POS PRs #4, #5, #6)

- **Phase:** Phase 9 (Stage 3, POS product editor across Android and Web).
- **Task:** Complete the remaining items on Stage 3 Trello card `uLku8ado`: build the PIN-protected Android POS product and category editor with a 30-icon picker and safe initial seeding, add the matching 30-icon picker to the Web POS Menu Catalog Editor, and move all hardcoded Supabase URL and publishable key strings out of Android Kotlin source into Gradle `BuildConfig`.
- **Summary:**
  1. **Android POS product and category editor (`Brew-ni-Cat-POS` PR #4):** Added `MenuEditorScreen.kt` and `MenuEditorViewModel.kt` behind the owner PIN (`PinAccessTarget.MENU_EDITOR`). The editor lets the owner create, edit, and delete categories and products, choose from a 30-icon picker (`FluentIcons.productIconOptions`), configure variants (`basePrice`, `priceByFlavor`, `description`) and flavors, and toggle `isAvailable`. Upgraded Room from v19 to v20 (`MIGRATION_19_20` adding `items.isAvailable`, `items.icon`, and `app_config.catalogVersion`). Replaced destructive re-seeding in `MenuContentUpdater` with a `catalogVersion` check that only seeds the default catalog when `items` is empty, so owner edits and deletions are never overwritten or restored on app restart. Extended `SyncWorker` for two-way `is_available` and `icon` sync (with automatic retry without `icon` if the remote migration is not yet applied) and remote catalog deletion.
  2. **Web POS 30-icon product icon picker (`Brew-ni-Cat-POS` PR #5):** Added `web/src/lib/product-icons.ts` and `web/src/components/product-icon.tsx` and updated `web/src/app/page.tsx` so the Web POS Menu Catalog Editor offers the same 30 lowercase icon keys as Android POS and `public.items.icon`, displays each product's chosen icon on catalog cards, and retries without `icon` if the column is not yet applied on the remote database.
  3. **Android Supabase `BuildConfig` cleanup (`Brew-ni-Cat-POS` PR #6):** Updated `app/build.gradle.kts` to inject `BuildConfig.SUPABASE_URL` and `BuildConfig.SUPABASE_PUBLISHABLE_KEY` from gitignored `local.properties` or environment variables, and replaced all hardcoded Supabase URL and publishable key literals in `DatabaseSeeder.kt`, `AppConfigRepositoryImpl.kt`, and `AppUpdateManager.kt` (`0` matches in `app/src`). Updated FR-082 and FR-093 to `Implemented` and recorded test cases `TC-P4-248` to `TC-P4-251`.
- **Files:** In `Brew-ni-Cat-POS`: `app/build.gradle.kts`, `app/src/main/java/com/example/cattasticpos/data/local/*`, `data/repository/*`, `data/remote/AppUpdateManager.kt`, `domain/model/MenuModels.kt`, `domain/repository/MenuRepository.kt`, `sync/SyncWorker.kt`, `ui/components/FluentIcons.kt`, `ui/components/ParallaxNavigation.kt`, `ui/dashboard/*`, `ui/history/HistoryScreen.kt`, `ui/inventory/InventoryScreen.kt`, `ui/menu/MenuEditorScreen.kt`, `ui/menu/MenuEditorViewModel.kt`, `ui/pin/PinScreen.kt`, `MainActivity.kt`, `app/src/test/java/com/example/cattasticpos/MenuCatalogEditorTest.kt`, `web/src/lib/product-icons.ts`, `web/src/components/product-icon.tsx`, `web/src/app/page.tsx`, `web/tests/product-icons.test.mjs`, `docs/screenshots/web-product-icon-picker/`, `README.md`. In `Brew-ni-Cat-Connect`: `docs/functional-requirements.md`, `docs/system-architecture.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** In `Brew-ni-Cat-POS`: `bash gradlew testDebugUnitTest` (PASS, `TC-P4-248` to `TC-P4-250`) and in `web/`: `npm test` (7/7 passed, `TC-P4-240` to `TC-P4-242` and `TC-P4-251`), `npm run lint` (0 warnings), `npm run build` (PASS). In `Brew-ni-Cat-Connect`: `python3 -I scripts/validate_phase0_docs.py` (PASS) and `npm run format:check` (PASS).
- **Branch / PR:** `Brew-ni-Cat-POS` `feat/android-product-editor` (POS PR #4), `feat/web-product-icon-picker` (POS PR #5), `chore/android-supabase-buildconfig` (POS PR #6), and `Brew-ni-Cat-Connect` `docs/stage3-pos-product-editor-evidence` (Connect PR #76).
- **Known limitations:** `20261031120000_item_icon_and_image.sql` remains unapplied on the live database until I approve it; both POS apps automatically fall back if the remote `icon` column is absent.
- **Next action:** Wait for my approval before applying `20261031120000_item_icon_and_image.sql` to live Supabase or publishing a new Android POS APK release.

## 2026-11-01 — Live migrations applied and Android POS build 10136 released (FR-027, FR-093)

- **Phase:** Phase 9 (Stage 3 release).
- **Task:** With my approval, apply the two pending migrations to the live database and send the new Android POS build to the shop tablet.
- **Summary:** Applied `20261028153552_online_order_status.sql` and `20261031120000_item_icon_and_image.sql` to the live database; both are recorded in `supabase_migrations.schema_migrations`. Released Android POS build 10136 (version 1.1.0) with the product and category editor (`Brew-ni-Cat-POS` PR #7), uploaded the signed APK to the 1.1.0 GitHub release, and added the matching `public.app_release` row so the tablet shows an optional update prompt. Updated the POS README badge (`Brew-ni-Cat-POS` PR #8).
- **Files:** `docs/database-design.md`, `docs/development-log.md`. In `Brew-ni-Cat-POS`: `app/build.gradle.kts`, `README.md`.
- **Testing:** The live `items` table has the `icon` and `image_url` columns, `public.set_online_order_status` exists, and the public menu read returns 200. The update feed returns build 10136 to the publishable key, the same request the tablet makes. `gradlew :app:testDebugUnitTest :app:assembleRelease` passes. The Room 19 → 20 upgrade only adds columns with defaults and has no destructive fallback, so unsynced tablet sales are kept.
- **Branch / PR:** `docs/live-migrations-applied`; `Brew-ni-Cat-POS` PRs #7 and #8.
- **Known limitations:** The earlier entries' "not applied" notes are kept as history; this entry supersedes them. The update hasn't been installed on the tablet yet.
- **Next action:** Stage 4 mini-games once the owner answers the remaining questions.

## 2026-11-01 — Mixed flavors on the POS and website (FR-027, FR-082, FR-093)

- **Phase:** Phase 9 (Stage 3 follow-up).
- **Task:** Let customers and staff mix 2 flavors on one item, like 2-flavor fries, on every product with flavors.
- **Summary:** The Android POS product sheet has a "Mix 2 flavors" option (POS PR #11, build 10138). The website's Add to order dialog has the same option, and the database order pricing accepts mixes through `20261101120000_mixed_flavors.sql`, which replaces `private.find_variant` and `private.resolve_unit_price` with the same signatures. A mix is stored in the existing flavor field as `"A / B"` and costs the size price; when a size prices flavors differently, the dearest flavor in the mix applies so a mix never costs less than one of its flavors (ADR-025).
- **Files:** `src/lib/ordering/cart-pricing.ts`, `src/components/menu/menu-item-order-dialog.tsx`, `supabase/migrations/20261101120000_mixed_flavors.sql`, `supabase/rollbacks/20261101120000_mixed_flavors.sql`, `tests/unit/mixed-flavors.test.ts`, `tests/database/mixed-flavors.test.ts`, `docs/*`. In `Brew-ni-Cat-POS`: `CartLineSelection.kt`, `MenuModels.kt`, `RecipeDeductionResolver.kt`, `DashboardScreen.kt`, `MixedFlavorTest.kt`.
- **Testing:** TC-P4-252 to TC-P4-256 pass; the full Vitest suite, type check, lint, Prettier and the docs validator pass.
- **Branch / PR:** `feat/mix-flavors-online`; `Brew-ni-Cat-POS` PR #11.
- **Known limitations:** Each flavor in a mix deducts a full recipe portion from stock. The migration is applied to the live database with my approval after merge.
- **Next action:** After screenshots of the POS mix option once build 10138 is on the tablet.

## 2026-11-01 — Noodle add-ons online and fries-only mixing (FR-027, FR-082)

- **Phase:** Phase 9 (Stage 3 follow-up).
- **Task:** Offer the noodle add-ons (Egg ₱15 in three styles, 3pcs Seaweed ₱25, Hotdog ₱20, Fries ₱30) on website orders, and limit flavor mixing to fries, so takoyaki, drinks and Sedaap don't mix.
- **Summary:** `20261101130000_menu_add_ons.sql` adds `public.menu_add_ons` (paid extras per category, readable by everyone, editable by staff) seeded with the Buldak & Sedaap add-ons the POS already sells, and replaces `private.price_cart` to charge for add-ons and allow mixing on fries only. The website loads add-ons with the menu and shows them as chips in the Add to order dialog. A line stores add-ons the way the POS does (`2 Paws (Medium) + Egg (Boiled), Hotdog`, or `+ Egg (Boiled)` with no flavor), so the tablet prints and prices it the same. The Android POS shows the mix option on fries only (POS PR #12, build 10139).
- **Files:** `src/types/menu.ts`, `src/lib/menu/fetch-public-menu.ts`, `src/lib/menu/map-menu-catalog.ts`, `src/lib/ordering/cart-pricing.ts`, `src/lib/ordering/cart-reducer.ts`, `src/components/menu/menu-item-order-dialog.tsx`, `supabase/migrations/20261101130000_menu_add_ons.sql`, `supabase/rollbacks/20261101130000_menu_add_ons.sql`, tests, `docs/*`.
- **Testing:** TC-P4-257 to TC-P4-259 pass; the full Vitest suite, type check, lint, Prettier and the docs validator pass.
- **Branch / PR:** `feat/noodle-add-ons`; `Brew-ni-Cat-POS` PR #12.
- **Known limitations:** The POS still keeps its own add-on list; both use the same labels and prices. Add-ons are edited in the database for now, not in the POS menu editor.
- **Next action:** Apply the migration live after merge and release POS build 10139.

## 2026-11-02 — Night gallery haze and a shorter phone showcase (FR-092)

- **Phase:** Phase 9 (website polish).
- **Task:** At night the gallery ring's side photos did not haze into the wall, and the home showcase took too long to scroll through on a phone.
- **Summary:** The ring mixes each side photo toward the page's wall in linear light. By day the cream wall makes that a clear haze, but at night a 60% keep of the dark wall still looks like about 80% of the photo, so the photos barely receded. The dark theme now keeps 20% of color and 45% of saturation (day stays 60% and 60%), read from a shader uniform that the theme toggle updates in place. On phones (up to 760px) the home showcase is 300vh tall instead of 520vh, which is 338px of scroll per item instead of 709px on a 390 by 844 phone (measured in the browser). Wider screens are unchanged.
- **Files:** `src/components/three/scenes/gallery-ring.ts`, `src/app/globals.css`, `tests/unit/daylight-glass.test.ts`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** TC-P4-260 passes. Before and after renders of `/gallery` at night are in `docs/evidence/phase-4/night-gallery-haze/`, and the side photos recede into the wall in the after render. The full Vitest suite, type check, lint, Prettier and the docs validator pass.
- **Branch / PR:** `fix/night-gallery-haze-and-mobile-showcase`.
- **Known limitations:** The phone showcase length was judged on the numbers and a desktop render, not yet on a real phone.
- **Next action:** Check the showcase scroll on the owner's phone.
## 2026-11-02 — POS Online Orders screen (FR-027, FR-028, FR-076, FR-077, FR-080)

- **Phase:** Phase 6 (POS Online orders screen and status rules).
- **Task:** Give the shop tablet a screen to see online orders as they come in and move them through their statuses.
- **Summary:** The Android POS has an Online Orders screen behind a bell on the dashboard, with a count badge and a chime for each new order. Orders are read from `online_orders` and refreshed by Realtime, a 30 second read and a read after each reconnect. Each card offers Accept or Reject (with a reason the customer sees), Start preparing, Mark ready, Complete, and Cancel after accepting, matching the database's allowed steps. A change with no answer stays on the card with Retry and reuses its correlation id. Completing takes the order's ingredients off the tablet's stock once per order reference.
- **Files:** In `Brew-ni-Cat-POS`: `ui/orders/` (screen, view model, coordinator), `domain/model/OnlineOrder.kt`, `data/remote/OnlineOrderJson.kt`, `data/repository/OnlineOrdersRepositoryImpl.kt`, `domain/usecase/DeductOnlineOrderStockUseCase.kt`, `service/SupabaseRealtimeManager.kt`, `ui/MainActivity.kt`, `ui/dashboard/DashboardScreen.kt`, `res/raw/pos_new_order.wav`, `OnlineOrdersTest.kt`, `README.md`. In Connect: `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/system-architecture.md`, `docs/development-log.md`.
- **Testing:** TC-P6-191 to TC-P6-199 pass; the full Android unit suite passes (83 tests).
- **Branch / PR:** `docs/online-orders-screen`; `Brew-ni-Cat-POS` PR #13.
- **Known limitations:** Not yet run on the tablet or an emulator, so the layout and the chime volume are unverified, and no real order has been completed against the live database. The web POS dashboard has no Online orders screen. Released Android POS build 10140 (version 1.1.0) to GitHub releases with the matching public.app_release row. Place order stays off on the live site until the rate limit on `POST /api/orders` is in and the screen has been tried with a real order.
- **Next action:** Try the whole path on the tablet (place an order on the site, accept it, complete it, check the sale and the stock), then add the rate limit on `POST /api/orders`.

## 2026-11-02 — Rate limit on Place order (FR-024)

- **Phase:** Phase 6 (POS Online orders screen and status rules).
- **Task:** Add the rate limit on `POST /api/orders` that has to be in before Place order is turned on for the public.
- **Summary:** Each client address may try up to five orders in ten minutes. A sixth attempt gets a 429 with `retry-after`, `no-store` and a fixed message, and the database is never called. The address is the first `x-forwarded-for` entry. Counts live in the server's memory, so each Vercel instance counts on its own.
- **Files:** `src/lib/orders/rate-limit.ts`, `src/app/api/orders/route.ts`, `tests/unit/order-rate-limit.test.ts`, `tests/unit/orders-route.test.ts`, `docs/security-and-privacy.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** TC-P4-261 passes; the full suite passes (464 tests), with type check, lint and format checks.
- **Branch / PR:** `feat/order-rate-limit`.
- **Known limitations:** Per instance, not a shared quota. Customers behind one shop or school network share an address and so share the five attempts.
- **Next action:** Try a real order on the tablet, then turn on `NEXT_PUBLIC_ONLINE_ORDERING` in Vercel.

## 2026-11-02 — Flavor is required on website orders (FR-013)

- **Phase:** Phase 4 (menu and ordering).
- **Task:** Stop website orders from skipping the flavor on items that have flavors.
- **Summary:** The order dialog showed "Optional" and a "No flavor / Standard" chip whenever a size had its own price. The chip is gone, the heading always says Required, and Add to Order asks for a flavor until one is picked. The POS already asks for a flavor before adding.
- **Files:** `src/components/menu/menu-item-order-dialog.tsx`, `tests/unit/menu-order-dialog.test.tsx`, `tests/unit/menu-stage-card.test.tsx`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** TC-P4-262 passes; the full suite passes.
- **Branch / PR:** `fix/flavor-required`.
- **Known limitations:** The database still prices a line with no flavor when the size has a price, so a request made outside the website could skip it.
- **Next action:** None.

## 2026-11-02 — Place order is on for the live site (FR-021, FR-024)

- **Phase:** Phase 6 (POS Online orders screen and status rules).
- **Task:** Turn on Place order once the POS screen, the order page and the rate limit are on `main`.
- **Summary:** Set `NEXT_PUBLIC_ONLINE_ORDERING=enabled` for Production in Vercel and redeployed with PR #84. The live `POST /api/orders` now answers a bad request with 400 instead of 503. The docs that said Place order is off are marked superseded.
- **Files:** `README.md`, `docs/security-and-privacy.md`, `docs/database-design.md`, `docs/decisions.md`, `docs/development-log.md`.
- **Testing:** Live API check (400 `invalid-request` for an empty body). A real order from the site to the tablet is next, with screenshots.
- **Branch / PR:** `docs/place-order-live`.
- **Known limitations:** No real order has been placed and completed on the tablet yet.
- **Next action:** Place one test order on the live site, accept and complete it on the POS, and add the screenshots as evidence.

## 2026-11-03 — Order history and reorder (FR-039, FR-041)

- **Phase:** Phase 5 (customer account features).
- **Task:** Give authenticated customers a paginated order history page and a Reorder button that rechecks current prices and availability instead of adding items silently.
- **Summary:** `/account/orders` shows the signed-in customer's orders newest-first at 10 per page. It uses the authenticated Supabase client and also filters by `customer_id`, because RLS lets staff accounts read every order. Each order card shows reference, status badge, date, items, and subtotal. Clicking Reorder calls `reorderItems()`, which resolves each item against the live menu catalog: available items are added via `addItem` from `useCart()` at their current price; items whose prices have changed are added and listed under "Price updates" with the old and new prices; items that are no longer on the menu, unavailable, or can't be priced are left out and listed under "Unavailable items". While one reorder is running every Reorder button is disabled, and a menu-load failure gets its own reorder notice instead of replacing the page's history error. The same Reorder button and notices were added to the existing `/orders/[reference]` order detail page. "Order History" links were added to the desktop account dropdown (`account-nav.tsx`) and the mobile navigation (`mobile-navigation.tsx`). `fetchOrder` in `fetch-order.ts` was made backward compatible with an optional `trackingToken`: when omitted, the authenticated client is used so customers can load their own orders without a hash token.
- **Files created:** `src/lib/orders/order-history.ts`, `src/lib/orders/reorder.ts`, `src/app/account/orders/page.tsx`, `src/components/account/order-history-view.tsx`, `tests/unit/reorder.test.ts`, `tests/unit/order-history.test.tsx`, `tests/unit/order-history-service.test.ts`, `tests/e2e/order-history.spec.ts`, `docs/evidence/phase-5/screenshots/order-history-list.png`, `docs/evidence/phase-5/screenshots/order-history-empty.png`, `docs/evidence/phase-5/screenshots/order-history-reorder-notices.png`, `docs/evidence/phase-5/screenshots/order-page-reorder-button.png`.
- **Files modified:** `src/lib/orders/fetch-order.ts` (optional trackingToken), `src/components/layout/account-nav.tsx` (Order History link), `src/components/layout/mobile-navigation.tsx` (Order History link), `src/app/orders/[reference]/page.tsx` (Reorder button and notices), `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** `npx vitest run tests/unit` — 50 test files, 333 tests, all passed. New tests: TC-P5-001 to TC-P5-006 and TC-P5-024 (order history view), TC-P5-010 to TC-P5-013 (reorder logic), TC-P5-020 to TC-P5-023 (fetch service). `npx playwright test tests/e2e/order-history.spec.ts` — 4 passed (4): TC-P5-030 to TC-P5-033 cover the list and pagination, empty state, reorder notices, and the order page Reorder button with mocked sign-in and PostgREST responses. All pre-existing tests continue to pass (fetch-order ×4, order-confirmation-page ×4, site-header ×7).
- **Checks:** `npm run typecheck` — exit 0. `npm run lint` — exit 0. `npm run format:check` — exit 0. `npm run build` — succeeded; `/account/orders` appears as a static route.
- **Branch / PR:** `feat/p5-order-history`.
- **Known limitations:** The order history page relies on the authenticated Supabase client; guests are shown a sign-in prompt. Reorder price comparison uses the current live menu, so items deleted entirely from the menu (not just marked unavailable) are reported as unavailable. Pagination is server-side: each page of 10 orders is fetched on demand with `.range()`. The page number is not kept in the URL, so refreshing the page returns to page 1.
- **Next action:** QA on the live site after merge.

## 2026-11-03 — Undo an online order status change (FR-095)

- **Phase:** Phase 6 (POS Online orders screen and status rules).
- **Task:** Let staff take back a mistaken tap on the tablet, such as an accidental Complete.
- **Summary:** Added `public.undo_online_order_status()`. Staff can undo the last forward step within 5 minutes; undoing Complete voids the sale. The POS shows an Undo button on the card for 5 minutes, puts the stock back once, and marks its copy of the sale voided so the next sync doesn't restock again. Rejections, new orders and undos can't be undone.
- **Files:** `supabase/migrations/20261103120000_undo_online_order_status.sql`, `supabase/rollbacks/20261103120000_undo_online_order_status.sql`, `tests/database/online-order-undo.test.ts`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/database-design.md`, `docs/development-log.md`; POS undo PR.
- **Testing:** TC-P6-200 to TC-P6-207 pass; the full web and POS suites pass.
- **Branch / PR:** `feat/undo-online-order-status` (Connect and POS).
- **Known limitations:** The 5-minute window uses the database clock; a tablet whose clock is far off may show or hide Undo a little early or late, and the database decides.
- **Next action:** Apply the migration to the live database and release the POS build.

## 2026-11-03 — Split payment between cash and GCash (FR-096)

- **Phase:** Phase 6 (POS).
- **Task:** Let a customer pay one order partly in cash and partly by GCash, as the owner asked.
- **Summary:** The POS payment dialog has a Split tab. The cashier enters the GCash part; the cash part, cash tendered and change follow. The sale is saved once as `SPLIT` with both parts in its payment reference, the receipt shows both, and the day's cash and GCash totals count each part under its method. No database change: the cloud `payment_method` column has no fixed list and the website doesn't read it.
- **Files:** `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `scripts/validate_phase0_docs.py`; POS split payment PR.
- **Testing:** TC-P6-208 to TC-P6-210 pass; the full POS suite passes.
- **Branch / PR:** `feat/split-payment` (POS), `docs/split-payment` (Connect).
- **Known limitations:** A split is one cash part and one GCash part; three or more parts aren't supported.
- **Next action:** Release the POS build and add the daily cash balance (FR-097).

## 2026-11-04 — Three more local rider services (FR-085)

- **Phase:** Phase 4 (live website content).
- **Task:** Add GutomKa Express Kabacan, OZMO Delivery Kabacan 2.0 and Minute Delivery Kabacan to the rider list, with GutomKa Express first.
- **Summary:** Contact and the end of a rider delivery checkout now list six services: GutomKa Express Kabacan, Papa's Delivery, Momshie's Pamalengke and Delivery Kabacan, M&S Delivery Express Kabacan, OZMO Delivery Kabacan 2.0 and Minute Delivery Kabacan. The new logos are the services' public profile photos, resized to 256 × 256 px with metadata removed. `20261104120000_more_rider_partners.sql` adds the three to the saved shop content instead of replacing it, so the owner's own changes in the POS web app stay, and a service that is already listed isn't added twice. The website's copy in `fallback-shop.ts` has the same six.
- **Files:** `src/lib/site-content/fallback-shop.ts`, `public/images/riders/gutomka-express.jpg`, `public/images/riders/ozmo-delivery.jpg`, `public/images/riders/minute-delivery.jpg`, `supabase/migrations/20261104120000_more_rider_partners.sql`, `supabase/rollbacks/20261104120000_more_rider_partners.sql`, `tests/database/more-rider-partners.test.ts`, `tests/unit/rider-list.test.tsx`, `tests/e2e/ordering.spec.ts`, `tests/e2e/showcase.spec.ts`, `tests/e2e/phone.spec.ts`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/database-design.md`, `docs/execution-paths.md`, `docs/business-content-register.md`, `docs/security-and-privacy.md`, `docs/project-overview.md`, `docs/development-log.md`, `README.md`, and the screenshots `docs/evidence/phase-4/rider-services/contact-riders-1280.png` and `docs/evidence/phase-4/rider-services/contact-riders-390.png`.
- **Testing:** TC-P6-211 to TC-P6-213 pass. TC-P2-025, TC-P3-060 and TC-P4-029 now expect the six riders with GutomKa Express first, TC-P4-023 expects six rider links on a phone, and TC-P4-028 counts the website's list, so it now checks six; all pass. The first CI run failed TC-P4-023 because it still expected three links. After merging main (with PR #87): Vitest 487/487 in 60 files; the full Playwright `chromium` run on a production build with the CI settings, 27 passed and 1 skipped (TC-P4-173 captures screenshots only with `CAPTURE_EVIDENCE=1`); type check, ESLint, Prettier and the docs validator pass.
- **Branch / PR:** `feat/more-rider-partners`, PR #90.
- **Known limitations:** The saved list holds at most 8 services, so two more fit. Until the migration is applied, the live site keeps showing the three saved riders.
- **Next action:** After the deploy that ships the new logos, apply the migration to the live database and record it.

## 2026-11-04 — Live migrations applied for undo and rider services (FR-085, FR-095)

- **Phase:** Phase 4 (live website content) and Phase 6 (online order status).
- **Task:** Record two migrations that are now on the live database.
- **Summary:** `20261103120000_undo_online_order_status.sql` (PR #88) was applied on 2026-11-03. `20261104120000_more_rider_partners.sql` (PR #90) was applied on 2026-11-04, after the production deploy served the three new logos, so no rider card showed a missing image. It followed §8.7 of the database design: PGlite tests, a live try that was rolled back, then one all-or-nothing request with its record. Both are recorded in `supabase_migrations.schema_migrations`.
- **Files:** `docs/database-design.md` (§12 and §13 say when each was applied), `docs/development-log.md`.
- **Testing:** Read back from the live database: the `riders` row lists six services with GutomKa Express Kabacan first, `private.site_content_audit` has the change (3 to 6 riders, no account), `anon` can't run `public.undo_online_order_status` and `authenticated` can, and both versions are in `supabase_migrations.schema_migrations`. The live Contact page shows the six riders with their logos and Facebook pages.
- **Branch / PR:** `docs/live-migrations-undo-riders`, PR #91.
- **Known limitations:** The "Next action" notes in the 2026-11-03 undo entry and the 2026-11-04 rider entry are kept as history; this entry supersedes them for the two migrations.
- **Next action:** None for these two migrations.

## 2026-11-04 — Shop-only items off the website menu, and menu cards fit their content (FR-010, FR-011)

- **Phase:** Phase 4 (live website menu).
- **Task:** Fix the empty gap in the Nachos menu card, and take the Take-out Box and Cat Treats off the website menu only.
- **Summary:** The menu grid stretched every card to the tallest card in its row. At 1280 px, Nachos was drawn 1155 px tall, as tall as Takoyaki, with an 871 px gap above its button, and Fries had a 422 px gap; Sedaap Original, Bottled Water and Soda had the same problem. `.menu-grid` now aligns its cards to the top, so each card is as tall as its own content (Nachos 284 px, Fries 733 px, no gaps). `fetchPublicMenu` now returns `websiteMenu(...)`, which leaves out the Take-out Box and Cat Treats categories and items, matched however the name is spelled. The take-out box is the packaging fee that the cart and checkout already show as paid at the shop, and cat treats are bought at the shop to feed the café cats, so neither fits an online order. Both stay on the POS and in `public.items`. `loadMenuFacts` still reads the full menu, so the take-out box fee in the checkout and Contact text still comes from the POS item (FR-084, FR-086). The cart and reorder use the same menu read, so a saved cart line for either item is removed with the existing "no longer available" message, and a reorder marks it unavailable. The empty order history, cart drawer and cart page texts no longer mention cat treats.
- **Files:** `src/lib/menu/map-menu-catalog.ts`, `src/lib/menu/fetch-public-menu.ts`, `src/app/globals.css`, `src/components/account/order-history-view.tsx`, `src/components/cart/cart-drawer.tsx`, `src/components/cart/cart-page-view.tsx`, `tests/unit/website-menu.test.ts`, `tests/e2e/menu.spec.ts`, `tests/e2e/three.spec.ts`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `docs/evidence/phase-4/menu-cards/`.
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: Test Files 61 passed (61), Tests 489 passed (489). In the first full run, TC-P4-094 (`tests/unit/checkout-place-order.test.tsx`) went past the 5 s test limit while a screenshot capture ran at the same time; that file then passed 9/9 three times on its own, and the full re-run passed. `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0`, `npx prettier --check .` and `python3 scripts/validate_phase0_docs.py` pass. `npm run build`, then `CI=1 npx playwright test --project=chromium`: 28 passed, 1 skipped, including TC-P6-216. `chromium-3d` TC-P4-056 and TC-P4-144: 2 passed. Card heights at 1280 px on the live menu: before, Fries 1155 px with a 422 px gap and Nachos 1155 px with an 871 px gap; after, Fries 733 px and Nachos 284 px with no gap.
- **Branch / PR:** `fix/menu-card-height-shop-only-items`, PR #92.
- **Known limitations:** The database still takes an order line for either item if an order is sent to it directly instead of through the website. That is the same as before, and the server still prices the line from the saved price. The two items are matched by name, so if the owner renames them in the POS (for example to "Packaging Fee"), the website lists them again until the new name is added to `isShopOnlyName()`.
- **Next action:** None.

## 2026-11-04 — Implement live order tracking (FR-044 to FR-049)

- **Phase:** Phase 5 (Live Order Tracking & History, Week 2).
- **Task:** Implement live order tracking, status progression, Realtime subscription with fallback, server-side ownership validation, and customer-safe rejected order handling.
- **Summary:** Built `OrderStatusTracker` and the `useOrderStatus` hook to support live updates via Supabase Realtime broadcast channels on the order's topic (`order:*`). Integrated server-side customer ownership checks for authenticated tracking (FR-044) and URL-hash possession token validation for guest tracking (FR-045). Visualized 5 pipeline stages (`pending`, `accepted`, `preparing`, `ready`, `completed`) with formatted timestamps and history (FR-046). Added Realtime listeners on `status-changed` (FR-047) with unmount cleanup and auto-termination on final statuses (`isFinalOrderStatus`). Implemented 30s background polling and a manual Refresh button when Realtime is unavailable or disconnected (FR-048). Designed a customer-safe rejected order alert with shop rejection reason and actionable next steps linking back to the menu (FR-049).
- **Files:** `src/lib/orders/use-order-status.ts`, `src/lib/orders/use-order-updates.ts`, `src/lib/orders/fetch-order.ts`, `src/components/orders/order-status-tracker.tsx`, `src/app/orders/[reference]/page.tsx`, `tests/unit/use-order-status.test.ts`, `tests/unit/order-status-tracker.test.tsx`, `tests/unit/order-confirmation-page.test.tsx`, `tests/unit/fetch-order.test.ts`, `tests/e2e/order-tracking.spec.ts`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/execution-paths.md`, `docs/development-log.md`.
- **Testing:** 49 order unit tests passed (`npm run test`), 2 Playwright E2E tests passed (`npx playwright test tests/e2e/order-tracking.spec.ts`), ESLint passed with 0 warnings (`npm run lint`), TypeScript passed (`npm run typecheck`), Prettier passed (`npm run format:check`), and Next.js production build succeeded (`npm run build`). Full visual evidence captured in `docs/evidence/phase-5/order-tracking/`.
- **Branch / PR:** `feat/p5-order-tracking`.
- **Known limitations:** WebSocket Realtime channels require an active network; if Realtime drops, the 30-second polling fallback and manual Refresh button ensure current order status is always retrievable.
- **Next action:** Submit PR for review by Rodnee or Van.

## 2026-11-05 — Bottled Water off the website menu (FR-010, FR-011)

- **Phase:** Phase 4 (live website menu).
- **Task:** Take Bottled Water off the website menu only.
- **Summary:** `isShopOnlyName()` now also matches Bottled Water, however the name is spelled, so `websiteMenu()` leaves it out of the Menu, cart and reorder the same way as the Take-out Box and Cat Treats (PR #92). Cat-Tastic Drinks still has its other drinks, so its tab and section stay. Bottled Water stays on the POS and in `public.items`, and its 3D model stays in the code (TC-P4-040 still checks it). The 3D test spec now maps its mocked live menu through `websiteMenu()`, like the page does, so TC-P4-055 opens every drink the website lists and checks that Bottled Water has no card.
- **Files:** `src/lib/menu/map-menu-catalog.ts`, `tests/unit/website-menu.test.ts`, `tests/e2e/three.spec.ts`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/database-design.md`, `docs/system-architecture.md`, `docs/development-log.md`, `docs/evidence/phase-4/menu-cards/`.
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: Test Files 61 passed (61), Tests 490 passed (490), including TC-P6-217. `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0`, `npx prettier --check .` and `python3 scripts/validate_phase0_docs.py` pass. `npm run build`, then `CI=1 npx playwright test --project=chromium`: 28 passed, 1 skipped. `CI=1 npx playwright test tests/e2e/three.spec.ts --project=chromium-3d -g "TC-P4-05[56] "`: 2 passed (TC-P4-055 and TC-P4-056). Cat-Tastic Drinks at 1280 px on the live site lists five items with Bottled Water, and a production build of this branch reading the live menu lists four without it.
- **Branch / PR:** `feat/website-hide-bottled-water`, PR #95.
- **Known limitations:** The same as for the Take-out Box and Cat Treats: the database still takes an order line for Bottled Water if an order is sent to it directly instead of through the website, and the server prices it from the saved price. It is matched by name, so if the owner renames it in the POS, the website lists it again until the new name is added to `isShopOnlyName()`.
- **Next action:** None.

## 2026-11-05 — Evidence screenshots show the footer (FR-039, FR-041)

- **Phase:** Phase 5 (order history evidence).
- **Task:** Stop masking the footer's "Find us" column in evidence screenshots.
- **Summary:** `capture()` in `tests/e2e/order-history.spec.ts` no longer masks the footer's "Find us" column. I asked for that mask in the #87 review, but the column shows the shop's public phone number and email address, the same on every page, so the mask only left a pink box. The four order history screenshots (TC-P5-030 to TC-P5-033) were retaken without it; the masked versions are in PR #87.
- **Files:** `tests/e2e/order-history.spec.ts`, `docs/test-cases.md`, `docs/development-log.md`, `docs/evidence/phase-5/screenshots/` (four PNGs).
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: Test Files 61 passed (61), Tests 490 passed (490). `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0`, `npx prettier --check .` and `python3 scripts/validate_phase0_docs.py` pass. `npm run build`, then `CI=1 npx playwright test --project=chromium`: 28 passed, 1 skipped. `CAPTURE_EVIDENCE=1 CI=1 npx playwright test tests/e2e/order-history.spec.ts --project=chromium`: 4 passed, and the four screenshots show the footer with no mask.
- **Branch / PR:** `test/evidence-footer-unmasked`, PR #96.
- **Known limitations:** None.
- **Next action:** None.

## 2026-11-05 — Planned: daily cash count, ratings and reviews, cat characters (FR-097–FR-099)

- **Phase:** Planning (Phases 5, 6 and 9).
- **Task:** Record the owner's requests for ratings and reviews and for cat characters, and the daily cash count, as planned requirements.
- **Summary:** Added FR-097 (the cash counted at closing, over or short of the Z-Reading's expected drawer), FR-098 (customer ratings and reviews on the website) and FR-099 (cat characters made from the owner's photos, walking across the website). All three are Planned, and their open questions are in §12 of `docs/functional-requirements.md`. The docs validator now expects FR-001 to FR-099. Two Backlog cards on Trello cover FR-098 and FR-099. This plans two of the owner's 2026-10-30 requests that earlier entries listed as not planned yet.
- **Files:** `docs/functional-requirements.md`, `scripts/validate_phase0_docs.py`, `docs/development-log.md`.
- **Testing:** `python3 scripts/validate_phase0_docs.py`: `FR_IDS=99 (001-099)`, `NFR_IDS=40 (001-040)`, `ERRORS=0`, `PHASE0_DOC_VALIDATION=PASS`. `npx prettier --check .` passes. No application code or test changed, so the Vitest and Playwright runs are left to CI.
- **Branch / PR:** `docs/plan-reviews-cat-characters`, PR #97.
- **Known limitations:** Nothing is built yet. FR-098 waits on the owner's answers to its four questions, and FR-099 on the photos of the shop's cats.
- **Next action:** Start FR-098 once the owner answers, and FR-099 once the photos arrive.

## 2026-11-05 — Fries mixes of up to 3 flavors (FR-027, FR-082)

- **Phase:** Phase 4 (online ordering).
- **Task:** Let fries mix up to 3 flavors instead of 2 on the website, in the database and on the Android POS.
- **Summary:** The shop sells fries with 2 or 3 flavors. `MAX_MIXED_FLAVORS` is now 3, the order dialog's chip reads "Mix up to 3 flavors", and `20261105120000_three_flavor_mixes.sql` replaces `private.resolve_unit_price` so the database accepts a 3-flavor mix. A mix still costs the size price, or the dearest flavor in it when the size prices flavors differently, and mixing stays fries only. A 4-flavor mix is refused as `unknown-flavor`. POS PR #24 makes the same change on the tablet, whose price and stock code already handled a mix of any length. ADR-027 records the decision and supersedes ADR-025's 2-flavor limit. The migration goes on the live database before the website change merges, since it only widens what the database accepts.
- **Files:** `src/lib/ordering/cart-pricing.ts`, `src/components/menu/menu-item-order-dialog.tsx`, `supabase/migrations/20261105120000_three_flavor_mixes.sql`, `supabase/rollbacks/20261105120000_three_flavor_mixes.sql`, `tests/unit/mixed-flavors.test.ts`, `tests/unit/menu-order-dialog.test.tsx`, `tests/database/mixed-flavors.test.ts`, `tests/e2e/menu.spec.ts`, `docs/evidence/phase-4/three-flavor-mixes/fries-mix-dialog.png`, `docs/database-design.md`, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:** `npx vitest run`: 61 files, 494 tests passed. `npx playwright test --project=chromium` on a production build: 29 passed, 1 skipped. `python3 scripts/validate_phase0_docs.py` (`PHASE0_DOC_VALIDATION=PASS`), `npx tsc --noEmit`, `npx eslint .` and `npx prettier --check .` pass. POS: `sh gradlew :app:testDebugUnitTest :app:compileReleaseKotlin`, 90 tests, 0 failures (TC-P6-221).
- **Branch / PR:** `feat/three-flavor-mixes`, PR #98; POS PR #24.
- **Known limitations:** Until the tablet installs the POS update, its product sheet allows only 2 picks. It already prices 3-flavor website orders and deducts their stock correctly.
- **Next action:** Release POS build 10145 with this change.

## 2026-11-05 — Daily cash count not planned (FR-097); POS build 10145

- **Phase:** Planning (Phase 6) and release.
- **Task:** Record that the daily cash count is no longer needed, and record the POS build 10145 release.
- **Summary:** FR-097 (the cash counted at closing) was taken out of scope and is now Not planned. Its row, acceptance text and §12 questions stay for traceability, with the §12 questions marked superseded. No code was written for it, so nothing else changes. POS build 10145 (still 1.1.0) was released through the in-app update. It brings the 3-flavor fries mixes (POS PR #24) and removes the local copy of the November 2 test sale (POS PR #25). Its update note is in English, and update notes are written in English from now on (`docs/system-architecture.md` §19.4). A test online order placed earlier on 2026-11-05 was also deleted from the live database. It had no POS sale.
- **Files:** `docs/functional-requirements.md`, `docs/system-architecture.md`, `docs/development-log.md`.
- **Testing:** `python3 scripts/validate_phase0_docs.py`: `FR_IDS=99 (001-099)`, `NFR_IDS=40 (001-040)`, `ERRORS=0`, `PHASE0_DOC_VALIDATION=PASS`. `npx prettier --check .` passes. No application code or test changed. POS build 10145: `sh gradlew :app:testDebugUnitTest :app:compileReleaseKotlin`, 90 tests, 0 failures; the release APK is signed with the same key as build 10144.
- **Branch / PR:** `docs/drop-daily-cash-count`, PR #99; POS PR #24 and POS PR #25.
- **Known limitations:** The Z-Reading still shows only the expected cash drawer, not a counted amount. The test sale's copy is removed only on devices that install build 10145.
- **Next action:** None for FR-097. FR-098 and FR-099 are unchanged.

## 2026-11-05 — Customer profiles, checkout prefill, linked orders, and account page guard (FR-023, FR-033, FR-036, FR-038)

- **Phase:** Phase 4 (customer profiles, checkout prefill, order linkage, and route protection).
- **Task:** Implement Week 2 deliverables: customer profiles (`/account/profile`), checkout prefill, linked orders, and account page guard.
- **Summary:** Authenticated customers can view and update their profile fields (full name and Philippine phone number) at `/account/profile` using `public.customer_profiles`, strictly normalized to `+639XXXXXXXXX` format prior to upserting (FR-038). Updated profile form styling to standard `ios-field mt-2` and `ios-label block`. Added desktop and mobile navigation links to Profile. Checkout automatically prefills the customer's name and phone when signed in, and clears prefilled data when the customer signs out with checkout open (FR-033), while guest checkout remains untouched and completely operational without prefill (FR-023). When a signed-in customer places an order, their active session token is refreshed via `getSession()` and passed in the Authorization header to `POST /api/orders`, verified with Supabase Auth (`getUser(token)`), and executed via an authenticated client so Postgres `place_online_order()` records `customer_id = auth.uid()` on the order; expired or invalid tokens return HTTP 401 `session-expired` with customer-safe guidance, and auth service failure returns HTTP 502 (FR-023). Protected `/account/*` pages (`/account`, `/account/profile`, `/account/orders`) are guarded by `AccountGuard`, redirecting unauthenticated visitors to `/account/sign-in?returnTo=<path>`. `safeReturnTo()` prevents open redirects by verifying same-origin, rejecting `//evil.example`, `/\evil.example`, and `/\t/evil.example` bypasses, and restoring customers back upon login (FR-033, FR-036).
- **Files:** `src/lib/ordering/validation.ts`, `src/lib/account/profile.ts`, `src/components/account/profile-view.tsx`, `src/app/account/profile/page.tsx`, `src/app/account/page.tsx`, `src/app/account/layout.tsx`, `src/components/account/account-guard.tsx`, `src/components/account/sign-in-view.tsx`, `src/app/account/sign-in/page.tsx`, `src/components/layout/account-nav.tsx`, `src/components/layout/mobile-navigation.tsx`, `src/context/auth-context.tsx`, `src/lib/orders/order-client.ts`, `src/lib/orders/types.ts`, `src/lib/orders/place-order.ts`, `src/components/checkout/checkout-view.tsx`, `src/lib/supabase/public-client.ts`, `src/app/api/orders/route.ts`, `tests/unit/checkout-validation.test.ts`, `tests/unit/account-profile.test.tsx`, `tests/unit/checkout-prefill.test.tsx`, `tests/unit/orders-route.test.ts`, `tests/unit/order-client.test.ts`, `tests/unit/account-guard.test.tsx`, `tests/e2e/account-guard.spec.ts`, `docs/evidence/phase-4/screenshots/profile.png`, `docs/evidence/phase-4/screenshots/checkout-prefill.png`, `docs/functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `docs/security-and-privacy.md`.
- **Testing:** TC-P4-263 to TC-P4-277 all pass. Full test suite: `npx vitest run` — 64 test files passed (64), 508 passed (508); `CI=1 npx playwright test --project=chromium` — 29 passed, 3 skipped. `npm run typecheck`, `npm run lint`, and `npm run format:check` all passed with 0 errors. `npm run build` compiled and statically generated all pages including `/account/profile`. Visual evidence recorded in `docs/evidence/phase-4/screenshots/profile.png` and `docs/evidence/phase-4/screenshots/checkout-prefill.png`.
- **Branch / PR:** `feat/p4-account-profile`.
- **Known limitations:** Phone numbers are restricted to Philippine mobile formats (`+639XXXXXXXXX`); international formats are not accepted per database constraint.
- **Next action:** Peer review by Rodnee; merge PR into `main`.

## 2026-11-06 — Review fixes for live order tracking (FR-044 to FR-049)

- **Phase:** Phase 5 (Live Order Tracking & History, Week 2).
- **Task:** Finish the review fixes on PR #93 and retake its evidence before merge.
- **Summary:** In `docs/execution-paths.md` I restored the original section 6 diagram above its five rules and moved the detailed diagram under the 2026-11-04 update, so section 6 matches `main` up to that update. In `docs/test-cases.md` the customer profile cases from PR #94 stay section 31, as on `main`, and live order tracking is now section 32. I added TC-P5-063 (the Next Steps card is hidden once an order is final) and TC-P5-064 (the shop's status change shows without a reload) to the table. TC-P5-064 was first titled TC-P4-263, which PR #94 uses. `tests/e2e/order-tracking.spec.ts` now saves the five screenshots when `CAPTURE_EVIDENCE=1`. I retook them from a fresh build, so the rejected and completed screenshots no longer show the Next Steps card.
- **Files:** `docs/execution-paths.md`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `tests/e2e/order-tracking.spec.ts`, `tests/unit/order-confirmation-page.test.tsx`, `docs/evidence/phase-5/order-tracking/` (five PNGs).
- **Testing:** `python3 scripts/validate_phase0_docs.py`: PHASE0_DOC_VALIDATION=PASS. `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: Test Files 66 passed (66), Tests 538 passed (538). `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0` and `npx prettier --check .` pass. `npm run build`, then `CI=1 npx playwright test --project=chromium`: 32 passed, 3 skipped. `CAPTURE_EVIDENCE=1 npx playwright test tests/e2e/order-tracking.spec.ts --project=chromium`: 2 passed.
- **Branch / PR:** `feat/p5-order-tracking`, PR #93.
- **Known limitations:** The non-blocking suggestions from my 2026-11-05 review are still open: the unused `useOrderUpdates` adapter, `activeOrder`, a refresh dropped during a poll, stage times after an undo, the badge while connecting, and the fallback rejection reason.
- **Next action:** Renier handles those suggestions in a follow-up PR.

## 2026-11-06 — Phase 4 documentation closeout

- **Phase:** Phase 4 (Cloud backend and customer accounts).
- **Task:** The Phase 4 documentation closeout: requirement status, Phase 4 evidence, development log and README. It was Shan's checklist item; Shan could not work on it today, so I did it.
- **Summary:** I added `docs/evidence/phase-4-verification.md`, which lists the 37 Phase 4 pull requests from #38 to #98, plus this one, with their dates, test files, case IDs and results, and names the related POS pull requests. In `docs/functional-requirements.md` I moved the PR #95, PR #98 and PR #94 notes back into section 16 without changing them (the PR #93 merge had put them under section 17), added a closeout note to section 16, moved FR-013, FR-014 and FR-072 from Planned to In development with the pull requests behind them, and added the 2026-11-02 Place order switch to FR-021, FR-024 and FR-025, plus PR #83's rate limit to FR-024. In `README.md` the status line, a new Phase 4 row, two older rows and the evidence links are up to date.
- **Files:** `docs/evidence/phase-4-verification.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:** `python3 scripts/validate_phase0_docs.py`: PHASE0_DOC_VALIDATION=PASS. `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: Test Files 66 passed (66), Tests 538 passed (538). `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0` and `npx prettier --check .`: exit 0. `npm run build`: exit 0. `CI=1 npx playwright test --project=chromium`: 32 passed, 3 skipped.
- **Branch / PR:** `docs/p4-closeout`, PR #100.
- **Known limitations:** The integrated QA on `main` (Renier) and the final check of `main` are still open, so Phase 4 isn't closed yet. Pull requests whose descriptions give no test counts show only their CI result in the register.
- **Next action:** Renier records the integrated QA in `docs/test-cases.md`; then I run the final check of `main` and close the Phase 4 card.

## 2026-11-06 — Phase 4 final check and closeout

- **Phase:** Phase 4 (Cloud backend and customer accounts), closeout.
- **Task:** The last item on the Phase 4 card: the final check of `main`, with CI green and the full local checks passing.
- **Summary:** I ran the full local check on `main` at e2e15ae, after Renier's integrated QA merged in PR #101, and closed Phase 4 in the records. The Phase 4 evidence register has rows for PR #101 and this PR, and its two open items are marked done. The README and the Phase 4 closeout note in `docs/functional-requirements.md` now say Phase 4 is complete.
- **Files:** `docs/evidence/phase-4-verification.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:** Final check of `main` at e2e15ae:
  - `npm ci`, `npm run audit`, `npm run format:check`, the docs validator, `npx eslint . --max-warnings=0` and `npx tsc --noEmit -p .` passed. The audit found 0 vulnerabilities in production packages; the full audit lists 14 in dev-only packages (11 moderate, 3 high), under the critical gate.
  - Vitest 538/538 in 66 files. The build with the CI settings passed.
  - Playwright `chromium`: 32 passed, 3 skipped (TC-P4-173, TC-P4-272 and TC-P4-273 run only with `CAPTURE_EVIDENCE=1`). `chromium-3d`: 21 passed with the CI settings.
  - CI on `main` at e2e15ae passed, and its production deploy succeeded.
- **Branch / PR:** `docs/p4-final-check`, PR #102.
- **Known limitations:** The order-history browser tests (TC-P5-030 to TC-P5-033) need CI's Supabase settings when run locally, as section 33 of `docs/test-cases.md` explains.
- **Next action:** Phase 5 continues with the remaining items on its card.

## 2026-11-07 — Phase 6 integrated QA, closeout and final check

- **Phase:** Phase 6 (Existing POS integration), closeout.
- **Task:** The three open items on the Phase 6 card: the integrated QA on `main`, the docs closeout, and the final check, with CI green on Connect and the POS build passing. The card had the QA under Renier and the docs closeout under Shan; I did all three so Phase 6 could close.
- **Summary:** I ran the full local checks on Connect `main` at a3c4584 and POS `main` at ba11805 and recorded them in section 34 of `docs/test-cases.md`. A read-only query showed that all 11 migrations in `supabase/migrations` are on the live database. I added the Phase 6 evidence register and the Phase 6 note in section 18 of `docs/functional-requirements.md`, where FR-027, FR-028, FR-075, FR-076 and FR-080 are now Implemented, and marked Phase 6 complete in the README.
- **Files:** `docs/test-cases.md`, `docs/evidence/phase-6-verification.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:** Final check on Connect `main` at a3c4584 and POS `main` at ba11805:
  - `npm ci`, `npm run audit`, `npm run format:check`, the docs validator, `npx eslint . --max-warnings=0` and `npx tsc --noEmit -p .` passed. The audit found 0 vulnerabilities in production packages. The full audit lists 14 in dev-only packages (11 moderate, 3 high), under the critical gate.
  - Vitest 538/538 in 66 files. The build with the CI settings passed.
  - Playwright `chromium`: 32 passed, 3 skipped (TC-P4-173, TC-P4-272 and TC-P4-273 run only with `CAPTURE_EVIDENCE=1`). `chromium-3d` with the CI settings, run twice: 19 passed, 1 failed and 1 flaky, then 20 passed and 1 failed. TC-P4-021 failed both times because the placeholder Supabase host, `example.supabase.co`, doesn't resolve on this machine (`net::ERR_NAME_NOT_RESOLVED` in the console), and the test allows only 404 errors. It passed with the CI settings on 2026-11-06 (PR #102) and passed again with the real settings. TC-P4-026 passed on retry in the first run.
  - POS `sh gradlew :app:testDebugUnitTest :app:lintDebug :app:assembleRelease`: 90/90 unit tests passed, lint 0 errors and 102 warnings, and the release build passed, with no version change.
  - CI on `main` at a3c4584 passed, and its production deploy succeeded.
- **Branch / PR:** `docs/p6-closeout`, PR #104.
- **Known limitations:** FR-077's outage case isn't tested end to end, and the audit log covers only online order status changes and undos, so FR-077 and FR-079 carry over with FR-072. FR-073, FR-074, FR-078 and FR-081 stay Planned. The live tablet check wasn't repeated.
- **Next action:** Phase 5 continues with the remaining items on its card, and Phase 7 (Messenger) follows.

## 2026-11-07 — Customer favorites (FR-040)

- **Phase:** Phase 5 (customer account features, Week 2).
- **Task:** Review and finish Rizjie's favorites PR: the favorites helper, the heart on menu cards for signed-in customers, and `/account/favorites` with an empty state.
- **Summary:** Rizjie's helper, button and page had the main rules right: adding a saved item again counts as success, removing is limited to the signed-in customer, the heart is hidden when signed out and uses `aria-pressed`, and the page shows the current price, an Order button, the empty state and unavailable items. I finished it on his branch. Every heart was loading the favorites on its own, about one request per menu card, so I added a shared `FavoritesProvider` that loads them once, updates the heart right away and puts it back if saving fails. I moved the heart into the card footer beside Add to order, so signed-out visitors no longer get an empty row under each card, and I added Favorites to the account menu and the mobile navigation, the "From" price for items with several sizes, the browser tests and section 35 of `docs/test-cases.md`. FR-040 is now Implemented. Nothing in the 3D code or the database changed; the `favorites` table and its row-level security came with the Phase 4 customer tables.
- **Files:** `src/lib/account/favorites.ts`, `src/context/favorites-context.tsx`, `src/components/menu/favorite-button.tsx`, `src/components/menu/menu-item-card.tsx`, `src/app/account/favorites/page.tsx`, `src/components/account/favorites-view.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/layout/account-nav.tsx`, `src/components/layout/mobile-navigation.tsx`, `tests/unit/favorites-helper.test.ts`, `tests/unit/favorite-button.test.tsx`, `tests/unit/favorites-page.test.tsx`, `tests/unit/site-header.test.tsx`, `tests/e2e/favorites.spec.ts`, `docs/evidence/phase-5/favorites/`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/development-log.md`.
- **Testing:**
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: 559/559 in 69 files. The four favorites test files on their own: 28/28.
  - The docs validator, `npx tsc --noEmit -p .`, `npx eslint . --max-warnings=0`, `npx prettier --check .` and `npm run build` with the CI settings passed.
  - `CI=1 npx playwright test --project=chromium`: 36 passed and 3 skipped (the evidence-only cases TC-P4-173, TC-P4-272 and TC-P4-273). The screenshots came from `CAPTURE_EVIDENCE=1 CI=1 npx playwright test tests/e2e/favorites.spec.ts --project=chromium`, 4 passed.
- **Branch / PR:** `feat/p5-favorites`, PR #103.
- **Known limitations:** A failed save or remove puts the heart back without a message. If the favorites can't load on the menu, the hearts start empty; saving still works because adding is idempotent. A heart removed on the favorites page stays there until the next visit, so it can be saved again. Items the website doesn't list can't be saved from the menu, and ones saved earlier are left out of the page.
- **Next action:** Phase 5 continues with the remaining items on its card.

## 2026-11-09 — Installable web app and offline page (FR-068 web part)

- **Phase:** Phase 8 (Android application), web prerequisite.
- **Task:** Make the customer website installable on a phone and give it an offline page for temporary network loss, so Rodnee's Trusted Web Activity has a manifest, icons and a service worker to wrap. Shan owns this web part; Rodnee owns the Android app.
- **Summary:** Added `src/app/manifest.ts`, the `public/icons/` set generated from the Brew ni Cat logo, `public/sw.js`, the static `/offline` page, the production-only `ServiceWorkerRegistration`, and the footer `InstallAppButton`. The worker caches only `/offline` and the icons, answers navigations from the network and falls back to the cached offline page, and caches only content-named `/_next/static/` and `/icons/` assets. It never caches page HTML, API responses, Supabase responses, menu data or prices. The offline fallback needed one more step: a static Next.js page is a loading shell plus hidden content, so offline the hidden copy never appeared; the worker now moves that copy into `<main>` with an inline script and blocks external chunks with a CSP. Checkout code was not changed; TC-P8-019 proves the existing failed-order retry still reuses its idempotency key.
- **Files:** `src/app/manifest.ts`, `public/sw.js`, `public/icons/`, `src/app/offline/page.tsx`, `src/components/pwa/service-worker-registration.tsx`, `src/components/pwa/install-app-button.tsx`, `src/components/layout/site-footer.tsx`, `src/app/layout.tsx`, `next.config.ts`, `playwright.config.ts`, `tests/unit/manifest.test.ts`, `tests/unit/install-app-button.test.tsx`, `tests/unit/offline-page.test.tsx`, `tests/unit/service-worker-registration.test.tsx`, `tests/unit/site-footer.test.tsx`, `tests/e2e/pwa.spec.ts`, `docs/evidence/phase-8/installable-web-app/`, `docs/test-cases.md`, `docs/functional-requirements.md`, `docs/system-architecture.md`, `docs/development-log.md`.
- **Testing:**
  - `python scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, 0 errors in 32 Markdown files.
  - `npm run lint`, `npm run typecheck` and `npm run format:check` passed.
  - `npm run test`: 73 test files, 572 tests, all passed. One checkout test timed out once under load and passed in isolation and on the next full run.
  - `npm run build` with the CI placeholder Supabase settings passed; `/manifest.webmanifest` and `/offline` are static routes.
  - `npx playwright test --project=chromium` with `NEXT_PUBLIC_ONLINE_ORDERING=enabled`: 44 passed and 3 skipped (TC-P4-173, TC-P4-272 and TC-P4-273 run only with `CAPTURE_EVIDENCE=1`). All 8 PWA cases passed, including the real offline navigation (TC-P8-017) and the failed Place order retry (TC-P8-019).
  - `CAPTURE_EVIDENCE=1 npx playwright test tests/e2e/pwa.spec.ts --project=chromium`: 8 passed; the four screenshots are in `docs/evidence/phase-8/installable-web-app/`.
- **Branch / PR:** `feat/p8-installable-web-app`, PR #105.
- **Known limitations:** The manual install and offline checks on real desktop, Android and iOS browsers (MAN-P8-001 to MAN-P8-006) are Not run yet; they need a physical device and Rodnee's Android build. The offline fallback relies on Next.js's static streaming shell (`#S:0` and `#main-content`); TC-P8-017 fails if a future Next.js version changes that markup. The Android app itself is Rodnee's Phase 8 work.
- **Next action:** Rodnee builds the Android Trusted Web Activity on this manifest and service worker, then runs the manual install and offline checks on a phone.

## 2026-11-09 — Messenger assistant webhook (FR-058 to FR-063)

- **Phase:** Phase 7 (Messenger assistant).
- **Task:** Build the secured Messenger webhook for the shop's Facebook Page: a button-first assistant that answers the menu, prices, hours, location, how to order and order status, says it is automated, and leaves every other message unread for the staff. Rodnee owns this task (swapped with Van on 2026-11-07).
- **Summary:** Added the `/api/messenger` route. It answers Meta's subscription check, checks `X-Hub-Signature-256` on the raw body, answers 200 at once and replies after the response with `after()`. `src/lib/messenger/` reads the events, skipping echoes, receipts, old, future and repeated events and keeping per-customer limits; maps button taps, typed button names and order links to replies built from the saved website content, the public menu and the order page's lookup; and sends them with the Send API (Graph API v26.0). `profile.ts` builds the Get Started button, the greeting and the ☰ menu for the Messenger Profile API. Docs: test cases §40, system architecture §22, security and privacy §19, ADR-028, the FR and NFR statuses, the software and emerging-technology rows and the README.
- **Files:** `src/app/api/messenger/route.ts`; `src/lib/messenger/` (`deps.ts`, `events.ts`, `intents.ts`, `profile.ts`, `replies.ts`, `send.ts`, `signature.ts`); `tests/unit/messenger-events.test.ts`, `messenger-intents.test.ts`, `messenger-replies.test.ts`, `messenger-route.test.ts`, `messenger-send.test.ts`, `messenger-signature.test.ts` and `messenger-fixtures.ts`; `.env.example`; and the docs above.
- **Testing:**
  - `python3 scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, 0 errors in 229 Markdown files.
  - `npx eslint . --max-warnings=0`, `npx tsc --noEmit -p .` and `npx prettier --check .` passed.
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: 79 test files, 722 tests, all passed.
  - `npm run build` with the CI placeholder Supabase settings passed; `/api/messenger` is a dynamic route.
  - `CI=1 npx playwright test --project=chromium` with `NEXT_PUBLIC_ONLINE_ORDERING=enabled`: 44 passed and 3 skipped (TC-P4-173, TC-P4-272 and TC-P4-273 run only with `CAPTURE_EVIDENCE=1`). In the run before, TC-P8-016 failed once when the headless Chromium crashed (SIGSEGV) and passed on its retry; the webhook has no page, so no browser test touches it.
- **Branch / PR:** `feat/p7-messenger`, PR #106.
- **Known limitations:** The replies are in English only. An order's status needs its full order link; there is no phone-number check. The limits and the duplicate check are kept per server instance. The Meta app is in Development mode, so only people with a role on the app get replies until Meta App Review and the owner's approval. The live checks TC-P7-042 to TC-P7-049 are Not run yet.
- **Next action:** Set the three `MESSENGER_*` settings in Vercel, merge, connect the webhook in the Meta app, apply the Messenger Profile, then run TC-P7-042 to TC-P7-049 on the production site.

## 2026-11-09 — Privacy Policy page (FR-042, NFR-026)

- **Phase:** Phase 5 (customer account), needed by Phase 7.
- **Task:** Publish a privacy policy with data deletion steps. Meta sends no production webhooks to an app in Development mode, so the Messenger assistant got no events; publishing the Meta app with Standard Access needs a privacy policy URL and data deletion instructions.
- **Summary:** Added the `/privacy` page. It explains what the site and the Messenger assistant collect and why, what stays in the browser, the service providers, how long data is kept, the RA 10173 rights and how to ask for correction or deletion (`#delete-your-data`), with the contact details from the saved content. The footer links it on every page, and sign-up and checkout's details step say how the details are used, with the link. The policy's version date is in `src/config/privacy.ts`.
- **Files:** `src/app/privacy/page.tsx`, `src/config/privacy.ts`, `src/components/layout/site-footer.tsx`, `src/components/account/sign-up-view.tsx`, `src/components/checkout/checkout-view.tsx`, `tests/unit/privacy-page.test.tsx`, `tests/unit/site-footer.test.tsx`, `tests/unit/account-forms.test.tsx`, `tests/unit/checkout.test.tsx`, `tests/e2e/privacy.spec.ts`, `docs/evidence/phase-5/privacy-policy/`, `docs/security-and-privacy.md` (§19.6 note, §20), `docs/system-architecture.md` (§22.5 note, §23), `docs/functional-requirements.md`, `docs/non-functional-requirements.md`, `docs/decisions.md`, `docs/srs.md`, `docs/test-cases.md` (section 41).
- **Testing:**
  - `python3 scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, 0 errors in 229 Markdown files.
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: 80 test files, 728 tests, all passed.
  - `CAPTURE_EVIDENCE=1 npx playwright test tests/e2e/privacy.spec.ts --project=chromium`: 2 passed; the three screenshots are in `docs/evidence/phase-5/privacy-policy/`.
- **Branch / PR:** `feat/privacy-policy`, PR #107.
- **Known limitations:** The owner has not confirmed the wording, how long orders are kept or the deletion steps (MAN-P5-022). Deletion is a request to the shop; there is no self-service delete button or request form yet. The policy is in English only.
- **Next action:** After the merge, check `/privacy` on production (MAN-P5-020), save the two URLs in the Meta app and publish it (MAN-P5-021), then rerun the Messenger live checks TC-P7-044 to TC-P7-049.

## 2026-11-10 — Buttons inside Messenger replies and a clearer sign-up screen

- **Phase:** Phase 7 (Messenger) and Phase 4 (accounts).
- **Task:** I found the Messenger buttons showing only as quick replies under the latest reply, and asked for them inside the replies. I also found that signing up with an email that already has an account showed "Confirm your email", as if the account were new.
- **Summary:** `sendApiBody` now sends a reply of up to 640 characters as Meta's button message, with its first three choices as postback buttons and the rest as quick replies. Longer replies stay as text with quick replies. The sign-up screen still doesn't say whether an account exists (FR-031, FR-032), but its wording now covers both cases and links to the password reset.
- **Files:** `src/lib/messenger/send.ts`, `src/components/account/sign-up-view.tsx`, `tests/unit/messenger-send.test.ts`, `tests/unit/account-forms.test.tsx`, `docs/test-cases.md` (section 42).
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run`: 80 test files, 730 tests, all passed. `npx eslint . --max-warnings=0`, `npx tsc --noEmit -p .` and `npx prettier --check .` passed.
- **Branch / PR:** `feat/messenger-reply-buttons`, PR #109.
- **Known limitations:** Meta allows three buttons per message, so each reply shows three of its choices inside it. The email Supabase sends when an existing email signs up again comes from Supabase's email settings, not from this code.
- **Next action:** Check the buttons in Messenger after the deploy.

## 2026-11-10 — Ordering and order status inside Messenger (FR-100 to FR-110)

- **Phase:** Phase 7 (Messenger).
- **Task:** I asked for an ordering system of its own inside Messenger, with pictures and buttons, a button (not a pasted link) for the website, and a notification in the POS app. I then said it must be standalone, not dependent on the browser or the website, and that the order status must be handled in the chat, not with a website order number.
- **Summary:** "🛒 Order here" now takes a pickup order in the chat: the phone number (Messenger's phone-number button, or the typed words "order 09XXXXXXXXX"), a category with its menu board, item cards with photos, a size, flavors (up to three for fries), add-ons and a quantity, a payment preference and a pickup time, then a summary with the total, the saved hours and any shop notice, and Place order. The order so far travels in the buttons' payloads, so nothing is saved before Place order. Place order calls the website's `place_online_order` database function as a guest, so the order lands in the same queue the POS app already listens to, and a double tap returns the same order. "📦 Order status" lists the customer's last three Messenger orders, found by who is asking (a token made from their Messenger ID and the app secret) through the new `list_online_orders_by_token` function, with no order number or link to type. The Messenger ID is never stored. Website links are buttons, the five menu boards are shown with a note that their prices may be older, each Cat Association option's contents are spelled out, and the replies use emojis. Pasting a website order link still works. The privacy policy page and its date say what a Messenger order keeps. The docs validator now expects FR-001 to FR-110.
- **Files:** `src/lib/messenger/` (`order-flow.ts`, `order-ids.ts`, `order-state.ts`, `ordering.ts`, `deps.ts`, `events.ts`, `intents.ts`, `profile.ts`, `replies.ts`, `send.ts`), `src/config/menu-boards.ts`, `src/app/api/messenger/route.ts`, `src/app/privacy/page.tsx`, `src/config/privacy.ts`, `public/images/messenger/no-photo.jpg`, `supabase/migrations/20261110120000_messenger_order_status.sql` and its rollback, `scripts/validate_phase0_docs.py`, `tests/unit/messenger-*.test.ts`, `tests/unit/privacy-page.test.tsx`, `tests/database/messenger-order-status.test.ts`, and the docs (functional requirements FR-100 to FR-110, ADR-029, database design §15, system architecture §24, security and privacy §21, test cases section 44, software and APIs, SRS, execution paths, the business content register and the Phase 2 evidence note). Section 43 of the test cases is left free for the Phase 7 integrated QA.
- **Testing:**
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run` with the CI settings: 84 test files, 917 tests, all passed.
  - `npx tsc --noEmit` and ESLint on the changed folders reported nothing; `npx prettier --check docs` passed.
  - `python3 scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, FR_IDS=110, 0 errors.
  - `npm run build`, then `CI=1 npx playwright test --project=chromium`: 46 passed, 3 skipped, the same as on `main`.
- **Branch / PR:** `feat/messenger-ordering`, PR #113.
- **Known limitations:** The migration is NOT applied to the live database yet, so Order status says it can't check orders until it is; ordering is unaffected. Order status answers only when asked; the customer is not messaged when the status changes. Messenger orders share the website's order queue (no separate table) and show in the POS app as online orders whose note starts "Messenger order." Nothing checks that the phone number belongs to the customer. The per-person limits are kept per server instance. The live Messenger and POS checks (MAN-P7-001 to MAN-P7-005) are Not run yet. The Meta app has Standard Access, so only people with a role on the app get replies until Meta App Review. The owner has not confirmed the new privacy wording (MAN-P5-022), the closure-day behaviour or whether orders outside shop hours should be allowed.
- **Next action:** Get the team's OK to apply the migration (database design §8.7), then run MAN-P7-001 to MAN-P7-005 with the shop's staff told beforehand.

## 2026-11-10 — Messenger order choice fixes

- **Phase:** Phase 7 (Messenger).
- **Task:** I tried the order steps on a phone and found cut-off choice names, a "No flavor" choice on drinks that need one, no Back button on the flavor step, and Buldak & Sedaap inside the Menu reply next to Full menu and Order here. A tap on the phone-number button also showed the welcome again.
- **Summary:** When any choice name is longer than a Messenger button (20 characters), the choices are numbered in the message with their full names and prices, and the buttons show the numbers. "No flavor" is gone. The flavor, extras and how-many steps all have "🔙 Back" (to the sizes, or to the category when there is one size). The Menu and category replies keep only Full menu and Order here inside the message. A phone-number tap without a usable number now asks for the number again.
- **Files:** `src/lib/messenger/` (`ordering.ts`, `order-flow.ts`, `intents.ts`, `replies.ts`, `send.ts`), `tests/unit/messenger-{order-flow,send,intents,replies}.test.ts`, `docs/test-cases.md` §45.
- **Testing:**
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run` with the CI settings: 84 test files, 920 tests, all passed.
  - `npx tsc --noEmit` and ESLint on the changed files reported nothing; Prettier and the docs validator passed.
- **Branch / PR:** `fix/messenger-order-choices`, PR #114.
- **Next action:** Re-apply the Page's menu and greeting, apply the order status migration, and check the steps again on a phone.

## 2026-11-10 — Phone number button with no number, and the order status migration applied

- **Phase:** Phase 7 (Messenger).
- **Task:** On a phone, the phone number button showed "Phone number" and its tap gave no number, so the chat asked again with the same button. I also approved applying the order status migration and re-applying the Page's menu.
- **Summary:** A tap without a number now gets its own reply: Messenger didn't share a number, so type "order 09XXXXXXXXX". The button isn't offered again there. Separately, `20261110120000_messenger_order_status.sql` was applied to the live database on 2026-11-10 (database design §8.7): first with its checks and a forced rollback, then for real, and recorded in `supabase_migrations.schema_migrations`. A guest call to `list_online_orders_by_token` with an unknown token returned `[]`. The Page's persistent menu was re-applied with Order here first; Meta's API no longer accepts the greeting, so it stays as set in Business Suite.
- **Files:** `src/lib/messenger/` (`intents.ts`, `events.ts`, `order-flow.ts`, `ordering.ts`), `tests/unit/messenger-{intents,order-flow}.test.ts`, `docs/test-cases.md` §45.
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run` with the CI settings: 84 test files, 921 tests, all passed. `npx tsc --noEmit` reported nothing.
- **Branch / PR:** `fix/messenger-phone-missing`, PR #115.
- **Next action:** The closure switch on the POS app.

## 2026-11-11 — Closed today switch (FR-111)

- **Phase:** Phase 7 (Messenger) and the website.
- **Task:** The owner wanted to close the shop for the day from the POS app, so the website and Messenger stop taking orders.
- **Summary:** A new `closure` site content section holds the switch and an optional note (database design §16). The website shows "We're closed today" above every page, checkout disables Place order and the order API refuses. In Messenger, Order here, a phone number and every order step get a closed reply, and Hours & location starts with the closed line. The POS toggle is a separate PR in `eendor/Brew-ni-Cat-POS`. The migration is not applied to the live database yet.
- **Files:** `supabase/migrations/20261111120000_closed_today.sql`, `supabase/rollbacks/20261111120000_closed_today.sql`, `src/lib/site-content/` (`types.ts`, `validate.ts`, `fallback-shop.ts`, `format.ts`), `src/lib/messenger/` (`order-flow.ts`, `ordering.ts`, `replies.ts`, `events.ts`), `src/app/layout.tsx`, `src/app/api/orders/route.ts`, `src/components/checkout/checkout-view.tsx`, `src/lib/orders/place-order.ts`, tests, `docs/functional-requirements.md` (FR-111), `docs/database-design.md` §16, `docs/test-cases.md` §47, `scripts/validate_phase0_docs.py` (FR count 111).
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run` with the CI settings: 85 test files, 928 tests, all passed. `npx tsc --noEmit` and ESLint reported nothing.
- **Branch / PR:** `feat/closed-today`.
- **Next action:** Apply the migration with the team's OK, then release the POS toggle.

## 2026-11-11 — Phone number button with a number that isn't a Philippine mobile

- **Phase:** Phase 7 (Messenger).
- **Task:** On a phone, the phone number button still led to "I couldn't get a Philippine mobile number from that" with the same button again. The Facebook account shares a number, but not a 09 mobile, so the #115 fix didn't cover it.
- **Summary:** Any phone button number that isn't a Philippine mobile now gets the reply that asks the customer to type "order 09XXXXXXXXX", without the button. The reply now says it couldn't get a Philippine mobile number from the Facebook account.
- **Files:** `src/lib/messenger/intents.ts`, `src/lib/messenger/ordering.ts`, `tests/unit/messenger-{intents,order-flow}.test.ts`, `docs/test-cases.md` §45 (TC-P7-080).
- **Testing:** `NODE_OPTIONS=--no-experimental-webstorage npx vitest run` with the CI settings: 85 test files, 929 tests, all passed. `npx tsc --noEmit` reported nothing.
- **Branch / PR:** `fix/phone-button-not-mobile`.
- **Next action:** Check the button again on the phone after the deploy.

## 2026-11-11 — Log the format of phone button numbers the bot can't use

- **Phase:** Phase 7 (Messenger).
- **Task:** The phone number button still didn't work on a test phone, so we need to see what Facebook sends.
- **Summary:** When the button sends a number the bot can't use, the log records only its format (every digit as "d", every letter as "a") and its length. Numbers written with 0063 are now accepted.
- **Files:** `src/lib/messenger/intents.ts`, `src/lib/messenger/order-state.ts`, `tests/unit/messenger-intents.test.ts`, `docs/test-cases.md` §45 (TC-P7-081).
- **Testing:** the full Vitest suite with the CI settings: 85 test files, 930 tests, all passed.
- **Branch / PR:** `fix/phone-button-format`.
- **Next action:** Tap the button on the phone again and read the format in the Vercel logs.

## 2026-11-11 — The shop follows its opening hours and opens by default (FR-112)

- **Phase:** Phase 7.
- **Task:** The owner wanted the switch to mean the shop is open or closed, on (open) by default, and for ordering to follow the schedule.
- **Summary:** New `open-now.ts` decides whether the shop is open from Closed today and the saved hours, in Manila time. The website checkout, the order API and Messenger order steps refuse outside the hours with a message saying when the shop opens. Closed today now counts only on the day it was turned on, using the row's `updated_at`. Tests that place orders run at a fixed open time.
- **Files:** `src/lib/site-content/{open-now,load,types}.ts`, `src/app/api/orders/route.ts`, `src/components/checkout/checkout-view.tsx`, `src/lib/messenger/{order-flow,ordering}.ts`, `src/lib/orders/place-order.ts`, tests, docs (FR-112, test cases §47, database design §16.2a).
- **Testing:** the full Vitest suite with the CI settings: 86 test files, 935 tests, all passed.
- **Branch / PR:** `feat/shop-open-schedule`.
- **Next action:** MAN-P7-007 on the POS after build 10147.

## 2026-11-10 — The shop's cats walk across the footer (FR-099)

- **Phase:** Phase 9.
- **Task:** The owner asked for the shop's cats on the website. He didn't send photos, so the cats come from the shop's poster.
- **Summary:** Kasper, Latte, Luna and Kulas are drawn as SVG cats with a walk cycle. Now and then one walks across an empty strip at the top of the footer, so they never cover buttons, links or text, and the strip ignores taps. With reduced motion the four cats sit still; no walk starts while the tab is hidden or the strip is off screen. CSS transforms only, no WebGL.
- **Files:** `src/lib/cats/cats.ts`, `src/components/cats/{cat-figure,cat-strip}.tsx`, `src/components/layout/site-footer.tsx`, `src/app/globals.css`, `tests/unit/cat-characters.test.tsx`, `tests/e2e/cats.spec.ts`, `tests/unit/site-footer.test.tsx`, `docs/test-cases.md` §48, `docs/evidence/phase-9/cat-characters/`.
- **Testing:** the full Vitest suite with the CI settings: 87 test files, 939 tests, all passed. Playwright `cats.spec.ts`: 3 passed.
- **Branch / PR:** `feat/cat-characters`.
- **Next action:** Show the owner and ask which pages should have the cats (the TODO in FR-099).

## 2026-11-10 — Pixel cats replace the drawn cats (FR-099)

- **Phase:** Phase 9.
- **Task:** The drawn cats did not look real enough, and we wanted many cats, like the walking pets in VS Code Pets.
- **Summary:** The footer strip now has the six pixel cats of the CC0 "Pet Cats Pack". Three cats show on a phone and twelve on a desktop (up to 16; the six coats repeat). The cats are big enough that the strip reaches down to the footer text, and the walks are short so the cats spend most of their time sitting, washing, meowing, stretching or napping. Each one walks or runs somewhere, then sits, washes, meows, stretches, scratches, or lies down and sleeps, and walks on. The frames are a CSS sprite animation; one animation-frame loop moves the cats, and it stops while the tab is hidden or the strip is off screen. With reduced motion the cats sit still. The VS Code Pets art and two other downloaded packs were left out: their licenses don't let us put them in a public repo.
- **Files:** `public/cats/**` (sprites and `LICENSE.txt`), `src/lib/cats/cats.ts`, `src/components/cats/cat-strip.tsx` (the SVG `cat-figure.tsx` is removed), `src/app/globals.css`, `tests/unit/cat-characters.test.tsx`, `tests/e2e/cats.spec.ts`, docs.
- **Testing:** the full Vitest suite and Playwright `cats.spec.ts` (3 passed); see the PR.
- **Branch / PR:** `feat/cat-characters`.

## 2026-11-11 — A mobile number on its own starts a Messenger order

- **Phase:** Phase 7 (Messenger).
- **Task:** On a test phone, a customer typed only their 09 number after the bot asked for it, and the bot said nothing.
- **Summary:** A message that is only a Philippine mobile number now starts the order. Other bare numbers are still left to the staff. TC-P7-057's bare-number case now uses a landline and a short number.
- **Files:** `src/lib/messenger/intents.ts`, `src/lib/messenger/events.ts`, `tests/unit/messenger-events.test.ts`, `docs/test-cases.md` §47 (TC-P7-086).
- **Testing:** the full Vitest suite with the CI settings: 86 test files, 936 tests, all passed.
- **Branch / PR:** `feat/bare-mobile-number`.
- **Next action:** Type the number again on the phone after the deploy.

## 2026-11-10 — Ratings and reviews on the website (FR-098)

- **Phase:** Phase 5 (Customer accounts and reviews) and the website.
- **Task:** Customers can give the shop a star rating and a short review, and everyone can read them on the website (Trello card: Van — Ratings and reviews on the website (FR-098)).
- **Summary:** Added `public.reviews` table with column-level permissions (`anon` and `authenticated` can read visible reviews, staff can update `hidden` to moderate from the POS). Function `public.post_review` creates a customer review (using first word of `customer_profiles.full_name`) or guest review, enforcing a 10-review database-wide flood backstop. Function `public.my_review` allows signed-in customers to fetch and edit their review. Built `POST /api/reviews` route with per-IP rate limiting (3 in 10 minutes) passing session tokens to Supabase. Created accessible reviews UI on `/about` page featuring average rating summary, 10-per-page list with Show more, and accessible 1 to 5 star rating form with 500-character counter. The migration is not applied to the live database yet; Rodnee applies it after review.
- **Files:** `supabase/migrations/20261112120000_reviews.sql`, `supabase/rollbacks/20261112120000_reviews.sql`, `src/app/api/reviews/route.ts`, `src/lib/reviews/` (`types.ts`, `constants.ts`, `rate-limit.ts`, `service.ts`), `src/components/reviews/` (`star-rating.tsx`, `review-card.tsx`, `review-form.tsx`, `reviews-list.tsx`, `reviews-section.tsx`), `src/app/about/page.tsx`, `tests/database/reviews.test.ts`, `tests/unit/` (`reviews-route.test.ts`, `review-form.test.tsx`, `reviews-list.test.tsx`), `tests/e2e/reviews.spec.ts`, `docs/test-cases.md` §39, `docs/functional-requirements.md` (FR-098 and §12), `docs/database-design.md` §17, `docs/security-and-privacy.md` §22, `docs/development-log.md`, `docs/evidence/phase-5/reviews/`.
- **Testing:** Database tests run on PGlite (`tests/database/reviews.test.ts`): 12 passed. Unit tests run on Vitest: 19 passed. E2E browser tests run on Chromium with Playwright (`tests/e2e/reviews.spec.ts`): 3 passed. Evidence screenshots captured at 1440x900 and 390x844. Full test suite: 86 test files, 948 tests passed. `npm run typecheck`, `npm run lint`, `python scripts/validate_phase0_docs.py` and `npm run format:check` all passed.
- **Branch / PR:** `feat/p5-reviews`.
- **Next action:** Rodnee reviews the PR and applies the migration to the live database; Van runs manual test cases MAN-P5-001 to MAN-P5-009 on phone and desktop.

## 2026-11-10 — Browser tests no longer fail after closing time (FR-112)

- **Phase:** Testing.
- **Task:** Two Place order browser tests (TC-P4-123, TC-P8-019) failed in CI after 9 PM Manila time.
- **Summary:** Since the website follows the opening hours (PR #119), the checkout reads the browser clock and blocks orders after closing. The tests used the real clock, so they passed in the day and failed at night. They now fix the clock at 2 PM Manila time.
- **Files:** `tests/e2e/ordering.spec.ts`, `tests/e2e/pwa.spec.ts`, `docs/test-cases.md`.
- **Testing:** Playwright TC-P4-123 and TC-P8-019 after 10 PM Manila time: 2 passed.
- **Branch / PR:** `fix/e2e-clock-hours`.

## 2026-11-10 — Reviews on the home page and in the menu (FR-098)

- **Phase:** Phase 5 and the website.
- **Task:** The reviews were hard to find: they were only near the bottom of the About page, with no button or link to them.
- **Summary:** The home page has a "What customers say" block with the average rating, the number of reviews, the newest three reviews, and the links Leave a review and Read all reviews. The header, phone menu and footer have a Reviews link to `/about#reviews`. If the reviews can't load, the block still shows Leave a review.
- **Files:** `src/components/reviews/reviews-preview.tsx`, `src/app/page.tsx`, `src/config/site.ts`, `tests/unit/reviews-preview.test.tsx`, `tests/unit/site-header.test.tsx`, `tests/e2e/home-reviews.spec.ts`, `docs/test-cases.md` §49, `docs/evidence/phase-5/reviews-home/`.
- **Testing:** the full Vitest suite and Playwright `home-reviews.spec.ts`; see the PR.
- **Branch / PR:** `feat/reviews-front`.
- **Next action:** None.

## 2026-11-10 — An ad slot for the mini-games (FR-090)

- **Phase:** Phase 9.
- **Task:** The instructor asked for ads with the mini-games. The site stays on its vercel.app address, which AdSense does not accept.
- **Summary:** Added an ad slot for one Adsterra 300x250 banner. It is labeled "Ad", asks the customer first, and loads the ad only after they tap Show ads. The ad runs in a sandboxed frame, so it can't redirect or cover the page. The slot never shows on the menu, cart, checkout, order or account pages, and ads stay off until `NEXT_PUBLIC_AD_KEY` is set. The privacy page now explains the ads.
- **Files:** `src/lib/ads/ads.ts`, `src/components/ads/ad-slot.tsx`, `src/app/privacy/page.tsx`, `.env.example`, `tests/unit/ad-slot.test.tsx`, `docs/test-cases.md` §50, `docs/functional-requirements.md` (FR-090), `docs/decisions.md`.
- **Testing:** the full Vitest suite with the CI settings; see the PR.
- **Branch / PR:** `feat/ad-slot`.
- **Next action:** Place the slot on the mini-game page, then set `NEXT_PUBLIC_AD_KEY` on Vercel and run MAN-P9-001.

## 2026-11-10 — One footer cat per coat (FR-099)

- **Summary:** The footer strip showed up to 16 cats, so the six coats of the CC0 "Pet Cats Pack" repeated and the cats looked crowded on a desktop. The strip now shows at most one cat per coat: 3 on a phone and 6 on wider screens.
- **More coats:** I looked for other CC0 cat packs on itch.io. None matched: they use a different frame size and art style, and none has the lying-down and sleeping animations the strip uses. The six coats stay until a matching CC0 pack is found.
- **Tests:** TC-P9-001 (unit) and TC-P9-005 and TC-P9-006 (browser) now expect 6 cats at 1440 px.

## 2026-11-11 — Rewards page uses the shared site styles (FR-053)

- **Task:** Review follow-up on the loyalty PR (#123). The rewards page used four CSS variables that do not exist (`--border-subtle`, `--surface`, `--accent`, `--accent-contrast`), so borders fell back to black and the Redeem buttons looked faded.
- **Summary:** `src/components/loyalty/rewards-view.tsx` now uses the shared card, sheet, well and button styles and only variables defined in `globals.css`. The rules sit beside the balance on a desktop, so the card has no empty gap. The text says "completed orders" instead of "pickup orders", because delivery orders earn points too.
- **Tests:** TC-P5-104 now checks the ₱49 and ₱50 edges. TC-P5-106 now checks exactly 11 rewards and that an inactive reward is left out. TC-P5-210 (new) fails if the page uses a CSS variable that is not defined. TC-P5-125 also opens the confirm dialog and cancels it.
- **Evidence:** new screenshots in `docs/evidence/phase-5/loyalty/` with `restyled-` names, in day and night mode at 1440 px and 390 px. The earlier screenshots are kept.
- **Next action:** Apply `20261113120000_loyalty_points.sql` to the live database after merge.

## 2026-11-11 — The Messenger assistant answers "are you open?" (FR-059)

- **Task:** A customer asked in Messenger whether the shop was open and got no reply. The assistant only answered buttons, typed button names, order links and mobile numbers.
- **Summary:** A short typed question about being open or the hours now gets the Hours & location reply. The rule is a small fixed word list in `typedHoursQuestion` (English, Tagalog, Bisaya and Hiligaynon words). "bukas" counts only beside a word such as "kayo" or "ba", because it also means "tomorrow". A message that names another topic (an order, a delivery, a reservation, a link) or is longer than 60 characters still goes to the staff.
- **Check on real chats:** In the last 40 chats, 26 of 159 typed messages match the rule. I checked them with every other word masked, and all 26 ask about being open or the hours. No message text or name was saved.
- **Files:** `src/lib/messenger/intents.ts`, `src/lib/messenger/events.ts`, `tests/unit/messenger-intents.test.ts`, `tests/unit/messenger-events.test.ts`, `docs/decisions.md` (ADR-028 update), `docs/functional-requirements.md`, `docs/test-cases.md` §51.
- **Testing:** TC-P7-087 to TC-P7-089; the full Vitest suite with the CI settings; see the PR.
- **Branch / PR:** `fix/messenger-open-question`.
- **Next action:** MAN-P7-008 on the live Page after the deploy.

## 2026-11-12 — Account home and data requests (FR-042)

- **Phase:** Phase 5.
- **Task:** Rizjie — customers had no single account page, and asking the shop to correct or delete profile data meant leaving the website. The account menu also grew without a clear "home".
- **Summary:** Added `/account`, a home that links Orders, Favorites, Rewards, Profile and Data requests and shows the newest order (reference, status, date, total and item count) through the existing `fetchCustomerOrders` helper, with loading, empty and error states. Added `/account/data-request`, a form that records a correction or deletion request in the existing `public.data_requests` table, says what happens next, and lists the signed-in customer's earlier requests with plain-word statuses. The browser sends only the kind and the trimmed message; `customer_id`, the initial `open` status and the dates are left to the database defaults and trigger. The desktop account menu and phone menu now lead with "My account", and "Loyalty & Rewards" is shortened to "Rewards". No migration, no live data and no live keys were used; every test order, name and request is mock data.
- **Files:** `src/app/account/page.tsx`, `src/app/account/data-request/page.tsx`, `src/components/account/account-home-view.tsx`, `src/components/account/data-request-view.tsx`, `src/lib/account/data-requests.ts`, `src/components/layout/account-nav.tsx`, `src/components/layout/mobile-navigation.tsx`, `tests/unit/account-home.test.tsx`, `tests/unit/data-request-form.test.tsx`, `tests/unit/data-requests-helper.test.ts`, `tests/unit/site-header.test.tsx`, `tests/e2e/account-home.spec.ts`, `docs/test-cases.md` §38, `docs/functional-requirements.md` (FR-042), `docs/security-and-privacy.md` §23, `docs/evidence/phase-5/account-home/`.
- **Testing:** Targeted unit tests (`account-home`, `data-request-form`, `data-requests-helper`, `site-header`): 27 passed. Full Vitest suite: 99 files, 1034 tests passed. Playwright `account-home.spec.ts` against the CI placeholder environment: 5 passed. Full Chromium suite in CI mode (one worker, up to two retries): 62 passed, 3 skipped. Evidence screenshots were captured with `CAPTURE_EVIDENCE=1` at 1440x900 and 390x844. `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build` and `python scripts/validate_phase0_docs.py` passed.
- **Branch / PR:** `feat/p5-account-home`, PR #130.
- **Next action:** Rodnee reviews PR #130. The owner still needs to confirm the retention rule and response time (MAN items pending).

## 2026-11-10 — Phase 5 documentation closeout

- **Phase:** Phase 5 (order history, tracking, favorites and loyalty).
- **Task:** The Phase 5 card item "Shan: docs closeout: requirement status, Phase 5 evidence, development log, README". This run records the merged Phase 5 work and lists the items still waiting.
- **Summary:** Added `docs/evidence/phase-5-verification.md` with one row per merged Phase 5 pull request (#87, #96, #97, #93, #103, #107 and #108), the related POS note and the waiting items. FR-039, FR-040, FR-041 and FR-044 to FR-049 now name their pull requests, and FR-038 names PR #94. Added section 19 to `docs/functional-requirements.md` for the Phase 5 closeout, moving the Phase 7 and Privacy Policy notes to sections 20 and 21. README gets the Phase 5 status row, the evidence links and a shorter limitations item. FR-042, FR-043, FR-050 to FR-056 and FR-098 stay open, and FR-057 stays Deferred, so this register has no Closeout section yet.
- **Files:** `docs/evidence/phase-5-verification.md` (new), `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:**
  - `python scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, 0 errors in 33 Markdown files.
  - `npm run format:check`: "All matched files use Prettier code style!"
- **Branch / PR:** `docs/p5-closeout`, PR #110 (draft).
- **Known limitations:** Loyalty points and rewards (FR-050 to FR-055), the account home and data requests (FR-042), ratings and reviews on the website (FR-098) and the POS screen that hides reviews (FR-098), and the Phase 5 integrated QA are Not merged yet. FR-043, FR-056 and FR-057 are not built.
- **Next action:** Run this closeout again after the waiting pull requests merge, then mark the PR ready for review.
- **Update 2026-11-13 (Rodnee, before the merge):** merged `main` into this branch and brought the closeout up to date. PRs #120, #125, #123, #130 and #129 merged after Shan's run, so the evidence register has their rows, and the README, the register's open list and section 19 of the functional requirements now say what is still open: the POS screen that hides reviews, FR-043, FR-056, the rest of FR-055, and the final check. PR #110 is no longer a draft.

## 2026-11-10 — Phase 7 documentation closeout

- **Phase:** Phase 7 (Messenger assistant), documentation.
- **Task:** Record the merged Phase 7 work in the evidence register, the requirement status note, the development log and the README, and keep the pull request a draft until Renier's integrated QA merges.
- **Summary:** Added `docs/evidence/phase-7-verification.md` with one row for #106 and #109 in merge order, their test files, TC IDs and reported counts. FR-058 to FR-063 were already Implemented (PR #106) and FR-064 stays Deferred. Added the Phase 7 closeout note to `docs/functional-requirements.md` as section 21, because section 19 is the Phase 7 implementation note and section 20 is the Privacy Policy Status Note added by PR #107, so the sections stay in number order. Added the Phase 7 Project Status row and the register links to `README.md`, changed the integration row to say the Messenger assistant is done (Phase 7) with its PR links, and took Messenger out of the Current Limitations item. The register has no Closeout section yet because Renier's Phase 7 integrated QA (`docs/test-cases.md`, section 43) is not merged.
- **Files:** `docs/evidence/phase-7-verification.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:**
  - `python scripts/validate_phase0_docs.py`: `REQUIRED_ROOT=5`, `REQUIRED_DOCS=14`, `MARKDOWN_FILES_CHECKED=33`, `FR_IDS=99 (001-099)`, `NFR_IDS=40 (001-040)`, `ERRORS=0`, `PHASE0_DOC_VALIDATION=PASS`.
  - `npm run format:check`: `All matched files use Prettier code style!` The first run failed on `README.md`; `npx prettier --write README.md` fixed it, and the passing rerun is the one above.
  - The application checks are left to CI because the pull request changes only documentation. CI passed: Validate application (3m7s) and Browser tests (chromium) (3m0s).
- **Branch / PR:** `docs/p7-closeout`, PR #111.
- **Known limitations:** Renier's Phase 7 integrated QA is Not merged yet, so the register has no Closeout section and the README Phase 7 row says In progress. The live Messenger checks TC-P7-042 to TC-P7-049 are Not run yet, the Meta app is being published with Standard Access, and FR-064 stays Deferred.
- **Next action:** After `test/p7-integrated-qa-main` merges, run the same closeout prompt again: add the register's Closeout, mark the README Phase 7 row complete, update the Development status and Last updated lines, rerun the checks and mark the pull request ready for Rodnee's review.
- **Update 2026-11-13 (Rodnee, before the merge):** merged `main` into this branch, added the evidence rows for PR #113 to #118, #121 and #128, renumbered the closeout note to section 22 (`main` already has a section 21), and added an update line to it and the README. Phase 7 stays open until Renier's integrated QA merges. Update after PR #110 merged: `main` now numbers the Phase 7 note as section 20 and the Privacy Policy note as section 21, so the closeout note's references were changed to match. `docs/test-cases.md` has no section 43 yet; the Phase 7 integrated QA will add it.

## 2026-11-10 — Phase 8 documentation closeout

- **Phase:** Phase 8 (Android application), documentation.
- **Task:** Record the Phase 8 work that is merged, add the Phase 8 evidence register, keep the requirement statuses truthful, and update the README while Rodnee's Android app, the v1.0.0 release and Renier's integrated QA are still open.
- **Summary:** Added `docs/evidence/phase-8-verification.md` with the one merged Phase 8 pull request, the installable web app and offline page (PR #105, FR-068 web part), and listed the Android app, the release and the integrated QA as Not merged yet. Added section 21 to `docs/functional-requirements.md`. The FR-065 to FR-069 status cells are unchanged: FR-065, FR-066, FR-067 and FR-069 stay Planned, and FR-068 stays In development, until Rodnee's Android pull request merges; FR-070 stays Deferred. Added the Phase 8 Android app row to the README Project Status table and linked this register in the evidence sentence and the Documentation list. No test cases were added or edited, so `docs/test-cases.md` is untouched; Renier's QA will be section 44.
- **Files:** `docs/evidence/phase-8-verification.md`, `docs/functional-requirements.md`, `docs/development-log.md`, `README.md`.
- **Testing:**
  - `python scripts/validate_phase0_docs.py`: `PHASE0_DOC_VALIDATION=PASS`, 0 errors in 33 Markdown files (`FR_IDS=99`, `NFR_IDS=40`).
  - `npm run format:check`: first run warned about `README.md`; after `npx prettier --write README.md`, `All matched files use Prettier code style!`
- **Branch / PR:** `docs/p8-closeout`, draft PR #112.
- **Known limitations:** Rodnee's Android app (`feat/p8-android-app`, FR-065 to FR-069), the production deploy and the v1.0.0 release with the APK are Not merged yet, and Renier's Phase 8 integrated QA (section 44) is Not merged yet. The manual install and offline checks on real browsers (MAN-P8-001 to MAN-P8-006) are still Not run yet. This register is partial until the final run.
- **Next action:** Run this closeout again after Rodnee's Android pull request and the v1.0.0 release merge and after Renier's integrated QA merges, then fill in the final statuses, the release section and the Closeout, and mark the pull request ready for review.
- **Update 2026-11-13 (Rodnee, before the merge):** merged `main` into this branch and renumbered the closeout note to section 23 (`main` uses sections 21 and 22). The Android app, the deploy, the v1.0.0 release and the Phase 8 integrated QA are still open, as the note says. The release date is not confirmed yet. Update after PR #111 merged: re-merged `main`, kept the Phase 7 row and register from `main`, and changed "section 44 of `docs/test-cases.md`" for the Phase 8 QA to "a new section", because section 44 now holds the Messenger ordering cases.

## 2026-11-13 — Points history on its own page

- **Phase:** Phase 5 (loyalty, FR-053).
- **Task:** Rodnee asked to put the rewards points history on a separate page.
- **Summary:** `/account/rewards` now shows the balance, the earning rules and the rewards catalog, with a "See points history →" link under the balance. `/account/rewards/history` (new `PointsHistoryView`) shows the current balance and every transaction, newest first, with "← Back to Rewards". The rewards page no longer loads the history. The Rewards tile on `/account` now says "Your loyalty points and rewards, with your points history."
- **Files:** `src/components/loyalty/points-history-view.tsx` (new), `src/app/account/rewards/history/page.tsx` (new), `src/components/loyalty/rewards-view.tsx`, `src/app/account/rewards/page.tsx`, `src/components/account/account-home-view.tsx`, `tests/unit/loyalty-view.test.tsx`, `tests/e2e/loyalty.spec.ts`, `docs/test-cases.md` (TC-P5-121, TC-P5-122, TC-P5-125, TC-P5-127 and TC-P5-210 updated; TC-P5-211 and TC-P5-212 added).
- **Testing:** `tests/unit/loyalty-view.test.tsx` and `tests/unit/account-home.test.tsx`: 16 passed. Playwright `chromium` on `loyalty.spec.ts` and `account-home.spec.ts`, built with the CI environment: 9 passed.
- **Branch / PR:** `feat/rewards-history-page`.
- **Next action:** Review and merge.

## 2026-11-13 — Messenger smart replies (ADR-031)

- **Phase:** Phase 7 (Messenger assistant), enhancement.
- **Task:** New customers and likes got no reply, and most typed questions went unanswered. The team asked for a dynamic, interactive bot without the "automated assistant" line, that leaves ice orders, outside orders and offers to the staff, using the owner's Google AI Studio key on the free tier. The owner asked that ice offers get no reply at all.
- **Summary:** Read every message on the Page since it opened on 2026-06-12 (83 chats, 1,072 messages, locally only; nothing from them is committed). Added `shop-time.ts` (open right now), `handoff.ts` (staff topics from those chats) and `assistant.ts` (Gemini with the shop's facts, masking and checks). The assistant now replies to likes, stickers and photos, stays quiet for 30 minutes after a staff topic or "Talk to staff", and gives a staff reply when Gemini is off or busy. Offers get no reply. Removed the automated-assistant notice and changed the welcome and greeting. Added the Gemini disclosure to the privacy policy (version 2026-11-13). Moved the shop's address out of the code after the FR-086 scan (TC-P4-222) failed on it.
- **Files:** `src/lib/messenger/{assistant,handoff,shop-time,events,replies,profile,deps}.ts`, `src/app/privacy/page.tsx`, `src/config/privacy.ts`, `.env.example`, `tests/unit/messenger-{smart-replies,events,replies,deps}.test.ts`, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/system-architecture.md`, `docs/security-and-privacy.md`, `docs/test-cases.md`, `docs/development-log.md`, `README.md`.
- **Testing:**
  - `NODE_OPTIONS=--no-experimental-webstorage npx vitest run --maxWorkers=2`: 100 files, 1,066 tests passed.
  - `npx tsc --noEmit -p .` and `npx eslint src tests/unit`: no errors.
- **Branch / PR:** `feat/messenger-smart-replies`.
- **Known limitations:** `GEMINI_API_KEY` is not in Vercel yet (needs the team's OK, and the key should be rotated first). The new greeting needs the Messenger Profile API after the merge. Only people with a role on the Meta app get replies until App Review. The free tier may use prompts to improve Google's products; the owner hasn't confirmed the policy wording. MAN-P7-009 is Pending.
- **Update 2026-11-13 (Rodnee asked to loop every Gemini model until one answers, on the free tier):** `DEFAULT_GEMINI_MODELS` now lists every Gemini and Gemma text model the free-tier key can use (15, from the models list on 2026-11-13; `gemini-2.5-*` answer 404 "no longer available to new users" and were left out). The assistant goes round them until one answers: busy (503), rate-limited (429), failing, empty and slow models are skipped, with a short wait between rounds, within 45 seconds in all and 12 per model. A model that answers 404 or 400 rests for a day and a 429 model for its retry delay. Gemma gets its instructions in the message. The webhook route allows 60 seconds (`maxDuration`). A live run with the real key answered three questions on `gemini-3.1-flash-lite` in 5.4 seconds; in the probe before it, eight of the models were busy (503) or timed out. TC-P7-099 and TC-P7-100 updated, TC-P7-108 added. Also fixed TC-P5-088, which still expected the old policy date (CI failure).

## 2026-11-13 — Reviews on their own page

- **Phase:** Phase 5 (FR-098), enhancement.
- **Task:** The team asked for the reviews to have their own page instead of a section of About.
- **Summary:** Added `/reviews` (page heading, the reviews list and the review form). The header, phone menu, footer, the home page's Read all reviews link and the page curtain's title now point to `/reviews`. About no longer shows the reviews; an old `/about#reviews` link forwards to `/reviews`.
- **Files:** `src/app/reviews/page.tsx` (new), `src/components/reviews/reviews-hash-redirect.tsx` (new), `src/app/about/page.tsx`, `src/components/reviews/reviews-preview.tsx`, `src/components/motion/route-curtain.tsx`, `src/config/site.ts`, `tests/unit/{reviews-page,reviews-preview}.test.tsx`, `tests/e2e/{reviews,home-reviews,foundation}.spec.ts`, `docs/test-cases.md` §49, `docs/evidence/phase-5/reviews-home/`.
- **Testing:** see the PR.
- **Branch / PR:** `feat/reviews-page`.

## 2026-11-13 — The shop's own cats stroll across the footer (ADR-032)

- **Phase:** Phase 9 (FR-099), enhancement.
- **Task:** The team asked for the cats to be remodelled with three.js and GSAP and then anime.js, for the shop's own cats instead of pixels, to scale, never to overlap the page, and for cat sounds on transitions. After seeing the cats perched around the page, they asked for walking cats instead, "like Christmas Santa with reindeer", back in the footer, and for a paw cursor. Seeing it, they asked for no leash ("do not make them slaves, make them comfortable"), for Luna, a mama cat soon, to ride with kittens, and for the sleigh to go after December.
- **Summary:** Built seven 3D cats from procedural three.js geometry (`cat-model.ts`), coloured after the shop's photos: fur-displaced bodies, slit-pupil eyes with eyelids, whiskers, an 11-joint tail and collars, with breathing, blinks, ear twitches, a tail wave, heads that turn and a meow pose. A walking pose has four jointed legs with a walk gait. A first version used rembg photo cut-outs (messy, removed); a second perched the 3D cats on the edges of every page (the team wanted them walking, removed). `CatParade` now walks three or four of them in single file across the top of the footer, free, with room between them. In November and December they wear red collars with gold bells, and a coffee-cup sleigh glides behind on its own with Luna resting on a cushion with three kittens; a version with reins was removed. From January 1 the sleigh and bells go away by date, checked by hand with the date set to 2027-01-10 (`cat-parade-strip-after-december-desktop-1440.png`) (`parade-stage.ts`, WebGL2 only, loaded on demand, drawing only while in view). anime.js 4.5.0 walks each lap with a stop in the middle, where the cats look out and the lead meows; with reduced motion they stand still. A synthesized meow plays on page transitions, and the footer's "Cat sounds" switch turns it off. The cursor is a cat paw, with a pointing paw on links and buttons. The pixel cats and their license were removed.
- **Files:** `package.json` (`animejs`), `src/lib/cats/cats.ts`, `src/lib/sound/cat-sounds.ts`, `src/components/cats/{cat-parade,cat-sounds-toggle}.tsx`, `src/components/cats/{cat-model,parade-stage}.ts` (`cat-strip.tsx` removed), `src/components/motion/curtain-state.ts`, `src/components/layout/site-footer.tsx`, `src/app/globals.css`, `public/cursors/{paw,paw-pointer}.svg`, `tests/unit/cat-characters.test.tsx`, `tests/e2e/{cats.spec,cats.three.spec}.ts`, `docs/test-cases.md` §48, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/evidence/phase-9/cat-characters/`.
- **Testing:** `tests/unit/cat-characters.test.tsx`: 9 passed. Playwright: `cats.spec.ts` 4 passed (`chromium`) and `cats.three.spec.ts` 5 passed (`chromium-3d`, software WebGL) at 390, 1440 and 1920 wide.
- **Branch / PR:** `feat/three-anime-cats`, [PR #134](https://github.com/eendor/Brew-ni-Cat-Connect/pull/134).
- **Next action:** Review and merge. The anime.js mini-games follow in Phase 9.

## 2026-11-13 — Google sign-in replaces email and password

- **Phase:** Phase 5 (customer accounts), requested by the lead developer.
- **Task:** Change sign-in and registration to Google OAuth.
- **Summary:** `useAuth()` now offers `signInWithGoogle(returnTo)` and `signOut()`; the email and password methods and the password recovery state are gone. The auth client uses the PKCE flow. Sign In and Create an Account share one view with a single Google button and the privacy notice. The new `/account/callback` page finishes the sign-in and goes on to the checked `returnTo`, or says the sign-in was cancelled or didn't finish. `/account/forgot-password` and `/account/reset-password` are removed and redirect to Sign In in `next.config.ts`. `safeReturnTo` moved to `src/lib/auth/safe-return-to.ts`. ADR-030 records the decision.
- **Files:** `src/context/auth-context.tsx`, `src/lib/supabase/auth-client.ts`, `src/lib/auth/safe-return-to.ts`, `src/components/account/google-sign-in-button.tsx`, `src/components/account/sign-in-view.tsx`, `src/components/account/sign-up-view.tsx`, `src/components/account/auth-callback-view.tsx`, `src/components/account/account-guard.tsx`, `src/app/account/callback/page.tsx`, `src/app/account/sign-up/page.tsx`, `next.config.ts`, removed `src/components/account/forgot-password-view.tsx`, `src/components/account/reset-password-view.tsx`, `src/app/account/forgot-password/`, `src/app/account/reset-password/`; `tests/unit/auth-context.test.tsx`, `tests/unit/account-forms.test.tsx`, `tests/e2e/auth.spec.ts`, `tests/e2e/account-guard.spec.ts`, `tests/e2e/support/google-oauth.ts`; `docs/decisions.md` (ADR-030), `docs/functional-requirements.md`, `docs/security-and-privacy.md` (§25), `docs/test-cases.md` (section 54).
- **Testing:** see the pull request; unit, lint, type check and the account browser tests were run before opening it.
- **Branch / PR:** `feat/google-login`.
- **Known limitations:** Old password accounts with a non-Google email can't sign in any more. Google's chooser says "to continue to" the Supabase address, because the brand isn't verified (that would need a custom auth domain).
- **Update 2026-11-13:** Google was switched on in Supabase through the Management API with the shop's OAuth web client (the secret is kept only in Supabase), branch previews were added to the allowed redirect URLs, and a real Google sign-in on the preview passed (MAN-P5-019; renumbered from MAN-P5-010, which the Phase 5 QA summary already used).
- **Next action:** Repeat the sign-in on production after the merge; rotate the OAuth client secret.

## 2026-11-13 — Messenger stays quiet after the staff reply by hand

- **Phase:** Phase 7 (FR-113), fix.
- **Task:** The lead developer asked to check how the bot handles new messages. A supplier who had been answered by hand the night before sent a greeting and a photo, and the bot sent the welcome buttons and "our staff will check what you sent". The lead developer turned on `message_echoes` in the Meta webhook and asked for the fix, and for the Gemini key to be added to Vercel.
- **Summary:** Every message the assistant sends now carries `metadata`. An echo without it is a staff reply: the chat is saved (in memory and in Supabase, under an HMAC of the customer's ID) and typed messages, photos and stickers there get no automatic reply for 12 hours; buttons still answer. A photo sent within 2 minutes of a reply gets no reply of its own, so a greeting and a photo get one reply. `GEMINI_API_KEY` was added to Vercel (production and preview, encrypted), so smart replies start with the next deploy.
- **Files:** `supabase/migrations/20261113130000_messenger_staff_chats.sql`, `supabase/rollbacks/20261113130000_messenger_staff_chats.sql`, `src/lib/messenger/{events,send,deps,order-ids}.ts`, `tests/unit/{messenger-events,messenger-send}.test.ts`, `tests/database/messenger-staff-chats.test.ts`, `tests/e2e/foundation.spec.ts`, `scripts/validate_phase0_docs.py`, `docs/{functional-requirements,test-cases,security-and-privacy,database-design}.md`.
- **Testing:** unit and database tests: 1084 passed; lint and type check clean.
- **Branch / PR:** `fix/messenger-staff-quiet`.
- **CI on main:** the merge of #132 failed TC-P1-009 on time alone: it loads 8 pages at 5 widths, and those 40 loads went from 11 s to over the 30 s limit as pages grew. It now has 90 s (37.6 s locally).
- **Next action:** Apply the migration to the live database after the merge, then run MAN-P7-010.

## 2026-11-13 — Messenger reads today's Page posts

- **Phase:** Phase 7 (FR-114), feature.
- **Task:** The lead developer pointed out that the shop posts the day's changes on the Facebook Page, often as a picture only, and asked for the assistant to always check the posts.
- **Summary:** A new Page token with `pages_read_engagement` (never expires) was saved to `.env.local` and to Vercel. The assistant lists the Page's 5 latest posts, keeps up to 2 from today in Manila time, and reads the words in a picture with Gemini when the caption is short or missing. A posted later opening time or "closed today" changes the open status in the hours and "are you open?" replies and in Gemini's facts, and the post is quoted. A live check read the Page's latest picture-only post correctly and answered with the posted opening time.
- **Files:** `src/lib/messenger/{page-posts,picture-text,send,replies,assistant,events,deps}.ts`, `tests/unit/messenger-page-posts.test.ts`, `scripts/validate_phase0_docs.py`, `docs/{functional-requirements,test-cases,security-and-privacy,development-log}.md`.
- **Testing:** see the pull request.
- **Branch / PR:** `feat/messenger-page-posts`.
- **Known limitations:** posts are read when a customer asks (at most every 2 minutes), not pushed by a `feed` webhook; only an opening time or "closed today" changes the status, other notices are only quoted.
- **Next action:** Run MAN-P7-011 on the live Page.

## 2026-11-13 — The parade cats walk through, look cuter, and Luna lies the right way

- **Phase:** Phase 9 (FR-099), fix.
- **Task:** The lead developer reported that the cats halt in the middle of the walk, that their look was creepy rather than adorable, and that Luna lay the wrong way in the sleigh walking right.
- **Summary:** Each lap is now one smooth walk; passing the middle the cats glance out at the visitor and the lead meows while still walking. The cats were redrawn as kittens: much less fur noise (smooth, plush shapes), a head 1.3 times bigger on a rounder, shorter body, big round eyes with round pupils and two glints in place of slit pupils, rosy cheeks, round shoulders and haunches over the legs, bean paws and a thicker tail. Luna is now turned (and mirrored when walking right) so her head leads and her face looks out of the screen both ways.
- **Files:** `src/components/cats/{cat-model,cat-parade,parade-stage}.ts(x)`, `src/lib/cats/cats.ts`, `tests/unit/cat-characters.test.tsx`, `tests/e2e/cats.three.spec.ts`, `docs/{decisions,test-cases,development-log}.md`, `docs/evidence/phase-9/cat-characters/`.
- **Testing:** see the pull request.
- **Branch / PR:** `fix/cat-parade`.
- **Known limitations:** the cats are still built from three.js shapes, not drawn sprites.
- **Phase 9:** with these checks, FR-088 to FR-091 are all implemented and checked on the live site, so I marked FR-088, FR-090 and FR-091 Implemented (FR-089 already was) and MAN-P9-001 superseded by MAN-P9-003. The owner left the prizes and limits to us. The Android app shows reward codes when redeeming but doesn't show won prizes or a My codes list; customers see those on the website.
- **Next action:** none.

## 2026-11-13 — The parade cats are pixel art drawn in Aseprite

- **Phase:** Phase 9 (FR-099), change.
- **Task:** The lead developer still found the 3D cats unappealing and asked for them to be made in Aseprite; they reviewed and approved preview sheets before the switch.
- **Summary:** Aseprite 1.3.18 was built from source and runs an Lua script (`scripts/aseprite/cat-sprites.lua`) that draws each walker (Oreo, Latte, Kulas and the grey cat) as a 48 × 40 pixel-art kitten in the coat colours from `cats.ts`: six-frame walk, look and meow cycles, with festive versions in a red collar and gold bell, plus a 72 × 44 coffee-cup sleigh with Luna facing the visitor and her three kittens. `npm run cats:sprites` writes the editable `.aseprite` sources and frame data to `art/cats/` and the sheets to `public/cats/sprites/`. The footer parade now draws these sheets on a 2D canvas, crisp at a whole number of device pixels a sprite pixel and mirrored walking left, behind the same stage contract, so the anime.js laps, the glance and meow, the shared frame loop and reduced motion are unchanged. The three.js cat model was removed.
- **Files:** `scripts/aseprite/cat-sprites.lua`, `scripts/cat-sprites.mts`, `package.json`, `tsconfig.json`, `art/cats/`, `public/cats/sprites/`, `src/lib/cats/{sprites,cats}.ts`, `src/components/cats/{parade-stage.ts,cat-parade.tsx}`, `src/components/cats/cat-model.ts` (removed), `tests/unit/cat-characters.test.tsx`, `tests/e2e/cats.three.spec.ts`, `docs/{decisions,test-cases,development-log}.md`, `docs/evidence/phase-9/cat-characters/`.
- **Testing:** see the pull request.
- **Branch / PR:** `feat/pixel-cats`.
- **Known limitations:** regenerating the sprites needs Aseprite installed locally (it is not a project dependency); the art is drawn by script, not by hand.
- **Next action:** none.

## 2026-11-13 — Café music in the footer

- **Phase:** Phase 9 (FR-115), feature.
- **Task:** The team asked for French café music on the website.
- **Summary:** A "Play café music" button in the footer plays four songs made in the browser with Web Audio as a musette accordion over an oom-pah bass: two traditional French folk songs in the public domain (*Au clair de la lune*, *Frère Jacques*) and two waltzes written for the shop. It never autoplays, names the song and its source while playing, skips with Next song, fades out with Stop music and carries on from page to page. Nothing is downloaded or licensed.
- **Files:** `src/lib/sound/jukebox.ts`, `src/components/sound/jukebox-control.tsx`, `src/components/layout/site-footer.tsx`, `tests/unit/jukebox.test.tsx`, `tests/e2e/jukebox.spec.ts`, `scripts/validate_phase0_docs.py`, `docs/{functional-requirements,decisions,test-cases,development-log}.md`, `docs/evidence/phase-9/jukebox/`.
- **Testing:** see the pull request.
- **Branch / PR:** `feat/jukebox-music`.
- **Known limitations:** synthesized, so it sounds like a simple accordion, not a recording; the songs are short and loop in turn.
- **Next action:** none.

## 2026-11-13 — Cat games for loyalty points

- **Phase:** Phase 9 (FR-089, FR-090), feature.
- **Task:** Build the loyalty mini-games.
- **Summary:** A new `/games` page has two games with the pixel-art café cats: Cat cups (find Oreo under one of three cups) and Lucky paw (shake the treat jar for Latte). Every play is free and pays 1 to 5 loyalty points, three plays a day. The database decides each result in `public.play_mini_game()` and records the play and its points together, under a per-customer lock. The page shows plays left and the balance, links guests to sign in, says the games open soon until the migration is applied, and holds the site's one ad slot. Links were added on the rewards page and in the account menu.
- **Files:** `supabase/migrations/20261113140000_mini_games.sql`, `supabase/rollbacks/20261113140000_mini_games.sql`, `src/lib/games/games.ts`, `src/components/games/{games-view,cat-cups,lucky-paw,cat-sprite}.tsx`, `src/app/games/page.tsx`, `src/lib/loyalty/{types,format}.ts`, `src/components/loyalty/rewards-view.tsx`, `src/components/layout/account-nav.tsx`, `tests/database/mini-games.test.ts`, `tests/unit/games-view.test.tsx`, `tests/e2e/games.spec.ts`, `docs/{functional-requirements,decisions,database-design,test-cases,development-log}.md`, `docs/evidence/phase-9/games/`.
- **Testing:** see the pull request.
- **Branch / PR:** `feat/cat-games`.
- **Known limitations:** the migration is not applied to the live database yet; the plays per day and points wait for the owner; prizes (FR-088, FR-091) are POS work.
- **Next action:** Rodnee applies the migration after review; confirm the values with the owner.

## 2026-11-13 — Cat games migration applied to the live database

- **Phase:** Phase 9 (FR-089), release.
- **Task:** The lead developer approved applying the mini-games migration.
- **Summary:** `20261113140000_mini_games.sql` was run live with a forced rollback first (three plays decided on the server, a fourth refused, guests denied, RLS on, nothing left behind), then applied and recorded in `supabase_migrations.schema_migrations`. The PostgREST schema cache was reloaded; `mini_game_status` answers guests and `play_mini_game` refuses them (42501). The check also showed `loyalty_points`, `reviews` and `closed_today` were already applied, so the docs that still said otherwise now carry dated updates.
- **Files:** `docs/{database-design,functional-requirements,decisions,security-and-privacy,test-cases,development-log}.md`.
- **Testing:** the live checks above; `python3 scripts/validate_phase0_docs.py`.
- **Branch / PR:** `docs/games-live`.
- **Known limitations:** MAN-P9-002 (a real account playing live) is not run yet; the game values wait for the owner.
- **Next action:** none.

## 2026-11-13 — Play while you wait, and no more blank ad box

- **Phase:** Phase 9 (FR-089, FR-090).
- **Task:** The lead developer asked for the cat games to be offered while customers wait for orders, and reported that the ad showed only a white box.
- **Summary:** The order page shows a "Play while you wait" card while the order is pending, accepted or preparing. The order link is kept for the tab, so the games page shows "← Back to your order". That link is a plain link because client navigation doubled the `#token` part. Ads still never appear on the order page. The blank ad came from the Adsterra script: the live check (both script addresses, with and without the sandbox, on the real domain) showed it loading and then drawing nothing or asking for no ad, so the unit itself needs a check in the dashboard. The ad frame now posts one message when an ad of real size appears; until then the slot shows "Loading ad…", and after 8 seconds a note with Try again replaces the blank box. CI's browser build gets a dummy ad key so TC-P9-051 runs against a stand-in ad script.
- **Files:** `src/components/games/play-while-you-wait.tsx`, `src/lib/games/waiting-order.ts`, `src/app/orders/[reference]/page.tsx`, `src/components/games/games-view.tsx`, `src/components/ads/ad-slot.tsx`, `src/lib/ads/ads.ts`, `.github/workflows/ci.yml`, tests, `docs/test-cases.md` §59.
- **Testing:** see the PR.
- **Branch / PR:** `feat/play-while-waiting`.
- **Known limitations:** MAN-P9-003 needs the Adsterra account.
- **Next action:** Check the unit in Adsterra.

## 2026-11-13 — MAN-P9-002 passed; why the live ad stays blank

- **Phase:** Phase 9 (FR-089, FR-090).
- **Task:** The lead developer played the games on the live site with a real account and asked whether ads work.
- **Summary:** MAN-P9-002 passed. The ad unit works: in a normal (not headless) browser the Adsterra loader asked for an ad and got a 300x250 image ad. Headless browsers get nothing, which hid this earlier. The ad stays blank on the site because the loader writes the ad into an inner frame it creates. Our sandbox has no `allow-same-origin`, so each frame gets its own opaque origin and the loader can't reach its inner frame. Side by side in one browser, the current sandbox was blank, while `allow-same-origin` and no sandbox both showed the ad. Adding `allow-same-origin` to our `srcdoc` frame would make the ad code same-origin with this site, able to read the customer's sign-in session, so it was not done. The safe fix is to serve the ad page from a separate address, where `allow-same-origin` only gives it its own origin. The project's other Vercel addresses are behind Vercel's login, so that needs a decision. Meanwhile the fill check counts only a real image, canvas or video, or an http(s) frame, so the slot shows the note instead of a blank box. One of the ads served in the test was a large "DOWNLOAD" button, the kind of misleading ad worth filtering in the Adsterra settings.
- **Files:** `src/lib/ads/ads.ts`, `tests/e2e/play-while-waiting.spec.ts`, `docs/test-cases.md`, `docs/development-log.md`.
- **Testing:** see the PR.
- **Branch / PR:** `fix/ad-fill-check`.
- **Known limitations:** No ad shows until the ad page has its own address.
- **Next action:** The lead developer chooses where the ad page lives.

## 2026-11-13 — Live ads show: ad frame moved to a data: URL

- **Phase:** Phase 9 (FR-090).
- **Task:** The lead developer asked to loosen the ad frame's sandbox so ads show.
- **Summary:** The frame now has `allow-same-origin`, which lets the Adsterra loader draw the ad in its inner frame. To keep the ad code away from the customer's sign-in session, the ad page is now loaded from a `data:` URL instead of `srcdoc`. A `data:` page always gets its own opaque origin, even with `allow-same-origin`, while `srcdoc` would have taken this site's origin. Checked with the real unit in a normal browser: both versions showed an ad, but from `srcdoc` the ad code could read a test value in the parent's storage, while from the `data:` URL both storage and the parent page were blocked (SecurityError). No separate ad address is needed.
- **Files:** `src/lib/ads/ads.ts`, `src/components/ads/ad-slot.tsx`, `tests/unit/ad-slot.test.tsx`, `docs/test-cases.md`, `docs/development-log.md`.
- **Testing:** see the PR.
- **Branch / PR:** `fix/ad-frame-data-url`.
- **Known limitations:** Ad content is chosen by Adsterra. Test ads included gambling and "Download" ads, which may need filtering in the Adsterra settings for a café audience.
- **Next action:** The lead developer checks a live ad (MAN-P9-003) and reviews Adsterra's ad-category settings.

## 2026-11-13 — Phase 8: the Android app

- **Phase:** Phase 8 (FR-065 to FR-069, NFR-036).
- **Task:** Build the customer Android app.
- **Summary:** Added `android/`, a Trusted Web Activity built with androidbrowserhelper 2.7.4 and AGP 8.11.1, API 24 to 36 (ADR-035). It opens the live site full screen, with the shop's icon, cream status and navigation bars and a splash. Added `public/.well-known/assetlinks.json` with the package and the release key's SHA-256 fingerprint. The release key was made on the lead developer's machine and kept outside the repository (`android/README.md` says how to sign and back it up). Android lint runs with warnings as errors; the browser's data-management screen is declared and the library's classes keep their names, after the first shrunk build crashed when the library switched that screen on by name. CI gets an Android job that builds an unsigned release APK and runs lint. The signed APK opened the live site on an Android 15 emulator.
- **Files:** `android/**`, `public/.well-known/assetlinks.json`, `.github/workflows/ci.yml`, `tests/unit/android-app.test.ts`, `tests/e2e/pwa.spec.ts`, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/non-functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `docs/evidence/phase-8/android-app/`, `README.md`, `docs/evidence/phase-8-verification.md`.
- **Testing:** see the PR.
- **Branch / PR:** `feat/p8-android-app`.
- **Known limitations:** The address bar hides only after `assetlinks.json` is live. A real phone run (MAN-P8-007, MAN-P8-008) is still to do. Google Play needs a developer account and a closed test first; the APK is shared through GitHub for now.
- **Next action:** Check full screen on the live site, then publish the v1.0.0 release with the APK once the lead developer agrees.

## 2026-11-14 — Phase 8: native Android app (phase 1)

- **Phase:** Phase 8 (FR-065 to FR-069, NFR-036).
- **Task:** The lead developer installed the Trusted Web Activity, saw it was running on Chrome, and asked for a native app.
- **Summary:** Replaced the Trusted Web Activity in `android/` with a native Kotlin and Jetpack Compose app (ADR-036). It has Home, Menu, Orders and Visit tabs, an item options sheet (sizes, flavors, fries flavor mixes, add-ons), a cart kept across restarts, checkout with the website's validation, and order tracking that polls `get_online_order`. Orders go through the website's `/api/orders`, so the server keeps pricing, opening hours and rate limits. Menu mapping, pricing, cart, checkout, order parsing, opening hours and API rules are ported from the website and covered by 32 JVM unit tests. The public Supabase values are read at build time and not committed. Menu photos and the logo are bundled as WebP. Minimum Android rises to 8.0 (API 26). A debug-only mock backend (`android/tools/mock_backend.py`) answers orders in memory so checkout can be tried without touching the live shop. CI now also runs the JVM tests.
- **Files:** `android/**`, `.github/workflows/ci.yml`, `tests/unit/android-app.test.ts`, `docs/decisions.md`, `docs/functional-requirements.md`, `docs/non-functional-requirements.md`, `docs/test-cases.md`, `docs/development-log.md`, `docs/evidence/phase-8-verification.md`, `docs/evidence/phase-8/android-app/`, `README.md`.
- **Testing:** see the PR.
- **Branch / PR:** `feat/p8-native-android`.
- **Known limitations:** No sign-in, loyalty, profile, favorites, reviews, mini-games or ads in the app yet; the Visit tab links to the website's account page. Tracking polls instead of using Realtime. A real phone run (MAN-P8-007, MAN-P8-008) is still to do.
- **Next action:** Google sign-in and the account screens, then mini-games and ads on the order screens.

## 2026-11-15 — Phase 8: native Android app (phase 2: auth, loyalty & account)

- **Phase:** Phase 8 (FR-031 to FR-055, FR-065 to FR-069, FR-098, NFR-036).
- **Task:** Implement native customer authentication and account journeys on top of the Phase 1 ordering app merged in PR #150.
- **Summary:** Added Google OAuth PKCE (`S256`) sign-in via Chrome Custom Tabs returning to `com.brewnicat.connect://auth/callback`, `AndroidKeyStore` AES-256-GCM encrypted token storage (`KeystoreTokenCipher`), automatic token refresh / 401 handling, and a 5th **Account** bottom tab with full native journeys: Rewards & points (`RWD-` counter code redemption + points history), Order history (with live catalog/price Reorder validation & pagination), Favorites (Menu/ItemSheet heart toggles + Favorites list), Profile prefill/editing (`09`/`+639` phone normalization), Shop reviews (guest & signed-in composer + public paginated ratings), and Data Privacy Act correction/deletion requests. Added `AuthTest`, `AccountTest`, `ReorderTest`, and expanded `ApiTest` (46 JVM tests total) plus contract checks `TC-P8-031`–`TC-P8-033`. Extended debug `tools/mock_backend.py` and verified all signed-in & guest flows end-to-end (including cold-restart Keystore decryption and dark mode) on the `bnc_phone` Android 15 emulator. Added `com.brewnicat.connect://auth/callback` to Supabase Auth's redirect allowlist.
- **Files:** `android/**`, `tests/unit/android-app.test.ts`, `README.md`, `docs/{decisions,functional-requirements,test-cases,development-log}.md`, `docs/evidence/phase-8-verification.md`, `docs/evidence/phase-8/android-app/`.
- **Testing:** see the PR.
- **Branch / PR:** `feat/p8-native-auth`.
- **Known limitations:** Real Google OAuth consent (`MAN-P8-009`) needs an interactive Google account on device; native mini-games and ads follow in phase 3 (`feat/p8-native-games-ads`).
- **Next action:** Phase 3 (mini-games popup and waiting/completed order ads for both Android and website).

## 2026-11-15 — Phase 8 & 9: waiting mini-games popup and waiting/completed order ads

- **Phase:** Phase 8 & Phase 9 (FR-065, FR-066, FR-089, FR-090).
- **Task:** Add in-place mini-games popups for waiting orders (`pending`, `accepted`, `preparing`) and show consent-gated 300x250 Adsterra ads only in mini-games and on waiting or `completed` order views across both the website and native Android app.
- **Summary:** On the website, `PlayWhileYouWait` adds a **Play popup** button opening a viewport-portal modal (`createPortal` with `<GamesView embedded />`) alongside the `/games` link, `src/lib/ads/ads.ts` removes `/orders` from `AD_FREE_PREFIXES` and adds `shouldShowOrderAd(status)`, `src/app/orders/[reference]/page.tsx` renders `<AdSlot />` on waiting and `completed` orders only, and `PRIVACY_POLICY_UPDATED` bumps to `2026-11-15`. On native Android, bundled Aseprite cat sprite sheets (`cat_oreo.png`, `cat_latte.png`, `cat_kulas.png`) power crisp pixel art (`FilterQuality.None`) in `MiniGamesDialog` (backed by `mini_game_status` and `play_mini_game` RPCs), which auto-opens once for newly placed waiting orders, and `AdsterraAdCard` renders inside an opaque `data:` URL `WebView` with `@JavascriptInterface` fill detection (retained via R8 keep rule in `proguard-rules.pro`) only on waiting and `completed` orders. Extended `tools/mock_backend.py` (`/mock-ad/`, mini-game RPCs, `BNC-PAST23`) and verified all waiting, ready, completed, light/dark, and consent toggle flows end-to-end on the `bnc_phone` Android 15 emulator (`TC-P8-037`) plus Chromium Playwright (`TC-P9-050`, `TC-P9-053`) and JVM/Vitest tests (`TC-P8-035`, `TC-P8-036`).
- **Files:** `src/{lib/ads/ads.ts,components/ads/ad-slot.tsx,components/games/{games-view.tsx,play-while-you-wait.tsx,cat-cups.tsx},app/orders/[reference]/page.tsx,config/privacy.ts}`, `android/{app/build.gradle.kts,app/proguard-rules.pro,app/src/main/res/drawable-nodpi/cat_{oreo,latte,kulas}.png,app/src/main/java/com/brewnicat/connect/{data/{Ads,Games,Store,Api}.kt,ui/{AppViewModel.kt,screens/{AdCard,GamesDialog,OrdersScreen}.kt}},tools/mock_backend.py,app/src/test/...}`, `tests/{unit/{ad-slot,privacy-page,order-confirmation-page,android-app}.test.*,e2e/play-while-waiting.spec.ts}`, `README.md`, `android/README.md`, `docs/{decisions,functional-requirements,security-and-privacy,test-cases,development-log}.md`, `docs/evidence/phase-8-verification.md`, `docs/evidence/{phase-8/android-app,phase-9/play-while-waiting}/`.
- **Testing:** see the PR.
- **Branch / PR:** `feat/p8-native-games-ads`.
- **Known limitations:** Real Adsterra ads load only when `NEXT_PUBLIC_AD_KEY` is configured at build time and a non-headless browser/device accepts the consent prompt (`MAN-P9-003`). Real phone release installation (`MAN-P8-007`) and live Google OAuth consent (`MAN-P8-009`) remain manual.
- **Next action:** Open PR for `feat/p8-native-games-ads`, verify CI checks, squash-merge into `main`, and await owner/lead approval before publishing the v1.0.0 GitHub release with `BrewNiCatConnect.apk`.

## 2026-11-16 — Phase 8: Android UI redesign

- **Phase:** Phase 8 (FR-066, NFR-036).
- **Task:** The lead developer found the native app generic and "still a stock Material app" and asked for it to be rebuilt on Apple's iOS 27 UI Kit (Sketch community file). Change the look without changing any behaviour.
- **Summary:** Removed Material 3 completely and added a small Compose Foundation design system in `ui/kit` that follows the iOS 27 kit: system colours and grouped backgrounds (light `#F2F2F7`, dark `#000`/`#1C1C1E`), the brand green as the tint, the kit's type scale with title tracking tuned for Inter, large titles that collapse into a glass navigation bar, inset grouped lists and cells, capsule buttons, segmented controls, steppers, switches, bottom sheets and alerts, and a floating glass tab bar with a cart pill. Glass uses Haze (real blur on Android 12+, a tinted fill below). Every screen was rebuilt on the kit: Home, Menu (capsule category tabs), item sheet, Cart, Checkout, Orders, order tracking, the mini-games sheet, the ad consent card, Account (Settings-style), Order history, Favorites, Profile, Rewards, Points history, Shop reviews, Data requests and Visit. Inter stands in for SF Pro and Lucide for SF Symbols (`android/THIRD_PARTY_NOTICES.md`). No data, API or navigation logic changed; Custom Tabs sign-in and the ad WebView isolation are unchanged.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/ui/{BrewApp.kt,kit/*,screens/*}`, `android/app/src/main/res/font/inter.ttf`, `android/app/build.gradle.kts`, `android/{README,THIRD_PARTY_NOTICES}.md`, `docs/{functional-requirements,test-cases,development-log}.md`, `docs/evidence/phase-8/android-app/redesign-*.png`.
- **Testing:** `testDebugUnitTest`, `assembleRelease` and `lintRelease` pass (0 errors, 0 warnings); `tests/unit/android-app.test.ts` passes. On the `bnc_phone` emulator (Android 15) with `tools/mock_backend.py`, every screen was walked in light and dark mode, an order was placed, the games sheet opened and Cat cups was won (TC-P8-038). A duplicate-key crash in Order history (two history rows with the same id) was found and fixed during the walk.
- **Branch / PR:** `feat/android-ui-redesign`, PR #153.
- **Known limitations:** Below Android 12 the glass is a tinted fill, not a blur. The website has no matching redesign yet (follow-up).
- **Next action:** Free-play arcade games for the waiting popup (separate PR, `feat/android-arcade`).

## 2026-11-17 — Phase 8: Android arcade games

- **Phase:** Phase 8 (FR-066, NFR-036).
- **Task:** The lead developer found the waiting-order mini-games "so simple and too repetitive" and asked for more games that are fun to play.
- **Summary:** Added five free-play arcade games under **Just for fun** in the games sheet: Treat Catcher (drag the cat to catch fish and milk tea, dodge chilis), Whack-a-Mouse (golden mice and combos), Cup Stack (drop sliding cups, the tower narrows on every miss), Paw Says (repeat a growing pattern) and Cat Match (16-card memory, fewest moves wins). Each opens full screen on the iOS 27 kit with the order status kept on top, freezes while the app is in the background, and keeps a personal best on the device. They send nothing to the server and award no points; Cat cups and Lucky paw stay the only points games (FR-089). The game rules are plain Kotlin in `data/Arcade.kt` so they are unit tested on the JVM. A score of zero never counts as a new best.
- **Also fixed:** on pages with a glass bottom bar (Checkout, Profile), the bar covered the form fields while the keyboard was open, so the next field could not be tapped. `Page` now hides the bar while the keyboard is open (TC-P8-041).
- **Files:** `android/app/src/main/java/com/brewnicat/connect/{data/Arcade.kt,data/Store.kt,ui/AppViewModel.kt,ui/games/*,ui/screens/GamesDialog.kt,ui/screens/OrdersScreen.kt,ui/kit/Page.kt}`, `android/app/src/test/java/com/brewnicat/connect/data/ArcadeTest.kt`, `android/README.md`, `docs/{functional-requirements,test-cases,development-log}.md`, `docs/evidence/phase-8/android-app/arcade-*.png`.
- **Testing:** `testDebugUnitTest` (including 16 `ArcadeTest` cases), `assembleRelease` and `lintRelease` pass. On the `bnc_phone` emulator (Android 15) with `tools/mock_backend.py`, an order was placed and all five games were played in light and dark mode (TC-P8-040), and Checkout was filled in with the keyboard open (TC-P8-041).
- **Branch / PR:** `feat/android-arcade`.
- **Known limitations:** Personal bests stay on the device and are not synced to the account. The website has no arcade yet.
- **Next action:** Ask the owner and lead before publishing the v1.0.0 GitHub release with `BrewNiCatConnect.apk`.

## 2026-11-17 — Phase 8: Android ad links open only on a tap

- **Phase:** Phase 8 (FR-090, NFR-036).
- **Task:** The lead's review of the Android code on `main` (`Auth.kt`, `Account.kt`, `AdCard.kt`).
- **Summary:** The ad WebView opened every `http(s)` navigation in Chrome Custom Tabs, including redirects an ad fires by itself without a tap. Such an ad could keep pushing the customer out of the app. Now only a navigation that comes from a tap (`WebResourceRequest.hasGesture()`) opens a page, and any other navigation is blocked. The rest of the review found no issues:
  - Sign-in exchanges a code only with the PKCE verifier kept encrypted on the device, so a forged callback link cannot sign anyone in.
  - Account calls go through Supabase REST under RLS.
  - The JavaScript bridge only reports that an ad filled the frame.
  - File and content access stay off.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/ui/screens/AdCard.kt`, `tests/unit/android-app.test.ts`, `docs/{test-cases,development-log}.md`.
- **Testing:** `npx vitest run tests/unit/android-app.test.ts` (TC-P8-042); `./gradlew testDebugUnitTest assembleRelease lintRelease`.
- **Branch / PR:** `fix/android-ad-tap-only`.
- **Known limitations:** On the website's offline page, the logo and footer images show as broken because they are not cached (seen in PR #148's MAN-P8-022 screenshot). This is a web follow-up.
- **Next action:** Ask the owner and lead before publishing the v1.0.0 GitHub release with `BrewNiCatConnect.apk`.

## 2026-11-17 — Phase 8: Android app v1.0.0 released

- **Phase:** Phase 8 (FR-065 to FR-069, NFR-036).
- **Task:** The lead approved publishing the v1.0.0 GitHub release.
- **Summary:**
  - Built the signed release APK from `main` at `b19bf70` with the release key, which is kept outside the repository.
  - Checked that its certificate SHA-256 matches the live `assetlinks.json`.
  - Installed it on a freshly wiped emulator: it showed the live menu and opening hours.
  - Published [v1.0.0](https://github.com/eendor/Brew-ni-Cat-Connect/releases/tag/v1.0.0) with `BrewNiCatConnect.apk` (2.7 MB, SHA-256 `35f1a44f…8e6166`), then downloaded the asset again and compared its checksum (TC-P8-043).
  - The README now links the download. The Phase 8 QA rows that waited on the release are updated.
- **Files:** `README.md`, `docs/{test-cases,development-log}.md`.
- **Testing:** `apksigner verify --print-certs`; `./gradlew testDebugUnitTest assembleRelease lintRelease`; emulator smoke test (Home, Menu); checksum of the downloaded asset.
- **Branch / PR:** `docs/v1.0.0-release`.
- **Known limitations:** The app is not on Google Play yet, so updates come from GitHub releases signed with the same key. There are no push notifications (FR-070 is deferred).
- **Next action:** Run MAN-P8-007 to MAN-P8-009, MAN-P8-023 and MAN-P8-024 on a real Android phone with the released APK.

## 2026-11-17 — Phase 9: owner-managed rewards and prizes, one-time codes

- **Phase:** Phase 9 (FR-088, FR-091; FR-055, FR-089 updated).
- **Task:** Finish Phase 9. The owner left the reward rules to the team.
- **Summary:**
  - Migration `20261117120000_shop_rewards_and_codes.sql`: rewards and prizes are rows of `public.shop_rewards`, which only staff can write, with a cost or a chance out of 1000, an optional stock and an optional daily limit. The 11 rewards are carried over unchanged.
  - Redeemed rewards (30 days) and won prizes (7 days) get one-time codes in `public.reward_codes`. Staff check and use them with `public.verify_reward_code()`, which refuses used, expired and unknown codes. Old codes from the points history are carried over.
  - Website: the rewards page shows sold-out, claimed-today and low-stock rewards and a My codes list; `/games` lists the prizes and shows a won prize's code. Both still work before the migration is applied.
  - The owner's Rewards screen and the code check are in the POS web app (`Brew-ni-Cat-POS`), per ADR-017 and ADR-037.
- **Files:** `supabase/{migrations,rollbacks}/20261117120000_shop_rewards_and_codes.sql`, `src/lib/loyalty/{types,format,loyalty-client}.ts`, `src/lib/games/games.ts`, `src/components/loyalty/rewards-view.tsx`, `src/components/games/games-view.tsx`, `tests/database/{shop-rewards,loyalty}.test.ts`, `tests/unit/{reward-codes,loyalty-view}.test.tsx`, `docs/{functional-requirements,test-cases,database-design,decisions,development-log}.md`.
- **Testing:** `npx vitest run tests/database` (TC-P9-054 to TC-P9-060, plus TC-P5-106 and TC-P5-108 updated for the table and the longer codes); `npx vitest run tests/unit/reward-codes.test.tsx` (TC-P9-061 to TC-P9-064); `tsc`, `eslint`, docs validator.
- **Branch / PR:** `feat/phase9-rewards-codes`.
- **Known limitations:** The migration is not applied to the live database yet; it needs the lead's OK. The Android app shows the rewards and games as before and doesn't list codes or prizes yet. MAN-P9-004 needs the live migration.
- **Next action:** Apply the migration with the lead's OK, then run MAN-P9-004 with the POS Rewards screen.

## 2026-11-17 — Messenger: careful "are you open?" when the counter is quiet

- **Phase:** Phase 7 follow-up (FR-112).
- **Task:** On days the shop closed without the Closed today switch (for example after selling out), the assistant told customers it was open.
- **Summary:** New `public.shop_counter_active_today()` says whether the POS has a sale today (Manila). Live data showed a sale on every open day and none on the closed ones. With no sale 90 minutes or more after opening, the open-now reply and the Gemini facts say "We should be open now until …, but the counter hasn't had an order yet today" and point to Talk to staff. If the check fails, the answer is the same as before.
- **Files:** `supabase/{migrations,rollbacks}/20261117130000_counter_active_today.sql`, `src/lib/messenger/{shop-time,replies,assistant,events,deps}.ts`, `tests/database/counter-active.test.ts`, `tests/unit/messenger-{events,smart-replies}.test.ts`, docs.
- **Testing:** TC-P9-065 to TC-P9-067; all messenger unit tests (395) pass; `tsc`, `eslint`, docs validator.
- **Branch / PR:** `feat/messenger-counter-aware`.
- **Known limitations:** The migration needs the lead's OK before it is applied live; until then the replies are unchanged. Turning on the Closed today switch, or posting on the Page that the shop is closed, is still the sure way.
- **Next action:** Apply the migration.

## 2026-11-17 — Android app on the website, with in-app updates

- **Phase:** Phase 9 (FR-116, FR-117, ADR-038).
- **Task:** Host the Android app on the website itself and let it update itself.
- **Summary:**
  - Website: the signed APK and `latest.json` are in `public/android/`; the home page has an Android app section with Download for Android, and the footer an Android app link. `latest.json` is never cached.
  - Android 1.0.1 (version code 4): checks `latest.json` when it opens and from Account → App version, shows Update available with Update and Later, downloads the APK from the same site, checks its SHA-256 and opens Android's installer. It asks once for permission to install updates and finishes when the customer comes back.
  - Built with the same release key as 1.0.0 (same certificate digest).
- **Files:** `public/android/*`, `src/config/android-app.ts`, `src/components/android/android-app-section.tsx`, `src/components/ui/icons.tsx`, `src/components/layout/site-footer.tsx`, `src/app/page.tsx`, `next.config.ts`, `android/app/src/main/java/com/brewnicat/connect/data/{AppUpdate,AppInstaller,Store}.kt`, `ui/{AppViewModel,BrewApp}.kt`, `ui/screens/AccountScreen.kt`, `MainActivity.kt`, `AndroidManifest.xml`, `res/xml/update_paths.xml`, `android/README.md`, tests, docs.
- **Testing:** TC-P9-068 to TC-P9-071; TC-P8-024 and TC-P4-030 updated; `gradlew testDebugUnitTest lintRelease`; `vitest`, `tsc`, `eslint`, docs validator.
- **Branch / PR:** `feat/android-self-update`.
- **Known limitations:** Phones on 1.0.0 must install 1.0.1 by hand once. MAN-P9-005 needs a later build to update to.
- **Next action:** For each release, follow android/README.md → Release.

## 2026-11-17 — POS updates checked against a published SHA-256

- **Phase:** Phase 9 (FR-118, ADR-038).
- **Task:** The POS installed whatever file `app_release.apk_url` pointed at.
- **Summary:** Migration `20261117140000_app_release_sha256.sql` adds `public.app_release.sha256` (lowercase hex, checked). POS build 10150 (`Brew-ni-Cat-POS`) hashes the APK while downloading and installs it only when it matches; a mismatch or a missing hash deletes the file and says so. Applied live with the lead's OK.
- **Files:** `supabase/{migrations,rollbacks}/20261117140000_app_release_sha256.sql`, `tests/database/app-release-sha.test.ts`, docs; POS: `service/{ApkChecksum,AppUpdateManager}.kt`, `domain/model/UpdateInfo.kt`, `ui/components/AppUpdateGate.kt`, `ApkChecksumTest.kt`, `RELEASE_INSTRUCTIONS.md`.
- **Testing:** TC-P9-072, TC-P9-073; POS `testDebugUnitTest`; docs validator.
- **Branch / PR:** `feat/app-release-sha256` (Connect), `feat/update-sha256` (POS).
- **Known limitations:** Tablets on 10149 and older don't check the hash; they update to 10150 as before, and check from then on. Every new `app_release` row must carry `sha256` or the tablets on 10150+ won't install it.
- **Next action:** Run MAN-P9-006.

## 2026-11-17 — Google profile photos on accounts and reviews (FR-119)

- The account home, the header account menu and the review form show the customer's Google profile photo, with initials when there is none.
- Reviews can show the photo. "Show my Google photo with my review" is on by default; posting with it off clears the photo. `post_review` reads the address from Supabase Auth, never from the request, and keeps it only when it is on `lh3.googleusercontent.com` (migration `20261117150000_google_profile_photos.sql`, rollback included). The old two-argument call still works.
- Android 1.0.2 (versionCode 5) shows the photo on the Account tab and on reviews, with the same switch, through a small loader limited to Google's photo server and 512 KB. Published in `public/android/` so installed apps offer the update.
- Privacy policy updated (2026-11-17). Tests TC-P9-074 to TC-P9-083 pass; MAN-P9-007 is left for a real Google account.

## 2026-11-17 — Android 1.0.3: release build without its Supabase settings

- 1.0.2 was built in a clean worktree without `.env.local`, so it shipped with no Supabase address or key. It installed and updated, but sign-in was greyed out and the menu showed as unavailable. Found when the lead's phone updated.
- 1.0.3 (versionCode 6) is the same code built with the settings. 1.0.2 can still read `latest.json` from the website, so it offers 1.0.3 itself.
- `app/build.gradle.kts` now refuses a signed release build when `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is missing. The release steps in `android/README.md` now include installing the build and signing in once before publishing.

## 2026-11-17 — Phase 9 manual checks

- MAN-P9-004 (POS Rewards & Codes) and MAN-P9-007 (Google profile photos) passed, run by the lead developer.
- MAN-P9-005 and MAN-P9-006 partly passed: in-app updates to Connect 1.0.2 and 1.0.3 and to POS 10150 worked on real devices. Installing over 1.0.0 from the home page and the wrong-hash refusal were not run.

## 2026-11-18 — Promo video for the website and the app

- Added `promo/`, a Remotion project that renders a 44-second ad in landscape (1920×1080) and vertical (1080×1920). It shows the menu photos, the live website, the Android app and its arcade games, the café cats, and ends with the website address and location.
- It has its own `package.json` and is excluded from the website's TypeScript, ESLint and Prettier checks, so the website build is unchanged. Rendered MP4s stay out of Git (`promo/out/`).
- **Testing:** `npx tsc -p promo`, both compositions rendered and checked frame by frame.
- **Known limitations:** The app screenshots come from the mock backend, so the small "Open now · until 11:59 PM" line in them shows mock hours.

## 2026-11-18 — Promo video soundtrack

- The promo video now has music and sound effects, all synthesised by `promo/scripts/make-audio.py`, so there is nothing to license. The music drops on the "Now on Android" scene; the effects follow the animations (`promo/src/Soundtrack.tsx`).
- **Testing:** `npx tsc -p promo`; rendered both compositions and checked the audio track (no clipping, about −14 dB RMS).

## 2026-11-18 — Opening date corrected to June 8, 2026

- The owner said the shop opened on June 8, 2026, not June 12. The About content now says June 8: the website's copy (`fallback-pages.ts`) and migration `20261118120000_opening_date_june_8.sql` (rollback included), which changes only the date and the "opened on" sentence, and nothing if the owner already changed the date.
- Notes about the Facebook Page's chats "since 2026-06-12" are about the Page and were left as they are.
- **Testing:** TC-P9-084, TC-P9-085; site-content and About page tests.

## 2026-11-18 — Opening date applied to the live database

- **Task:** With my approval, apply `20261118120000_opening_date_june_8.sql` live.
- **Summary:** Ran it once inside a transaction that was rolled back, then applied it and recorded it in `supabase_migrations.schema_migrations`. The live About content says June 8, 2026, and the live About page shows it once the 60-second cache refreshed. No other app (Android, POS) stores the opening date.
- **Testing:** live query of `public.site_content` (`openedOn` 2026-06-08, story updated, audit row written); I checked the live site.
- **Next action:** none.

## 2026-11-18 — Next.js 16.4.5 security update

- **Phase:** Maintenance (security).
- **Task:** The build warned about Next.js security issues; the lead approved the upgrade.
- **Summary:** `npm audit` flagged Next.js 16.4.2 for two moderate advisories (GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8, cache leaks across root params with `use cache`; this app doesn't use `use cache` or `unstable_cache`). Upgraded `next` and `eslint-config-next` to 16.4.5, the first fixed patch release that is more than two weeks old (16.4.6 came out 9 days ago). The production audit now finds no vulnerabilities. 19 dev-only advisories (test and build tools) remain, none critical; they were there before and are separate work.
- **Files:** `package.json`, `package-lock.json`, `docs/development-log.md`.
- **Testing:** `npm run audit`, `npm run typecheck`, `npm run lint`, all 1169 unit tests, `npm run build`; the built app served `/`, `/menu`, `/about`, `/gallery` and `/games`.
- **Known limitations:** None.

## 2026-11-18 — Full 3D effects on every device, smooth and sharp

- **Phase:** Phase 4 (NFR-001), polish.
- **Task:** I saw blurry, plain 3D on phones and on the laptop but full effects on the PC, and asked for full effects on all devices with a smooth frame rate.
- **Summary:** Phones and integrated GPUs got the lite tier: no effects and 1× pixels (0.75× when slow). Measured on the Intel UHD laptop at 1080p, the full tier ran at 12–22 fps, and switching each effect off showed 4× MSAA on the post-processing target cost the most. It is replaced by an SMAA pass (Home 22 → 46 fps, Menu 18 → 35 with every effect on). Every device now gets the full tier (the lead's call), phones with depth of field too, at up to 2× on phones and 1.5× elsewhere; lite is only `?quality=lite`, and lite notes saved by older versions are cleared (that note kept the lead's laptop on lite after the first fix). Slow scenes give up shadows' redraw rate and refraction size first, then depth of field, then the pixel ratio a step at a time (`pixelSteps`, never below 1×), and the glow last; still slow, a scene keeps what it has left. With that, the laptop runs Home at 57 fps, Menu 42, About 67 and Gallery 60 with full effects. ADR-014 has a dated note.
- **Files:** `src/components/three/engine/{runtime,renderer,post}.ts`, `src/components/three/scenes/{menu-hero,showcase,ambient}.ts`, `tests/unit/three-{frame-pacing,phone-tier}.test.ts*`, `docs/{decisions,test-cases,development-log}.md`.
- **Testing:** TC-P4-278 and TC-P4-279 (new), TC-P4-186, TC-P4-190 and TC-P4-191 updated; all 955 unit tests; the 3D unit tests, `npm run typecheck`, `npm run lint`, `npm run build`; frame rates measured in Chromium on the laptop's GPU with a production build.
- **Known limitations:** Not measured on a phone yet; there the frame budget steps effects down if frames run slow.

## 2026-11-19 — Remaining manual checks and live migrations

- **Task:** Close out the checks left open from Phase 9 and the 3D update.
- **Summary:** I ran the remaining device and account checks and they all passed: MAN-P9-003 (Adsterra unit active, a real ad on `/games` on a phone), the rest of MAN-P9-005 (installing over 1.0.0 from the home page) and the rest of MAN-P9-006 (the POS tablet refuses an update with the wrong hash). I also checked the 3D scenes on my phone. On the live database, `20261117130000_counter_active_today.sql` and `20261117160000_order_box_and_messenger_phone.sql` are both applied.
- **Files:** `docs/test-cases.md`, `docs/development-log.md`.
- **Testing:** manual checks on real devices and the live database, done by me.
- **Next action:** none.

---

## 2026-11-19 — Fix the flaky order page test TC-P5-064

- **Task:** Trello "Fix flaky web test TC-P5-064". It failed once in CI on PR #156 with `expected '' to be 'order:…'`.
- **Summary:** The test checked the realtime channel name as soon as "pending" showed, but the page can render before its subscription effect runs. It also called the status handler with `?.()`, which does nothing if the subscription isn't set up yet. The test now waits until the channel name and the handler are both set before it simulates the shop's status changes. The page code is unchanged.
- **Files:** `tests/unit/order-confirmation-page.test.tsx`, `docs/development-log.md`.
- **Testing:** `npx vitest run tests/unit/order-confirmation-page.test.tsx` 10 times in a row (11 of 11 passed each time); `eslint`, `prettier --check` and `tsc --noEmit`.
- **Known limitations:** The failure was never reproduced locally, so the fix follows from reading the test, not from a failing run.
- **Next action:** Watch CI on this PR and the next few.

---

## 2026-11-19 — Terms of Use page

- **Phase:** Phase 9 (FR-120, new).
- **Task:** Trello "Terms of use page and LICENSE owner". Privacy was covered; `/terms` was missing.
- **Summary:** I added `/terms` with the same layout as the Privacy Policy and a "Terms of Use" link in the footer next to "Privacy Policy". It covers orders and payment, accounts, points and rewards, mini-games and ads, reviews, contact and changes. It states only what the site actually does: the website and app take no payments (cash or GCash at the shop), Place order checks prices against the current menu, rider delivery is arranged by the customer, and each reward or prize code works once and expires after 30 or 7 days. The points rule and weekly limit are owner settings, so the terms point to the rewards page instead of repeating numbers that can change. The section helpers moved from the privacy page to `src/components/legal/policy-parts.tsx` so both pages share them.
- **Files:** `src/app/terms/page.tsx`, `src/config/terms.ts`, `src/components/legal/policy-parts.tsx`, `src/app/privacy/page.tsx`, `src/components/layout/site-footer.tsx`, `tests/unit/{terms-page,site-footer}.test.tsx`, `docs/{functional-requirements,test-cases,development-log}.md`, `scripts/validate_phase0_docs.py` (expects FR-120).
- **Testing:** `npx vitest run tests/unit` (96 files, 957 tests passed, including TC-P9-086 and TC-P9-087); `tsc --noEmit`; `eslint` on the changed files; `prettier`; `python3 scripts/validate_phase0_docs.py`.
- **Update (same day):** The shop owner approved the wording and left the license to me. I kept the proprietary, all-rights-reserved terms with the copyright held by the project contributors, removed the "Interim" label and the TODO from `LICENSE`, and marked ADR-005 final (`LICENSE`, `README.md`, `docs/decisions.md`).
- **Known limitations:** The Android app has no link to the terms yet.
- **Next action:** Merge.

---

## 2026-11-19 — Ratings for each menu item

- **Phase:** Phase 9 (FR-121, new).
- **Task:** Trello "Ratings for each menu item". The take-out box, bottled water and cat treats must never be rateable.
- **Summary:** I added `public.item_ratings` with one rating per customer per item, saved only through `public.rate_item`. It accepts 1 to 5 stars only for an item in one of the customer's completed online orders, and refuses the take-out box, bottled water and anything in or named Cat Treats with the same name rule the website menu already uses to hide them. `public.item_rating_summary()` gives everyone each item's average and count without who rated. The menu cards show a star, the average and the count when an item has ratings; if ratings fail to load, the menu shows without them. In order history, each item of a completed order that is on the website menu gets five star buttons that save on tap and show the customer's earlier rating. The page offers stars only for items on the website menu, so the shop-only items never get them, and the database refuses them anyway.
- **Files:** `supabase/{migrations,rollbacks}/20261119120000_item_ratings.sql`, `src/lib/menu/item-ratings.ts`, `src/components/account/{item-rating-control,order-history-view}.tsx`, `src/components/menu/{menu-catalog,menu-item-card}.tsx`, `src/app/globals.css`, `tests/database/item-ratings.test.ts`, `tests/unit/item-ratings{,-service}.test.ts*`, `scripts/validate_phase0_docs.py`, `docs/{functional-requirements,test-cases,database-design,development-log}.md`.
- **Testing:** TC-P9-088 to TC-P9-095 (new); all 98 unit test files (961 tests) and all 22 database test files (218 tests); `npm run typecheck`, `npm run lint`, `npx prettier --check .`, `npm run build`, `python3 -I scripts/validate_phase0_docs.py`.
- **Known limitations:** The migration is not applied live yet, so the live site shows no stars and rating answers with an error until it is. The Android app doesn't show or take item ratings yet. MAN-P9-008 is not run.

---

## 2026-11-19 — Item ratings applied to the live database

- **Task:** As the lead, apply `20261119120000_item_ratings.sql` live.
- **Summary:** I checked the live database first: no `item_ratings` table yet, `private.stamp_row` present, 17 items. I ran the migration once in a transaction that was rolled back. In that run, exactly three live items were blocked from rating: Cat Treats, Bottled Water and Take-out Box. The other 14 were rateable, a call with no signed-in customer answered `unauthorized`, and RLS was on. I then applied it, recorded it in `supabase_migrations.schema_migrations` with its rollback, and reloaded the PostgREST schema cache.
- **Testing:** live queries confirmed the table exists and the migration is recorded. Through the public REST API as a guest, `item_rating_summary` answered 200 with `[]`, `rate_item` was refused (42501), and reading `item_ratings` was refused (42501).
- **Known limitations:** MAN-P9-008 still needs a customer with a completed order to rate an item on the live site.
- **Next action:** Run MAN-P9-008 after the next completed online order.

---

## 2026-11-19 — Live check of item ratings (MAN-P9-008, partly)

- **Task:** Run MAN-P9-008 on the live site.
- **Summary:** The only completed online order on the live database is a guest order, so no customer can rate yet. I checked the server side in a live transaction that was rolled back. I added a temporary completed order with a rateable item and Cat Treats for an existing customer and acted as that customer. Rating 4, then 5, left one rating of 5. The customer read back only that rating, and a guest saw an average of 5.0 from 1. Cat Treats answered `not_rateable` and an item never ordered answered `not_ordered`. Afterwards no ratings and no temporary order were left. The live `/menu` loads the summary (200), shows 14 items with no stars yet and none of the shop-only items, and logs no console errors on a phone or a desktop. I also changed the 2026-11-18 3D entry to first person.
- **Testing:** live SQL through the Management API; headless Chromium against `https://brew-ni-cat-connect.vercel.app/menu` at 390×844 and 1440×900.
- **Known limitations:** A signed-in customer tapping stars on the live site is still not observed.
- **Next action:** Rate an item after the next completed online order from a signed-in customer.

---

## 2026-11-19 — Android: won prizes and My codes

- **Phase:** Phase 9 (FR-091).
- **Task:** Trello "Android: show won prizes and My codes".
- **Summary:** After a Cat Cups or Lucky Paw play that wins a prize, the app now adds "You won {prize}! Code {code} · Use by {date}" to the result and says the code is saved in Rewards. Rewards has a new "My codes" list with the customer's reward and prize codes, newest first: each shows its name, the code, where it came from ("Won in a game" or "Redeemed with points"), the use-by date and "Ready to use", "Used" or "Expired"; used and expired codes are struck through. The status rule is the same as the website's. If the codes can't load, Rewards still shows points and rewards, and a database without the codes table gives an empty list.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/data/{Games,Account,Api}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/AppViewModel.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/screens/{GamesDialog,RewardsScreen}.kt`, `android/app/src/test/java/com/brewnicat/connect/data/{GamesTest,AccountTest}.kt`, `docs/{functional-requirements,test-cases,development-log}.md`.
- **Testing:** `./gradlew -q testDebugUnitTest lintDebug` with JDK 21 (78 JVM tests passed, including TC-P9-096 and TC-P9-097; lint clean).
- **Known limitations:** The app version is still 1.0.3; this reaches phones with the next APK release.
- **Next action:** Merge, then include it in the next Android release.

---

## 2026-11-19 — Android: foodpanda-style home screen (owner's drawing)

- **Phase:** Phase 9 (FR-122, new).
- **Task:** Trello "Owner: foodpanda-style home screen (his drawing)". I built it in the Android app first, since the drawing is a phone app layout.
- **Summary:** The home screen now follows the drawing. At the top is a points chip ("Sign in to earn points" or the balance) that opens Rewards, or Account when signed out. Below it are six large tiles: The Menu, About, Gallery, Games, Contact and Reviews. The Menu opens the Menu tab, Games opens the games sheet, Contact opens Visit, Reviews opens the reviews, and About and Gallery open those pages on the website. Then comes one swipe row per menu category, in menu order: each product card has the photo, the name, its flavors (or its sizes when it has no flavors), "From ₱…" and a "Sold out" badge when the shop marks it unavailable; tapping it opens the item's options. The order tracker row and "How ordering works" stay. The old hero banner and the "Customer favorites" row are replaced by the tiles and the category rows. The bottom tab bar already has Home and Orders, so it is unchanged.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/data/HomeRows.kt` (new), `android/app/src/main/java/com/brewnicat/connect/ui/screens/HomeScreen.kt`, `android/app/src/test/java/com/brewnicat/connect/data/HomeRowsTest.kt` (new), `scripts/validate_phase0_docs.py` (FR-122), `docs/{functional-requirements,test-cases,development-log}.md`.
- **Testing:** `./gradlew -q testDebugUnitTest lintDebug` with JDK 21 (lint clean, TC-P9-098 and TC-P9-099 pass); a debug build on the `bnc_phone` emulator against the live menu, where I checked the screenshots of the tiles and the category rows and that the Games tile opens the games sheet.
- **Known limitations:** The top shows loyalty points, not coins, until the coins card is done. Products without a bundled photo show the logo until the photos card is done. The website home screen is not changed. The app version is still 1.0.3.
- **Next action:** Merge; add coins and product photos when those cards are done; include it in the next Android release.


## 2026-11-19 — Website: free-play arcade games

- **Phase:** Phase 9 (FR-123, new).
- **Task:** The five arcade games were only in the Android app; I added them to the website.
- **Summary:** The games page and the order page's games popup now have a **Just for fun** arcade below the points games, with the same five games and rules as the app: Treat Catcher, Whack-a-Mouse, Cup Stack, Paw Says and Cat Match. Anyone can play, signed in or not. The games run in the browser, send nothing to the server and award no points, so Cat cups and Lucky paw stay the only points games (FR-089). Each game keeps a personal best in the browser only (`bnc-arcade-best-*`); a zero never counts, and fewer moves is better for Cat Match. The rules are a plain TypeScript port of the app's `Arcade.kt` (`src/lib/games/arcade.ts`) with an injected random source, so they are unit tested. Treat Catcher follows a finger or the mouse and the arrow keys; Cup Stack drops on a tap or Space; holes, pads and cards are labelled buttons. A game pauses while the tab is hidden. The boards use the site's colour tokens so night mode follows the site's own toggle. The privacy page now lists the arcade bests under "What stays on your device" (updated 2026-11-19).
- **Files:** `src/lib/games/arcade.ts` (new), `src/components/games/{arcade-games,arcade-section}.tsx` (new), `src/components/games/games-view.tsx`, `src/app/privacy/page.tsx`, `src/config/privacy.ts`, `tests/unit/{arcade.test.ts,arcade-section.test.tsx}` (new), `tests/unit/privacy-page.test.tsx`, `tests/e2e/games.spec.ts`, `scripts/validate_phase0_docs.py` (FR-123), `docs/{functional-requirements,test-cases,development-log}.md`, `docs/evidence/phase-9/games/arcade-*.png`.
- **Testing:** `npx tsc --noEmit`, `npx eslint src tests/unit`, `npx prettier --check .`, `npx vitest run` (1187 of 1188 passed in the full run; the one failure, `checkout.test.tsx` TC-P3-CHK-005, passed in three separate runs with and without this change, so it is a timing flake under load), `npm run build`, `python3 -I scripts/validate_phase0_docs.py` (PASS), and `CAPTURE_EVIDENCE=1 npx playwright test tests/e2e/games.spec.ts --project=chromium` (3 passed, including TC-P9-102, which plays a real Cup Stack round to the end at 390 wide). Locally that run needs `NEXT_PUBLIC_SUPABASE_URL` set to the same address as the build, or the mocked sign-in in TC-P9-040 is stored under the wrong key.
- **Known limitations:** The games are drawn with emoji and simple shapes; better 2D graphics for all games on the website and the app are planned for next week (Trello). Bests are not synced to the account.
- **Next action:** Merge; improve the 2D graphics next week.

## 2026-11-19 — Coins replace points (database and website)

- **Phase:** Phase 9 (FR-124, new; changes FR-050 to FR-054 and FR-089).
- **Task:** The owner wants Shopee-style coins instead of points. I recorded the rules we decided on the Trello card: 1 coin per ₱50 counted to 0.1, games paying 0.1 to 0.2 coins a play up to 2 a day with unlimited plays, prizes only on the first 3 plays a day, and the rewards list kept, priced in coins. This is the first of four parts: database and website. Then the Android app, the POS, and spending coins at checkout.
- **Summary:** Migration `20261119130000_coins.sql` turns the ledger and game amounts into `numeric` with one decimal; existing points become coins 1:1. Completed orders now earn `floor(subtotal / 50 × 10) / 10` coins, so ₱125 earns 2.5. `play_mini_game()` no longer refuses plays: it pays what it draws until the day's game coins reach 2, records later plays with 0 coins and no ledger row, and draws for a prize only on the first 3 plays of the Manila day. The status and play answers keep `dailyPlays` and `playsLeft`, now counting prize plays, so the Android app 1.0.3 on customers' phones still stops at 3 plays instead of breaking; newer clients read the new `unlimited`, `dailyCoins`, `coinsToday` and `coinsLeft`. On the website every "points" and "pts" a customer sees now says coins, and a new `roundCoins`/`formatCoins` pair keeps amounts to 0.1 so sums never show float drift. The games page shows "coins left today", keeps the games on after the cap and says the play is for fun, and still works against the old database. The terms describe coins without hard-coding the ₱50, because the shop-facts test (TC-P4-222) caught my first wording.
- **Files:** `supabase/migrations/20261119130000_coins.sql` (new), `supabase/rollbacks/20261119130000_coins.sql` (new), `src/lib/loyalty/{format,loyalty-client}.ts`, `src/lib/games/games.ts`, `src/components/games/{games-view,cat-cups,lucky-paw,play-while-you-wait}.tsx`, `src/components/loyalty/{rewards-view,points-history-view}.tsx`, `src/components/account/account-home-view.tsx`, `src/components/android/android-app-section.tsx`, `src/app/{terms,games}/page.tsx`, `src/app/account/rewards/history/page.tsx`, `tests/database/{loyalty,mini-games,shop-rewards}.test.ts`, `tests/unit/{games-view,loyalty-view,loyalty-format,reward-codes,terms-page}.test.*`, `tests/e2e/{games,loyalty}.spec.ts`, `scripts/validate_phase0_docs.py` (FR-124), `docs/{functional-requirements,test-cases,database-design,development-log}.md`.
- **Testing:** `npx vitest run tests/database` (218 passed), `npx vitest run tests/unit` (972 passed), `npx vitest run` (1189 of 1190 in the full run; the one failure, `checkout-place-order.test.tsx` TC-P4-094, ran 5.2 s against its 5 s limit and passed in three separate runs with this change and one without it, so it is a timing flake under load), `npx prettier --check .`, `npx tsc --noEmit`, `npx eslint src tests`, `npx prettier --write src tests`, `npm run build`, `npx playwright test tests/e2e/games.spec.ts tests/e2e/loyalty.spec.ts tests/e2e/play-while-waiting.spec.ts tests/e2e/reward-codes.spec.ts` (9 passed after rebuilding; the first run used the old build) and `python3 -I scripts/validate_phase0_docs.py` (PASS).
- **Known limitations:** The migration is not on the live database yet. It goes live together with this website change and the Android 1.0.4 release, because the 1.0.3 app reads amounts as whole numbers and would show 12.5 coins as 12. Customers can't spend coins at checkout yet; that waits for the POS to show the discount. The rollback loses the decimals.
- **Next action:** The Android app's coins (part 2), then release 1.0.4, apply the migration and merge this together.

## 2026-11-19 — Coins in the Android app, release 1.0.4

- **Phase:** Phase 9 (FR-124, part 2 of 4).
- **Task:** Trello "Owner: coins like Shopee points". Bring the coins to the Android app and release it together with the database and website change, on the same branch, so the live database, the website and the app switch on the same day.
- **Summary:** A new `Coins` helper rounds every amount to 0.1 and formats it ("12", "2.5", "1 coin", "0.3 coins", "+2.5", "−0.1"). The app now reads balances, ledger rows, game amounts and redeem results as decimals instead of whole numbers. The games status reads `unlimited`, `dailyCoins`, `coinsToday` and `coinsLeft`: the badge says "0.1 coins left today" or "Today's coins earned", the games stay on after the cap, and a capped play says "You've earned today's coins, so this one's for fun". Against a database without the coins migration the app falls back to `playsLeft` and stops at the play limit as before. Every "points" and "pts" a customer sees in the app (home chip, Account, Rewards, Coins history, games, Visit, Orders, arcade) now says coins. The website arcade now says "Free play, no coins". I raised the app to 1.0.4 (version code 7), built it signed with the same key as 1.0.3, and replaced the 1.0.3 APK and `latest.json`, so phones on 1.0.3 offer the update once this is merged. 1.0.4 also brings the home screen, won prizes and My codes, which were merged after 1.0.3.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/data/Coins.kt` (new), `android/app/src/main/java/com/brewnicat/connect/data/{Games,Account,Api,HomeRows}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/AppViewModel.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/screens/{GamesDialog,RewardsScreen,AccountScreen,VisitScreen,OrdersScreen}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/games/ArcadeHub.kt`, `android/app/src/test/java/com/brewnicat/connect/data/{GamesTest,AccountTest,HomeRowsTest,ApiTest}.kt`, `android/app/build.gradle.kts`, `android/README.md`, `public/android/{brew-ni-cat-connect-1.0.4.apk,latest.json}` (replaces 1.0.3), `src/components/games/arcade-section.tsx`, `src/lib/games/arcade.ts`, `tests/unit/arcade-section.test.tsx`, `docs/{test-cases,development-log}.md`.
- **Testing:** `./gradlew -q testDebugUnitTest lintDebug` with JDK 21 (passed, including TC-P9-105); `./gradlew -q testDebugUnitTest assembleRelease lintRelease` with the release key (passed); `apksigner verify --print-certs` shows the same certificate SHA-256 as the 1.0.3 APK, and `aapt2 dump badging` shows version code 7, 1.0.4; the release `BuildConfig` has the Supabase URL.
- **Known limitations:** Not installed on a phone yet; the update check needs the merge. Spending coins at checkout and the POS are the next parts.
- **Next action:** Run the website checks, apply the migration live, merge, and check the update on a phone.

## 2026-11-19 — Coins applied to the live database, Android 1.0.4 released

- **Task:** As the lead, apply `20261119130000_coins.sql` live and release the coins together with the website and Android 1.0.4.
- **Summary:** I checked the live database first: the migration wasn't recorded, the ledger was `integer` with 15 rows totalling 25 points, and there were 15 game plays. I ran the migration once in a transaction that aborted itself. In that run the ledger and plays became `numeric(10,1)` and `numeric(4,1)`, the total stayed 25.0, and the game settings were 2 coins a day, 3 prize plays, cat cups 0.1/0.2 and lucky paw 0.1 or 0.2. A second look showed the live database unchanged. After CI passed on PR #185, I applied the migration in one transaction, recorded it in `supabase_migrations.schema_migrations` with its rollback, reloaded the PostgREST schema cache and merged #185.
- **Testing:** live queries show the migration recorded and the 25.0 total. Through the public REST API as a guest, `mini_game_status` answered 200 with `unlimited: true`, `dailyCoins: 2` and `maxPoints` 0.2 for both games. The live site serves `latest.json` 1.0.4, the downloaded APK matches its SHA-256 (`1c26d737…0614`), and `/games` says "Free play, no coins".
- **Known limitations:** The update on a phone from 1.0.3 is not checked yet. Spending coins at checkout and the POS (parts 3 and 4) are next.
- **Next action:** Update the POS, then add spending coins at checkout.

## 2026-11-19 — Android 1.0.5: home header, in-app About and Gallery, new drink photos

- **Phase:** 9
- **Task:** Make the home screen changes the owner asked for, add the new drink photos from the shop, and release Android 1.0.5.
- **Summary:** The Brew ni Cat logo now sits left of the title, and a small coins pill and the account photo sit at the top right instead of the big points chip. About and Gallery open in-app pages built from the website's `site_content` rows instead of the website. The Menu tab is gone: The Menu tile scrolls Home to the category rows. Products without a photo show a 2D icon for what they are (Tabler, Lucide and Material Design Icons, credited in `android/THIRD_PARTY_NOTICES.md`) instead of the logo. I dropped the fries photo on the app and the website because it also showed a drink; the website home showcase shows a fries icon instead. The shop sent 12 drink photos (1 passion fruit soda, 3 blueberry soda, 4 Caramel Oreo, 4 Spanish latte). I picked one of each, stripped their metadata, and resized them to 1200×1600 JPEG for the website and 540×720 WebP for the app. They map to Soda's Blueberry Bite (also the Soda card photo) and Passion Fruit Purr, Oreo's Caramel Oreo Kitten, and Cat-Feine's Siamese Latte. The Siamese Latte match is my reading of "Spanish latte", because the menu has no flavor by that name. Emoji stay only in the Messenger chat and the arcade. I raised the app to 1.0.5 (version code 8), built it signed with the same key, and replaced the 1.0.4 APK and `latest.json`.
- **Files:** `android/app/src/main/java/com/brewnicat/connect/data/{SitePages,MenuPlaceholder,HomeRows,Api}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/{AppViewModel,BrewApp,MenuImages,SitePhoto}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/kit/{PictureIcons,Lists,Page}.kt`, `android/app/src/main/java/com/brewnicat/connect/ui/screens/{HomeScreen,SitePagesScreens,MenuScreen,CartScreen,OrdersScreen,AccountSubScreens}.kt`, `android/app/src/main/res/drawable-nodpi/menu_{blueberry_bite_soda,passion_fruit_purr_soda,caramel_oreo_kitten,siamese_latte}.webp` (new), `menu_fries_cat_claws.webp` (removed), `android/app/src/test/java/com/brewnicat/connect/data/{SitePagesParserTest,MenuPlaceholderTest,HomeRowsTest}.kt`, `android/app/src/test/java/com/brewnicat/connect/ui/MenuImagesTest.kt` (new), `android/app/build.gradle.kts`, `android/THIRD_PARTY_NOTICES.md`, `public/android/{brew-ni-cat-connect-1.0.5.apk,latest.json}` (replaces 1.0.4), `public/images/menu/items/{blueberry-bite-soda,passion-fruit-purr-soda,caramel-oreo-kitten,siamese-latte}.jpg` (new), `fries-cat-claws.jpg` (removed), `src/config/menu-item-images.ts`, `src/components/three/{showcase-data.ts,home-showcase.tsx}`, `src/components/ui/icons.tsx`, `src/app/globals.css`, `tests/unit/{menu-item-images.test.ts,home-page.test.tsx}`, `docs/{functional-requirements,test-cases,development-log}.md`.
- **Testing:** `./gradlew -q testDebugUnitTest lintDebug` with JDK 21 (passed, including TC-P9-106 to TC-P9-109); `./gradlew -q testDebugUnitTest assembleRelease lintRelease` with the release key (passed); `apksigner verify --print-certs` shows the same certificate SHA-256 as 1.0.4, and `aapt2 dump badging` shows version code 8, 1.0.5. Website: `npx tsc --noEmit` (no errors), `npm run lint` (clean), `npx vitest run tests/unit` (100 files, 972 tests passed).
- **Known limitations:** Not installed on a phone yet. The other soda flavors and most items still have no photo. The arcade keeps its emoji until I draw sprites for it.
- **Next action:** Merge, check the update on a phone, then the POS coins (part 3).

## 2026-11-20 — Checkout coins: POS sale totals

- **Phase:** 9
- **Task:** Prepare the shared database to carry a checkout coin discount through to the POS after POS PR #38.
- **Summary:** I added order discount storage, a database check for the 20% cap and tenth-coin precision, and the discount and net total on completed POS sales. Existing orders still use their full subtotal. The rollback refuses to erase a recorded discount.
- **Files:** `supabase/{migrations,rollbacks}/20261120120000_online_order_coin_discounts.sql`, `tests/database/online-order-status.test.ts`, `docs/{database-design,test-cases,development-log}.md`.
- **Testing:** Local PGlite status, undo, and loyalty suites (37 tests). The new tests cover discount projection, invalid discounts, and both rollback paths (TC-P9-110 to TC-P9-113).
- **Known limitations:** No production migration was applied. Checkout cannot redeem coins yet.
- **Next action:** Add an atomic balance debit and cancellation/rejection refunds, return the agreed discount to checkout and tracking, and release the Android POS before enabling redemption.

## 2026-11-20 — Checkout coin redemption

- **Phase:** 9
- **Summary:** I wired opt-in redemption for signed-in pickup orders on web and Android. Customers can apply up to 20% of the priced subtotal in tenths of a coin. Order placement and the ledger debit commit together; cancellation and rejection refund the debit. The order detail and POS use the saved discount and payable total.
- **Next action:** Apply the storage migration and ledger migration in order, then set `NEXT_PUBLIC_CHECKOUT_COINS=true` on the website and deploy. The POS needs build 10153 or newer. The Android customer app changes require a separate signed APK release. Keep spending off before the migrations are applied.
- **Known limitations:** No Messenger, guest, or rider-summary redemption. No manual end-to-end testing requested.

## 2026-11-20 — Checkout coin redemption live on the web

- **Phase:** 9
- **Summary:** After PR #188 passed CI, I checked the two migrations in a transaction that was rolled back, then applied them together and recorded both rollbacks. I enabled checkout coins on the web and verified the production deployment rejects a guest coin request without creating an order. POS 1.1.0 build 10153 was already available.
- **Known limitations:** The signed Connect 1.0.6 APK (build 9) matches the 1.0.5 signing certificate. It is staged for release, not published. The release procedure still requires a sign-in on the signed build before publication.

## 2026-11-20 — Menu deals pricing

- **Phase:** 9
- **Task:** Add staff-configured percentage deals, with coins still usable up to 20% of the discounted subtotal.
- **Summary:** I added the database table and staff policies. Authoritative checkout pricing applies active deals to the resolved item price before optional extras and passes the resulting subtotal to the existing coin validation. Normal prices stay unchanged for other items.
- **Testing:** Added database coverage for active and inactive prices, add-ons, and guest permissions in `tests/database/menu-add-ons.test.ts`.
- **Next action:** Wire POS deal controls and the customer-facing web and Android price, badges, and banner. No migration applied or deals activated.

## 2026-11-20 — Deal display and checkout parity

- **Phase:** 9
- **Summary:** I added live deal badges, original and sale prices, and a conditional deals banner to the web and Android menus. Both carts apply the same centavo rounding as checkout and charge separately priced extras in full. The POS web catalog can configure and activate online deals through the staff-only policies.
- **Known limitations:** Deals apply to Connect online orders and their POS sale records, not the separate walk-in cart. The migration and Android customer build must be released before staff activate offers. Take-out box pricing does not participate in deals.

## 2026-11-20 — Connect Android 1.0.7: online deals

- **Phase:** 9
- **Summary:** Prepared the signed Connect 1.0.7 APK (build 10) and updated the website update manifest for the coordinated deals rollout. No offers are enabled by default.
- **Testing:** Signed release lint and assembly passed. The signer matches 1.0.6, and an emulator installed the update over 1.0.6 and launched it. Google sign-in and physical-device Play Protect behavior were not verified.

## 2026-11-25 — Home 3D: faster first visit and a 60 fps safeguard

- **Phase:** 9
- **Summary:** I got feedback that the home page's 3D took too long to show on a first visit from a new device, on PCs and phones alike. The showcase now builds and compiles only what its first view needs (the cup, the first two titles and three floaters) and builds the other products, titles and floaters after the stage has faded in, once the page is idle. Every device lights with the half-size HDRI, which the home page's HTML now preloads, and the page starts downloading the 3D code as soon as its script runs instead of after hydration. The effects draw the scene once a frame instead of three times, and lit materials use leaner shaders that draw the same pixels. Every device still starts with full effects at full sharpness. I brought back the frame budget so a device that can't hold 60 fps eases the least visible effects first: shadows redrawn every third frame, then no depth of field, then the pixel ratio a step at a time down to 1×, and only then no glow. `?quality=high` keeps every effect.
- **Testing:** TC-P4-128, TC-P4-191 and TC-P4-197 updated; TC-P4-183 to TC-P4-185 and TC-P4-278 restored; TC-P4-280 to TC-P4-287 new. `npx eslint . --max-warnings=0` and `npm run typecheck` passed, and `npx vitest run` passed 1207/1207 in 123 files. `npm run build` passed, then `npx playwright test --project=chromium tests/e2e/showcase.spec.ts` passed 7/7 and the two updated `chromium-3d` cases passed 2/2.
- **Measured:** In my cold first-visit check on a production build (fresh browser profile, emulated 4G), the showcase was ready after about 4.3 s on a laptop profile (7.6 s before) and 4.2 s on a phone profile with a 4× slower CPU (5.8 s before). That check ran before I added the preload and the early 3D download, which I didn't measure.
- **Known limitations:** Not verified: frame rates on real phones and PCs with the budget back in place.

## 2026-11-25 — Pixel-art games

- **Phase:** 9
- **Summary:** As planned on Trello, every game is now drawn in Aseprite pixel art instead of emoji and simple shapes, on the website and in the Android app. `scripts/aseprite/game-sprites.lua`, run by `npm run games:sprites`, draws twenty 16 × 16 icons (treats, mice, cups, paws, cards, the Cat Match faces, hearts, a trophy, a flame, a sparkle and a clock), Cat Cups' cup with a lit version, Lucky Paw's treat jar and Cup Stack's block. It saves the editable sources in `art/games/`, the website's sheets in `public/games/sprites/` and one PNG per frame in the app's `res/drawable-nodpi/`. The website draws them crisp with `image-rendering: pixelated` and stretches Cup Stack's blocks as a 9-slice; the app draws the same frames unfiltered at a whole number of screen pixels per art pixel (`ui/games/PixelArt.kt`). Treat Catcher's cat is Kulas walking, facing the way he moves, and the score chips have icons. Cat Match now says "1 move" instead of "1 moves". The games' rules and scores are unchanged.
- **Testing:** TC-P9-115 to TC-P9-117 new. Running `npm run games:sprites` again gave byte-identical files (same SHA-256). In `android/` with JDK 21, `./gradlew --no-daemon testDebugUnitTest assembleRelease lintRelease` passed, with 96 unit tests. `npm run lint` and `npm run typecheck` passed, and `npx vitest run --maxWorkers=4` passed 1208/1208 in 124 files. `npm run build` passed, then `npx playwright test tests/e2e/games.spec.ts --project=chromium --workers=2` passed 4/4, and I re-captured the screenshots with `CAPTURE_EVIDENCE=1` (TC-P9-116). `python3 -I scripts/validate_phase0_docs.py` and `npx prettier --check .` passed.
- **Known limitations:** Not verified: the Android games on a phone or emulator.

## 2026-11-25 — Shop closure and docs polish

- **Phase:** 9
- **Task:** Close the shop live for the owner's renovation, and bring the README and docs up to date with what is live.
- **Summary:** The owner is closing the shop for a renovation, maybe until January. The POS's Closed today switch only lasts the day it is turned on, so with my approval I turned every day off in the saved hours and set the banner to "Closed for renovation until January." The old hours are on the Trello card, and reopening means setting the hours again and clearing the banner in the POS web Settings. In the docs, the ordering requirements (FR-013, FR-014, FR-017, FR-019, FR-020, FR-022), the content editor (FR-072), reviews (FR-098) and the Android app (FR-065 to FR-069) now say Implemented, with what is still missing. The privacy policy checks are renumbered MAN-P5-020 to MAN-P5-022, because the review checks also used MAN-P5-001 to MAN-P5-003. Notes that said a migration was not live yet now say it is applied. The README's limitations list now matches the current release, and its app link points to the latest release. Old entries in this log now speak in my voice, and the 2026-11-20 entries use the usual labels.
- **Testing:** Read the live site after the closure: the hours line said the shop is closed, with the banner. `/privacy` answered 200 (MAN-P5-020). Compared the migration notes with the live database's migration list. `python3 -I scripts/validate_phase0_docs.py` and `npx prettier --check .`.
- **Known limitations:** The closure has no end date in the system; someone has to reopen it in the POS. The manual checks still marked Not run yet stay open.

## 2026-11-25 — Google Play preparation

- **Phase:** 9
- **Task:** Get the Android app ready for Google Play. The owner agreed to pay for the Play account, and I'm making the account now.
- **Summary:** The Play build (`./gradlew bundleRelease -Pbnc.store=play`, ADR-039) has the same package, key and version as the website APK. It leaves out the website updater (Account opens the Play page instead), the install permission and the order-screen ads. The games pay coins that take money off an order, and their results are random, so the Terms now give each game's odds, the 2-coin daily limit, the 3 prize plays a day, and the checkout rate (₱1 off a coin, up to 20% of the subtotal); Play allows chance-based loyalty rewards only when the program's terms give the odds. The Android app links to the Terms from Account. `docs/play-store.md` has the signing plan (upload the existing key so website installs can move to Play), the closed test with 12 testers for 14 days, the store listing text, the icon and feature graphic, and the Play Console answers. CI now builds the Play bundle on every PR and checks that it leaves the updater and the permission out (TC-P9-119).
- **Testing:** Checked that the app targets API 36 and that its only native library (`libandroidx.graphics.path.so`) has 16 KB-aligned segments. `npx vitest run tests/unit/terms-page.test.tsx tests/unit/site-content-source.test.ts` (TC-P9-086, TC-P9-118 and TC-P4-222, which caught a peso amount written as ₱1 in the Terms), `npx eslint` on the changed files, `python3 -I scripts/validate_phase0_docs.py` and `npx prettier --check .`. The Play bundle check (TC-P9-119) runs in CI.
- **Known limitations:** The store screenshots aren't taken yet; they need a phone with the Play build. Play's user-generated content policy will likely want a Report button on reviews and a POS screen to hide them before the production review. The signed Play bundle hasn't been built on my machine yet.

## 2026-11-25 — Android 1.0.8, and the sign while the shop is closed

- **Phase:** 9
- **Task:** Release the Android app with the pixel-art games, and fix the 3D sign while the shop is closed for renovation.
- **Summary:** Connect for Android 1.0.8 (build 11) brings the games' new pixel-art look (#192) and the Terms link in Account (#194) to the app. The website hosts the APK and `latest.json` (ADR-038), so installed apps offer the update once this is deployed, and the GitHub release has it as `BrewNiCatConnect.apk`. The 3D sign on the home and contact pages is drawn from the saved hours. With every day turned off for the renovation, its closed side listed all seven days squeezed into one line, and its open side had no hours. When no day is open, the sign now reads "OPENING SOON" on the open side and "CLOSED FOR NOW" on the other, and the plain-text sign says "Opening soon".
- **Testing:** The signed `./gradlew assembleRelease`, `apksigner verify --print-certs` (the release key), `sha256sum` and `stat -c %s` for `latest.json`, and `npx eslint` and `npx prettier --check` on the changed files.
- **Known limitations:** I didn't install 1.0.8 on a phone or look at the fixed sign in a browser before publishing; CI runs the unit and browser tests.

## 2026-11-30 — Menu breadcrumb, the Contact jump and the sign's closed side

- **Phase:** 9
- **Task:** Remove the Home / Menu breadcrumb from the Menu page, stop the Contact page's "Find us" section from jumping when the 3D sign loads, and make the sign's closed side readable when the shop opens on only a few days.
- **Summary:** The Menu page no longer shows the breadcrumb above "Current catalog"; the other pages keep theirs. On Contact and in the Home visit section, the Flip the sign button appeared only once the 3D sign was drawn, so the section grew by 64 px: on a computer the address and hours beside the sign moved down 32 px, and on a phone everything under the sign moved down 64 px. The button now holds its space from the start, hidden and disabled until the sign is ready. Before the page hydrates, the HTML holds both the 3D box and the plain sign, and CSS shows the one the visitor will get (the plain one for reduced motion), so a fresh load doesn't jump either. The closed side listed every closed day ("EVERY MONDAY, TUESDAY, WEDNESDAY, THURSDAY, SATURDAY, AND SUNDAY" while only Friday was open) and squeezed the letters to fit. When the shop opens on fewer days than it closes, the sign now names the open days ("EXCEPT WEDNESDAY"); otherwise it lists the closed days, with short names and ranges when there are several ("EVERY SAT & SUN", "EVERY FRI–SUN"). Each line shrinks to fit the board instead of being squeezed, and the small hours lines are bigger (44 px instead of 34 px on the texture) so they read on a phone. The words still come from the saved hours (TC-P4-222).
- **Tests:** TC-P4-008 now also checks the "Every" and "Except" lines.
- **Testing:** `npx prettier --write` and `npx eslint` on the changed files, `npx tsc --noEmit`, and `python3 -I scripts/validate_phase0_docs.py`. A Playwright script clicked Contact from About at 1920 × 1080 and 390 × 844 and logged where the section sat. On the live site, the text beside the sign moved from 696 to 728 px and the next section from 1378 to 1442 px when the sign appeared, and on a phone the next section moved from 1614 to 1678 px. On a local dev server with this branch, nothing moved after the first frame (728 and 1442 px on a computer, 1678 px on a phone). The same script flipped the sign for the screenshots in `docs/evidence/phase-9/site-fixes/`.
- **Known limitations:** A browser that can't draw 3D for a reason CSS can't see (no WebGL 2) still swaps the 3D box for the plain sign once, after the page loads. I didn't look at the reduced-motion path in a browser; CI's TC-P4-005 covers it.

## 2026-11-30 — Repo cleanup before the final presentation

- **Phase:** 9
- **Task:** Clean up the repo, bring the README and the docs up to date before the final presentation on 2026-12-03, and open online ordering on the website, the app and Messenger for the demonstration.
- **Summary:** The README now has badges, screenshots of the live site (Home on a computer and on a phone, and the games), a feature list for each channel, a diagram of how the parts fit together, the status of every phase and a Team table. The roles in the Team table come from each member's merged pull requests, not from the roles we planned. The Phase 2 presentation and pitch never took place, so the Phase 2 notes now say Rizjie prepared them, and they keep his review of the live site. Fifteen docs got a dated current-status note under their header, and the project overview has a new §11 on what is live. The Phase 7 and 8 registers now record Renier's QA merges (#147 and #148), #152, v1.0.0 in #156 and the 1.0.8 release. The Phase 2 docs say "the owner" instead of a name. On GitHub, I rewrote the About text, added 20 topics and deleted 18 merged branches. For the demonstration, I changed the hours saved in the POS so the shop opens on Thursday from 7 AM to 9 PM and stays closed on the other days. I first opened Friday, then moved the opening to Wednesday, and then to Thursday, as the presentation date moved.
- **Tests:** None; the repo change is docs only.
- **Testing:** `npx prettier --write` and `npx prettier --check` on the changed Markdown files, and `python3 -I scripts/validate_phase0_docs.py`. I changed the saved hours with a one-off script outside the repo.
- **Known limitations:** The renovation notice still shows on the website during the demonstration. Until Meta's app review, the Messenger assistant answers only people with a role on the Meta app. Someone has to run the POS to accept the demonstration orders. The docs keep their "0.1 Draft" version, which the docs validator checks for. The unmerged branches `feat/checkout-coins`, `feat/menu-deals` and `release/connect-1.0.6` are left as they are.
- **Next action:** After the presentation, set Thursday back to closed and cancel the demonstration orders in the POS.

## 2026-12-02 — Dependency audit fix for CI

- **Phase:** 9
- **Task:** Make CI pass again after the run for PR #198 and the push to `main` failed.
- **Summary:** The CI step that audits the dependencies failed on 2026-12-01 because a critical advisory was published for `cross-spawn` 7.0.6, which comes in through the dev tools. The job's other checks did not change. `npm audit fix` updated the lockfile only: `cross-spawn` 7.1.2, `undici` 8.14.0, `zod` 4.6.7, `minimatch` 11.0.10 and the `typescript-eslint` packages 8.74.0. All of them are dev dependencies, and `package.json` did not change. The production audit had no findings before or after. I also deleted the branches `feat/checkout-coins`, `feat/menu-deals` and `release/connect-1.0.6` here and on GitHub. The 2026-11-30 entry calls them unmerged, but their pull requests (#188, #190 and #189) were squash-merged, and each branch still pointed at the commit its pull request merged, so no work was lost. Only `main` is left.
- **Tests:** None changed; CI runs the full suite.
- **Testing:** `npm audit fix`, then `npm audit --omit=dev --audit-level=high` (no findings) and `npm audit` (3 moderate and 1 high left, no critical).
- **Known limitations:** `vite` 8.2.2 (high) and `vitest` and `@vitest/coverage-v8` 4.1.11 (moderate) are still flagged. They run only in tests and the local dev tools, not on the live site, and their fixes need version bumps beyond the exact versions in `package.json`, so I left them until after the presentation.
- **Next action:** After the presentation, bump `vite` and `vitest` and check that CI still passes.

## 2026-12-03 — Live open and closed sign, and the owner conversation

- **Phase:** 9
- **Task:** Turn the sign to CLOSED now that the presentation moved, make it follow the hours and the Closed today switch saved in the POS, and add our conversation with the owner to the docs.
- **Summary:** The final presentation did not take place on 2026-12-03, so I set Thursday back to closed in the POS; every day is closed now. The OPEN / CLOSED sign on Home and Contact used to start on OPEN and only turned when a visitor pressed Flip the sign. It now reads the saved hours and the Closed today switch in the browser, starting from the server's copy and checking again every 15 seconds while the tab is visible, and turns to the side that is true right now. A change in the POS reaches an open page without a reload. The visitor can still flip it by hand. Without 3D, the plain sign shows CLOSED with the reason or "After hours", and the open hours under it. The 3D sign's closed side already had its text sized to fit, so no new text was added to it. The screenshots of our Messenger conversation with the owner, from when the project started to the renovation, and a photo of our visit to the shop are in `docs/evidence/phase-9/owner-chat/`.
- **Tests:** TC-P4-004's flip check no longer assumes the sign starts on OPEN; it checks that the button turns it over either way.
- **Testing:** `npx prettier --write` and `npx eslint` on the changed files, `npx tsc --noEmit`, and `npx vitest run tests/unit/three-layer.test.tsx`. CI runs the rest.
- **Known limitations:** The sign checks every 15 seconds, so a change in the POS can take that long to show. The renovation notice is still on the website.
- **Next action:** Set the hours again once the new presentation date is known.

## 2026-12-07 — Live availability on the customer menu

- **Task:** Show availability changes from the shared POS and Stock menu without requiring customers to reload.
- **Summary:** An open Menu page subscribes to changes in the public `items` table and invalidates its usual Supabase menu read. It keeps the last menu on a temporary network failure and refreshes again on reconnect, when the page becomes visible, and periodically while visible. It still uses the existing rule that a sold-out item is not shown in the orderable catalog. It does not read staff recipe or stock quantities.
- **Testing:** `tests/unit/menu-live-refresh.test.tsx` fires a fixture Realtime event, checks that the item is taken off the open menu, and checks channel cleanup. All 1,210 Vitest tests passed locally.

## 2026-12-08 — Browser tests answer Realtime

- **Task:** Fix the failed browser-test run after the live menu change.
- **Summary:** The Menu page now opens a Supabase Realtime socket. CI has no Supabase, so the socket failed and the two phone tests, which fail on any console error, failed with it. The phone tests' menu mock now answers Realtime as well (`tests/e2e/support/realtime.ts`): it accepts joins and heartbeats and sends no changes. The app itself is unchanged.
- **Testing:** In a clean install built with CI's placeholder settings, `npx playwright test --project=chromium tests/e2e/phone.spec.ts tests/e2e/menu.spec.ts` passed 9 of 9.
