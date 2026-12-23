import { test, expect } from "@playwright/test";
import { reviewOrder } from "./helpers";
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
