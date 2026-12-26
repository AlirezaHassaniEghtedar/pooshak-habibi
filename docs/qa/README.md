# Local verification

## 26 December 2026 · Replacement audit follow-up

The [audit](../../tests/audit-image-sources.mjs) now checks compact scenes even in partial deliveries. The [unit cases](../../tests/image-sources.test.ts) cover both axes, knitwear proportions and mixed batches. `pnpm typecheck` passed and `pnpm test` passed all 38 tests. `node tests/audit-image-sources.mjs --write` returned 1 for 51 of 54 files, comprising [49 originals](image-sources.csv) and [two compact scenes](compact-sources.csv). The following delivery checks preceded this audit-only change.

## 26 December 2026 · Final checks

| Local command | Result |
| --- | --- |
| `pnpm typecheck` | Passed |
| `pnpm test` | 36 passed in nine files |
| `pnpm build` | Passed, 57/57 static tasks |
| `pnpm e2e --output=.local/finish-dev-results` | 34 passed in 3.7 minutes |
| `pnpm e2e --output=.local/finish-prod-results` | 34 passed in 2.3 minutes |
| `node tests/audit-images.mjs` | [3,699 placements](images-after.csv) across 121 routes and states, including 432 zoom placements |
| `node tests/audit-image-sources.mjs` | Exit 1. [49 of 52 originals](image-sources.csv) below target |

Production used `TEST_BASE_URL=http://127.0.0.1:3100` and `TEST_PRODUCTION=1`. Development repeated the earlier p15.webp lazy LCP warning once. The earlier Phase 2 table below maps T1–T14 to source files.

- Playwright MCP verified the [Persian OTP](dec26-otp.jpg), [account](dec26-account.jpg) and [shipping question](dec26-shipping.jpg) at 390px. Escape restored launcher focus. Explicit shipping and return questions containing سفارش now keep their topic. Category navigation, checkout, address fields, guest tracking and logout passed in both Chromium suites.
- [Tall phone](dec26-hero-320.jpg), [390px DPR 3](dec26-hero-390.jpg), [tablet](dec26-hero-768.jpg) and [desktop DPR 2](dec26-hero-1440.jpg) use local demo data. Playwright saved the screenshots. Chrome DevTools confirmed RTL, source selection and no horizontal overflow. Both footer links accepted pointer hits at all ten sampled widths. The framing, story and service checks passed.
- At 320 × 960 and DPR 2 the first slide now selects 1024 × 1536 instead of 768 × 1152. At 768 × 1024 the campaign selects 2160 × 788 instead of 1920 × 700. [40 cover samples](cover-density.csv) include the 699px boundary and both secondary slides. See [limitations and replacement sizes](../assets.md). The [baseline](images-before.csv) is unchanged.
- Chrome DevTools MCP cold reloads with cache bypass recorded home LCP of 1057, 1040 and 1006 ms at 390 × 844 DPR 2, Fast 4G, CPU 4× slowdown. Desktop 1440 × 900 DPR 1 recorded 172, 157 and 162 ms unthrottled. Medians were 1040 and 162 ms against [historical observations](performance.txt) of 1089 and 173 ms. All six recorded CLS 0.00. Checkout timings below are historical. These checks cover emulated Chromium only. Physical devices, field timings and real services remain untested.


## 24 December 2026 · Phase 2 delivery review

### Final local checks

| Command | Result |
| --- | --- |
| `pnpm typecheck` | Passed |
| `pnpm test` | 35 passed across nine files |
| `pnpm build` | Passed, 57/57 static tasks |
| `pnpm e2e --output=.local/p2-release-dev-results` | 33 passed in 3.1 minutes on the development server |
| `pnpm e2e --output=.local/p2-release-prod-results` | 33 passed in 1.9 minutes on the production preview |
| `node tests/audit-images.mjs` | 3,699 visible placements across 121 routes and states at nine widths. Zero below 95% of CSS width at DPR 1. All 432 zoom placements still fall short at DPR 2. |
| `node tests/audit-image-sources.mjs` | Exit 1. Three wide originals passed and 49 fell below the [native minimums](../assets.md). No artificial enlargement. |

