import { expect, test } from "@playwright/test";
test("select, save, reload, adjust quantity and complete an anonymous demo order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/product/linen-blazer");
  const buy = page.locator(".buy-actions .btn");
  await buy.click();
  await expect(page.locator("main").getByRole("alert")).toHaveText(
    "ابتدا سایز را انتخاب کنید.",
  );
  await expect(
    page.getByRole("button", { name: "XL", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "زیتونی" }).click();
  await expect(
    page.getByRole("button", { name: "XL", exact: true }),
  ).toBeEnabled();
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.locator(".buy-actions .icon").click();
  await buy.click();
  await page.getByRole("button", { name: "افزایش تعداد" }).click();
  await page.locator('dialog a[href="/cart"]').click();
  await expect(page).toHaveURL(/\/cart$/);
  await page.reload();
  await expect(page.locator(".cart-item")).toContainText("زیتونی");
  await expect(page.locator(".summary strong")).toContainText("۴٬۹۸۰٬۰۰۰");
  await page.goto("/wishlist");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.locator(".product-card .icon").click();
  await expect(page.locator(".empty")).toBeVisible();
  await page.goto("/checkout");
  for(const [key,token] of Object.entries({name:"name",phone:"tel",province:"address-level1",city:"address-level2",postal:"postal-code",address:"street-address"}))
    await expect(page.locator("#"+key)).toHaveAttribute("autocomplete",token);
  await page.locator(".checkout-form .btn").click();
  await expect(page.locator("main").getByRole("alert")).toBeFocused();
  for (const [key, value] of Object.entries({
    name: "مشتری نمونه",
    phone: "۰۹۰۰۰۰۰۰۰۰۰",
    province: "تهران",
    city: "تهران",
    postal: "۱۲۳۴۵۶۷۸۹۰",
    address: "خیابان نمونه، پلاک آزمایشی",
    coupon: "HABIBI10",
  }))
    await page.locator("#" + key).fill(value);
  await page.getByText("اعمال کد", { exact: true }).click();
  await expect(page.locator(".summary strong")).toContainText("۴٬۵۴۷٬۰۰۰");
  await page.getByText("حذف کد", { exact: true }).click();
  await expect(page.locator(".summary strong")).toContainText("۵٬۰۴۵٬۰۰۰");
  await page.locator("#coupon").fill("habibi10");
  await page.getByText("اعمال کد", { exact: true }).click();
  await page.locator(".checkout-form .btn").click();
  await page.getByText("پرداخت آزمایشی و ثبت سفارش").click();
  await expect(page.locator("h1")).toHaveText("سفارش آزمایشی ثبت شد");
  const id = page.url().split("/").pop()!;
  await page.locator("main a.btn").click();
  await expect(page).toHaveURL(/\/track\?id=/)
  await expect(page.locator("main")).toContainText(id)
  await page.goto("/account/tracking?id="+id)
  await expect(page).toHaveURL(/\/track\?id=/)
  await page.goto("/account/login?next="+encodeURIComponent("/account/tracking?id="+id))
  await page.locator("#phone").fill("09000000000");
  await page.locator("main form .btn").click();
  await page.locator("#code").fill("۱۲۳۴۵۶");
  await page.locator("main form .btn").click();
  await expect(page).toHaveURL(/account\/tracking\?id=/);
  await expect(page.locator("main")).toContainText(id);
  await page.goto("/account/orders/" + id);
  await expect(page.locator("main")).toContainText("کت لینن زنانه");
  await expect(page.locator("main")).toContainText("پرداخت آنلاین آزمایشی");
  await expect(page.locator(".summary strong")).toContainText("۴٬۵۴۷٬۰۰۰");
  await page.goto("/cart");
  await expect(page.locator(".empty")).toBeVisible();
});
