# پوشاک حبیبی

This Persian storefront adapts [Material Design 3](https://m3.material.io/) color roles, typography, motion and interaction states to an editorial fashion palette.
[Design tokens](src/styles/tokens.css) drive the [base styles](src/styles/ui.css) and [shared components](src/components/).

A local Persian fashion storefront with 24 sample products. The application runs without a database, credentials or a remote font service. Do not enter real customer information.

live demo : https://pooshak-habibi.vercel.app/

[Homepage](http://127.0.0.1:3000/) · [Catalog](http://127.0.0.1:3000/shop) · [Design system](http://127.0.0.1:3000/design-system) · [Visual review](docs/qa/README.md)

![پوشاک حبیبی desktop storefront](docs/qa/t8-hero-1440.jpg)

## Project handoff

Start each Codex session with [AGENTS.md](AGENTS.md). Review the [project map](PROJECT.md), [design system](DESIGN_SYSTEM.md), [progress and verification](PROGRESS.md), [work queue](TASKS.md) and [decision log](DECISIONS.md) alongside the current source. Update the handoff after each major task.

## Run locally

Tested with Node 24.19.0 and pnpm 8.6.12 on Windows. From a clean checkout run `pnpm install --frozen-lockfile --ignore-scripts`. Dependencies are already installed in the working directory. No environment file is required. To set an approved canonical origin, copy .env.example to .env.local and edit SITE_URL before building.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Development at http://127.0.0.1:3000 |
| `pnpm typecheck` | Generate route types and run strict TypeScript |
| `pnpm test` | Vitest tests for catalog, normalization, prices, cart, form schemas, account, receipt history, support, original images and contrast |
| `pnpm e2e` | Chromium storefront tests, reusing the dev server or starting one |
| `node tests/capture.mjs` | Refresh core visual QA screenshots against a running dev server |
| `pnpm build` | Production build with sample data and indexing disabled |
| `pnpm start -p 3100` | Local production preview at http://127.0.0.1:3100 |

Playwright uses the installed Chromium browser. On a clean machine without it, `pnpm exec playwright install chromium` provides the matching binary. To test a running production preview in PowerShell, use a separate terminal.

```powershell
$env:TEST_BASE_URL = "http://127.0.0.1:3100"
$env:TEST_PRODUCTION = "1"
pnpm e2e
```

Each port has its own browser storage. Use the development URL for the internal design system.

The [original image check](tests/audit-image-sources.mjs) is independent of browser delivery. Run `node tests/audit-image-sources.mjs` on Node 24.19. It returns exit 1 while any of the 54 checked files fall below target. See the [49 outstanding source files](docs/qa/image-sources.csv), [two compact scenes](docs/qa/compact-sources.csv) and [replacement instructions](docs/assets.md).

## Explore

Use the header account menu at any width. Arrow keys, Home and End move through choices. Escape restores focus. Signing out on account pages returns home. In search, use ↑ and ↓ to select a product or press Enter without a selection to open the full listing. Remove saved queries individually or clear all four.

- Start at /, then /collections, /collections/new, /collections/earth, /collections/mono or /lookbook. Use the header for search, navigation, saved items and the bag.
- Open /shop or /category/women. Combine gender, category, price, color, size and availability. Filter, sort and load-more choices appear in the URL. Try /search?q=linen or search for كت لينن.
- On /product/linen-blazer, شیری has M available and XL sold out. زیتونی offers XL. View the fabric detail, zoom, open the size guide, save a product or add it to the bag. /product/cashmere-scarf illustrates a sold-out style.
- Check /wishlist and /cart after a reload. Continue to /checkout, enter fictitious details, choose delivery, try حبیبی۱۰ for 10% off merchandise, review and place a simulated order. Confirmation appears at /confirmation/[id]. Edit the bag in the checkout drawer to try the updated order review. Changing quantities in another tab also requires another review.
- Open /track with the receipt number in the same browser. No login is needed. Guests following /account/tracking are redirected there with the number intact.
- Open پشتیبانی for local answers. Try «کت لینن دارید؟», shipping, a sample receipt number or a starter suggestion. The panel is modal on narrow screens. Escape returns to the launcher. Reload restores topic summaries in this tab. «شروع دوباره» clears them. No messages reach a human operator.
- Scroll down one screen for the return arrow. It moves focus back to the main content, with instant scrolling when reduced motion is enabled.
- For /account/login try 09000000000 and the displayed demo code 123456. The six boxes accept Persian, Arabic and Latin digits or paste. The 30-second resend clock is simulated. Use the overview cards and mobile tabs to explore /account, /account/profile, /account/addresses, /account/orders, /account/orders/[id] and /account/tracking. Save a sample address and use «انتخاب از حساب» in checkout to fill the recipient fields in the same tab. You can edit the result. Receipts omit contact and address data.
- Other routes include /about, /contact, /faq, /size-guide, /shipping, /returns, /privacy and /terms. Unknown routes have a Persian 404. src/app/error.tsx handles rendering failures. /design-system and /design-system/study are for development.

## Limits and next steps

All product, stock, ranking, price, shipping and sizing data is demonstrative. Photos are generated examples with a single photographed color per style. Contact and social URLs await brand approval in src/lib/site.ts. The legal pages are drafts. Newsletter signup is a local preview. There is no real login, SMS, payment, reservation, fulfillment or order tracking service. The local OTP, sample coupon and browser data can be inspected or changed. Any demo account in the same browser can see the order history. Clear site data to reset it. No deployment was made.

See the [architecture and production roadmap](docs/architecture.md), [design rationale](DESIGN.md), [asset inventory](docs/assets.md), [implementation checklist](docs/plan.md) and [verification record](docs/qa/README.md).
