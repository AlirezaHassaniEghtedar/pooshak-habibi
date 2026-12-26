# Engineering decisions

## Routing and rendering

Next.js App Router renders Persian HTML with document-level RTL. Static routes cover the homepage, editorial, help and generated product slugs. The catalog and results use request-time rendering and a client listing for subsequent filtering, sort and pagination. Search params are normalized and updated through browser history. Browser back, share and reload preserve query choices. Unknown slugs return 404.

The source of truth is the typed catalog in src/lib/catalog.ts. Product detail views and cards share the same fields. The first responsive image uses a native picture element and two precompressed art-directed sources. Gallery, grid and editorial components use next/image with sized slots. Most navigation links opt out of eager route prefetching. The main collection action retains prefetch. Layouts reserve the image area before loading.

## State boundaries

The local catalog is deliberately small enough for client-side filtering. The shared StoreProvider owns drawer state, toast feedback, wishlist slugs and cart lines. Versioned local storage hydrates after mount and synchronizes across tabs. Lines store a slug, Persian color name, size and integer quantity. Quantity is capped at 99 as a demo constraint. Purchase and bag mutation check the same variant inventory. Prices are integer toman from the current catalog. Discount applies to merchandise before shipping.

React Hook Form and Zod validate the recipient, delivery and simulated payment selection. The optional address picker reads the current tab's validated demo profile only when a session exists. Selecting a saved entry copies its fields into the editable form. Neither the address nor the phone is transmitted or written to the receipt. The drawer allows quantity edits in place. Review records a signature of the variants and quantities. If another tab or the drawer changes the bag, the shopper must review the revised contents before placing the order. This browser check cannot resolve simultaneous writes or reserve inventory.

The demoOrders adapter stores up to 30 receipts. Each new receipt records item names and unit prices at purchase time, variant, quantity, time, display ID, delivery method, simulated payment choice, discount flag and total. Zod checks stored data and strips extra fields. A retired style still has an itemized receipt, without a dead product link. Earlier receipts retain the original final amount with no inferred item prices. Browser receipts are shared between demo accounts. They are editable client data, with no security or accounting authority.

The account model uses a fixed code and tab session storage, cleared on logout. It does not provide identity verification. Newsletter submission shows a local preview without retaining email. No secret environment values are required.

## Account and guest navigation

The [session provider](../src/components/SessionProvider.tsx) publishes changes in the current tab through a custom event and reads a validated snapshot. The header consumes the same provider as the protected account shell. Verification is explicit and uses a local six-digit code. The shell accepts allowlisted account destinations only. Closing the tab or signing out removes the account. A guest checkout never creates one.

The confirmation link used to point to protected tracking. Its guard redirected guests to sign-in and placed signed-in visitors inside account navigation. The confirmation and help links now use /track outside the shell. The legacy account tracking URL preserves the order identifier when routing a guest to public tracking. Both views use [the same receipt lookup and timeline](../src/components/OrderTracking.tsx). See [regressions](../tests/e2e/guest-tracking.spec.ts).

## Local support and scrolling

The root layout groups [BackToTop](../src/components/BackToTop.tsx) and [SupportChat](../src/components/SupportChat.tsx). CSS reserves space for the sticky purchase row, safe area and toast. Other modal dialogs hide the group. The panel uses a native nonmodal dialog on larger screens and switches to a modal through 699px, preserving the draft during resize.

[Local rules](../src/lib/support.ts) normalize Persian input, reuse checkout shipping rates and filter up to three catalog items. A receipt number is matched against this browser's validated orders. Nothing is sent to a chat service. The current conversation is in memory. Tab storage keeps at most 20 topic summaries under `habibi.chat.v1` with approved product slugs and timestamps. Reload reconstructs messages from those topics. It discards the original wording and any order number. Restart cancels a pending reply and removes the summaries. If storage is unavailable, the conversation still works in memory.

## Publication controls

SITE_URL sets the canonical origin at build time. Metadata and response headers disable indexing, robots blocks crawling and the sitemap omits the sample catalog, private areas and component documentation. The product JSON-LD contains a basic description and breadcrumb hierarchy. It omits offers, ratings, inventory and merchant claims. The internal showcase returns 404 in production. The app binds to localhost. None of these controls replaces authentication.

## Production roadmap

1. Confirm category taxonomy, brand marks, SKU photography, copy, size tables, support channels, shipping rates and terms. Replace draft pages and sample listings. Obtain appropriate policy review.
2. Put products, inventory reservations and immutable order line snapshots in PostgreSQL via Prisma. Use stable variant IDs. Add permissioned admin workflows, reconciliation, price history, backups and audit logs. Move search, filters and paging to indexed server queries as the assortment grows.
3. Replace the session demo with server-issued sessions, a vetted SMS service, rate limits and authorization on every account and order endpoint. Define consent, retention and deletion. Keep secrets server-side.
4. Replace demoOrders with authoritative server pricing, stock checks and idempotent order creation. Integrate an authorized Iranian payment provider with hosted payment, amount and currency checks, callback verification and reconciliation. Confirm toman versus rial conversions at the adapter boundary. Connect carrier estimates, shipment events, cancellation and refunds.
5. Add consent-aware email delivery, approved social and contact URLs, staged monitoring, accessibility review with Persian screen readers and field Web Vitals. Enable indexing only after replacing the demo and validating public metadata, canonical domain, structured offers and the sitemap.
