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
  for (const [width, deviceScaleFactor, suffix] of [
    [390, 1, "-480"],
    [375, 2, "-768"],
    [390, 2, "-828"],
    [390, 3, ""],
  ] as const) {
    const page = await browser.newPage({
      baseURL,
      deviceScaleFactor,
      viewport: { width, height: 844 },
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
                    const required = Math.ceil(
                      img.getBoundingClientRect().width *
                        Math.min(2, devicePixelRatio) *
                        0.95,
                    );
                    const url = new URL(raw.src);
                    if (raw.naturalWidth < required)
                      return (
                        (url.searchParams.get("url") || url.pathname) +
                        " " +
                        raw.naturalWidth +
                        " < " +
                        required
                      );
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
