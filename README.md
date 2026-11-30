<div align="center">

<img src="public/images/branding/brew-ni-cat-logo.png" alt="Brew ni Cat logo" width="112">

# Brew ni Cat Connect

**Order ahead, follow the order live, collect coins and play with the café cats: on the web, on Android and in Messenger.**

The customer platform for Brew ni Cat Coffee Shop in Kabacan, Cotabato. It works with the shop's existing Brew ni Cat POS instead of replacing it.

[![CI](https://github.com/eendor/Brew-ni-Cat-Connect/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/eendor/Brew-ni-Cat-Connect/actions/workflows/ci.yml)
[![Android app](https://img.shields.io/github/v/release/eendor/Brew-ni-Cat-Connect?label=Android%20app&logo=android&logoColor=white&color=1f6b45)](https://github.com/eendor/Brew-ni-Cat-Connect/releases/latest)
[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fbrew-ni-cat-connect.vercel.app&label=live%20site&logo=vercel)](https://brew-ni-cat-connect.vercel.app)
[![Last commit](https://img.shields.io/github/last-commit/eendor/Brew-ni-Cat-Connect/main)](https://github.com/eendor/Brew-ni-Cat-Connect/commits/main)
[![License](https://img.shields.io/badge/license-proprietary-lightgrey)](LICENSE)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres_%2B_Realtime-3ecf8e?logo=supabase&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-3D-000000?logo=threedotjs&logoColor=white)
![Kotlin](https://img.shields.io/badge/Kotlin-Jetpack_Compose-7f52ff?logo=kotlin&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini-smart_replies-8e75b2?logo=googlegemini&logoColor=white)
![Messenger](https://img.shields.io/badge/Messenger-assistant-0866ff?logo=messenger&logoColor=white)

**[Open the live site](https://brew-ni-cat-connect.vercel.app)** · **[Download the Android app](https://github.com/eendor/Brew-ni-Cat-Connect/releases/latest)** · [Documentation](#documentation) · [Development log](docs/development-log.md)

</div>

---

**Academic title:** Development of an Omnichannel Online Ordering and Intelligent Customer Engagement System for Brew ni Cat Coffee Shop\
**Course:** ICT05a Applications Development & Emerging Technologies\
**Status:** Live for pickup orders since 2026-11-02. Phase 9 (final QA) is in progress, and the final presentation is on 2026-12-02.\
**Android app:** v1.0.8, Android 8.0 or later, installed and updated from the website\
**Specification version:** 0.1 Draft (living specification)\
**Last updated:** 2026-11-30

## Screenshots

<table>
  <tr>
    <td width="50%" align="center"><img src="docs/images/readme/home-desktop.jpg" alt="The home page on a laptop, with the 3D matcha drink in front of the word MATCHA"><br><sub>Home, with the 3D drink showcase</sub></td>
    <td width="50%" align="center"><img src="docs/images/readme/games-desktop.jpg" alt="The cat games page with the Cat cups and Lucky paw games in pixel art"><br><sub>Cat games that earn coins</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center"><img src="docs/images/readme/home-phone.jpg" width="190" alt="The home page on a phone"><br><sub>Website on a phone</sub></td>
    <td align="center"><img src="docs/evidence/phase-8/android-app/native-menu-sheet.png" width="190" alt="Choosing a size and add-ons in the Android app"><br><sub>Android app: sizes and add-ons</sub></td>
    <td align="center"><img src="docs/evidence/phase-8/android-app/native-order-tracking.png" width="190" alt="An order's live status in the Android app, from Order sent to Picked up"><br><sub>Android app: live order status</sub></td>
    <td align="center"><img src="docs/evidence/phase-9/games/pixel-arcade-list-phone.png" width="190" alt="The pixel-art arcade list on a phone"><br><sub>Free arcade on a phone</sub></td>
  </tr>
</table>

The website shots were taken from the live site on 2026-11-30, while the shop is closed for renovation, so the banner at the top says so.

## What It Does

### Website

- **Home and menu.** A three.js drink showcase with GSAP motion, light and night themes, and the live menu from the shop's database, with sizes, add-ons, deals and favorites.
- **Online pickup ordering.** Cart, checkout and **Place order**, with payment by Cash or GCash at pickup. Rider delivery stays with local riders: checkout prepares a summary the customer sends to a rider.
- **Live order status.** Order sent, accepted, preparing, ready for pickup and picked up, updated in real time.
- **Accounts.** Google sign-in, profile, order history, reorder and favorites.
- **Coins and rewards.** Orders and the cat games earn coins, which buy rewards or a discount at checkout. There is also a free arcade with a pixel-art look.
- **Reviews.** Ratings and reviews from signed-in customers.
- **Shop facts from the POS.** Hours, closures, contact details and rider services come from saved data the owner edits in the POS, so they are never hard-coded.
- **Privacy.** Privacy Policy, Terms and an in-app data request form, plus an installable web app with an offline page.

### Android app

- A native Kotlin and Jetpack Compose app (ADR-036) with the menu, cart, Place order, live status, Google sign-in, coins, rewards, favorites, reviews and games.
- It installs and updates from the website: a signed APK with `latest.json` (ADR-038). A Google Play build is prepared (ADR-039) and waits for the Play Console account.

### Messenger assistant

- A webhook for the shop's Facebook Page that answers with buttons: the menu, the opening hours, and ordering and tracking orders inside the chat.
- Gemini writes smart replies to typed questions (ADR-031). Without it, customers get the buttons and a staff reply.

### Brew ni Cat POS integration

- Online orders show up on the shop's POS. Staff move them through each status, and completed orders become POS sales. A status change can be undone within five minutes.
- The owner changes the hours, the Closed today switch and the website content from the POS.

## How It Fits Together

```mermaid
flowchart LR
  W["Website<br/>Next.js on Vercel"] --> API["Next.js server<br/>/api/orders · /api/messenger · /api/reviews"]
  A["Android app<br/>Kotlin + Compose"] -->|Place order| API
  M["Facebook Messenger"] -->|webhook| API
  W -->|menu, accounts, live status| DB[("Supabase<br/>Postgres · Auth · Realtime · RLS")]
  A -->|menu, accounts, live status| DB
  API --> DB
  API -.->|smart replies| G["Gemini API"]
  POS["Brew ni Cat POS"] <-->|online orders, sales, shop facts| DB
```

The publishable Supabase key in the website's JavaScript is public by design. Row Level Security limits it to public content: the menu, deals, add-ons, the rewards list, the site content and the POS app releases. Customer, order, review and POS sales tables are closed to the public key.

## Project Status

| Phase | Scope                               | Status                                                                                                                               | Key pull requests                                                                                                                                                                                                                                                                                                          |
| ----- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | Specification and architecture      | Complete                                                                                                                             | [Evidence](docs/evidence/phase-0-verification.md)                                                                                                                                                                                                                                                                          |
| 1     | Web foundation                      | Merged 2026-08-23 after Renier's approval                                                                                            | [#1](https://github.com/eendor/Brew-ni-Cat-Connect/pull/1)                                                                                                                                                                                                                                                                 |
| 2     | Public showcase and live menu       | Merged 2026-09-16 after Renier's independent QA                                                                                      | [#2](https://github.com/eendor/Brew-ni-Cat-Connect/pull/2), [#6](https://github.com/eendor/Brew-ni-Cat-Connect/pull/6)                                                                                                                                                                                                     |
| 3     | Menu and ordering experience        | Closed 2026-10-30                                                                                                                    | [#7](https://github.com/eendor/Brew-ni-Cat-Connect/pull/7), [#14](https://github.com/eendor/Brew-ni-Cat-Connect/pull/14), [#20](https://github.com/eendor/Brew-ni-Cat-Connect/pull/20), [#23](https://github.com/eendor/Brew-ni-Cat-Connect/pull/23)                                                                       |
| 4     | Cloud backend and customer accounts | Closed 2026-11-06; Place order live since 2026-11-02                                                                                 | [#41](https://github.com/eendor/Brew-ni-Cat-Connect/pull/41), [#69](https://github.com/eendor/Brew-ni-Cat-Connect/pull/69), [#85](https://github.com/eendor/Brew-ni-Cat-Connect/pull/85), [#94](https://github.com/eendor/Brew-ni-Cat-Connect/pull/94)                                                                     |
| 5     | Order tracking, loyalty and reviews | Live; Renier's integrated QA passed; closeout waits for the POS review screen, coin corrections, account closure and the final check | [#87](https://github.com/eendor/Brew-ni-Cat-Connect/pull/87), [#93](https://github.com/eendor/Brew-ni-Cat-Connect/pull/93), [#103](https://github.com/eendor/Brew-ni-Cat-Connect/pull/103), [#120](https://github.com/eendor/Brew-ni-Cat-Connect/pull/120), [#123](https://github.com/eendor/Brew-ni-Cat-Connect/pull/123) |
| 6     | POS integration                     | Closed 2026-11-07                                                                                                                    | [#62](https://github.com/eendor/Brew-ni-Cat-Connect/pull/62), [#88](https://github.com/eendor/Brew-ni-Cat-Connect/pull/88), [#104](https://github.com/eendor/Brew-ni-Cat-Connect/pull/104)                                                                                                                                 |
| 7     | Messenger assistant                 | Live for people with a role on the Meta app; Renier's integrated QA passed; final check pending                                      | [#106](https://github.com/eendor/Brew-ni-Cat-Connect/pull/106), [#113](https://github.com/eendor/Brew-ni-Cat-Connect/pull/113), [#116](https://github.com/eendor/Brew-ni-Cat-Connect/pull/116), [#128](https://github.com/eendor/Brew-ni-Cat-Connect/pull/128)                                                             |
| 8     | Android app                         | Released, now v1.0.8; Google Play build prepared                                                                                     | [#150](https://github.com/eendor/Brew-ni-Cat-Connect/pull/150), [#151](https://github.com/eendor/Brew-ni-Cat-Connect/pull/151), [releases](https://github.com/eendor/Brew-ni-Cat-Connect/releases)                                                                                                                         |
| 9     | Final QA and handover               | In progress                                                                                                                          | [Development log](docs/development-log.md)                                                                                                                                                                                                                                                                                 |
| —     | Online payment and in-app delivery  | Deferred until the owner approves the rules                                                                                          | —                                                                                                                                                                                                                                                                                                                          |

Each phase has an evidence register in [`docs/evidence/`](docs/evidence/) with every pull request, its tests and its result.

## Tech Stack

| Part          | Built with                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------- |
| Website       | Next.js 16.4 (App Router), React 19.2, TypeScript 5.9, Tailwind CSS 4.3                            |
| 3D and motion | three.js 0.186, GSAP 3.15 with ScrollTrigger and SplitText, anime.js 4.5 for the cat parade        |
| Backend       | Supabase: Postgres with Row Level Security, Auth with Google sign-in, Realtime, database functions |
| Android app   | Kotlin and Jetpack Compose, Android 8.0 or later                                                   |
| Messenger     | Meta Messenger Platform webhook, Gemini API for smart replies                                      |
| Hosting       | Vercel for the website and API, GitHub Releases for the APK                                        |
| Quality       | Vitest and Testing Library, Playwright, ESLint, Prettier, GitHub Actions                           |

Exact versions, licenses and third-party assets are in [`docs/software-and-apis.md`](docs/software-and-apis.md).

## Getting Started

### Requirements

- Node.js 24.x (`package.json` permits `>=24.0.0 <25`; `.nvmrc` selects 24) and npm 12.x
- Python 3.10+ for the dependency-free specification validator
- JDK 21 and the Android SDK, only to build the Android app (see [`android/README.md`](android/README.md))

### Install and run

```bash
git clone https://github.com/eendor/Brew-ni-Cat-Connect.git
cd Brew-ni-Cat-Connect
npm ci
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open <http://localhost:3000>.

### Environment

`.env.example` lists every name. The browser reads only the `NEXT_PUBLIC_` values: the Supabase URL and publishable key, `NEXT_PUBLIC_ONLINE_ORDERING` (`enabled` turns on Place order), `NEXT_PUBLIC_CHECKOUT_COINS` and `NEXT_PUBLIC_AD_KEY`. Everything else is server-only:

- `SUPABASE_SECRET_KEY` for the order and Messenger routes. It must never reach browser code or take a `NEXT_PUBLIC_` prefix.
- `MESSENGER_APP_SECRET`, `MESSENGER_VERIFY_TOKEN` and `MESSENGER_PAGE_ACCESS_TOKEN` for the Messenger webhook.
- `GEMINI_API_KEY` and `GEMINI_MODELS` for smart replies, both optional (ADR-031).

`.env.local` and other files with values are ignored by Git. Credentials are never committed.

## Quality Checks

```bash
npm run format:check
npm run audit
npm run lint
npm run typecheck
npm run test
npm run build
python3 scripts/validate_phase0_docs.py
npx playwright install chromium   # once per workstation
npm run test:e2e
```

GitHub Actions runs these checks on every pull request and push to `main`, plus the Android unit tests, release build and lint. On `main` at `a382c25` (2026-11-25), CI passed 1,209 unit and component tests in 124 files and 78 Playwright tests, and the docs validator counted 124 functional and 40 non-functional requirements.

The Playwright suite builds the production app and runs two projects. `chromium` covers the pages and the order flow with reduced motion. `chromium-3d` renders the WebGL scenes through SwiftShader software rendering, so it needs no GPU.

## Documentation

| Area     | Documents                                                                                                                                                                                                                                                                                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview | [Project overview](docs/project-overview.md), [SRS](docs/srs.md), [Functional requirements](docs/functional-requirements.md), [Non-functional requirements](docs/non-functional-requirements.md), [Execution paths](docs/execution-paths.md)                                                                                                                                                                      |
| Design   | [System architecture](docs/system-architecture.md), [Database design](docs/database-design.md), [Decisions (ADRs)](docs/decisions.md), [Emerging technologies](docs/emerging-technologies.md), [Software and APIs](docs/software-and-apis.md), [Hardware](docs/hardware.md)                                                                                                                                       |
| Security | [Security and privacy](docs/security-and-privacy.md)                                                                                                                                                                                                                                                                                                                                                              |
| Quality  | [Testing strategy](docs/testing-strategy.md), [Test cases](docs/test-cases.md), [Code review](docs/code-review.md), [Phase 2 QA report](docs/phase-2-qa-report.md)                                                                                                                                                                                                                                                |
| Evidence | Phases [0](docs/evidence/phase-0-verification.md), [1](docs/evidence/phase-1-verification.md), [2](docs/evidence/phase-2-verification.md), [3](docs/evidence/phase-3-verification.md), [4](docs/evidence/phase-4-verification.md), [5](docs/evidence/phase-5-verification.md), [6](docs/evidence/phase-6-verification.md), [7](docs/evidence/phase-7-verification.md), [8](docs/evidence/phase-8-verification.md) |
| Process  | [Development standards](docs/development-standards.md), [Development log](docs/development-log.md), [Contributing](CONTRIBUTING.md), [Google Play](docs/play-store.md), [Android app](android/README.md)                                                                                                                                                                                                          |

## Current Limitations

The current release does not include:

- online payment processing or direct rider booking;
- account closure, coin corrections by staff and coin expiry;
- audit records for menu and price edits (FR-079, FR-087); order status changes and website content edits are audited;
- a POS screen for reviews: staff can hide a review only in the database;
- a closure longer than a day: the POS's Closed today switch turns off at midnight, so a longer closure turns every day off in the POS hours;
- Messenger replies for every customer: while the Meta app has Standard Access, only people with a role on the app get replies, and reaching everyone needs Meta App Review;
- the Android app on Google Play: it is installed and updated from the website until the Play Console account is ready;
- frame rates measured on real phones with the 3D frame-rate safeguard (PR #191); and
- an end-to-end test of a POS or network outage (FR-077), and the manual checks still marked Not run yet in the test cases, which need a real phone, the Messenger Page or the Meta app.

The website, the app and Messenger show the hours saved in the POS. Customers are directed to the official Facebook page or the shop contact details for any schedule changes.

## Team

Roles come from each member's merged pull requests on GitHub (counted on 2026-11-30).

| Member                                        | Merged PRs | Work in the merged pull requests                                                                                                                                                                                                                              |
| --------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rodnee ([@eendor](https://github.com/eendor)) | 159        | Lead developer: the specification and architecture, the Supabase backend and RLS, the order API and Place order, the 3D and motion layer, the POS integration, the Messenger assistant with Gemini, the games and coins, and the Android app and its releases |
| Renier                                        | 11         | Phase 2 independent QA and the integrated QA for Phases 3, 4, 5, 7 and 8; cart quantity tests, cart line editing, live order tracking, loyalty points and rewards, and a Home hero fix                                                                        |
| Shan                                          | 8          | The Phase 2 content register, checkout validation, the order confirmation page, order history and reorder, the installable web app with an offline page, and the documentation closeouts for Phases 5, 7 and 8                                                |
| Van                                           | 5          | The Phase 2 project management plan, the cart drawer, cart page and checkout, sign-up, sign-in and password reset, customer profiles with checkout prefill, and ratings and reviews                                                                           |
| Rizjie                                        | 4          | Phase 2 presentation notes and a review of the live site (the Phase 2 presentation did not take place), the Menu cart bar and checkout step marker, customer favorites, and the account home with data requests                                               |

## Contributing

Use focused branches (`feat/`, `fix/`, `docs/`, `test/`, `chore/` or `integration/`), commit subjects that start with `feat:`, `fix:`, `style:`, `docs:`, `test:` or `chore:`, tests for the change, and a pull request for review. See [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`docs/development-standards.md`](docs/development-standards.md).

## License

This repository uses a proprietary, all-rights-reserved license; the copyright is held by the Brew ni Cat Connect project contributors. See [`LICENSE`](LICENSE) and ADR-005 in [`docs/decisions.md`](docs/decisions.md).
