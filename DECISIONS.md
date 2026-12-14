# HABIBI · Decision log

These choices reflect the implemented storefront and the owner's brief as of 2026-12-14. All entries below are active. Append a dated entry for a material change, explain the consequence and link any decision that it supersedes. Keep current behavior in [PROJECT.md](PROJECT.md) and open actions in [TASKS.md](TASKS.md).

## D01 · Code-first Persian identity

The owner requested a native Persian fashion experience without Figma. The code, local assets, browser previews and [design system](DESIGN_SYSTEM.md) define the interface. A single editorial photograph with a separate mobile composition preserved both faces and readable copy in the [browser studies](DESIGN.md). Keep the proposed bilingual wordmark editable. Revisit artwork when approved brand material arrives.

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