# Brew ni Cat Connect — Expected Execution Paths

**Version:** 0.1 Draft\
**Date:** 2026-08-18; Phase 3 path added 2026-10-18; cart after the summary updated 2026-10-28; status note 2026-11-30\
**Document status:** Planning baseline\
**Implementation status:** Phases 1 and 2 are merged; Phase 2 passed Renier's independent QA (PR #6). The Phase 2 discovery routes and read-only menu path are live (§18). Phase 3 adds a browser-side ordering path that ends in an order summary the customer sends to the shop (§19). The server-validated ordering path in §4 and the later paths remain Planned or Deferred.

**Current status (2026-11-30):** The website, the Android app (1.0.8) and the POS integration are live, online pickup orders opened on 2026-11-02, and the Messenger assistant answers people with a role on the Meta app. Phase 9 (QA) is in progress, and the final presentation is on 2026-12-03. The sections below keep their dated history, and [`development-log.md`](development-log.md) records every later change.

## 1. Purpose and notation

This document defines expected end-to-end behavior for Brew ni Cat Connect. It is a behavioral specification, not evidence that the system exists. Version 0.1 maps each path to requirement ranges below; API contracts, test-case IDs, and verified results will be added as implementation proceeds.

Status terms used throughout the documentation:

- **Planned** — accepted for design but not implemented.
- **In development** — implementation has started but has not met its acceptance criteria.
- **Implemented** — code exists, while some defined verification may still be pending.
- **Tested** — the documented test suite was executed and evidence was recorded.
- **Deferred** — intentionally postponed pending a prerequisite or decision.

Unless explicitly stated otherwise, every path below is **Planned**.

## 2. Cross-cutting execution rules

1. The shared backend is the intended system boundary for customer, catalog, cart, order, loyalty, and tracking operations. Clients must not connect directly to the existing POS.
2. Browser, Android, Messenger, and POS input is untrusted and must be authenticated when required, authorized, validated server-side, and recorded only when necessary.
3. The server calculates authoritative prices, totals, reward eligibility, and valid order-state transitions. A value supplied by a client is never authoritative merely because it was displayed earlier.
4. An operation with a business effect must be idempotent or protected by an idempotency key so retries do not duplicate orders, points, or messages.
5. Errors shown to customers must be useful without exposing secrets, database details, internal identifiers, or stack traces.
6. Business facts that are not yet confirmed remain `TODO: Confirm with Brew ni Cat owner.`

## 3. Public website discovery

### 3.1 Success path

1. A customer opens the website.
2. The application returns the public shell and published business content.
3. The customer navigates through available pages such as home, about, menu preview, gallery, and contact/location information.
4. The layout adapts to the device viewport and remains keyboard-operable.
5. Only confirmed business data or clearly labeled `MOCK DATA — FOR DEVELOPMENT ONLY` is displayed.

### 3.2 Failure and empty-data paths

- If a content request fails, the page retains its usable shell, announces an error accessibly, and offers a retry.
- If a business field is unconfirmed, production presentation must not substitute invented content. During development the field remains `TODO: Confirm with Brew ni Cat owner.`
- If an image fails, meaningful alternative text or a neutral presentation fallback is used without blocking navigation.
- If JavaScript is delayed, essential public content should remain renderable where the chosen page architecture permits it.

## 4. Website ordering

### 4.1 Primary path

```mermaid
flowchart TD
    A[Customer opens website] --> B[Browse published menu]
    B --> C[Select available product]
    C --> D[Configure valid options]
    D --> E{Server validates selection}
    E -- Valid --> F[Add item to cart]
    E -- Invalid or unavailable --> D1[Explain issue and request a new selection]
    D1 --> D
    F --> G[Review cart]
    G --> H[Begin checkout]
    H --> I[Provide required customer and fulfillment details]
    I --> J{Server revalidates availability, price, totals, and request}
    J -- Invalid --> J1[Keep recoverable cart and show field or item errors]
    J1 --> G
    J -- Valid --> K[Create one pending order using an idempotency key]
    K --> L[Return order reference and pending status]
    L --> M{Shop decision}
    M -- Accept --> N[Accepted]
    M -- Reject --> O[Rejected with customer-safe reason]
    N --> P[Preparing]
    P --> Q[Ready for pickup]
    Q --> R[Completed]
```

