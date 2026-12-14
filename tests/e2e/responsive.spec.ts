import { expect, test } from "@playwright/test";
test("Persian RTL pages fit all target widths", async ({ page }) => {
  test.setTimeout(125000);
  const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
  const issues: string[] = [];
  page.on("pageerror", (err) => issues.push(err.message));
  page.on("response", (r) => {
    if (r.status() >= 400) issues.push(r.status() + " " + r.url());
  });
  await page.goto("/product/linen-blazer");
  await page.locator(".option").filter({ hasText: "M" }).click();
  await page.locator(".buy-actions .btn").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  for (const path of [
    "/",
    "/shop",
    "/category/men",
    "/product/linen-blazer",
    "/cart",
    "/checkout",
    "/account/login",
    "/lookbook",
    "/collections",
    "/search?q=linen",
    "/size-guide",
  ]) {
    await page.goto(path);
    await page.locator("h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await page.setViewportSize({
        width,
        height: Math.max(720, Math.min(width, 1050)),
      });
      const data = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        const root = document.documentElement;
        const overflow = root.scrollWidth - root.clientWidth;
        const brand = document.querySelector(".brand")!.getBoundingClientRect();
        const util = document
          .querySelector(".utilities")!
          .getBoundingClientRect();
        const nav = document
          .querySelector(innerWidth >= 960 ? ".main-nav" : ".mobile-nav")!
          .getBoundingClientRect();
        const email = document.querySelector<HTMLInputElement>("#mail")!;
        const placeholder = getComputedStyle(email, "::placeholder");
        const canvas = document.createElement("canvas").getContext("2d")!;
        canvas.font = placeholder.fontSize + " " + placeholder.fontFamily;
        const fits =
          canvas.measureText(email.placeholder).width <= email.clientWidth;
        return [
          fits,
          placeholder.color ===
            getComputedStyle(document.querySelector(".foot-note")!).color,
          root.dir,
          root.lang,
          overflow,
          util.right <= brand.left + 1,
          nav.left >= brand.right - 1,
        ];
      });
      expect
        .soft(data, path + " " + width)
        .toEqual([true, true, "rtl", "fa", 0, true, true]);
    }
  }
  expect(issues).toEqual([]);
});