Production checks used `TEST_BASE_URL=http://127.0.0.1:3100` and `TEST_PRODUCTION=1`. The development viewport sweep logged one Next.js warning that p15.webp could be a lazy LCP candidate. A repeat with direct production visits to /category/men and /collections/earth at all nine widths did not record p15 as LCP. The belt appeared below the fold on the men's route and partially within the second row on four wide collection views. Preserve lazy loading for this lower card and revisit if field measurements identify it as LCP. The production screenshot review covered representative views. At 320, 375, 390, 430, 481, 768, 960, 1024, 1280, 1440 and 1920px, neither floating control overlapped the footer note or social links.

Chrome DevTools MCP recorded [nine new cold-load traces](t3-performance.csv) on the production preview. The table compares the three observations for each case with the earlier local baseline. All nine recorded CLS 0.00. These medians describe this machine and emulation only.

| Route and conditions | LCP samples in ms | Median | Prior baseline |
| --- | --- | --- | --- |
| Home, 390 × 844, DPR 2, Fast 4G, CPU 4× slowdown | 941 / 954 / 961 | 954 | [1089](performance.txt) |
| Home, 1440 × 900, DPR 1, unthrottled | 150 / 148 / 183 | 150 | [173](performance.txt) |
| One-item checkout, 390 × 844, DPR 2, unthrottled | 259 / 259 / 273 | 259 | [451](checkout-trace.txt) |

### Storefront changes and evidence

| Task | Working files and checks |
| --- | --- |
| T1 | [Material roles](../../src/styles/tokens.css), [UI states](../../src/styles/ui.css) and [development examples](../../src/app/design-system/Demo.tsx). The [contrast tests](../../tests/contrast.test.ts) cover alias cycles and 26 color pairs. |
| T2 | [Persian wordmark](../../src/components/Brand.tsx) uses Estedad Black. [Checkout rules](../../src/lib/checkout.ts) normalize the Persian coupon and accept the legacy technical spelling. |
| T3 | [Hero sources](../../src/components/Hero.tsx), [product zoom](../../src/app/product/[slug]/Product.tsx) and [image settings](../../next.config.ts). [Asset inventory](../assets.md), [original dimensions](image-sources.csv), [rendered measurements](images-after.csv) and [delivery checks](../../tests/e2e/image-quality.spec.ts). Native resolution remains open. |
| T4 | [Home layouts](../../src/app/home.css) bound the campaign and editorial photography. [Framing](../../tests/e2e/framing.spec.ts) checks five editorial routes at nine widths. |
| T5 | The [home page](../../src/app/page.tsx) combines a portrait, styling details and equal service cards. Shipping pricing comes from checkout. |
| T6 | The [footer](../../src/components/Footer.tsx) uses the light Persian mark. Both social actions use /contact#social. [Floating tests](../../tests/e2e/floating.spec.ts) check that each link can receive a pointer at the bottom of the page. |
| T7 | The confirmation link formerly entered the protected account shell. Its guest guard redirected to login and signed-in users saw account navigation. [Public lookup](../../src/app/track/page.tsx) now sits outside that guard. The legacy path preserves the number. [Tab sessions](../../src/components/SessionProvider.tsx) require explicit login. [Guest tests](../../tests/e2e/guest-tracking.spec.ts) verify no account detour or automatic session. |
| T8 | [Account menu](../../src/components/AccountMenu.tsx) and [search](../../src/components/SearchContent.tsx) retain their keyboard, history, wishlist and logout tests. The [header](../../src/components/Header.tsx) enables drawer actions after store hydration. |
| T9 | [Login](../../src/app/account/login/page.tsx) supports localized numbers, [six keyboard-editable fields](../../src/components/VerificationCode.tsx), paste, a simulated 30-second resend and validated return destinations. |
| T10 | [Account pages](../../src/app/account/AccountShell.tsx) include a summary, saved count, mobile tabs, order cards, timeline, profile and addresses. [Account coverage](../../tests/e2e/account.spec.ts) checks six protected views at all nine widths. |
| T11 | [Return button](../../src/components/BackToTop.tsx) restores focus to main and respects reduced motion. [Placement](../../src/styles/floating.css) accounts for modals, the purchase bar, toasts and chat. |
| T12 | [Support](../../src/components/SupportChat.tsx) uses [local rules](../../src/lib/support.ts). [Unit tests](../../tests/support.test.ts) check topics, storage and identifiers. [Browser tests](../../tests/e2e/support.spec.ts) include guest receipt lookup, focus restoration, product suggestions, reload and restart. |
| T13 | [Header links](../../src/lib/site.ts) follow [catalog categories](../../src/lib/catalog.ts). [Navigation tests](../../tests/e2e/navigation.spec.ts) check shared category text and notice wrapping. [Delivery fields](../../src/app/checkout/Checkout.tsx) use standard autocomplete values. The home outerwear photo is now the wool coat. |
| T14 | [Responsive checks](../../tests/e2e/responsive.spec.ts) include 21 public routes, Persian branding and keyboard access during OTP and chat resizing. Other suites cover protected routes, populated checkout and confirmation. |

