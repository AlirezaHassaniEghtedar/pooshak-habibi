import { test, expect } from "@playwright/test";
import { checkout, login } from "./helpers";
test("guest receipt never enters account UI or creates a session", async ({
  page,
}) => {
  const paths: string[] = [];
  page.on("framenavigated", (frame) => {
    if (frame === page.mainFrame()) paths.push(new URL(frame.url()).pathname);
  });
  const id = await checkout(page);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
  await page.locator("main a.btn").click();
  await expect(page).toHaveURL(new RegExp("/track[?]id=" + id + "$"));
  await expect(page.locator("main")).toContainText(id);
  await expect(page.locator("main")).toContainText("کت لینن زنانه");
  await expect(page.locator("main")).toContainText("۲٬۵۵۵٬۰۰۰");
  await expect(
    page.locator('.account-grid,main a[href^="/account"],.account-user'),
  ).toHaveCount(0);
  expect(paths.filter((p) => p.startsWith("/account"))).toEqual([]);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
  await page.goto("/track");
  const main = page.getByRole("main");
  const input = main.getByRole("textbox", { name: "شماره سفارش" });
  await expect(input).toHaveCount(1);
  await input.fill(id.slice(3));
  await main.getByRole("button", { name: "پیگیری سفارش" }).click();
  await expect(page.locator("main")).toContainText(id);
  await page.reload();
  await expect(page.locator("main")).toContainText(id);
  await expect(page.locator(".account-grid")).toHaveCount(0);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
});
test("explicit login persists in this tab while public tracking stays independent", async ({
  page,
  context,
}) => {
  const id = await checkout(page);
  const path = "/account/tracking?id=" + id;
  await login(page, path);
  await expect(page.locator(".account-grid")).toContainText(id);
  await page.reload();
  await expect(page.locator(".account-grid")).toContainText(id);
  const session = () =>
    page.evaluate(() => sessionStorage.getItem("habibi.account.v1"));
  const signedIn = await session();
  expect(signedIn).toBeTruthy();
  await page.goto("/confirmation/" + id);
  await page.locator("main a.btn").click();
  await expect(page).toHaveURL(new RegExp("/track[?]id=" + id + "$"));
  await expect(page.locator("main")).toContainText(id);
  await expect(page.locator(".account-grid")).toHaveCount(0);
  expect(await session()).toBe(signedIn);
  const guest = await context.newPage();
  await guest.goto(path);
  await expect(guest).toHaveURL(new RegExp("/track[?]id=" + id + "$"));
  await expect(guest.locator("main")).toContainText(id);
  expect(
    await guest.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
  await guest.close();
});
test("guest help links, invalid numbers and private account routes", async ({
  page,
}) => {
  for (const path of ["/faq", "/shipping"]) {
    await page.goto(path);
    await page.locator('main a[href="/track"]').click();
    await expect(page).toHaveURL(/\/track$/);
  }
  const main = page.getByRole("main");
  const input = main.getByRole("textbox", { name: "شماره سفارش" });
  await input.fill("invalid");
  await main.getByRole("button", { name: "پیگیری سفارش" }).click();
  await expect(input).toBeFocused();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await page.goto("/account/profile");
  await expect(page).toHaveURL(/\/account\/login\?next=%2Faccount%2Fprofile$/);
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
});
test("guest legacy route preserves ID and stays public", async ({ page }) => {
  await page.goto("/account/tracking?id=HB-1234567890123");
  await expect(page).toHaveURL(/\/track\?id=HB-1234567890123$/);
  await expect(page.locator("main")).toContainText("پیدا نشد");
  expect(
    await page.evaluate(() => sessionStorage.getItem("habibi.account.v1")),
  ).toBeNull();
});
