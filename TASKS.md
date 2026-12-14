# HABIBI · Work queue

## Current handoff

**No active implementation task or demo blocker.** The local storefront, follow-up QA and session documentation are complete. The [checkpoint log](PROGRESS.md) records the evidence. The original [phase checklist](docs/plan.md) is historical. Do not repeat its completed phases.

**Next session** — Read [AGENTS.md](AGENTS.md) and the other five handoff files, inspect the actual workspace and identify the latest requested outcome. Compare relevant source and tests with the last checkpoint. Resume only unfinished work in scope. If a task is interrupted, replace this paragraph with its precise file, last verified step, blocker and next command or action.

## Known maintenance item

- [ ] **M1 · Low priority, checkout styles.** The final `@media (min-width: 600px)` in [checkout.css](src/app/checkout/checkout.css) repeats the base coupon rules and nests an unreachable `max-width: 479px` block. No rendering failure was observed. When checkout styling is next in scope, remove only those duplicates. Preserve the top-level compact labels and the two desktop field rules. Compare 390, 600 and 1440px with [checkout evidence](docs/qa/README.md), then run `pnpm e2e responsive.spec.ts shopping.spec.ts continuity.spec.ts`. The coupon, address and review flows should render and pass unchanged.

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

- [x] 2026-12-14 · Design system, storefront, 24-product catalog, editorial, support and complete demo shopping and account flows.
- [x] 2026-12-14 · Cart focus, two-tab checkout, saved addresses, receipt snapshots, responsive fixes and local verification.
- [x] 2026-12-14 · Six-file handoff and a recurring resume and maintenance procedure.