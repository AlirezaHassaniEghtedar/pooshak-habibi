# Local verification · 14 December 2026

## Automated results

| Check | Observed outcome |
| --- | --- |
| pnpm typecheck | Passed with strict TypeScript and generated routes |
| pnpm test | 23 tests in 6 files passed |
| pnpm e2e | 11 Chromium tests passed in 43.5 s against development |
| pnpm e2e with TEST_BASE_URL and TEST_PRODUCTION | 11 Chromium tests passed in 25.1 s against the local production preview |
| pnpm build | Next.js 16.5.1 compiled, checked TypeScript and completed 56/56 static generation tasks |
| pnpm audit --audit-level moderate | No known vulnerabilities reported at check time |

The [test run log](tests.txt) includes type checking, the unit suite, then the development and production browser suites in that order.

The navigation tests cover keyboard activation, reduced motion, focus return, normalized search, mobile filters, state in the URL, back navigation, sorting and load more. The shopping test covers invalid variants, saved items, reload, quantities, checkout errors, a discount, confirmation, OTP, tracking and the empty bag. The account test verifies invalid code handling and address creation, edit and removal. The responsive test covers 11 routes at 9 sizes, checking RTL, language, scroll width, header collisions, newsletter placeholder width and color, page exceptions and failed responses. Shared links, metadata endpoints, invalid URLs, showcase availability, sold-out and zoom states have separate checks.

### Follow-up verification

- Reproduced lost focus during cart deletion, a stale review action after a second tab modified the bag, and the missing link between saved addresses and checkout. Added three Chromium tests before implementing the changes.
- Checked cancellation, deletion, reload, two-tab updates, express delivery, payment on arrival, explicit address selection at 320px, editable form values and omission of identifying details in receipts. The original shopping test now removes and reapplies the coupon and checks the final amount and payment method in order details.
- Added unit coverage for historical prices, retired styles, legacy orders, extra field removal and invalid stored data. Verified that a discounted two-item bag with standard shipping ended at 4,547,000 toman and that an express single-item order ended at 2,600,000 toman.
- Shortened mobile step labels and placed the coupon control beside its field. The 768px review exposed a 165px placeholder in a 140px newsletter input and an ineffective dark-background selector. Retested the shorter, higher-contrast example across the viewport matrix.

## Visual evidence

- Two early compositions are in [A](home-a.jpg) and [B](home-b.jpg). Compare the [early mobile crop](mobile-a.jpg) with the [vertical campaign](home-390.jpg).
- [Desktop full page](home-full.jpg), [mobile full page](home-full-mobile.jpg) and [design system](system.jpg).
- Viewport captures at [320](home-320.jpg), [375](home-375.jpg), [390](home-390.jpg), [430](home-430.jpg), [768](home-768.jpg), [1024](home-1024.jpg), [1280](home-1280.jpg), [1440](home-1440.jpg) and [1920](home-1920.jpg) CSS pixels.
- [Catalog](shop.jpg), [mobile catalog](shop-390.jpg), [product](product.jpg), [mobile product](product-390.jpg), [search](search-390.jpg), [bag](bag-drawer.jpg), [cart](cart-390.jpg).
- [Checkout](checkout.jpg), [mobile checkout](checkout-390.jpg), [address picker](address-picker.jpg), [validation](validation.jpg), [review](checkout-review.jpg), [compact review](checkout-review-320.jpg), [revised total](checkout-changed.jpg), [confirmation](confirmation.jpg) and [order details](order-details.jpg).
- [Login](login.jpg), [collections](collections.jpg), [lookbook](lookbook.jpg) and [tablet footer](footer-768.jpg).

Playwright MCP was used for live interaction and iterative review. The capture script refreshes the main pages with reduced motion. Interaction screenshots document the state at review time. Chrome device emulation confirmed the actual 390, 768 and 1440 CSS pixel widths, chosen hero source, Estedad heading and document width.

## Chrome DevTools production traces

The [trace summaries, filtered console output and requests](performance.txt) record single homepage reloads from the initial production build before the checkout and footer refinements, with browser cache bypassed. The server ran on loopback with warm server resources. No warnings or errors appeared in those final two console checks. All recorded requests returned HTTP 200.

| Emulation | LCP | CLS | Requests |
| --- | --- | --- | --- |
| Desktop 1440 × 900, DPR 1, unthrottled | 173 ms | 0.00 | 35 |
| Mobile 390 × 844, DPR 2, Fast 4G, CPU 4× slower | 1089 ms | 0.00 | 36 |

Before limiting speculative navigation the desktop trace recorded 60 requests, 271 ms LCP and two unused stylesheet preload warnings. Single-run comparisons vary with machine and cache state. These numbers do not establish field performance. There is no field INP, CrUX data or Lighthouse score.

The [follow-up checkout trace](checkout-trace.txt) on the rebuilt production preview used a 390 × 844 CSS pixel viewport, DPR 2, no throttling and one item in the bag. The first trace showed 25 requests, a 254 ms LCP, 0.00 CLS and a warning about an unused homepage stylesheet. After disabling route prefetch for breadcrumbs and review links, the repeat run showed 18 requests, all HTTP 200, a 451 ms LCP and 0.00 CLS. Both document and viewport measured 390px. No errors or warnings were logged. The follow-up ran alongside other local QA. The lower request count is measurable, and these timings do not establish a speed improvement.

## Review boundaries

Contrast tests cover the core foreground and background tokens. Photography contrast was visually inspected. Follow-up testing should include native Safari, Firefox, real mobile devices, Persian screen readers, large text and a representative deployed network. This is not a WCAG certification. No external transactions or service messages were sent.