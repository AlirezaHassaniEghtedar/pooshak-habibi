# Asset inventory

Local illustrative fashion photography. The built-in ImageGen tool generated individual portraits and close-ups using [these prompts](prompts.json). The first portrait uses the earlier p1 as a reference. For each remaining hero product view append the numbered subject to base. Use the same subject with detail for the close-up. Old sheet prompts describe the historical assets only. Measurements are in [before](qa/images-before.csv) and [after](qa/images-after.csv) for all nine widths. Values are intrinsic file pixels and rounded CSS pixels.

| Files under public/images | Previous | Current | Method |
| --- | --- | --- | --- |
| p1–p24.webp | 459 × 553 | 1122 × 1402 | 24 separate originals, Sharp WebP 91 |
| detail1–detail24.webp | 459 × 526–580 | 1122 × 1402 | 24 new material details, Sharp WebP 91 |
| hero.webp and knit-hero.webp | 1962 × 801 | 3840 × 1400 | paired p2/p1 and p7/detail7 over a tiled walnut wall |
| studio.webp | 1774 × 887 | 3840 × 1400 | earth/courtyard over a tiled olive wall |
| mobile.webp | 1024 × 1536 | 1024 × 1536 | kept native portrait and added 480, 768 and 828 variants |

Sharp assembled each wide layout from two separate 1010 × 1400 native crops and a generated background texture, then encoded WebP 90 versions at 1280, 1920, 2880 and 3840. Compact photos retain the previous dedicated scenes. No bitmap was enlarged. Generated outputs for 4:5 were below the requested 1600 × 2000. Replace **all p1 through p24 and detail1 through detail24** with approved SKU photography at that size or higher, plus **mobile.webp** at 1440 × 2160. The zoom and DPR3 may be limited by those originals. Illustrations cover one color and are not evidence of actual fabric, cut, stitching or fit. See [catalog](../src/lib/catalog.ts). The proposed mark and favicon are Estedad Black outlines.

| Product numbers | Products in numerical order |
| --- | --- |
| 1–6 | linen blazer, overshirt, brown handbag, linen trousers, olive shirt, black trench |
| 7–12 | knit polo, striped shirt, pleated trousers, silk scarf, navy tee, utility jacket |
| 13–18 | wool coat, black blazer, belt, jeans, cable sweater, bomber |
| 19–24 | beige trench, white shirt, tote, pleated skirt, cardigan, cream scarf |

## 2026-12-23 · Delivery check

For the 390px DPR 2 case, [Hero](../src/components/Hero.tsx) offers [mobile-828.webp](../public/images/mobile-828.webp). Sharp downsized the original with width 828 and withoutEnlargement, then encoded WebP at quality 88 and effort 6. Chrome selected 102,832 bytes instead of the 162,998-byte master. The original portrait and its other candidates are unchanged. [Timing results](qa/README.md) still leave the historical homepage LCP target open.

The [baseline](qa/images-before.csv) contains 3,075 image slots. The [production repeat audit](qa/images-after.csv) contains 3,006 across 46 routes and states at nine widths. It includes the checkout review, which contains the thumbnail, and waits for populated cart and wishlist content. The baseline includes hidden elements and a different mix of states. At DPR 1 the count of nonzero-width slots with fewer than 95% of the displayed pixels fell from 126 of 2,984 to 0 of 3,006. The CSV columns named masterWidth and masterHeight describe the local file named in that row, which can be a smaller picture candidate. The table above lists the full originals. Do not infer DPR 2 delivery by doubling DPR 1 measurements.

Both [production browser checks](../tests/e2e/image-quality.spec.ts) passed across nine routes and nine widths, including the cart and populated order review. Each decodes the selected resource at the tested density. These results cover rendered widths with a 5% tolerance. They do not certify zoom, every crop, DPR 3 or the larger source targets. The 49 replacements above remain open. No bitmap was enlarged in this pass.

## Fonts and icons

- [Estedad upstream](https://github.com/aminabedi68/Estedad/tree/cec98500d306944a613b4622f2f8cc126be6c864) variable webfont from fonts/webfonts/Estedad[wght].woff2 is stored as public/fonts/estedad.woff2.
- Fontsource Variable Vazirmatn 5.3.1 supplies the Arabic subset in public/fonts/vazir.woff2. Fontsource Variable Manrope 5.2.0 supplies Latin in public/fonts/manrope.woff2. Both sources are pinned by the lockfile.
- Unmodified SIL OFL texts are beside the three WOFF2 files in public/fonts. The app makes no runtime font requests outside its own origin.
- Lucide icons use the license in node_modules/lucide-react/LICENSE. No third-party campaign assets are bundled.
