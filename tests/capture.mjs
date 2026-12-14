import { chromium } from "@playwright/test";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:3000",
    reducedMotion: "reduce",
  });
  async function capture(path, name, width, height, fullPage = false) {
    await page.setViewportSize({ width, height });
    await page.goto(path, { waitUntil: "networkidle" });
    if (fullPage)
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
          window.scrollTo(0, y);
          await new Promise(requestAnimationFrame);
          await new Promise(requestAnimationFrame);
        }
        window.scrollTo(0, 0);
      });
    await page.evaluate(async (full) => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images]
          .filter((i) => full || i.getBoundingClientRect().top < innerHeight)
          .map((i) => {
            i.loading = "eager";
            return i.decode();
          }),
      );
    }, fullPage);
    await page.screenshot({
      path: "docs/qa/" + name + ".jpg",
      type: "jpeg",
      quality: 90,
      fullPage,
    });
    console.log(name, await page.title());
  }
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920])
    await capture(
      "/",
      "home-" + width,
      width,
      width === 1920 ? 1080 : width >= 768 ? 900 : 844,
    );
  await capture("/", "home-full", 1440, 900, true);
  await capture("/", "home-full-mobile", 390, 844, true);
  await capture("/shop", "shop", 1280, 900);
  await capture("/shop", "shop-390", 390, 844);
  await capture("/product/linen-blazer", "product", 1280, 900);
  await capture("/product/linen-blazer", "product-390", 390, 844);
  await capture("/collections", "collections", 390, 844);
  await capture("/lookbook", "lookbook", 768, 900);
  if (!process.env.TEST_PRODUCTION)
    await capture("/design-system", "system", 1280, 900, true);
} finally {
  await browser.close();
}
