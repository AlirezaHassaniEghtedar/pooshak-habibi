# پوشاک حبیبی

Persian-first shopping for adults in Iran. A natural-light study of fabric, gesture and the color of stone. The same sand and olive tones carry from tailoring into the interface. Visitors should see an outfit, choose a category, then compare cuts and sizes without losing their place.

## First viewport studies
```
A   [bag heart user search      پوشاک حبیبی      Persian navigation]
    [       two models in afternoon light     Persian line + link ]
    [arrows                                        slide position]
B   [              centered Persian masthead                   ]
    [full-height portrait] [detail crop] [ivory column with text ]
```

A keeps both silhouettes intact within one scene and gives the Persian headline breathing room. B emphasizes materials, but compresses the portraits and moves shopping further down on phones. The browser studies in docs/qa record both options. Avoid promotional claims, invented reviews and competing panels. Mobile reframes the faces and moves the shopping action down over darker fabric.

Use ivory #F8F6F1, charcoal #222620, olive #48533D, sand #DCD5C8, clay #A46F55 and white. Use Estedad for Persian titles, Vazirmatn for reading and Manrope for Latin UI. Estedad Black outlines give the Persian wordmark a heavier silhouette than navigation labels. Align copy right, center the masthead and keep product information directly beneath the image. Use four-pixel spacing increments and flat controls with a 4px radius.

## Original direction

The single-scene composition in [study A](docs/qa/home-a.jpg) keeps the two people in one space. [Study B](docs/qa/home-b.jpg) placed a flat lay over the portrait and pushed the headline to two lines. In the selected composition the wall carries the text. The right inset and type scale were adjusted after the last characters crossed a patch of direct sun. [The revised mobile image](docs/qa/home-390.jpg) leaves both faces visible above the headline. The campaign advances only on request.

The proposed Persian mark in src/components/Brand.tsx uses currentColor paths. Its ح is the favicon.

## Current Phase 2 direction

The [wide banner](docs/qa/t8-hero-1440.jpg) pairs two editorial frames with a textured field for the copy. The [mobile portrait](docs/qa/t8-hero-390.jpg) retains the original single scene. Keep the centered single-line Estedad Black mark, direct shopping links and user-controlled slides. Use the [design system](DESIGN_SYSTEM.md) for interactive behavior.

## Applying the system

Use src/styles/tokens.css for primitive colors, semantic roles, spacing, sizes and timing. Body copy uses the local Vazirmatn Arabic subset and Manrope for Latin. Headings use variable Estedad with default Persian spacing and balanced lines. The background is a slightly lighter ivory to separate UI from warm fabric photos. Terracotta is reserved for swatches. Deep olive marks actions. Feedback uses darker success, warning and error hues. Core text pairings are regression-tested for a minimum 4.5 ratio.

Cards use two columns on small screens, three from 700 px and four from 960 px when a sidebar is absent. The large catalog keeps three product columns beside filters. Navigation changes at 960 px. The detail page moves from the fixed mobile action row to a two-column composition at 850 px. Keep calls to action close to the variant selection. Use native controls, visible labels, focus outlines, modal focus return, an explicit sold-out state and a non-color selection cue. Respect reduced motion. Timings range from 120 to 450 ms.

## Reference review

The review looked at the shopping and support hierarchy of [COS](https://www.cos.com/en-us), category discovery at [Uniqlo](https://www.uniqlo.com/us/en/), department navigation at [Zara](https://www.zara.com/us/) and the relation between editorial and shop navigation at [Massimo Dutti](https://www.massimodutti.com/us/). Reference access was partial, especially ARKET and Aesop. The brief and original photographs drove the campaign layout. No reference site imagery was reused.