### Production screenshots

All content is local and fictitious. Dimensions below are CSS viewport widths.

| View | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Login | [Phone](p2-login-390.jpg) and [six fields](p2-otp-390.jpg) | — | [1440](p2-login-1440.jpg) |
| Account | [390](p2-account-390.jpg) | [768](p2-account-768.jpg) | [Overview](p2-account-1440.jpg) and [order](p2-receipt-1440.jpg) |
| Chat | [Product result](p2-chat-390.jpg) | — | [Shipping response](p2-chat-1440.jpg) |
| Floating controls | [Above purchase bar](p2-floating-390.jpg) | — | [Footer clearance](p2-footer-1440.jpg) |

Playwright MCP captured these views and checked the footer link bounds. Chrome DevTools MCP on a 390 × 844 touch viewport at DPR 3 confirmed RTL, a 390px document, phone autofocus, a full-height chat dialog, a single 3px input focus ring and Escape returning to the launcher. On the product page both floating controls measured about 46px. The lower one ended at y=752, above the purchase bar at y=765. Smooth return ended at scroll position zero with focus on main. Automated cases also covered reduced motion.

The first full development run lost a search click immediately after reload. Waiting for store readiness in the header fixed it. The unchanged regression passed three consecutive runs. The footer screenshot exposed overlapping social actions. A shorthand padding rule initially reset the reserved space at 481px. Switching to block padding preserved the inline clearance. These are local Chromium checks. Physical devices, other browser engines, real SMS, fulfillment and field performance remain unverified.

## 24 December 2026 · T3 original dimensions

The [separate source audit](../../tests/audit-image-sources.mjs) returned exit 1 with and without `--write`. All 52 originals were readable. The [inventory](image-sources.csv) records 49 below target and three wide banners meeting their width minimum. Repeating the write produced an identical CSV. No larger portrait or catalog masters were found in the earlier project archive.

`pnpm typecheck` passed. `pnpm test` passed 31 tests in eight files. The four [source tests](../../tests/image-sources.test.ts) check coverage and report accuracy, minimum dimensions, aspect ratios, partial batches and unreadable inputs. A Windows file lock during the initial partial-batch test was resolved by reading candidate bytes before passing them to Sharp. Prettier passed on both new scripts. The browser and build results below predate this audit.

## 24 December 2026 · T3 delivery

| Final local check | Result |
| --- | --- |
| `pnpm typecheck` and `pnpm test` | Strict TypeScript passed and 27 tests passed in seven files |
| `pnpm build` | Built 57/57 static tasks |
| `pnpm e2e --output=.local/t3-release-dev-results` | 25 passed in 3.0m on port 3000 |
| `pnpm e2e --output=.local/t3-release-prod-results` | 25 passed in 1.8m with TEST_BASE_URL=http://127.0.0.1:3100 and TEST_PRODUCTION=1 |
| `node tests/audit-images.mjs` | 3,654 slots on the production preview with the same TEST_BASE_URL |

Both Chromium suites include guest shopping, tracking, tab sessions, logout, search, Persian RTL, framing and image delivery. The final development run logged no hydration or lazy LCP warnings. Playwright MCP confirmed all three collection tiles decoded eagerly at 390px and 1440px. Both test servers were stopped. The timing measurements below predate the final change to the collection index only.