Expected success outcome: exactly one order is stored, its line-item snapshot and calculated totals are internally consistent, and the customer receives an order reference plus the latest confirmed status.

### 4.2 Checkout validation and failure paths

| Condition | Expected behavior | Data effect |
|---|---|---|
| Product or option becomes unavailable | Identify affected item, preserve unaffected cart content, and require reconfirmation | No order created |
| Published price changed | Display the authoritative current total and require customer confirmation before submission | No order created before confirmation |
| Missing/invalid field | Associate an accessible error with the field and retain valid input | No order created |
| Duplicate submit or network retry | Reuse the idempotency key and return the original outcome | At most one order created |
| Server/database timeout before outcome is known | Show a pending/retry-safe state and reconcile by idempotency key | Never advise a blind duplicate submission |
| Shop rejects order | Persist `rejected`, show a customer-safe reason when supplied, and stop preparation transitions | Order retained for audit/history according to retention policy |
| Payment workflow needed | Cash and GCash are confirmed for public information. **TODO: Confirm with Brew ni Cat owner.** Define any future online proof/provider, settlement, refund, and failure rules before implementation | No online payment operation or record is created in Phase 2 |
| Delivery requested | The customer sends the order summary to a local rider, who orders at the shop for the customer and delivers it; the fee, timing and payment are agreed with the rider, and Brew ni Cat does not control availability, fee, or ETA. In-app rider booking/integrated delivery remains Deferred | Checkout collects a delivery address only for the summary the customer sends to the rider; nothing is sent to a server |

### 4.3 Order state rules

The initial conceptual state set is `pending`, `accepted`, `rejected`, `preparing`, `ready`, `completed`, and `cancelled`. Exact names and cancellation rules require domain review before database implementation.

```mermaid
stateDiagram-v2
    [*] --> Pending: order created
    Pending --> Accepted: shop accepts
    Pending --> Rejected: shop rejects
    Pending --> Cancelled: cancellation permitted
    Accepted --> Preparing: preparation starts
    Accepted --> Cancelled: only if approved rule permits
    Preparing --> Ready: preparation complete
    Ready --> Completed: order received/closed
    Rejected --> [*]
    Cancelled --> [*]
    Completed --> [*]
```

Invalid or stale transitions must be rejected by the server and must not overwrite a newer status. Every accepted transition must record actor, timestamp, prior state, new state, and a correlation identifier appropriate for audit and troubleshooting.

As built in PR #62 (2026-10-28, migration `20261028153552_online_order_status.sql`), the shop's steps are:

```mermaid
stateDiagram-v2
    [*] --> Pending: customer places the order
    Pending --> Accepted: shop accepts
    Pending --> Rejected: shop rejects with a reason
    Accepted --> Preparing: preparation starts
    Accepted --> Cancelled: shop cancels
    Preparing --> Ready: ready for pickup
    Preparing --> Cancelled: shop cancels
    Ready --> Completed: picked up, POS sale added
    Ready --> Cancelled: customer never came
    Rejected --> [*]
    Cancelled --> [*]
    Completed --> [*]
```

- Only shop staff change the status, through `set_online_order_status()`. Customers can't cancel online yet.
- A pending order is rejected with a reason the customer sees, not cancelled.
- Each request names the status the staff member saw, so a change from an old status is refused as stale.
- Each change adds a history row (actor `shop`, time, from, to and correlation id) and an audit row with the staff account (FR-079).
- When the shop may cancel is still to be confirmed with the owner.

## 5. Customer account paths

### 5.1 Registration

1. Customer chooses to create an account.
2. Client collects only required fields and displays the applicable privacy notice.
3. Server/authentication provider validates the request.
4. If verification is configured, the customer completes the verification step.
5. A minimal customer profile is created or linked idempotently.
6. The customer enters an authenticated session.

Failure behavior:

- Existing identifier: guide the customer toward sign-in or password reset without disclosing unnecessary account information.
- Weak/invalid credential input: explain the validation rule without logging the credential.
- Verification link expired: allow a rate-limited replacement.
- Profile provisioning fails after identity creation: retry/reconcile the profile operation rather than create another identity.

The required profile fields and verification policy are `TODO: Confirm with Brew ni Cat owner.`

### 5.2 Login

