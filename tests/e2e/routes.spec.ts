import { expect, test } from "@playwright/test";
import { openHome } from "./helpers";
test("marketing pages, shared links, catalog and metadata endpoints resolve", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  await openHome(page);
  const hrefs = new Set(
    await page
      .locator("a[href^='/']")
      .evaluateAll((links) =>
        links.map((a) => a.getAttribute("href")!.split("#")[0]),
      ),
  );
  for (const path of [
    "/cart",
    "/checkout",
    "/search",
    "/category/tops",
    "/category/pants",
    "/collections/mono",
    "/account/orders",
    "/account/profile",
    "/robots.txt",
    "/sitemap.xml",
  ])
    hrefs.add(path);
  for (const url of hrefs) {
    const result = await request.get(url);
    expect(result.status(), url).toBe(200);
    expect(result.headers()["x-robots-tag"], url).toContain("noindex");
  }
  expect((await request.get("/no-such-page")).status()).toBe(404);
  expect((await request.get("/product/no-such-item")).status()).toBe(404);
  expect((await request.get("/category/no-such-category")).status()).toBe(404);
  if (process.env.TEST_PRODUCTION)
    expect((await request.get("/design-system")).status()).toBe(404);
  else {
    await page.goto("/design-system");
    await page.getByText("باز کردن پنجره").click();
    await expect(page.locator("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await page.locator(".account-example button").click();
    await expect(page.locator(".account-example [role=menu]")).toBeVisible();
    await page.keyboard.press("Escape");
    await page
      .getByRole("button", { name: "جست‌وجوی محصول", exact: true })
      .click();
    await expect(page.locator("dialog").getByRole("combobox")).toBeFocused();
    await page.keyboard.press("Escape");
  }
});
test("hero controls, product zoom, sold-out variants and empty results", async ({
  page,
}) => {
  await openHome(page);
  await page.getByRole("button", { name: "اسلاید بعدی" }).click();
  await expect(page.locator("h1")).toContainText("خاک و زیتون");
  await page.locator(".hero-actions a").first().click();
  await expect(page).toHaveURL(/collections\/earth/);
  await page.goto("/product/cashmere-scarf");
  await expect(page.locator(".buy-actions .btn")).toBeDisabled();
  await page.locator(".thumbs button").last().click();
  await expect(page.locator(".thumbs button").last()).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator(".main-photo").click();
  await expect(page.locator("dialog .zoom")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/search?q=missing123xyz");
  // Streamed HTML can temporarily include a hidden copy outside the main landmark.
  await expect(page.locator(".empty:visible")).toHaveCount(1);
  await expect(page.locator("#main .empty:visible")).toContainText(
    "محصولی پیدا نشد",
  );
});

test("menswear campaign fills the hero on desktop and mobile", async ({
  page,
}) => {
  await openHome(page);
  await page.locator(".hero .progress button").last().click();
  const hero = page.locator(".hero.slide2");
  const image = hero.locator(".hero-img img");
  await expect(hero.locator(".hero-actions a").first()).toHaveAttribute(
    "href",
    "/category/men",
  );
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 844 });
    const frame = await image.evaluate(async (node: HTMLImageElement) => {
      await node.decode();
      const parent = node.closest(".hero")!.getBoundingClientRect();
      const photo = node.getBoundingClientRect();
      return {
        fullWidth: Math.abs(parent.width - photo.width) < 1,
        landscape: node.naturalWidth > 2 * node.naturalHeight,
        fit: getComputedStyle(node).objectFit,
      };
    });
    expect(frame).toEqual({ fullWidth: true, landscape: true, fit: "cover" });
  }
  await hero.locator(".hero-actions a").first().click();
  await expect(page).toHaveURL(/category\/men$/);
});
