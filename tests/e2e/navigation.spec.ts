import { expect, test } from "@playwright/test";
import { login, openHome } from "./helpers";

test("account menu follows focus, keyboard and guest routes at either edge", async ({
  page,
}) => {
  await openHome(page);
  const trigger = page.getByRole("button", { name: "منوی حساب کاربری" });
  const menu = page.getByRole("menu");
  const entries = menu.getByRole("menuitem");
  for (const width of [320, 390, 768, 960, 1440, 1920]) {
    await page.setViewportSize({ width, height: 720 });
    await expect(trigger).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    await expect(trigger).toBeEnabled();
    await trigger.press("ArrowDown");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(entries.first()).toBeFocused();
    await expect(entries.first()).toHaveAttribute("href", "/account/login");
    await expect(entries).toHaveCount(3);
    const box = (await menu.boundingBox())!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    await page.keyboard.press("ArrowUp");
    await expect(entries.last()).toBeFocused();
    await page.keyboard.press("Home");
    await expect(entries.first()).toBeFocused();
    await page.keyboard.press("End");
    await expect(entries.last()).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await expect(entries.first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
  await trigger.click();
  await page.locator("main h1").click();
  await expect(menu).toHaveCount(0);
  await trigger.press("Enter");
  await expect(entries.first()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu).toHaveCount(0);
  await expect(page.locator(".saved-action")).toBeFocused();
  await trigger.press("Space");
  await expect(entries.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(entries.nth(1)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/track$/);
});

test("signed-in navigation, wishlist count and logout outside the account", async ({
  page,
}) => {
  await login(page);
  await page.goto("/product/linen-blazer");
  await page.locator(".buy-actions .icon").click();
  const trigger = page.getByRole("button", { name: "منوی حساب کاربری" });
  await trigger.click();
  const menu = page.getByRole("menu");
  await expect(
    menu.getByRole("menuitem", { name: /علاقه‌مندی‌ها/ }),
  ).toContainText("۱");
  await expect(menu.getByRole("menuitem", { name: "حساب من" })).toBeVisible();
  await menu.getByRole("menuitem", { name: "خروج از حساب" }).click();
  await expect(page.locator(".toast")).toHaveText("از حساب خارج شدید");
  await expect(page).toHaveURL(/\/product\/linen-blazer$/);
  await trigger.click();
  await expect(
    menu.getByRole("menuitem", { name: "ورود به حساب" }),
  ).toBeVisible();
  await expect(
    menu.getByRole("menuitem", { name: /علاقه‌مندی‌ها/ }),
  ).toContainText("۱");
});
test("RTL search keeps focus, handles arrows, live highlights and result links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);
  const trigger = page
    .locator(".mast")
    .getByRole("button", { name: "جست‌وجو", exact: true });
  const dialog = page.getByRole("dialog");
  const input = dialog.getByRole("combobox");
  const options = dialog.getByRole("option");
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 720 });
    await trigger.press("Enter");
    await expect(input).toBeFocused();
    await expect(dialog).toHaveCSS("animation-name", "none");
    await expect(dialog.locator(".search-categories a")).toHaveCount(3);
    await expect(dialog.locator(".catalog-query")).toHaveCSS(
      "outline-width",
      "3px",
    );
    await expect(input).toHaveCSS("outline-width", "0px");
    await expect(input).toHaveCSS("outline-style", "none");
    await expect(input).toHaveAttribute("aria-expanded", "false");
    const box = (await dialog.boundingBox())!;
    expect(box.width).toBeLessThanOrEqual(720);
    if (width < 700) expect([box.width, box.height]).toEqual([width, 720]);
    else await expect(dialog.locator("kbd")).toHaveText("Esc");
    await input.fill("كت");
    await expect(input).toHaveAttribute("aria-expanded", "true");
    await expect(dialog.getByRole("status")).toContainText(/[۰-۹]+ محصول/);
    await expect(options.first().locator("mark").first()).toHaveText("کت");
    await expect(options.first().locator("img")).toBeVisible();
    await expect(options.first()).toContainText("تومان");
    await expect(dialog.locator(".all-results")).toBeVisible();
    expect((await dialog.boundingBox())!.y).toBe(box.y);
    expect(
      await dialog.evaluate((d) =>
        [d, ...d.querySelectorAll(".search-body,[role=option]")].every(
          (el) => el.scrollWidth <= el.clientWidth + 1,
        ),
      ),
    ).toBe(true);
    await input.press("ArrowUp");
    await expect(options.last()).toHaveAttribute("aria-selected", "true");
    await input.press("ArrowDown");
    await expect(options.first()).toHaveAttribute("aria-selected", "true");
    await expect(input).toHaveAttribute(
      "aria-activedescendant",
      (await options.first().getAttribute("id"))!,
    );
    await expect(input).toBeFocused();
    await input.press("Escape");
    await expect(trigger).toBeFocused();
  }
  await trigger.click();
  await input.fill("كت لينن");
  await input.press("ArrowDown");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/product\/linen-blazer$/);
  await expect(dialog).toHaveCount(0);
});

