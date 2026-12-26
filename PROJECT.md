# پوشاک حبیبی

This Persian storefront adapts [Material Design 3](https://m3.material.io/) color roles, typography, motion and interaction states to an editorial fashion palette.
[Design tokens](src/styles/tokens.css) drive the [base styles](src/styles/ui.css) and [shared components](src/components/).

پوشاک حبیبی is a Persian-first fashion storefront for the Iranian market. The local demo is implemented, with 24 sample products and generated editorial imagery. The shopper can discover styles, compare available variants, save items, edit a bag, complete a simulated order and look it up later in the same browser.

Start with [session instructions](AGENTS.md), [latest verification](PROGRESS.md) and [open work](TASKS.md). The [decision log](DECISIONS.md) explains the constraints. The [design system](DESIGN_SYSTEM.md) maps the visual rules to their implementation.

## Operating the project

The project root contains [package.json](package.json) and [pnpm-lock.yaml](pnpm-lock.yaml). The verified Windows setup used Node 24.19.0 and pnpm 8.6.12. The application uses Next.js 16.5.1 App Router, React 19.3.1, strict TypeScript, Tailwind CSS 4, Lucide, React Hook Form and Zod. Check the manifest and actual installation on resume.

| Action | Command or destination |
| --- | --- |
| Start development if needed | `pnpm dev` at [127.0.0.1:3000](http://127.0.0.1:3000/) |
| Inspect components in development | [Design system](http://127.0.0.1:3000/design-system) and [composition study](http://127.0.0.1:3000/design-system/study) |
| Check types and logic | `pnpm typecheck` and `pnpm test` |
| Run browser tests | `pnpm e2e` uses Chromium and reuses the development server when available |
| Build and preview locally | `pnpm build` then `pnpm start -p 3100` at [127.0.0.1:3100](http://127.0.0.1:3100/) |
| Verify the production preview | Start the preview first. Set `TEST_BASE_URL=http://127.0.0.1:3100` and `TEST_PRODUCTION=1` for that test process, then run `pnpm e2e`. |
| Check original images | On Node 24.19 run `node tests/audit-image-sources.mjs` for all 54 files. Pass a directory to check matching replacements only. Use `--write` alone to refresh both [52 originals](docs/qa/image-sources.csv) and [two compact scenes](docs/qa/compact-sources.csv). [Limits and next steps](docs/assets.md). |
| Check delivered images | Run `pnpm e2e image-quality.spec.ts` for DPR 1 and 2, portrait fallbacks and full-file zoom. With the preview running and its TEST_BASE_URL set, `node tests/audit-images.mjs` refreshes [rendered slots](docs/qa/images-after.csv), including the second gallery photo and both zoom views for every product. |
| Refresh core visual evidence | `node tests/capture.mjs` replaces baseline screenshots in `docs/qa/`. Capture interaction states separately. |

[README.md](README.md) covers clean installation, PowerShell examples, demo inputs and route walkthroughs. No database, network font dependency or credentials are required. The optional `SITE_URL` in [.env.example](.env.example) controls canonical metadata. Indexing remains disabled.

## Where to work

| Area | Implementation |
| --- | --- |
| RTL document, providers and shell | [Layout](src/app/layout.tsx), [header](src/components/Header.tsx), [panels](src/components/Panels.tsx), [footer](src/components/Footer.tsx) |
| Home, collections, lookbook | [Home](src/app/page.tsx), [campaign](src/components/Hero.tsx), [collections](src/lib/collections.ts), [lookbook](src/app/lookbook/page.tsx) |
| Shop, category and search | [Catalog and normalization](src/lib/catalog.ts), [listing](src/components/Listing.tsx), [filters](src/components/ListingFilters.tsx) |
| Product selection and purchase | `src/app/product/[slug]/Product.tsx`, [shared controls](src/components/controls.tsx), [bag math](src/lib/bag.ts) |
| Wishlist and cart | [Store provider](src/components/Store.tsx), [cart](src/components/Cart.tsx), [saved products](src/app/wishlist/Saved.tsx) |
| Checkout and receipts | [Checkout](src/app/checkout/Checkout.tsx), [validation](src/lib/checkout.ts), [orders](src/lib/orders.ts), `src/app/confirmation/[id]/Receipt.tsx` |
| Profile, addresses, order history and tracking | [Account shell](src/app/account/AccountShell.tsx), [session model](src/app/account/model.ts), `src/app/account/orders/[id]/page.tsx` |
| Help, contact and legal templates | `src/app/[info]/page.tsx` and [site settings](src/lib/site.ts) |

## Data and release boundaries

- The catalog owns sample prices and variant availability. Prices use integer تومان. URL parameters preserve catalog filtering, sorting, search and pagination.
- Local storage holds `habibi.store.v1` for bag and wishlist, `habibi.queries.v1` for four recent searches and `habibi.orders.v1` for up to 30 receipts per origin. All demo accounts on that origin can read those orders. Ports 3000 and 3100 have separate storage.
- Tab session storage holds `habibi.account.v1` for the demo profile and addresses. Logout clears it. Use fictitious input. Checkout never stores the recipient in receipts. Browser state is editable and cannot enforce authorization or stock reservations.
- Business contacts, actual inventory, approved legal terms and external services remain outside the demo. See [architecture and roadmap](docs/architecture.md) and [asset inventory](docs/assets.md).

## Phase 2
- T3 · [Cover measurements](docs/qa/cover-density.csv) include the alternate mobile scenes outside the 52-file inventory.
- T12 · The [support rules](src/lib/support.ts) use explicit topics before generic order references.
- T14 · [Phase 2 verification](docs/qa/README.md) maps T1–T14 to implementation, tests and production screenshots. The rendered audit now includes populated account pages and support results. Native image sizes remain the only open acceptance item.
- T13 · Header, site links, home and active filters share catalog categories. [Checkout](src/lib/checkout.ts) provides autocomplete tokens for both delivery forms.
- T12 · [SupportChat](src/components/SupportChat.tsx) uses the [local engine](src/lib/support.ts), catalog and simulated receipts. The tab key habibi.chat.v1 holds up to 20 intent summaries. No remote agent is connected.
- T11 · [BackToTop](src/components/BackToTop.tsx) and [floating styles](src/styles/floating.css) live in the root layout with the support launcher.
- T10 · [AccountShell](src/app/account/AccountShell.tsx) shares protected navigation. [OrderList](src/app/account/OrderList.tsx) renders snapshots with current local thumbnails.
- T9 · [Login](src/app/account/login/page.tsx) uses [VerificationCode](src/components/VerificationCode.tsx) with the existing session provider and validated account destination.
- T8 · [SearchContent](src/components/SearchContent.tsx) lives in the existing modal system. It reads the catalog through filterProducts, remembers four submitted terms and keeps suggestions local. See [interaction evidence](docs/qa/README.md).
- T8 · [AccountMenu](src/components/AccountMenu.tsx) consumes session and saved state. Logout returns protected pages home and keeps shoppers on public pages.
- [Original brief](docs/codex-prompt-phase2.md) · Recovered through T7 at 7634f53. See TASKS.md for current scope.
- T7 · [SessionProvider](src/components/SessionProvider.tsx) publishes same-tab updates from the existing session key. [Public tracking](src/app/track/page.tsx) and signed-in tracking share [OrderTracking](src/components/OrderTracking.tsx). Receipts and help always use /track. Guests following old account tracking links retain the order ID.
- T6 · Footer.tsx uses the two inline marks in components/icons.tsx.
- T5 · Home page now pairs three clothing principles with a full-length portrait and four service links.
- T4 · Home look, gallery, about and lookbook have viewport bounds. The look links directly to the blazer.
- T3 · Hero.tsx serves the portrait as AVIF with WebP fallback. Product.tsx loads each original directly when zoom opens. The 48 catalog photos and mobile portrait still need larger native sources. See [asset sizes](docs/assets.md).
- T2 · Brand.tsx and icon.svg use local font outlines. Checkout accepts Persian and legacy coupon spellings.
- T1 · Material roles in src/styles/tokens.css feed global.css, ui.css and the development showcase.
