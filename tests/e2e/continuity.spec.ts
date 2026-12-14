import { test, expect, type Page } from "@playwright/test";
const address = {
  province: "فارس",
  city: "شیراز",
  address: "خیابان نمونه، کوچه دوم",
  postal: "۱۲۳۴۵۶۷۸۹۰",
};
const receiver = { name: "خریدار نمونه", phone: "09000000000", ...address };
async function fill(page: Page, entries: Record<string, string>) {
  for (const [name, value] of Object.entries(entries))
    await page.locator("#" + name).fill(value);
}
async function add(page: Page) {
  await page.goto("/product/linen-blazer");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.locator(".buy-actions .btn").click();
  await expect(page.locator("dialog .cart-item")).toBeVisible();
}
test("keyboard deletion keeps focus in the bag and restores it on cancellation", async ({
  page,
}) => {
  await add(page);
  await page.locator('dialog [aria-label^="حذف "]').press("Enter");
  const cancel = page.locator("dialog").getByRole("button", { name: "انصراف" });
  await expect(cancel).toBeFocused({ timeout: 1800 });
  await cancel.press("Enter");
  const remove = page.locator('dialog [aria-label^="حذف "]');
  await expect(remove).toBeFocused();
  await remove.press("Enter");
  await page.getByRole("button", { name: "حذف", exact: true }).click();
  await expect(page.locator("dialog .empty a")).toBeFocused();
  await page.reload();
  await expect(page.locator(".utilities .count")).toHaveCount(0);
});
test("a change in another tab requires reviewing the revised order", async ({
  page,
  context,
}) => {
  await add(page);
  await page.locator('dialog a[href="/checkout"]').click();
  await fill(page, receiver);
  await page.locator('[value="express"]').check();
  await page.locator('[value="arrival"]').check();
  await page.locator(".checkout-form .btn").click();
  const pay = page.getByRole("button", {
    name: "ثبت سفارش آزمایشی",
    exact: true,
  });
  await expect(pay).toBeVisible();
  const second = await context.newPage();
  await second.goto("/cart");
  await second.getByRole("button", { name: "افزایش تعداد" }).click();
  await expect(page.locator(".summary strong")).toContainText("۵٬۰۹۰٬۰۰۰");
  await expect(pay).not.toBeVisible({ timeout: 2000 });
  await expect(page.locator("main")).toContainText("سبد خرید تغییر کرده است");
  await page.getByRole("button", { name: "بازبینی دوباره" }).click();
  await pay.click();
  await expect(page.locator("main h1")).toHaveText("سفارش آزمایشی ثبت شد");
  await expect(page.locator("main")).toContainText("۵٬۰۹۰٬۰۰۰");
  await expect(page.locator("main")).toContainText("پرداخت هنگام تحویل");
  await expect(second.locator(".empty")).toBeVisible();
  await second.close();
});
test("reuse a saved demo address at checkout without copying personal data into receipts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/account/profile");
  await fill(page, { phone: receiver.phone });
  await page.locator("main form .btn").click();
  await fill(page, { code: "123456" });
  await page.locator("main form .btn").click();
  await fill(page, { name: receiver.name });
  await page.locator("main form .btn").click();
  await expect(page.locator(".account-form")).toContainText("ذخیره شد");
  await page.goto("/account/addresses");
  await page.getByRole("button", { name: "افزودن نشانی" }).click();
  await fill(page, address);
  await page.locator("dialog .btn").click();
  await expect(page.locator(".account-entry")).toContainText(address.address);
  await add(page);
  await page.locator('dialog a[href="/checkout"]').click();
  await expect(page.locator("#address")).toHaveValue("");
  await page
    .getByRole("button", { name: "انتخاب از حساب" })
    .click({ timeout: 2500 });
  await page.locator("dialog").getByRole("button", { name: /شیراز/ }).click();
  for (const [k, v] of Object.entries(receiver))
    await expect(page.locator("#" + k)).toHaveValue(v);
  await page.locator(".checkout-form .btn").click();
  await expect(page.locator("main")).toContainText(address.address);
  await page.getByRole("button", { name: "ویرایش اطلاعات" }).click();
  await expect(page.locator("#address")).toHaveValue(address.address);
  await page.locator(".checkout-form .btn").click();
  await page.getByText("پرداخت آزمایشی و ثبت سفارش").click();
  await expect(page.locator("main h1")).toHaveText("سفارش آزمایشی ثبت شد");
  const raw = await page.evaluate(() =>
    localStorage.getItem("habibi.orders.v1"),
  );
  expect(raw).toBeTruthy();
  for (const value of Object.values(receiver)) expect(raw).not.toContain(value);
});
