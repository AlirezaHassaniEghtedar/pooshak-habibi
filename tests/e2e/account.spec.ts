import { test, expect } from "@playwright/test";
test("demo session, redirect, address create, edit and delete", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/account/addresses");
  await page.locator("#phone").fill("۰۹۰۰۰۰۰۰۰۰۰");
  await page.locator("main form .btn").click();
  await page.locator("#code").fill("222222");
  await page.locator("main form .btn").click();
  await expect(page.locator("#code")).toHaveAttribute("aria-invalid", "true");
  await page.locator("#code").fill("123456");
  await page.locator("main form .btn").click();
  await page.getByRole("button", { name: "افزودن نشانی" }).click();
  for (const [key, value] of Object.entries({
    province: "تهران",
    city: "تهران",
    postal: "۱۲۳۴۵۶۷۸۹۰",
    address: "کوچه نمونه شماره یک",
  }))
    await page.locator("dialog #" + key).fill(value);
  await page.locator("dialog .btn").click();
  await expect(page.locator(".account-entry")).toContainText("شماره یک");
  await page.reload();
  await page.getByRole("button", { name: "ویرایش", exact: true }).click();
  await page.locator("#address").fill("کوچه نمونه شماره دو");
  await page.locator("dialog .btn").click();
  await expect(page.locator(".account-entry")).toContainText("شماره دو");
  await page.getByRole("button", { name: "حذف", exact: true }).click();
  await page.getByRole("button", { name: "حذف نشانی" }).click();
  await expect(page.locator(".account-entry")).toHaveCount(0);
  const trigger = page.getByRole("button", { name: "منوی حساب کاربری" });
  await trigger.press("ArrowUp");
  const logout = page.getByRole("menuitem", { name: "خروج از حساب" });
  await expect(logout).toBeFocused();
  await expect(page.locator(".menu-identity bdi")).toHaveText("09000000000");
  await expect(page.locator(".menu-identity bdi")).toHaveAttribute(
    "dir",
    "ltr",
  );
  await expect(page.getByRole("menuitem")).toHaveCount(7);
  await expect(
    page.getByRole("menuitem", { name: "پیگیری سفارش" }),
  ).toHaveAttribute("href", "/account/tracking");
  await logout.press("Enter");
  await expect(page.locator(".toast")).toHaveText("از حساب خارج شدید");
  await expect(page).toHaveURL(/\/$/);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
  await page.goto("/account/addresses");
  await expect(page.locator("#phone")).toBeVisible();
});