```mermaid
flowchart LR
    A[Submit sign-in request] --> B{Authentication valid?}
    B -- Yes --> C[Issue secure session]
    C --> D[Load only authorized customer data]
    B -- No --> E[Return generic error]
    E --> F{Retry threshold exceeded?}
    F -- No --> A
    F -- Yes --> G[Apply rate limit and recovery guidance]
```

Session expiry returns the customer to authentication and preserves only non-sensitive, recoverable workflow context where appropriate. Protected data must not remain available from a stale session.

### 5.3 Password reset

1. Customer requests recovery using the configured account identifier.
2. The interface returns a neutral response regardless of account existence.
3. The authentication service sends a single-use, time-limited recovery mechanism when eligible.
4. Customer submits a valid replacement credential.
5. The system invalidates the recovery token and applies the configured session-revocation policy.

Expired, reused, malformed, or rate-limited requests have no credential effect and return customer-safe guidance.

## 6. Order tracking and realtime updates

```mermaid
sequenceDiagram
    actor Customer
    participant Client as Web/Android client
    participant Backend as Shared backend
    participant Store as Order data store
    participant Realtime as Realtime channel

    Customer->>Client: Open authorized order tracking
    Client->>Backend: Request order by authorized reference
    Backend->>Store: Read current state under access policy
    Store-->>Backend: Current state or no authorized match
    Backend-->>Client: Current state
    Client->>Realtime: Subscribe to authorized order changes
    Realtime-->>Client: New state event
    Client->>Backend: Re-fetch canonical state
    Backend-->>Client: Latest canonical state
```

- A realtime message is a refresh signal, not the sole source of truth; the client re-fetches canonical state.
- If the realtime connection drops, the client indicates that updates may be delayed, reconnects with backoff, and may use bounded polling.
- If the authenticated customer does not own the order, the backend returns no order data.
- Events received out of order must not regress the displayed state.
- Notification channels and timing remain `TODO: Confirm with Brew ni Cat owner.`

### Update (2026-11-04, PR [#93](https://github.com/eendor/Brew-ni-Cat-Connect/pull/93))

The following subsections document the implemented live order-tracking flows.

The sequence below shows the implemented flow in detail.

```mermaid
sequenceDiagram
    actor Customer
    participant Client as Web Client (/orders/[reference])
    participant Backend as Supabase RPC (get_online_order)
    participant Store as PostgreSQL (online_orders)
    participant Realtime as Supabase Realtime (order:topic)

    alt Guest Customer
        Customer->>Client: Open tracking link /orders/BNC-XXXXXX#token=43charToken
        Client->>Client: Parse reference and read token from URL hash (never sent in headers)
        Client->>Backend: rpc("get_online_order", { p_reference, p_tracking_token })
        Backend->>Store: Verify SHA-256(token) against private.online_order_tokens
    else Authenticated Customer
        Customer->>Client: Open order page /orders/BNC-XXXXXX (no hash token)
        Client->>Backend: rpc("get_online_order", { p_reference, p_tracking_token: null }) [with auth JWT]
        Backend->>Store: Verify o.customer_id = auth.uid() (server-side ownership check)
    end

    alt Authorized Match Found
        Store-->>Backend: Return OrderView (reference, status, items, statusHistory, realtimeTopic)
        Backend-->>Client: Render OrderStatusTracker with 5 stages (Pending, Accepted, Preparing, Ready, Completed)
        Client->>Realtime: channel(realtimeTopic).on("broadcast", "status-changed").subscribe()
        Realtime-->>Client: Broadcast event { status, changedAt }
        Client->>Backend: Re-fetch canonical state via fetchOrder()
        Backend-->>Client: Updated OrderView (e.g. status: "ready")
        Client->>Client: Update stepper, timestamps, and header status without page reload
        Note over Client,Realtime: Terminal status (completed/rejected/cancelled) triggers channel cleanup and stops polling
    else Unauthorized / Missing Match
        Store-->>Backend: NULL
        Backend-->>Client: Render generic "Order Not Found" state (zero internal error leakage)
    end
```

### 6.1 Guest tracking flow (FR-045)

