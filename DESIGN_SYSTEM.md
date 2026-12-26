# پوشاک حبیبی · Design system

Use the [live showcase](http://127.0.0.1:3000/design-system) in development. Its [page](src/app/design-system/page.tsx) and [interactive examples](src/app/design-system/Demo.tsx) use the same primitives as the store. Both the showcase and the [alternative composition](src/app/design-system/study/page.tsx) return 404 in production. [DESIGN.md](DESIGN.md) preserves the original art direction and comparison of the two hero studies.

## Identity and content

The [wide campaign](docs/qa/t8-hero-1440.jpg) uses two editorial frames with the models on the left and Persian copy on a darker wall. The [mobile crop](docs/qa/t8-hero-390.jpg) keeps the faces clear of shopping actions. Use warm natural light, restrained labels and open space. The [vector wordmark](src/components/Brand.tsx) inherits text color and stands alone in the footer and showcase. Keep the [favicon](src/app/icon.svg) monochrome in spirit. These are proposed marks.

The menswear slide uses [a paired landscape](public/images/knit-hero.webp) across the full banner, centered at the top on desktop. At widths through 699px the [compact scene](public/images/knit-hero-compact.webp) uses a 20.5% horizontal focal point and shaded lower area for the white copy. Review [Hero](src/components/Hero.tsx) and [home styles](src/app/home.css) together when replacing the asset.

Set Persian content in RTL with normal letter spacing, correct نیم‌فاصله and Persian punctuation. Use [format helpers](src/lib/format.ts) for Persian numerals, تومان and localized digit input. Isolate mixed-direction identifiers with `bdi` and use LTR for email and phone inputs. Keep visible labels and validation messages in Persian.

## Tokens in use

[Tokens](src/styles/tokens.css) define values. [Global styles](src/styles/global.css) and [shared UI](src/styles/ui.css) apply them. Use semantic properties when extending components. Update the live examples and this reference when the system changes.

| Purpose | Current implementation |
| --- | --- |
| Surfaces | `--bg` #FCFBF8, `--surface` #FFFFFF, `--wash` #F1EEE8, `--ivory` #F8F6F1 |
| Type and borders | `--ink` #222620, `--muted` #68685F, `--line` #E1DED6, `--field-line` #817F75 |
| Controls | `--accent` #48533D, `--hover` #38422E, `--active` #283222, `--disabled` #E1DED6 |
| Feedback | `--success` #376647, `--error` #A13838, `--warning` #865A18, `--info` and `--focus` #42627A |
| Typography | Local Estedad headings, Vazirmatn under the CSS family Vazir for reading, Manrope for Latin. [WOFF2 files and licenses](public/fonts/) |
| Scale | Fluid display maxima 64 and 48px. Heading maxima 40, 32, 24 and 20px at the default root size. Lead, body, small and caption use 18, 16, 14 and 12px. Body line height is 1.85. |
| Geometry | 4px spacing units, maximum content width 1800px, fluid gutters, 4px control radius, 44px touch token, 48px controls and 22px icons |
| Motion and depth | Fast 120ms, standard 200ms, slow 320ms and editorial 450ms. Respect reduced motion. Layers use raise 2, sticky 10, navigation 20 and toast 40. |

## Components and responsive behavior

- [UI primitives](src/components/ui.tsx) provide buttons, fields, selection controls, feedback, empty and loading states, prices and breadcrumbs. [Interactive controls](src/components/controls.tsx) provide a native dialog, swatches, sizes and tabs. Preserve focus return, Escape dismissal and selection cues beyond color.
- [Product tiles](src/components/ProductTile.tsx) and [listing styles](src/styles/listing.css) keep details adjacent to imagery. Default grids use two columns, three from 700px and four from 960px. A listing with a sidebar keeps three on desktop.
- [Shell](src/styles/shell.css) switches to desktop navigation at 960px. The header changes from 64px to 80px. The footer grid changes at 760px. The product detail layout switches from mobile purchase actions to two columns at 850px.
- [Checkout](src/app/checkout/checkout.css) uses compact step labels through 479px. From 600px the fields occupy two columns and the address spans both. At every width the coupon button sits beside the input, with feedback across the row beneath them. [Commerce styles](src/styles/commerce.css) place the summary beside the form from 900px. Maintain keyboard focus after removing a line and require a fresh review if the bag changes.

## Verification

Review at 390, 768 and 1440px after visible changes. The [responsive suite](tests/e2e/responsive.spec.ts) also covers 320, 375, 430, 1024, 1280 and 1920px. Check RTL order, overflow, image framing, focus, keyboard actions, disabled variants, reduced motion and Persian copy. [Contrast tests](tests/contrast.test.ts) cover selected token pairs. Inspect text over photography separately. Record updated evidence in [visual QA](docs/qa/README.md) and [progress](PROGRESS.md).

## Phase 2
- T3 · Match the source hint to the cover crop. Tall phones need at least two thirds of the hero height in portrait width. Tablet campaigns can use the 2160 × 788 WebP files to cover the 386px frame at 2×.
- T14 · Keep horizontal space for the floating controls at the inline end of the wide footer. The note uses block padding so shorthand declarations cannot reset that space. Menu and shopping controls wait for the client store before accepting input.
- T13 · Keep بالاتنه and کت و پالتو in every category link. Use a coat for the outerwear tile, with one canonical label per route.
- T12 · The olive chat action shares the return stack. A 380 × 540 nonmodal panel becomes a full-screen native modal through 699px. Use the shared Persian mark, timestamped bubbles and follow-up actions.
- T11 · A 44–56px logical end stack respects safe areas, fixed buying controls and toast space. The return action appears at one viewport or 600px, whichever comes first.
- T10 · Use a sidebar from 768px, horizontal account tabs below and compact linked overview cards. Reuse the tracking timeline for order details.
- T9 · Center the single login surface under the Persian mark. Show the current step, the demo code and six numeric cells. Resend waits 30 seconds.
- T8 · [Search](src/styles/search.css) uses a 720px maximum centered panel with a fixed top inset. Below 700px it fills the dynamic viewport. The query stays above the scrolling results. The combobox owns one offset focus ring on its container. Arrow keys move the active descendant, Enter opens the selected product or submits the term, and Escape dismisses the dialog. See the real search and menu controls in the development showcase.
- T8 · The account popover opens under the sticky header. Arrow keys wrap and Home/End jump. Escape returns focus and Tab exits. Below 430px the two menus retain the saved-items link in place of the separate heart.
- T7 · Public tracking shows the same status timeline, lines and total without account chrome. Isolate the order number LTR and keep Persian validation next to the field.
- T6 · 44px round social actions and a light focus indicator on charcoal.
- T5 · Editorial type, one prominent about action, tonal icon wells and 4/2/1 service columns.
- T4 · Look uses 4:5 and max 78svh/720px with a top focal point. No decorative belt inset.
- T3 · Use two editorial frames and a textured field on wide screens. Through 699px, slide one offers 480, 768, 828 and 1024px AVIF candidates with matching WebP fallbacks. Lower home sections reserve space until they approach the viewport. Leave room for focus outlines. Keep detail views focused on texture and open the original file on zoom. Cart thumbnails reach 148px and checkout review thumbnails 80px. Match their intrinsic display dimensions to those maxima for dense screens.
- Load the three collection index tiles and up to four cards in the first row of a listing eagerly. Tiles and shelves below the home banner stay lazy. Keep product detail construction consistent with the accompanying photo.
- T2 · Estedad Black forms the single-line mark at any width. Inherit currentColor or pass size/color. See docs/qa/mark-*.png.
- T1 · Primary is olive 700 on white. Surface ranges from white to sand. Outline and field-line resolve to neutral 400, decorative outline to neutral 200. State layers are 8/10/12% hover/focus/press. Use 4/8/12/16px shapes, elevation 1–2, display/headline/title/body/label and 120/200/320/450ms transitions.