test("recent searches, empty suggestions, clearing, single removal and all results", async ({
  page,
}) => {
  await openHome(page);
  const trigger = page
    .locator(".mast")
    .getByRole("button", { name: "جست‌وجو", exact: true });
  const dialog = page.getByRole("dialog");
  const input = dialog.getByRole("combobox");
  await trigger.click();
  await input.fill("zzzzzz");
  await expect(dialog.getByRole("status")).toContainText("محصولی پیدا نشد");
  await expect(dialog.getByRole("listbox")).toHaveCount(0);
  await dialog.getByRole("button", { name: "پاک کردن جست‌وجو" }).click();
  await expect(input).toHaveValue("");
  await expect(input).toBeFocused();
  await dialog.getByRole("button", { name: "شلوار", exact: true }).click();
  await expect(input).toHaveValue("شلوار");
  await dialog.getByRole("button", { name: "مشاهده همه نتایج" }).click();
  await expect(page).toHaveURL(/\/search\?q=/);
  expect(new URL(page.url()).searchParams.get("q")).toBe("شلوار");
  await trigger.click();
  await input.fill("زیتونی");
  await dialog.getByRole("option").first().click();
  await expect(page).toHaveURL(/\/product\//);
  await page.reload();
  await trigger.click();
  await dialog.getByRole("button", { name: "حذف جست‌وجوی شلوار" }).click();
  await expect(
    dialog.getByRole("button", { name: "حذف جست‌وجوی زیتونی" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => localStorage.getItem("habibi.queries.v1")),
  ).toBe(JSON.stringify(["زیتونی"]));
  await dialog.getByRole("button", { name: "پاک کردن همه" }).click();
  expect(
    await page.evaluate(() => localStorage.getItem("habibi.queries.v1")),
  ).toBeNull();
  await expect(dialog.getByText("جست‌وجوهای اخیر")).toHaveCount(0);
  await dialog.getByRole("link", { name: "زنانه" }).click();
  await expect(page).toHaveURL(/\/category\/women$/);
});

test("mobile navigation, normalized Arabic search, filters and history", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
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

test("collection labels and announcement cycling agree across navigation", async ({
  page,
}) => {
  await openHome(page);
  const notice = page.locator(".announcement a");
  const initial = await notice.innerText();
  await page.getByRole("button", { name: "پیام قبلی" }).click();
  await expect(notice).not.toHaveText(initial);
  await page.getByRole("button", { name: "پیام بعدی" }).click();
  await expect(notice).toHaveText(initial);
  await expect(
    page.locator('.tiles a[href="/category/outerwear"]'),
  ).toContainText("کت و پالتو");
  await page.locator(".main-nav>a").first().press("ArrowDown");
  for (const [key, label] of [
    ["outerwear", "کت و پالتو"],
    ["tops", "بالاتنه"],
  ]) {
    await expect(
      page.locator('.mega a[href^="/category/' + key + '"]'),
    ).toHaveText(label);
  }
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "منو", exact: true }).click();
  const link = page.locator('.mobile-list a[href="/category/outerwear"]');
  await expect(link).toHaveText("کت و پالتو");
  await expect(
    page.locator('.mobile-list a[href="/category/tops"]'),
  ).toHaveText("بالاتنه");
  await link.click();
  await expect(page.locator("main h1")).toHaveText("کت و پالتو");
  await page.goto("/shop?category=outerwear");
  await expect(
    page.getByRole("button", { name: "حذف کت و پالتو" }),
  ).toBeVisible();
});
