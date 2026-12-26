# پوشاک حبیبی · Decision log

These choices reflect the implemented storefront and the owner's brief as of 2026-12-14. Later decisions take precedence where indicated. Append a dated entry for a material change, explain the consequence and link any decision that it supersedes. Keep current behavior in [PROJECT.md](PROJECT.md) and open actions in [TASKS.md](TASKS.md).

## D01 · Code-first Persian identity (shape superseded by D08, mark by D09)

The owner requested a native Persian fashion experience without Figma. The code, local assets, browser previews and [design system](DESIGN_SYSTEM.md) define the interface. A single editorial photograph with a separate mobile composition preserved both faces and readable copy in the [browser studies](DESIGN.md). D09 replaces the original two-language mark. Revisit artwork when approved brand material arrives.

## D02 · Rendering and UI

Next.js App Router and strict TypeScript allow static editorial and product routes alongside request-time listings. Keep client state near interactive controls. Use Tailwind utilities, semantic CSS tokens, native dialogs and restrained CSS motion. These meet the current interaction needs without another component, animation or state library. Check the installed Next.js guides before changing framework behavior.

## D03 · Local merchandising

A small typed [catalog](src/lib/catalog.ts) supports deterministic filtering, Persian and Arabic search normalization and variant checks without a required database. URL state makes listings shareable and supports browser history. Local generated images and licensed fonts keep previews independent of remote asset services. Replace demo photos, price and stock with approved product data before sale.

## D04 · Order integrity and privacy

Use integer تومان. The sample coupon reduces merchandise before delivery fees. Re-check variants and require renewed review when quantities or options change, including changes from another tab. New receipts retain item names, unit prices and simulated payment choice. Preserve legacy totals without guessing old unit prices. These details make order history useful after catalog changes. See [order tests](tests/orders.test.ts).

The demo profile and addresses live in tab session storage. The shopper chooses a saved address explicitly and can edit it in checkout. Keep recipient details out of receipts. Browser storage is shared across demo accounts on the same origin and offers no server-side isolation. Production requires authenticated ownership, authoritative pricing and inventory checks. See [architecture](docs/architecture.md).

## D05 · Demo publication boundary

Keep local binding, noindex metadata and headers, a disallowing robots policy, limited sitemap and development-only showcase. The sample business has no verified policies, merchant account or live gateway. The production build is a local preview. Real integrations and publication require explicit authorization and verified business inputs.

## D06 · Navigation performance

Avoid speculative route downloads on low-priority links, including breadcrumbs and checkout review items. A mobile checkout trace identified an unused homepage stylesheet. Removing those prefetches reduced recorded requests from 25 to 18. Preserve important shopping actions and measure changes under comparable conditions. [Trace and limitations](docs/qa/README.md)

## D07 · Persistent handoff

The project owner requested continuity across Codex sessions. Use the six root documents and the [checkpoint procedure](AGENTS.md) on every resume and after each major task. Use source files and observed checks to resolve drift. This keeps the handoff portable even without Git history or chat access. The workspace is authoritative. Refresh the delivery archive when its contents change.

## D08 · 2026-12-22 · T1

Adapt Material Design 3 to the warm palette. Extra-small 4px controls replace the former 2px convention under D01. Reserve softer corners and elevation for overlays.

## D09 · 2026-12-22 · T2

Supersede D01’s mark with Estedad Black. Its diamond dots and thicker joins separate it from navigation at small sizes better than Estedad 680 and Vazirmatn Black. [Black](docs/qa/mark-estedad.png), [680](docs/qa/mark-book.png), [Vazirmatn](docs/qa/mark-vazir.png). Shape OFL files offline with HarfBuzz and FontTools. Public coupon حبیبی۱۰ accepts Arabic letters and digits. Preserve the old technical alias, package and storage keys.

## D10 · 2026-12-22 · T3

Use individual ImageGen photos and separate macro details to reduce accessory mismatches. Sharp crops and assembles wide artwork without enlarging. Native outputs limited to 1122 × 1402 per product view. Retain mobile.webp until a larger faithful portrait is supplied.

## D11 · 2026-12-22 · T4

Preserve garment proportions within a single viewport. Pair the photo with product price and an actionable link.

## D12 · 2026-12-22 · T5

Base the three editorial observations on sample materials and cuts. Keep support linked to contact so it works without a chat session.

## D13 · 2026-12-22 · T6

Keep legal links in the existing footer navigation to avoid duplicates. Social accounts are unverified, so both fall back to /contact#social.

## D14 · 2026-12-23 · T7 recovery