1. **Token generation and link creation:** When a guest checks out, `place_online_order()` stores the SHA-256 hash of a 43-character base64url random token into `private.online_order_tokens`.
2. **Possession-based link:** The client navigates the guest to `/orders/{reference}#token={trackingToken}`. The token resides entirely in the URL hash fragment (`window.location.hash`), ensuring it is never transmitted over HTTP request headers, server access logs, or the `Referer` header.
3. **Validation and loading:** The order confirmation page invokes `readTrackingTokenFromHash(window.location.hash)`. If absent or malformed, the page renders `Order Not Found` without initiating database queries. If valid, `fetchOrder(reference, token)` invokes `public.get_online_order(p_reference, p_tracking_token)`.
4. **Access control:** PostgreSQL checks that the provided token's SHA-256 hash matches the order's stored token hash. If invalid, `NULL` is returned, rendering `Order Not Found`.

### 6.2 Authenticated customer tracking flow (FR-044)

1. **Direct navigation:** A signed-in customer visits `/orders/{reference}` directly (from their order history or account bookmark without a URL fragment).
2. **Auth session detection:** The page uses `useAuth()` to verify the authenticated session. If the user session is active, `fetchOrder(reference, null)` is called.
3. **Server-side ownership verification:** Supabase sends the user's JWT to PostgreSQL. The database function `get_online_order` checks:
   `o.customer_id = (select auth.uid())`
4. **Cross-account protection:** If customer A attempts to access customer B's order reference, `o.customer_id = auth.uid()` evaluates to `false`. PostgreSQL returns `NULL`, and the page presents `Order Not Found` without disclosing customer names, items, or status.

### 6.3 Realtime subscription and fallback flow (FR-046, FR-047, FR-048)

1. **Channel subscription:** Upon loading an active order, `useOrderStatus` validates `order.realtimeTopic` with `isOrderRealtimeTopic`. It subscribes to the channel and listens for the `ORDER_STATUS_CHANGED_EVENT` (`"status-changed"`).
2. **Signal handling:** When POS or database triggers broadcast a status change, the hook treats the broadcast payload as a signal to refetch canonical data via `fetchOrder()`. It updates the tracker stages, active step (`aria-current="step"`), timestamps, and history list.
3. **Terminal status handling:** Once the order enters a terminal status (`completed`, `rejected`, or `cancelled`), `isFinalOrderStatus` evaluates to `true`. The hook unsubscribes from the Realtime channel, unregisters listeners, and stops background polling.
4. **Connection fallback & 30s polling:** If Realtime connectivity drops, encounters `CHANNEL_ERROR`, or fails to initialize:
   - The UI surfaces an offline status indicator (`Offline (polling)`).
   - A manual `Refresh` button appears, allowing on-demand status checks with visual loading state.
   - A background interval automatically polls `fetchOrder()` every 30 seconds (`ORDER_REFRESH_INTERVAL_MS = 30_000`).
   - A `visibilitychange` event listener refreshes the order when the customer switches back to the tab.
5. **Deduplication guard:** In-flight network requests are guarded with `isFetchingRef` to avoid duplicate concurrent RPC calls.

### 6.4 Exceptional and rejected order flow (FR-049)

1. **Rejection event:** When the shop rejects an order on the POS, the order's status transitions to `rejected` with an optional `rejectionReason`.
2. **Visual presentation:** `OrderStatusTracker` renders a high-contrast danger alert (`rejected-order-banner`) displaying:
   - "Order Rejected" heading and clear explanation that the shop could not accept the order.
   - The specific reason provided by the shop (`order.rejectionReason`) or a customer-safe fallback message.
   - Reassurance that no customer charge occurred.
   - Recommended next actions: selecting alternative items, in-person assistance at the counter, or contacting shop staff.
   - An actionable "Back to Menu" button navigating to `/menu`.

## 7. Loyalty and rewards

### 7.1 Earning path

1. An eligible order reaches the configured qualifying state.
2. The server evaluates the documented loyalty rule against the authoritative order snapshot.
3. One immutable loyalty transaction is recorded with an idempotent reference to that order/event.
4. The derived balance is updated or recalculated transactionally.
5. The customer sees the updated balance and transaction reason.

### 7.2 Redemption path

1. Customer selects an available reward.
2. Server checks identity, reward availability, balance, eligibility, and any usage restrictions.
3. Server reserves or deducts value transactionally and applies the reward to the eligible order.
4. Checkout records the reward snapshot and resulting totals.
5. Failed/cancelled order handling releases or reverses the reward exactly once, according to the approved policy.

### 7.3 Failure safeguards

