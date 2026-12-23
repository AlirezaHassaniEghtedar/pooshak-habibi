import { expect, type Page } from "@playwright/test";
export async function openHome(page: Page) {
  await page.goto("/");
  // The header is server-rendered. Its account trigger enables after hydration.
  await expect(page.locator(".mast .account-trigger")).toBeEnabled();
}

export async function checkout(page: Page) {
  await page.goto("/product/linen-blazer");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.locator(".buy-actions .btn").click();
  await page.locator('dialog a[href="/checkout"]').click();
  await reviewOrder(page);
  await page.getByText("پرداخت آزمایشی و ثبت سفارش").click();
  await expect(page.locator("main h1")).toHaveText("سفارش آزمایشی ثبت شد");
  return page.url().split("/").pop()!;
}
export async function reviewOrder(page: Page) {
  for (const [id, v] of Object.entries({
    name: "مشتری نمونه",
    phone: "۰۹۰۰۰۰۰۰۰۰۰",
    province: "تهران",
    city: "تهران",
    postal: "۱۲۳۴۵۶۷۸۹۰",
    address: "خیابان نمونه، پلاک آزمایشی",
  }))
    await page.locator("#" + id).fill(v);
  await page.locator(".checkout-form .btn").click();
  await expect(page.locator(".review-item img")).toBeVisible();
}
export async function login(page: Page, next = "/account") {
  await page.goto("/account/login?next=" + encodeURIComponent(next));
  await page.locator("#phone").fill("09000000000");
  await page.locator("main form .btn").click();
  await page.locator("#code").fill("۱۲۳۴۵۶");
  await page.locator("main form .btn").click();
  await expect(page.locator(".account-grid")).toBeVisible();
}