The audit at ac8e3a5 included 24 product pages with both gallery views and zoom, plus the existing pages, cart, wishlist, bag, order review and alternate banners. At nine widths the 118 routes and states accounted for 3,654 measurements. All 3,222 regular slots met the framing bounds and the DPR 1 width check. All 432 scrollable zoom views served their original files. Each still falls short of full DPR 2 coverage. [Source sizes and outstanding replacements](../assets.md).

Playwright MCP captured the [390px DPR 3 portrait](t3-hero-390.jpg), [1440px DPR 2 banner](t3-hero-1440.jpg) and blazer detail at [390px DPR 3](t3-zoom-390.jpg) and [1440px DPR 2](t3-zoom-1440.jpg). The detail retained visible weave and the crop preserved the Persian heading. These checks do not establish pixel-perfect DPR 3 delivery. Scrolling through the sections at 320, 390, 430 and 699px preserved RTL and a 3px focus outline when tabbing from the story into the service cards. Small text shifts under 0.001 were observed during that scroll check.

An initial preview run failed equal service height by 22px with the grid deferred. Keeping the grid in normal layout fixed it. The original [responsive assertions](../../tests/e2e/responsive.spec.ts) are unchanged. On development, forcing image loads during hydration caused a React attribute mismatch. The [delivery test](../../tests/e2e/image-quality.spec.ts) now waits for the header to hydrate first.

Playwright MCP also checked the new [bag](../../public/images/detail3.webp) and [tote](../../public/images/detail21.webp) details in the rebuilt preview at both densities. Each zoom returned 1122 × 1402 and Escape restored focus to its trigger. On the 390px preview the first lookbook photo, about photo and first collection tile were the observed LCP elements and now load eagerly. The listing grid uses eager loading for its first four cards only when marked above the fold. The first cart line also loads eagerly.

During the development viewport sweep Next.js flagged p12.webp and p15.webp as lazy LCP candidates. A direct desktop visit confirmed the second tile, p12.webp, as LCP on /collections. The three tiles share a row on desktop and now load eagerly at all widths. The lower p15.webp card remained lazy. It was not the observed LCP on direct 390px or 1440px visits to /category/men or /collections/earth. Recheck with field data if available.

### Timing evidence

Chrome DevTools MCP on the local production preview with the browser cache bypassed. [Per-run data](t3-performance.csv) includes all repeats below. Mobile home used 390 × 844 at DPR 2, Fast 4G and 4× CPU slowdown. Checkout used the same viewport and one demo item without throttling. Desktop used 1440 × 900 at DPR 1 without throttling. Recorded load CLS was 0.00 throughout.

| Local run | LCP in ms | Median in ms | Prior single observation |
| --- | --- | --- | --- |
| Mobile home at ad519f1 | 1156 / 1213 / 1184 | 1184 | [1089](performance.txt) |
| Mobile home with AVIF only | 1221 / 1217 / 1226 | 1221 | 1089 |
| Mobile home after mobile layout adjustment | 1065 / 1037 / 1110 | 1065 | 1089 |
| Desktop home after mobile layout adjustment | 243 / 160 / 192 / 240 / 164 / 163 / 161 | 164 | [173](performance.txt) |
| Populated checkout after mobile layout adjustment | 295 / 255 / 282 | 282 | [451](checkout-trace.txt) |
| Mobile home after the gallery and eager-loading changes | 1055 / 1103 / 1075 | 1075 | 1089 |
| Populated checkout after those changes | 259 / 297 / 292 | 292 | 451 |

The first three desktop runs varied from 160 to 243ms, so four additional samples are included. The last two rows are a separate repeat on the rebuilt preview, marked `release` in the CSV. Mobile hero transfer fell from 102,832 to 80,144 bytes at DPR 2. Smaller files alone did not reduce LCP. Medians are below the historical samples after layout work, although some individual home loads were slower. Local runs cannot establish field performance.

## 23 December 2026 · Phase 2 recovery

| Final local check | Result |
| --- | --- |
| `pnpm typecheck` | Route types and strict TypeScript passed |
| `pnpm test` | 27 passed in seven files, including alias checks and 21 contrast pairs |
| `pnpm build` | Compiled and completed 57/57 static tasks |
| `pnpm e2e --output=.local/final-dev-results` | 23 passed in 2.0m on development port 3000 |
| `pnpm e2e --output=.local/final-prod-results` | 23 passed in 1.4m on preview port 3100 with TEST_BASE_URL=http://127.0.0.1:3100 and TEST_PRODUCTION=1 |
| `node tests/audit-images.mjs` | 3,006 image measurements on the same preview with TEST_BASE_URL set |

