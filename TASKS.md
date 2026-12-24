# پوشاک حبیبی · Work queue

## Current handoff

T3 only after local commit `ad519f1`. Preserve the existing design and guest flow. See the [original requirements](docs/codex-prompt-phase2.md), [checkpoint](PROGRESS.md) and [evidence](docs/qa/README.md).

- **Open T3** · Resume with approved native photography for [the 49 undersized files](docs/assets.md). Check each original with Sharp before replacing it. Keep at least 1600 × 2000 for the 48 catalog views and 1440 × 2160 for the portrait. Regenerate mobile AVIF and WebP variants, update intrinsic dimensions and rerun the audit, both browser suites, DPR 3 phone and DPR 2 desktop visual checks and comparable traces. Close T3 only after source dimensions, visual fidelity, delivery and performance are verified. Never upscale.
- **Next feature once authorized** · T9. Read the brief and inspect src/app/account/login/page.tsx, account.css and the login helpers before editing. Preserve next destinations, the explicit demo session, invalid-code behavior and the T7/T8 tests. Success requires the single-column login and six-digit code UI to work by keyboard, paste and localized input at 320–1920px. T9 has not started.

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

- [x] T8 search · Keyboard, clear, recents, Arabic variants, live results, shortcuts and showcase passed in development.
- [x] T8 account menu · Keyboard, guest, saved count, outside dismissal and both logout destinations passed.
- [x] T7 · Shared session, protected routes and independent public tracking verified. See T8 for logout.
- [x] T6 · Footer geometry, focus and contact fallback.
- [x] T5 · Story and service layout checks.
- [x] T4 · Framing passed 45 route and width pairs. Manual review covered representative layouts.
- [ ] T3 · Delivered width checks passed. Keep 48 native 1600×2000 product views and mobile 1440×2160 on the replacement list.
- [x] T2 · Persian masthead, accessible labels, visible text, metadata and coupon checks.
- [x] T1 · Outline and alias regression. Showcase additions follow their respective tasks.

## Earlier work

- [x] 2026-12-15 - Replaced the third hero slide with a full-width knitwear photo and verified responsive cropping, slider navigation and the menswear destination. [Visual checks](docs/qa/README.md)
- [x] 2026-12-15 - M1. Removed the redundant coupon styles and unreachable media query from [checkout.css](src/app/checkout/checkout.css). Verified the breakpoints, keyboard controls, order review and browser suites. [Results and captures](docs/qa/README.md)
- [x] 2026-12-14 · Design system, storefront, 24-product catalog, editorial, support and complete demo shopping and account flows.
- [x] 2026-12-14 · Cart focus, two-tab checkout, saved addresses, receipt snapshots, responsive fixes and local verification.
- [x] 2026-12-14 · Six-file handoff and a recurring resume and maintenance procedure.