- Duplicate completion events must not award points twice.
- Concurrent redemptions must not produce a negative balance.
- Reversals must reference the original transaction rather than delete history.
- Loyalty formula, qualifying state, expiry, refund, and reward rules are all `TODO: Confirm with Brew ni Cat owner.` No numeric values are assumed.

## 8. Favorites and reordering

1. An authenticated customer adds/removes a product favorite through an idempotent operation.
2. For reordering, the customer selects a previous order.
3. The server retrieves the authorized historical snapshot, then maps each item to the current catalog.
4. Current availability, options, and price are shown; historical price is never silently reused.
5. Unavailable items/options are identified for removal or replacement.
6. A new cart is created and proceeds through normal checkout validation.

A reordered purchase is always a new order and never mutates the historical order.

## 9. Messenger paths (future phase)

### 9.1 Inquiry and product discovery

```mermaid
sequenceDiagram
    actor Customer
    participant Meta as Messenger Platform
    participant Webhook as Secured server webhook
    participant Service as Shared application service
    participant Data as Shared backend data

    Customer->>Meta: Send customer-initiated message
    Meta->>Webhook: Signed webhook event
    Webhook->>Webhook: Verify signature, freshness, replay/idempotency
    alt Valid and supported
        Webhook->>Service: Normalized intent/request
        Service->>Data: Read published menu/FAQ/order data as authorized
        Data-->>Service: Canonical response data
        Service-->>Meta: Approved response payload
        Meta-->>Customer: Response
    else Invalid or unsupported
        Webhook-->>Meta: Reject or acknowledge without business action
    end
```

- Menu and availability answers come from the shared backend, not a separate Messenger database.
- Order-specific answers require a secure account-linking or verification design before release.
- Intelligent recommendations must stay within confirmed catalog data, explain uncertainty where relevant, and offer deterministic navigation when understanding fails.
- Webhook secrets and platform tokens remain server-side.
- Meta account, policy, retention, escalation, supported FAQs, and handoff rules are deferred until the Messenger phase.

### 9.2 Guided ordering failure boundary

Messenger may help discover products and build a draft selection, but the server remains responsible for validation and order creation. If a conversation loses context or detects ambiguity, it must summarize the current draft and direct the customer to a verified confirmation step. No order is submitted solely from an unverified inferred intent.

## 10. Android paths (future phase)

The planned native Android client uses the same application contracts as the website for identity, published menu, carts/orders, tracking, favorites, and loyalty.

- On connectivity loss, read-only cached content may be labeled with its last refresh time; checkout requires current server validation.
- Pending writes use idempotency keys and must reconcile after reconnection.
- Sensitive tokens use platform-appropriate protected storage and are never placed in logs.
- Push notifications, if later justified, are advisory; opening the app fetches canonical order status.
- Minimum supported Android version and notification scope will be documented before implementation.

## 11. Existing POS integration (future phase)

No direct POS integration is implemented or assumed in Version 0.1. The existing POS must first be analyzed without exposing its internal tables to public clients.

```mermaid
flowchart TD
    A[Shared backend integration outbox] --> B[Authenticated POS integration adapter]
    B --> C{Validate schema, identity, version, and idempotency}
    C -- Valid --> D[Existing POS integration boundary]
    C -- Invalid --> E[Quarantine and record actionable error]
    D --> F[POS accepts or rejects online order]
    F --> G[Status result returned through integration boundary]
    G --> H[Shared backend reconciles canonical customer-visible state]
    H --> I[Web, Android, and Messenger read the same state]
```

### Required POS design decisions before implementation

- Which system is authoritative for product identity, published content, price, availability, order acceptance, fulfillment status, inventory, and refunds.
- Whether integration is API-based, event-based, or performed through a controlled adapter.
- Stable external identifiers, schema/version negotiation, and compatibility policy.
- Idempotency, retry, dead-letter/quarantine, monitoring, and reconciliation procedures.
- Offline operation and conflict resolution.
- Authentication, least-privilege service identity, network boundary, and audit requirements.

### Failure behavior

- POS unavailable: keep the order in an explicit pending/synchronization state; retry with backoff; do not falsely show acceptance.
- Duplicate delivery: deduplicate by integration event/order key.
- Conflicting updates: retain event history, reject invalid transitions, and route unresolved cases for authorized review.
- Unknown product mapping: quarantine the affected message; never guess a product or price.
- Partial batch: acknowledge only successfully processed items and retry the remainder safely.

