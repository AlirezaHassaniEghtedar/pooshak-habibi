# پوشاک حبیبی · Work queue

## Current handoff

Next · T7 — Implement public tracking against the recorded pre-fix Playwright journey.

## Conditional future work

These items describe the route to production. They are outside the completed demo and do not authorize external action.

| Dependency | First step once requested | Completion evidence |
| --- | --- | --- |
| Approved merchandise and identity | Map each real SKU, variant, image, price and size table against [catalog.ts](src/lib/catalog.ts) and [asset inventory](docs/assets.md). | Each selectable variant matches the approved listing and imagery. |
| Verified business information | Fill [contact settings](src/lib/site.ts) and review `src/app/[info]/page.tsx`, shipping rates, returns and legal copy with the owner. | Storefront claims and links match approved content. |
| Authorized backend work | Define product, inventory, account and order contracts at the existing [service boundaries](docs/architecture.md). | Server checks ownership, availability and totals. Migration and isolation tests pass. |
| Authorized providers | Confirm SMS, shipping and payment contracts, currency units and a test environment before any integration. | Provider tests cover success, failure, retry and duplicate callbacks. No card data enters the app. |
| Broader accessibility and performance review | Repeat the purchase journey with Firefox, Safari, real mobile devices, large text and Persian screen readers when available. | Record browser and device versions, findings, fixes and remaining limits in [QA](docs/qa/README.md). |
| Release authorization | Review deployment scope, canonical origin, approved catalog, metadata and operational readiness. | Only enable indexing or publish after explicit approval. Record the release and verified checks. |

## Completed

- [x] T6 · Footer.tsx uses the two inline marks in components/icons.tsx.
- [x] T5 · Home page now pairs three clothing principles with a full-length portrait and four service links.
- [x] T4 · Home look, gallery, about and lookbook have viewport bounds. The look links directly to the blazer.
- [ ] T3 · 48 separate product images, three panoramic layouts, responsive candidates in Hero.tsx and Next image sizes. See docs/assets.md.
- [x] T2 · Brand.tsx and icon.svg use local font outlines. Checkout accepts Persian and legacy coupon spellings.
- [x] T1 · Material roles in src/styles/tokens.css feed global.css, ui.css and the development showcase.
- [x] 2026-12-15 - Replaced the third hero slide with a full-width knitwear photo and verified responsive cropping, slider navigation and the menswear destination. [Visual checks](docs/qa/README.md)
- [x] 2026-12-15 - M1. Removed the redundant coupon styles and unreachable media query from [checkout.css](src/app/checkout/checkout.css). Verified the breakpoints, keyboard controls, order review and browser suites. [Results and captures](docs/qa/README.md)
- [x] 2026-12-14 · Design system, storefront, 24-product catalog, editorial, support and complete demo shopping and account flows.
- [x] 2026-12-14 · Cart focus, two-tab checkout, saved addresses, receipt snapshots, responsive fixes and local verification.
- [x] 2026-12-14 · Six-file handoff and a recurring resume and maintenance procedure.