The two Chromium suites used separate result folders. Neither run touched external services. Physical devices, other browser engines, field performance and formal accessibility conformance remain unverified.

Chromium checks at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px. [Responsive coverage](../../tests/e2e/responsive.spec.ts) spans 21 routes including public tracking. [Framing](../../tests/e2e/framing.spec.ts) measures five editorial routes. [Image delivery results and remaining source limits](../assets.md). These measurements do not establish visual conformance on every route.

| Capture | Phone | Tablet | Desktop |
| --- | --- | --- | --- |
| Banner | [390 DPR 3](t8-hero-390.jpg) | — | [1440 DPR 2](t8-hero-1440.jpg) |
| Look | [390 DPR 3](t8-look-390.jpg) | — | [1440 DPR 2](t8-look-1440.jpg) |
| Story | [390](t8-story-390.jpg) | [768](t8-story-768.jpg) | [1440](t8-story-1440.jpg) |
| Services | [390](t8-service-390.jpg) | [768](t8-service-768.jpg) | [1440](t8-service-1440.jpg) |
| Footer | [390](t8-footer-390.jpg) | [768](t8-footer-768.jpg) | [1440](t8-footer-1440.jpg) |
| Guest menu | [390](t8-menu-390.jpg) | [768](t8-menu-768.jpg) | [1440](t8-menu-1440.jpg) |
| Signed-in logout | [390](t8-logout-390.jpg) | — | [1440](t8-logout-1440.jpg) |
| Search | [390](t8-search-390.jpg) | [768](t8-search-768.jpg) | [1440](t8-search-1440.jpg) |
| Keyboard selection | [390](t8-matches-390.jpg) | [768](t8-matches-768.jpg) | [1440](t8-matches-1440.jpg) |
| Public receipt lookup | [390](t8-guest-390.jpg) | — | — |

Playwright MCP checked signed-in menu bounds, visibility of the focused logout action and wordmark centering at the nine widths above plus 410, 414 and 960px, including a 320 × 480 viewport. Chrome DevTools MCP confirmed the 390 × 844 touch layout, no dialog overflow, a single 3px query focus outline and Escape returning to the header search button. Test inputs are fictitious.

An additional Playwright MCP check on the local preview sampled confirmation, public tracking with an order, account overview, orders, order detail, account tracking with an order, addresses and profile. All 72 combinations of these eight states and the nine standard widths passed document overflow, image height, RTL and visible Latin brand checks. This supplements the repeatable browser suite.

The [original guest journey](guest-before.json) followed the protected tracking link. A fresh production browser context now followed the receipt to /track with the correct ID in the query and page, no account sidebar and a null tab session. [Tracking regressions](../../tests/e2e/guest-tracking.spec.ts) also cover explicit login, reload, independent tabs, old links, help, invalid input and the account guard. [Account](../../tests/e2e/account.spec.ts) and [navigation](../../tests/e2e/navigation.spec.ts) exercise both logout destinations. The [image audit](images-after.csv) found no image heights over the 75% mobile or 85% desktop limit plus one rounding pixel among 3,006 measurements.

### Verification notes

An early production run passed 22 of 23. A page-wide selector matched a second empty-state element during streaming. The regression now checks for exactly one visible empty state and its message in main. A later development run passed 21 of 23. Two order inputs matched a raw ID selector during loading, and a keyboard event reached the header before hydration. A repeat exposed the same early interaction in the older mobile navigation test. The tests now require an accessible order field in main. The [openHome helper](../../tests/e2e/helpers.ts) waits for the session-aware trigger to become enabled before interacting with server-rendered home controls. Checkout image checks advance to review so the thumbnail is present. No test was skipped and no assertion timeout was increased.

### Mobile lab measurements

Chrome DevTools MCP, local production preview, browser cache bypassed, 390 × 844, DPR 2. The historical traces are single observations. T8 checkout used a populated bag and the original unthrottled settings. Home used Fast 4G and 4× CPU throttling. All recorded CLS values were 0.00.