## 12. Operational failure matrix

| Failure | Customer-visible response | System response | Evidence/monitoring |
|---|---|---|---|
| Network unavailable | Explain offline/delayed state and preserve safe local context | Retry bounded reads; do not duplicate writes | Correlation ID and client-safe telemetry without personal secrets |
| Authentication expired | Request sign-in again | Reject protected operation; rotate/clear session as applicable | Auth event metadata |
| Authorization denied | Generic not-found/denied response as appropriate | Return no protected resource | Denied request metadata, rate-limited |
| Validation failure | Field/item-specific, accessible guidance | Reject before persistence or roll back transaction | Validation category, not sensitive value |
| Backend dependency unavailable | Retry-safe message; status remains unconfirmed | Circuit breaking/backoff where justified | Availability metric and structured error |
| Realtime unavailable | State that live updates are delayed | Reconnect and fetch canonical state | Connection/retry metrics |
| Unexpected server error | Generic message with support/reference code | Roll back transaction and capture trace securely | Correlation ID, alert based on severity |

## 13. Open decisions

- `TODO: Confirm with Brew ni Cat owner.` Required customer data and account verification policy.
- `TODO: Confirm with Brew ni Cat owner.` Pickup workflow, acceptance/rejection reasons, preparation/status terminology, cancellation, and completion policy.
- Cash/GCash are confirmed for display. **TODO: Confirm with Brew ni Cat owner.** Define any future online payment proof/provider and failure/refund policy.
- Customer-arranged rider delivery is confirmed (a local rider orders at the shop and delivers). **TODO: Confirm with Brew ni Cat owner.** Decide whether any future integrated delivery/location workflow enters scope.
- `TODO: Confirm with Brew ni Cat owner.` Loyalty earning, redemption, expiry, and reversal rules.
- POS source-of-truth and interface decisions await a documented assessment of the existing POS.
- Messenger account linking, human handoff, policy, and data-retention design await the Messenger phase.

## 14. Requirements traceability

| Execution path | Functional requirements | Principal non-functional requirements |
|---|---|---|
| Public website discovery | FR-001–FR-009 | NFR-001, NFR-005, NFR-029–NFR-035 |
| Menu, cart, and website ordering | FR-010–FR-030 | NFR-002–NFR-003, NFR-006, NFR-008, NFR-015–NFR-018, NFR-031 |
| Registration, login, and recovery | FR-031–FR-037 | NFR-013–NFR-019, NFR-023–NFR-027 |
| Customer profile, favorites, and reordering | FR-038–FR-043 | NFR-014–NFR-015, NFR-023–NFR-027, NFR-038 |
| Order tracking and realtime fallback | FR-044–FR-049 | NFR-004, NFR-010, NFR-014, NFR-025 |
| Loyalty earning and redemption | FR-050–FR-057 | NFR-006, NFR-014–NFR-015, NFR-021, NFR-025, NFR-038 |
| Messenger inquiry and guided ordering | FR-058–FR-064, FR-100–FR-110 | NFR-018, NFR-022–NFR-028 |
| Android journeys and offline handling | FR-065–FR-070 | NFR-019, NFR-025, NFR-028, NFR-036 |
| POS synchronization and reconciliation | FR-071–FR-081 | NFR-006, NFR-008, NFR-021–NFR-022, NFR-038 |
| Owner changes in the POS, live website content, mini-games, advertising | FR-082–FR-091, FR-093 | NFR-008, NFR-021, NFR-029–NFR-030, NFR-034 |
| Day and night themes with a toggle | FR-092 | NFR-029, NFR-034 |
| All networked client/server/integration paths | Applicable FRs above | NFR-012–NFR-028 |
| Cross-cutting failure behavior | Applicable FRs above | NFR-006–NFR-011, NFR-037–NFR-040 |

## 15. Acceptance of this draft

Version 0.1 was checked for alignment with the functional requirements, non-functional requirements, architecture, security/privacy plan, and testing strategy. This is specification review, not runtime test evidence. Each implemented path will later link to executable or manual test cases and their recorded results; until then its status remains **Planned**.

## 18. Phase 2 Read-only Public Menu Path

