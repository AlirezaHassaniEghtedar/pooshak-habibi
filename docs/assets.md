# Asset inventory

Local illustrative fashion photography. The built-in ImageGen tool generated individual portraits and close-ups using [these prompts](prompts.json). The first portrait uses the earlier p1 as a reference. For each remaining hero product view append the numbered subject to base. Use the same subject with detail for the close-up. Old sheet prompts describe the historical assets only. Measurements are in [before](qa/images-before.csv) and [after](qa/images-after.csv) for all nine widths. Values are intrinsic file pixels and rounded CSS pixels.

| Files under public/images | Previous | Current | Method |
| --- | --- | --- | --- |
| p1–p24.webp | 459 × 553 | 1122 × 1402 | 24 separate originals, Sharp WebP 91 |
| detail1–detail24.webp | 459 × 526–580 | 1122 × 1402 | 24 new material details, Sharp WebP 91 |
| hero.webp and knit-hero.webp | 1962 × 801 | 3840 × 1400 | paired p2/p1 and p7/detail7 over a tiled walnut wall |
| studio.webp | 1774 × 887 | 3840 × 1400 | earth/courtyard over a tiled olive wall |
| mobile.webp | 1024 × 1536 | 1024 × 1536 | kept native portrait and added 480, 768 and 828 variants |

Sharp assembled each wide layout from two separate 1010 × 1400 native crops and a generated background texture, then encoded WebP 90 versions at 1280, 1920, 2160, 2880 and 3840. Compact photos retain the previous dedicated scenes. No bitmap was enlarged. Generated outputs for 4:5 were below the requested 1600 × 2000. Replace **all p1 through p24 and detail1 through detail24** with approved SKU photography at that size or higher, plus **mobile.webp** at 1440 × 2160. The zoom and DPR3 may be limited by those originals. Illustrations cover one color and are not evidence of actual fabric, cut, stitching or fit. See [catalog](../src/lib/catalog.ts). The proposed mark and favicon are Estedad Black outlines.

| Product numbers | Products in numerical order |
| --- | --- |
| 1–6 | linen blazer, overshirt, brown handbag, linen trousers, olive shirt, black trench |
| 7–12 | knit polo, striped shirt, pleated trousers, silk scarf, navy tee, utility jacket |
| 13–18 | wool coat, black blazer, belt, jeans, cable sweater, bomber |
| 19–24 | beige trench, white shirt, tote, pleated skirt, cardigan, cream scarf |

## 26 December 2026 · Cropped banners

The [2× delivery measurements](qa/cover-density.csv) compare both source axes against the full-width CSS frame. Coverage is the smaller of decoded width divided by frame width and decoded height divided by frame height, divided by DPR and rounded to a percentage. The [hero component](../src/components/Hero.tsx) accounts for the minimum frame height when selecting a file. The tablet files [hero](../public/images/hero-2160.webp), [studio](../public/images/studio-2160.webp) and [knitwear](../public/images/knit-hero-2160.webp) are 2160 × 788 downsampled from 3840 × 1400 using Sharp with withoutEnlargement, WebP 90 and effort 6. Their sizes are 249,592, 404,972 and 377,162 bytes respectively.

The [new blazer attempt](prompts.json) returned 1122 × 1402. Keep the 49 master replacements listed below. Two additional compact crops are outside the 52-file master audit. At 390 × 844 and DPR 2, [studio-compact.webp](../public/images/studio-compact.webp) and [knit-hero-compact.webp](../public/images/knit-hero-compact.webp) cover 77% and 70% of the required height. Preserve their approved compositions until matching native scenes are available. Aim for at least 1700px native height for the tallest 850px test frame at 2×. Preserve the knitwear landscape ratio and focal point. The current portrait also reaches only 75% width at 699 × 1134 and DPR 2. Never enlarge these bitmaps.


## Checking replacement photographs

The [original file inventory](qa/image-sources.csv) lists the current dimensions, minimums and result for each of 52 files. On Node 24.19 run `node tests/audit-image-sources.mjs` from the repository root. The [check](../tests/audit-image-sources.mjs) reads the WebP headers with Sharp, accounts for orientation and allows one pixel of portrait ratio rounding. It exits 1 while any file is missing, unreadable, in the wrong format or outside the dimensions. Wide banners have a width target only.

The same command also checks the [two compact scenes](qa/compact-sources.csv). Both need at least 1398 × 1700 source pixels to cover the widest and tallest phone frame at 2×. The knitwear landscape also needs a width greater than twice its height, as in the [route test](../tests/e2e/routes.spec.ts). Review the original composition and focal points manually.

To review a partial batch before changing the site, run `node tests/audit-image-sources.mjs <directory>`. Use the final filenames. Only recognized originals and compact scenes in that directory are checked, and an empty match is an error. A successful batch result covers that batch alone. Confirm the sources have genuine native detail, matching construction, approved framing and no enlargement. Headers cannot establish those facts. After replacing images, run `node tests/audit-image-sources.mjs --write` to refresh both inventories.

## 2026-12-24 · Mobile, zoom and product details

Reviewed the 24 product and detail pairs together. Two close-ups showed conflicting bag construction. The [brown bag](../public/images/p3.webp) now has a [rounded flap detail](../public/images/detail3.webp) in place of an open top. The [black tote](../public/images/p21.webp) now has a [side seam detail](../public/images/detail21.webp) in place of a rectangular tab that disagreed with the tapered handle attachments. Generated each separately using its own product as reference. Both new images are native 1122 × 1402 encoded at WebP quality 91, without resizing. These illustrations still require review against real merchandise.