The [pre-fix trace](docs/qa/guest-before.json) showed a protected link and retained tab state. Checkout did not authenticate guests. Always open receipts and public help in /track, including after explicit login. Keep /account/tracking for signed-in navigation. Preserve id on the guest redirect. The provider subscribes to the validated tab snapshot with same-tab notifications. D04 still applies. Revisit ownership before connecting any real service.

## D15 · 2026-12-23 · T8 account navigation

Use one nonmodal menu at all widths so keyboard and logout behavior stay consistent. At widths below 430px keep two touch targets on each side of the centered mark. A third action shifted the mark at 410 and 414px with visible scrollbars. Saved items and their count remain in the account menu. The mobile navigation also links to the wishlist. D04 still governs session and receipt storage.

## D16 · 2026-12-23 · T8 search

Anchor the desktop panel near the top to keep the text field in place while results change. A native modal handles Escape and focus return. The input keeps focus during arrow navigation. Show up to four matches and count the complete filtered set. Preserve the catalog matcher and map normalized highlights onto the original Persian text. Keep the existing four-term local history with individual and bulk removal.

## D17 · 2026-12-23 · T3 mobile delivery

Keep the existing mobile master under D10. An 828px downsample covers common DPR 2 widths up to 414px while saving 60,166 bytes at 390px. An explicit preload experiment did not improve the [observed LCP](docs/qa/README.md), so the first image retains its eager, high-priority request and the other slides remain lazy. Revisit after new portrait photography or comparable performance profiling.

## D18 · 2026-12-24 · T3 source fidelity and first paint

Extend D10 and D17. Use matching AVIF and WebP candidates in the first mobile picture. The AVIF encodes were smaller with lower measured RGB error against the same source. Keep the other slides and the single eager request unchanged. The mobile page reserves space for lower sections and the footer while the browser lays out the banner. Keep the service grid in normal layout because deferring it produced unequal card heights in the RTL suite.

Zoom opens the selected original only on demand. This preserves 1122px of detail where optimization previously delivered 960px on a 1× desktop. Keep the canvas scrollable and the [native replacement list](docs/assets.md) open. Update both format sets and intrinsic dimensions with approved higher-resolution originals. Repeat the [delivery checks](docs/qa/README.md) when the artwork or layout changes.

## D19 · 2026-12-24 · T9 · Two-step login

Keep the original account guard as the sole redirect owner. Six real fields accept pasted and autofilled codes through the first field, with explicit submit to prevent accidental sign-in. The countdown uses a deadline so background tabs stay accurate. The simulation sends no SMS.

## D20 · 2026-12-24 · T10 · Account overview and receipts

Share the demo status and timeline with tracking. Show receipts from this browser, independent of account identity, under D04. Keep account data in the tab and use the existing wishlist store for counts.

## D21 · 2026-12-24 · T11 · Back to top

Use one floating group on the RTL inline end. Scroll smoothly unless reduced motion is requested and restore focus without scrolling the sticky header over content.

## D22 · 2026-12-24 · T12 · Local support chat

Restore topic labels, product identifiers and timestamps instead of storing verbatim free text. Recompute local answers when reopening a tab session. A prior tracking query must be entered again after reload. Display no receipt details beyond the simulated state and local tracking link. The desktop panel allows browsing while mobile uses native modal focus containment.

## D23 · 2026-12-24 · T13 · Consistent category labels and autofill

Prefer the catalog labels because tops include more than shirts. Use the existing wool coat for the outerwear tile to match the linked merchandise. Keep browser autofill available without writing recipient fields to orders.

## D24 · 2026-12-24 · T14 · Delivery verification

Enable header actions once the store is ready so a click immediately after reload opens the requested panel. Reserve footer space for the floating controls and verify hit targets across the 480px breakpoint. Keep the lower belt tile lazy while direct production checks identify earlier tiles as LCP. Revisit with field evidence. Assess native resolution separately from browser delivery under D10 and D18.

## D25 · 2026-12-26 · Support topics and cropped images

Match a receipt ID or explicit tracking request first. A generic mention of an order must still allow a shipping, returns, discount or human support question.

Extend D18. Select the portrait against the cropped height as well as the visible width. Add a 2160px intermediate size for the wide slides and campaign so a 2× tablet can cover the frame without a 2880px download. Preserve the two compact compositions until higher native sources are available. Track their limits separately from original-file minimums.

## D26 · 2026-12-26 · T3 replacement batches

Check both independently composed compact scenes alongside the originals so a single passing master cannot conceal a failed compact replacement. Report the two scenes separately to keep the 52-file inventory comparable. The compact targets derive from the 699 × 850 frame at DPR 2. The knitwear scene must also retain its landscape proportion under the existing route test.