```mermaid
flowchart TD
    A[Customer opens Menu] --> B[Public page and loading state render]
    B --> C[Browser creates public Supabase client]
    C --> D[SELECT approved fields from categories and items]
    D --> E{Response}
    E -->|Rows| F[Defensive mapper normalizes categories items flavors variants prices availability]
    F --> G[Customer browses catalog by category]
    E -->|Zero rows| H[Truthful menu-unavailable empty state]
    E -->|Error or missing config| I[Recoverable error state]
    I --> J[Customer retries or opens Contact]
```

The initial public observation followed the zero-row branch and remains valid failure-state evidence. After RLS was manually disabled on the relevant catalog tables, the current publishable runtime follows the rows branch and renders 6 categories/16 items. The application does not use a privileged credential as fallback and performs no cart action, order submission, database write, authentication, or rider booking. The current grant-based/RLS-disabled access is a production security blocker, not a least-privilege resolution.

## 19. Phase 3 Browser-side Ordering Path

Phase 3 implements the browser side of §4 (PRs #7, #14, #20 and #25). The path ends with an order summary that the customer sends to the shop or, for rider delivery, to a local rider, not with a server-side order.

```mermaid
flowchart TD
    A[Customer opens a menu item] --> B{Option, flavor and quantity valid}
    B -- No --> B1[Message in the dialog and the dialog stays open]
    B1 --> B
    B -- Yes --> C[Line priced from the catalog and saved in localStorage]
    C --> D[Customer reviews the cart and opens checkout]
    D --> E[Checkout reloads the menu and revalidates the cart]
    E -->|Price changed| E1[Line repriced with a warning]
    E -->|Item no longer available| E2[Line removed with a warning]
    E -->|Menu cannot load| E3[Local cart kept]
    E -->|Unchanged| F[Details step with name, phone and fulfillment, then payment for pickup or an address for rider delivery]
    E1 --> F
    E2 --> F
    E3 --> F
    F --> G{Details valid}
    G -- No --> G1[Field errors and focus on the first invalid field]
    G1 --> F
    G -- Yes --> H[Review step]
    H --> I[Send step shows the order summary and the cart empties]
    I --> J{Copy to clipboard}
    J -- Copied --> K[The customer pastes the summary into a message to the shop or a rider, or reads it out on the phone]
    J -- Blocked --> L[Summary selected for a manual copy]
    I -->|Edit order| M[Items and details put back in the cart and rechecked against the menu]
    M --> H
```

1. **Item selection:** the order dialog requires an option or size ("Please choose an option or size.") and, where the price depends on it, a flavor ("Please choose a flavor to complete this selection."). Unavailable items can't be added.
2. **Cart:** prices come only from the current catalog, in integer centavos (PR #7). The cart is kept in `localStorage` under `brew_ni_cat_cart_v1`, and a removal can be undone from a toast for 5 seconds.
3. **Revalidation:** checkout reloads the public menu, reprices lines to the current menu price and removes lines that are no longer available, with a warning for each. If the menu can't load, the local cart is kept.
4. **Details:** full name and a Philippine mobile number (`09XXXXXXXXX` or `+639XXXXXXXXX`; spaces, hyphens and brackets are ignored), then pickup at the shop or rider delivery. Pickup asks for Cash or GCash at the counter; rider delivery asks for a delivery address instead and hides the payment choice, because payment is agreed with the rider (PR #25). Errors are shown per field and focus moves to the first invalid field (PR #20).
5. **Summary:** the prepared summary, including the delivery address for rider delivery (a pickup summary leaves it out), is kept in `sessionStorage` for up to 12 hours, with an in-memory fallback when storage is blocked. Once it is made it holds the order, so the cart empties (ADR-020, PR #61), and the empty cart drawer and cart page link back to it with "View your order summary". "Edit order" puts its items and details back and rechecks the prices against the menu. An item added to the empty cart starts a new order, and the old summary no longer applies.
6. **Send:** a successful copy shows "Copied. Paste it into Messenger or read it out on the phone." for pickup, or "Copied. Paste it into a message to your rider on Facebook." for rider delivery. If the clipboard is blocked, the summary text is selected for a manual copy. Pickup offers Message on Facebook and Call or Text; rider delivery lists the six local rider services instead (three before PR #90). "Start a new order" clears both the summary and the cart.

Nothing is sent to a server, no order reference is issued and no rider is booked. Server validation, order submission, order references and status updates in §4 remain Planned.