The [new portrait attempt](prompts.json) returned 1024 × 1536 and was rejected. The archived individual fashion photos also stop at 1122 × 1402. No files were enlarged. The replacement list remains **p1.webp through p24.webp and detail1.webp through detail24.webp** at native 1600 × 2000 or higher, and **mobile.webp** at native 1440 × 2160 or higher.

The first [campaign](../src/components/Hero.tsx) now offers AVIF first on phones. Sharp encoded the same original lossless portrait using width only, `withoutEnlargement`, effort 6 and 4:2:0 chroma. Existing WebP files remain the fallback. PSNR compares 8-bit RGB against the original PNG resized to each width, in dB. It measures encoding error only.

| Width | AVIF quality | WebP bytes | AVIF bytes | WebP / AVIF PSNR |
| --- | --- | --- | --- | --- |
| [480](../public/images/mobile-480.avif) | 70 | 68,614 | 36,596 | 38.33 / 38.70 |
| [768](../public/images/mobile-768.avif) | 64 | 137,974 | 70,145 | 37.83 / 38.55 |
| [828](../public/images/mobile-828.avif) | 64 | 102,832 | 80,144 | 36.92 / 38.77 |
| [1024](../public/images/mobile.avif) | 62 | 162,998 | 107,550 | 38.57 / 38.68 |

The [gallery](../src/app/product/[slug]/Product.tsx) opens the selected file directly on demand. At 1440px DPR 1 the blazer and its detail previously decoded at 960 × 1200. Both now decode at 1122 × 1402 at DPR 1, 2 and 3. The 720–832px zoom canvas needs 1440–1664 source pixels for full 2× coverage. Prefer 1664 × 2080 or greater for 4:5 replacements to cover the widest zoom. The original 1600 × 2000 minimum still applies.

The [24 December delivery audit](qa/images-after.csv) includes 3,267 standard slots and 432 zoom slots across 121 routes and states at nine widths. All 3,699 met the 95% width threshold at DPR 1. All 432 zoom views still lack the full width for DPR 2. The final pass includes a populated account overview, orders, receipt and three support results. Login no longer has a photo. The outerwear tile now uses the existing [wool coat](../public/images/p13.webp) in place of the sweater. These layout changes used the same original files. The historical baseline is unchanged.

The audit measures layout at DPR 1. Widths use the local file named in each row. On the nine automated routes [the browser tests](../tests/e2e/image-quality.spec.ts) independently decode the actual delivered resources at DPR 1 and 2. They also verify all four mobile AVIF and WebP sizes, the one initial portrait request and full-file keyboard zoom. [Timing and visual evidence](qa/README.md) cover the separate DPR 3 phone check.

When the larger portrait arrives, generate both candidate sets from the approved master. Update the full-width descriptor and include a candidate at the new native width in `mobileSrcSet`. Update the density cases in the image test and rerun the audit. For product replacements, check the selected file and the intrinsic width and height attributes of the zoom image together.

## 2026-12-23 · Delivery check

For the 390px DPR 2 case, [Hero](../src/components/Hero.tsx) offers [mobile-828.webp](../public/images/mobile-828.webp). Sharp downsized the original with width 828 and withoutEnlargement, then encoded WebP at quality 88 and effort 6. Chrome selected 102,832 bytes instead of the 162,998-byte master. The original portrait and its other candidates are unchanged. [Timing results](qa/README.md) still leave the historical homepage LCP target open.

The [baseline](qa/images-before.csv) contains 3,075 image slots. The production repeat audit at `ad519f1` contained 3,006 across 46 routes and states at nine widths. It included the checkout review thumbnail and waited for populated cart and wishlist content. The baseline includes hidden elements and a different mix of states. At DPR 1 the count of nonzero-width slots with fewer than 95% of the displayed pixels fell from 126 of 2,984 to 0 of 3,006. The CSV columns named masterWidth and masterHeight describe the local file named in that row, which can be a smaller picture candidate. The table above lists the full originals. Do not infer DPR 2 delivery by doubling DPR 1 measurements.

Both [production browser checks](../tests/e2e/image-quality.spec.ts) passed across nine routes and nine widths, including the cart and populated order review. Each decodes the selected resource at the tested density. These results cover rendered widths with a 5% tolerance. They do not certify zoom, every crop, DPR 3 or the larger source targets. The 49 replacements above remain open. No bitmap was enlarged in this pass.

## Fonts and icons

- [Estedad upstream](https://github.com/aminabedi68/Estedad/tree/cec98500d306944a613b4622f2f8cc126be6c864) variable webfont from fonts/webfonts/Estedad[wght].woff2 is stored as public/fonts/estedad.woff2.
- Fontsource Variable Vazirmatn 5.3.1 supplies the Arabic subset in public/fonts/vazir.woff2. Fontsource Variable Manrope 5.2.0 supplies Latin in public/fonts/manrope.woff2. Both sources are pinned by the lockfile.
- Unmodified SIL OFL texts are beside the three WOFF2 files in public/fonts. The app makes no runtime font requests outside its own origin.
- Lucide icons use the license in node_modules/lucide-react/LICENSE. No third-party campaign assets are bundled.
