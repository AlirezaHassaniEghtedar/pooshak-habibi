import { test, expect } from "@playwright/test";
import sharp from "sharp";
import { openHome, reviewOrder } from "./helpers";
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const routes = [
  "/",
  "/shop",
  "/product/linen-blazer",
  "/collections/earth",
  "/lookbook",
  "/about",
  "/account/login",
  "/cart",
  "/checkout",
];

test("mobile hero fetches a single matching portrait with a WebP fallback", async ({
  browser,
  baseURL,
}) => {
  for (const [width, height, deviceScaleFactor, suffix] of [
    [390, 844, 1, "-480"],
    [375, 844, 2, "-768"],
    [390, 844, 2, "-828"],
    [390, 844, 3, ""],
    // At this height cover crops the sides of the 2:3 portrait.
    [320, 960, 2, ""],
    [375, 960, 2, ""],
  ] as const) {
    const page = await browser.newPage({
      baseURL,
      deviceScaleFactor,
      viewport: { width, height },
    });
    try {
      await openHome(page);
      const hero = page.locator(".hero picture");
      const decodedPath = () =>
        hero.locator("img").evaluate(async (img: HTMLImageElement) => {
          await img.decode();
          return new URL(img.currentSrc).pathname;
        });
      const selected = await decodedPath();
      expect(selected).toBe(`/images/mobile${suffix}.avif`);
      const requests = await page.evaluate(() =>
        performance
          .getEntriesByType("resource")
          .map((entry) => new URL(entry.name).pathname)
          .filter((path) => /^\/images\/(mobile|hero)[.-]/.test(path)),
      );
      expect(requests).toEqual([selected]);
      // Simulate a browser that skips the AVIF source, then decode the fallback.
      await hero
        .locator('source[type="image/avif"]')
        .evaluate((el) => el.remove());
      await expect.poll(decodedPath).toBe(`/images/mobile${suffix}.webp`);
    } finally {
      await page.close();
    }
  }
});

test("tablet banners cover the frame at 2× without requesting desktop masters", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    deviceScaleFactor: 2,
    viewport: { width: 768, height: 1024 },
  });
  try {
    await openHome(page);
    async function checkBanner(selector: string, art: string) {
      const photo = page.locator(selector);
      await photo.scrollIntoViewIfNeeded();
      const sample = await photo.evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        const raw = new Image();
        raw.src = img.currentSrc;
        await raw.decode();
        const box = img.getBoundingClientRect();
        return {
          path: new URL(raw.src).pathname,
          density: Math.min(
            raw.naturalWidth / box.width,
            raw.naturalHeight / box.height,
          ),
        };
      });
      expect(sample.path).toBe(`/images/${art}-2160.webp`);
      expect(sample.density).toBeGreaterThanOrEqual(2);
    }
    for (const [index, art] of ["hero", "studio", "knit-hero"].entries()) {
      if (index) await page.locator(".hero .progress button").nth(index).click();
      await checkBanner(`.slide${index} .hero-img img`, art);
    }
    await checkBanner(".campaign picture img", "studio");
  } finally {
    await page.close();
  }
});

test("zoom opens the full original of each gallery view and returns focus", async ({
  browser,
  baseURL,
}) => {
  for (const [width, height, deviceScaleFactor] of [
    [1440, 900, 1],
    [1440, 900, 2],
    [390, 844, 3],
  ]) {
    const page = await browser.newPage({
      baseURL,
      deviceScaleFactor,
      viewport: { width, height },
    });
    try {
      await page.goto("/product/linen-blazer");
      const trigger = page.locator(".main-photo");
      for (const [index, file] of ["p1.webp", "detail1.webp"].entries()) {
        await page.locator(".thumbs button").nth(index).click();
        await trigger.press("Enter");
        const zoom = page.locator("dialog[open] .zoom img");
        await expect(zoom).toBeVisible();
        const actual = await zoom.evaluate(async (img: HTMLImageElement) => {
          await img.decode();
          return [
            new URL(img.currentSrc).pathname,
            img.naturalWidth,
            img.naturalHeight,
          ];
        });
        const source = await sharp("public/images/" + file).metadata();
        expect(actual).toEqual([
          "/images/" + file,
          source.width,
          source.height,
        ]);
        await page.keyboard.press("Escape");
        await expect(trigger).toBeFocused();
      }
    } finally {
      await page.close();
    }
  }
});

for (const density of [1, 2]) {
  test(
    "delivered photography has enough pixels at DPR " + density,
    async ({ browser, baseURL }) => {
      test.setTimeout(420000);
      const context = await browser.newContext({
        baseURL,
        deviceScaleFactor: density,
      });
      const page = await context.newPage();
      const failures: string[] = [];
      try {
        await page.goto("/product/linen-blazer");
        await page.getByRole("button", { name: "M", exact: true }).click();
        await page.locator(".buy-actions .btn").click();
        await page.locator("dialog[open]").waitFor();
        await page.keyboard.press("Escape");
        for (const route of routes) {
          await page.setViewportSize({ width: 320, height: 720 });
          await page.goto(route, { waitUntil: "domcontentloaded" });
          await page.locator("h1").first().waitFor();
          // Wait for hydration before switching offscreen photos to eager loading.
          await expect(page.locator(".mast .account-trigger")).toBeEnabled();
          if (route === "/checkout") await reviewOrder(page);
          if (route === "/cart")
            await page.locator("main .cart-item img").waitFor();
          await page.evaluate(() => document.fonts.ready);
          for (const width of widths) {
            await page.setViewportSize({
              width,
              height: Math.max(720, Math.min(width, 1050)),
            });
            const issues = await page.evaluate(async () => {
              await new Promise((r) =>
                requestAnimationFrame(() => requestAnimationFrame(r)),
              );
              const images = Array.from(document.images).filter(
                (i) =>
                  i.getBoundingClientRect().width > 0 &&
                  getComputedStyle(i).visibility !== "hidden",
              );
              return Promise.all(
                images.map(async (img) => {
                  img.loading = "eager";
                  try {
                    await img.decode().catch(() => img.decode());
                    // A width descriptor changes naturalWidth to CSS pixels. Read the actual selected file without srcset.
                    const raw = new Image();
                    raw.src = img.currentSrc;
                    await raw.decode();
                    const box = img.getBoundingClientRect();
                    const scale = Math.min(2, devicePixelRatio) * 0.95;
                    const required = Math.ceil(box.width * scale);
                    const requiredHeight = Math.ceil(box.height * scale);
                    const url = new URL(raw.src);
                    const name = url.searchParams.get("url") || url.pathname;
                    if (raw.naturalWidth < required)
                      return `${name} width ${raw.naturalWidth} < ${required}`;
                    if (
                      getComputedStyle(img).objectFit === "cover" &&
                      raw.naturalHeight < requiredHeight
                    )
                      return `${name} height ${raw.naturalHeight} < ${requiredHeight}`;
                  } catch {
                    return "unable to decode " + img.currentSrc;
                  }
                }),
              );
            });
            for (const problem of issues)
              if (problem) failures.push(route + " @" + width + " " + problem);
          }
        }
        expect(failures).toEqual([]);
      } finally {
        await context.close();
      }
    },
  );
}
