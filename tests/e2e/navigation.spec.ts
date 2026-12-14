import { expect, test } from "@playwright/test";
test("mobile navigation, normalized Arabic search, filters and history", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "منو", exact: true }).click();
  await page.locator('dialog a[href="/category/women"]').click();
  await expect(page.locator("h1")).toHaveText("زنانه");
  await page.locator(".listing-toggle").click();
  await page.locator("dialog input[type=checkbox]").check();
  await page.locator("dialog .btn").last().click();
  await expect(page).toHaveURL(/stock=1/);
  await page.selectOption(".listing-order select", "low");
  await expect(page).toHaveURL(/sort=low/);
  await page.goBack();
  await expect(page).not.toHaveURL(/sort=low/);
  await page.locator('.mobile-nav [aria-label="جست‌وجو"]').click();
  const query = page.locator("dialog input");
  await query.fill("كت لينن");
  await expect(page.locator("dialog a").first()).toContainText("کت لینن زنانه");
  await query.press("Enter");
  await expect(page).toHaveURL(/search\?q=/);
  await expect(page.locator(".product-card").first()).toContainText(
    "کت لینن زنانه",
  );
});
test("keyboard operates modal, restores focus and honors reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/product/linen-blazer");
  const trigger = page.locator(".purchase .text-link");
  await trigger.focus();
  await trigger.press("Enter");
  await expect(page.locator("dialog")).toBeVisible();
  await expect(page.locator("dialog .icon")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  expect(
    await page
      .locator(".main-photo")
      .evaluate((n) => getComputedStyle(n).transitionDuration),
  ).toBe("0s");
});
test("desktop sorting, load more and clear filters", async ({ page }) => {
  await page.goto("/shop");
  await expect(page.locator(".product-card")).toHaveCount(12);
  await page.getByRole("button", { name: "نمایش بیشتر" }).click();
  await expect(page.locator(".product-card")).toHaveCount(24);
  await page.selectOption(".listing-order select", "high");
  await expect(page).toHaveURL(/sort=high/);
  await expect(page.locator(".product-card")).toHaveCount(12);
  await page.locator(".listing-sidebar .swatch").first().click();
  await expect(page).toHaveURL(/color=/);
  await page.getByRole("button", { name: /حذف شیری/ }).click();
  await expect(page).not.toHaveURL(/color=/);
});
