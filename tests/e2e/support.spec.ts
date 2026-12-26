import { test, expect } from "@playwright/test";
import { openHome, checkout } from "./helpers";
test("desktop chat resolves chips, local products, safe session history and restart", async ({
  page,
}) => {
  await openHome(page);
  const launcher = page.locator(".floating-tools .support-launch");
  await launcher.press("Enter");
  const dialog = page.getByRole("dialog", { name: "پشتیبانی پوشاک حبیبی" });
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.matches(":modal"))).toBe(false);
  const field = dialog.getByRole("textbox");
  await expect(field).toBeFocused();
  await expect(dialog.locator(".chat-chips button")).toHaveCount(6);
  await dialog.getByText("هزینه و زمان ارسال", { exact: true }).click();
  await expect(dialog.getByText("در حال نوشتن…")).toBeVisible();
  await expect(dialog.locator('a[href="/shipping"]')).toBeVisible();
  await field.fill("   ");
  await expect(
    dialog.getByRole("button", { name: "ارسال پیام" }),
  ).toBeDisabled();
  await field.fill("کت لینن دارید؟");
  await field.press("Enter");
  await expect(
    dialog.locator('.chat-product[href="/product/linen-blazer"]'),
  ).toBeVisible();
  await field.fill("سارا 09000000000");
  await dialog.getByRole("button", { name: "ارسال پیام" }).click();
  await expect(dialog.locator('a[href="/contact"]')).toBeVisible();
  const history = await page.evaluate(() =>
    sessionStorage.getItem("habibi.chat.v1"),
  );
  expect(history).not.toMatch(/سارا|09000000000/);
  await page.keyboard.press("Escape");
  await expect(launcher).toBeFocused();
  await page.reload();
  await launcher.click();
  await expect(dialog.locator(".exchange")).toHaveCount(3);
  await expect(dialog).not.toContainText("سارا");
  await dialog.getByRole("button", { name: "شروع دوباره" }).click();
  await expect(dialog.locator(".exchange")).toHaveCount(0);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.chat.v1")),
  ).toBeNull();
  await dialog.getByRole("button", { name: "کوچک کردن گفت‌وگو" }).click();
  await expect(launcher).toBeFocused();
});
test("mobile support finds a real local guest receipt without creating a session", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const id = await checkout(page);
  const launcher = page.locator(".support-launch");
  await launcher.click();
  const panel = page.locator(".support-panel");
  await expect(panel).toBeVisible();
  expect(await panel.evaluate((el) => el.matches(":modal"))).toBe(true);
  const field = panel.getByRole("textbox");
  await expect(field).toBeFocused();
  await field.fill("پیگیری " + id);
  await field.press("Enter");
  const link = panel.locator("a");
  await expect(link).toHaveAttribute("href", "/track?id=" + id);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.chat.v1")),
  ).not.toContain(id);
  await link.click();
  await expect(page.locator("main")).toContainText(id);
  await expect(panel).toHaveCount(0);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 720 });
    await launcher.click();
    await expect(field).toBeFocused();
    const size = await panel.evaluate((el) => [
      el.matches(":modal"),
      el.clientWidth,
      el.clientHeight,
      el.scrollWidth <= el.clientWidth,
    ]);
    expect(size).toEqual([
      width < 700,
      width < 700 ? width : 378,
      width < 700 ? 720 : 538,
      true,
    ]);
    await page.keyboard.press("Escape");
    await expect(launcher).toBeFocused();
  }
});
