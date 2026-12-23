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
