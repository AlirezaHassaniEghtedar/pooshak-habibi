import { test, expect } from "@playwright/test";
import { checkout, login } from "./helpers";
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
  for (const [id, token] of Object.entries({
    province: "address-level1",
    city: "address-level2",
    postal: "postal-code",
    address: "street-address",
  }))
    await expect(page.locator("dialog #" + id)).toHaveAttribute(
      "autocomplete",
      token,
    );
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

test("six OTP cells accept localized paste, backspace and timed resend", async ({
  page,
}) => {
  await page.clock.install();
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/account/login?next=/account/profile");
  const phone = page.locator("#phone");
  await expect(phone).toBeFocused();
  await expect(phone).toHaveAttribute("autocomplete", "tel");
  await phone.fill("۱۱");
  await phone.press("Enter");
  await expect(phone).toHaveAttribute("aria-invalid", "true");
  await phone.fill("٠٩٠٠٠٠٠٠٠٠٠");
  await phone.press("Enter");
  const cells = page.locator(".verification input");
  await expect(cells).toHaveCount(6);
  await expect(cells.first()).toBeFocused();
  await expect(cells.first()).toHaveAttribute("autocomplete", "one-time-code");
  await page.keyboard.type("12");
  await expect(cells.nth(2)).toBeFocused();
  await page.keyboard.press("Backspace");
  await expect(cells.nth(1)).toBeFocused();
  await expect(cells.nth(1)).toHaveValue("");
  const resend = page.getByRole("button", { name: /ارسال دوباره/ });
  await expect(resend).toBeDisabled();
  await page.clock.fastForward(31000);
  await resend.click();
  await expect(resend).toBeDisabled();
  await expect(cells.first()).toBeFocused();
  await expect(cells.first()).toHaveValue("");
  await page.getByRole("button", { name: "ویرایش شماره" }).click();
  await expect(phone).toHaveValue("09000000000");
  await phone.press("Enter");
  await cells.first().evaluate((el) => {
    const data = new DataTransfer();
    data.setData("text/plain", "۱٢۳ ۴٥۶");
    el.dispatchEvent(
      new ClipboardEvent("paste", {
        clipboardData: data,
        bubbles: true,
        cancelable: true,
      }),
    );
  });
  for (let i = 0; i < 6; i++)
    await expect(cells.nth(i)).toHaveValue(String(i + 1));
  await cells.last().press("Enter");
  await expect(page).toHaveURL(/\/account\/profile$/);
});

test("account overview and receipt timeline stay usable across RTL layouts", async ({
  page,
}) => {
  test.setTimeout(125000);
  const id = await checkout(page);
  await login(page, "/account/profile");
  await page.locator("#name").fill("سارا نمونه");
  await page.getByLabel("سایز دلخواه").selectOption("M");
  await page.locator(".account-form .btn").click();
  await expect(page.locator(".account-form")).toContainText("ذخیره شد");
  await page.goto("/account");
  await expect(page.locator("main h1")).toHaveText("حساب من");
  await expect(page.locator(".welcome")).toContainText("سارا نمونه");
  await expect(page.locator(".account-stats a")).toHaveCount(3);
  await expect(
    page.locator(".account-stats a[href='/wishlist']"),
  ).toContainText("۰ کالا");
  await expect(page.locator(".account-stats")).toContainText("M");
  await expect(page.locator(".order-card")).toContainText(id);
  await expect(page.locator(".order-photos img").first()).toBeVisible();
  await page.locator(".order-card a").first().click();
  await expect(
    page.locator(".account-progress [aria-current=step]"),
  ).toHaveText("سفارش ثبت شد");
  await expect(page.locator(".summary strong")).toBeVisible();
  for (const route of [
    "/account/orders/" + id,
    "/account/orders",
    "/account",
    "/account/addresses",
    "/account/profile",
    "/account/tracking?id=" + id,
  ]) {
    await page.goto(route);
    await expect(page.locator(".account-tabs [aria-current=page]")).toHaveCount(
      1,
    );
    await expect(
      page
        .locator(".account-grid :is(a,button,[role=menuitem])")
        .filter({ hasText: "خروج از حساب" }),
    ).toHaveCount(0);
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 844 });
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
        route + " " + width,
      ).toBeLessThanOrEqual(0);
    }
  }
});
