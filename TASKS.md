# پوشاک حبیبی · Work queue

## Current handoff

Phase 2 through T14 is authorized. The last recorded GitHub checkpoint is `ac8e3a5`. The source audit and later work are local. See the [brief](docs/codex-prompt-phase2.md), [progress](PROGRESS.md) and [evidence](docs/qa/README.md).

**26 December · T9–T14 verified.** Both suites passed 34/34. T3 remains open. See the [delivery record](docs/qa/README.md) and [coverage measurements](docs/qa/cover-density.csv).

- **Additional compact scenes** · Obtain matching native studio-compact.webp and knit-hero-compact.webp with at least 1700px of height for the tallest 2× hero. Recheck both dimensions on all three slides. The [compact report](docs/qa/compact-sources.csv) now covers both. Check all 54 files before closing T3.

- **Open T3** · Obtain approved originals for [the 49 undersized files](docs/qa/image-sources.csv). Run `node tests/audit-image-sources.mjs <directory>` on incoming WebP files with their final names. Verify native detail and framing manually. Never upscale.
- **After replacement** · Follow the [asset instructions](docs/assets.md) to refresh mobile variants and intrinsic dimensions. Run `node tests/audit-image-sources.mjs --write` until the full report has zero issues. Repeat the rendered audit, both browser suites, DPR 3 phone and DPR 2 desktop visual checks and comparable traces before closing T3.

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

## Recovery checks

- [x] T14 · Both browser suites, build, type check, unit tests, RTL, production captures and local load traces. [Delivery evidence](docs/qa/README.md).
- [x] T13 · Shared navigation labels, announcement wrapping, coat tile and form autocomplete.
- [x] T12 · Local support, demo receipt lookup, topic history, restart, product results and mobile focus.
- [x] T11 · Return to top, focus, reduced motion, product and footer clearance.
- [x] T10 · Account navigation, overview, order list and detail, profile and addresses.
- [x] T9 · Persian phone and code entry, resend timer, edit and return destination.

- [x] T8 search · Keyboard, clear, recents, Arabic variants, live results, shortcuts and showcase passed in development.
- [x] T8 account menu · Keyboard, guest, saved count, outside dismissal and both logout destinations passed.
- [x] T7 · Shared session, protected routes and independent public tracking verified. See T8 for logout.
- [x] T6 · Footer geometry, focus and contact fallback.
- [x] T5 · Story and service layout checks.
- [x] T4 · Framing passed 45 route and width pairs. Manual review covered representative layouts.
- [ ] T3 · Delivered width checks passed. Keep 48 native 1600×2000 product views and mobile 1440×2160 on the replacement list.
- [x] T2 · Persian masthead, accessible labels, visible text, metadata and coupon checks.
- [x] T1 · Outline and alias regression. The development showcase includes the account menu, search, verification code, return control and support.

## Earlier work

- [x] 2026-12-15 - Replaced the third hero slide with a full-width knitwear photo and verified responsive cropping, slider navigation and the menswear destination. [Visual checks](docs/qa/README.md)
- [x] 2026-12-15 - M1. Removed the redundant coupon styles and unreachable media query from [checkout.css](src/app/checkout/checkout.css). Verified the breakpoints, keyboard controls, order review and browser suites. [Results and captures](docs/qa/README.md)
- [x] 2026-12-14 · Design system, storefront, 24-product catalog, editorial, support and complete demo shopping and account flows.
- [x] 2026-12-14 · Cart focus, two-tab checkout, saved addresses, receipt snapshots, responsive fixes and local verification.
- [x] 2026-12-14 · Six-file handoff and a recurring resume and maintenance procedure.