| Route and condition | LCP in ms |
| --- | --- |
| [Historical checkout](checkout-trace.txt) | 451 |
| Checkout, T8 initial build | 280 |
| [Historical home](performance.txt) | 1,089 |
| Home before changing delivery | 1,261 / 1,176 / 1,172 |
| Home with explicit responsive preload | 1,203 / 1,194 / 1,203 |
| Home with the new 828px source, without explicit preload | 1,205 / 1,175 / 1,178 |

The extra preload did not help and was removed. The responsive file saves 60,166 bytes on the tested screen. Its median LCP was 1,178ms. Matching the old 1,089ms sample remains unverified. This test is local and does not establish a field regression. Investigate main-thread and rendering delays in a separate performance pass.

Playwright MCP recorded a 3px white focus outline on the Telegram link at all three sizes. Chrome DevTools MCP measured four equal 169px service cards and 44px social links at 1440 × 889. The earlier screenshots and production timings below describe previous revisions.

## 15 December 2026 - Menswear campaign

The third slide now fills the banner with one continuous photograph. The model has headroom, the knit is visible, and a shaded wall sits behind the desktop copy. Playwright MCP captures show the [1440px desktop](hero-knit-1440-3.jpg), [768px tablet](hero-knit-768-3.jpg) and [390px phone](hero-knit-390-3.jpg). All three slides were inspected on desktop and mobile. Tab and Enter moved back to the second slide at 320px with visible keyboard focus.

Chrome DevTools measured the production image box against the entire hero at 320, 375, 390, 430, 699, 700, 768, 1024, 1440 and 1920 CSS pixels. All dimensions matched and there was no horizontal document overflow. The local WebP returned HTTP 200. No console errors or warnings were observed.

The new [route regression](../../tests/e2e/routes.spec.ts) checks full width, landscape proportions, cover fit and the menswear destination. Strict type checking, all 23 Vitest cases and the 56 static build tasks passed. The 12 Chromium tests passed in 39.1 seconds against development and 23.4 seconds against the local production preview. Earlier timings and performance traces below predate this change.

## 15 December 2026 - Checkout CSS cleanup

Removed the duplicate coupon declarations and an unreachable mobile query inside the 600px breakpoint. The two form grid rules remain. The [stylesheet](../../src/app/checkout/checkout.css) now defines the compact labels and the coupon layout once each.

In Playwright MCP, one size M linen blazer with standard delivery and the sample حبیبی۱۰ discount totaled 2,306,000 toman. The main checkout area was captured before and after at the same widths. Field, address, coupon, button and feedback rectangles matched to 0.01 CSS pixels. Each measured viewport had zero horizontal overflow.

| Capture | Step labels | Field columns | Comparison with baseline |
| --- | --- | --- | --- |
| [390px](m1-checkout-390.png) | Compact | 1 | Identical PNG bytes |
| [600px](m1-checkout-600.png) | Full | 2 | Identical PNG bytes |
| [1440px](m1-checkout-1440.png) | Full | 2 | Only the coupon button interior differed, by at most 1 of 255 per RGB channel |

The step detail switched between 479 and 480px. Fields stayed in one column at 599px. At 768px, Tab reached the coupon button with visible focus and Enter removed the discount, preserving focus and returning the total to 2,555,000 toman.

Chrome DevTools MCP confirmed the applied coupon, field columns and zero overflow at 390, 600, 768 and 1440px in the local production preview. The final desktop console had no warnings or errors. Its 19 recorded requests returned 18 HTTP 200 responses and one HTTP 304.

| Command | Observed result on 15 December |
| --- | --- |
| `pnpm e2e responsive.spec.ts shopping.spec.ts continuity.spec.ts` | 5 passed in 26.2 s, a subset of the full suite |
| `pnpm typecheck` | Passed |
| `pnpm test` | 23 passed in 6 files |
| `pnpm e2e` against development | 11 passed in 40.3 s |
| `pnpm build` | Compiled and completed 56/56 static tasks |
| `pnpm e2e` with production settings on port 3100 | 11 passed in 23.4 s |

No new performance trace or audit was run for M1. The following results and logs are from the original delivery.

## 14 December 2026 - Automated results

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
