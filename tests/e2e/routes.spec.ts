import { expect, test } from "@playwright/test";
test("marketing pages, shared links, catalog and metadata endpoints resolve", async ({
  page,
  request,
}) => {
  test.setTimeout(120000);
  await page.goto("/");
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
  }
});
test("hero controls, product zoom, sold-out variants and empty results", async ({
  page,
}) => {
  await page.goto("/");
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
  await expect(page.locator(".empty")).toContainText("محصولی پیدا نشد");
});
