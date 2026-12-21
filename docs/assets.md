# Asset inventory

All storefront files are local. The 52 WebP files total 3,992,758 bytes. The built-in ImageGen tool produced the illustrative photography during development. See [prompts.json](prompts.json) for the prompt set. The collection uses fictional adults and generated garments. It is unsuitable as evidence of actual inventory, sizing, materials or fit. Replace it with approved, SKU-specific photography before selling.

| Location | Contents | Origin |
| --- | --- | --- |
| public/images/hero.webp | 1962 × 801 portrait pair, desktop | hero, original generation |
| public/images/mobile.webp | 1024 × 1536 mobile composition | mobile, generated using hero as reference |
| public/images/knit-hero.webp | 1962 x 801 menswear campaign, 195,276 bytes | knitHero, ImageGen wide variation of p7.webp, encoded with Sharp at WebP quality 88 |
| public/images/studio.webp | outdoor courtyard | studio, original generation |
| public/images/p1.webp … p24.webp | wearing and accessory photos | sheet1 … sheet4, each cut into six cells in reading order from top left |
| public/images/detail1.webp … detail24.webp | complementary flat lays | flat0 … flat3 in corresponding order |
| src/components/Brand.tsx | English vector lettering and editable Persian lockup | original, proposed identity |
| src/app/icon.svg | two-color H | original vector |
| docs/qa | browser captures | Playwright, local app |

The two views are independent generations. Some details, especially handles, buttons, folds and accessories, differ. Each style illustrates the default color only. Zoom enlarges source pixels. The exact mapping from permanent ID to filename, model, color and sample stock is in [catalog.ts](../src/lib/catalog.ts). The six positions on each sheet correspond to the rows below.

| Product numbers | Left to right, first row then second |
| --- | --- |
| 1–6 | linen blazer, overshirt, brown handbag, linen trousers, olive shirt, black trench |
| 7–12 | knit polo, striped shirt, pleated trousers, silk scarf, navy tee, utility jacket |
| 13–18 | wool coat, black blazer, belt, jeans, cable sweater, bomber |
| 19–24 | beige trench, white shirt, tote, pleated skirt, cardigan, cream scarf |

## Fonts and icons

- [Estedad upstream](https://github.com/aminabedi68/Estedad/tree/cec98500d306944a613b4622f2f8cc126be6c864) variable webfont from fonts/webfonts/Estedad[wght].woff2 is stored as public/fonts/estedad.woff2.
- Fontsource Variable Vazirmatn 5.3.1 supplies the Arabic subset in public/fonts/vazir.woff2. Fontsource Variable Manrope 5.2.0 supplies Latin in public/fonts/manrope.woff2. Both sources are pinned by the lockfile.
- Unmodified SIL OFL texts are beside the three WOFF2 files in public/fonts. The app makes no runtime font requests outside its own origin.
- Lucide icons use the license in node_modules/lucide-react/LICENSE. No third-party campaign assets are bundled.