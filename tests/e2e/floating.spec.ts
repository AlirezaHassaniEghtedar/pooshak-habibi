import { test, expect } from "@playwright/test";
import { openHome } from "./helpers";

test("back to top clears fixed controls and returns keyboard focus", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);
  const button = page.getByRole("button", { name: "بازگشت به بالای صفحه" });
  await expect(button).toHaveCount(0);
  for (const width of [320, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 720 });
    await page.evaluate(() => window.scrollTo(0, 680));
    await expect(button).toBeVisible();
    const bounds = (await button.boundingBox())!;
    const chat = (await page.locator(".support-launch").boundingBox())!;
    expect(bounds.y + bounds.height).toBeLessThan(chat.y);
    expect(chat.height).toBeGreaterThanOrEqual(44);
    expect(bounds.width).toBeGreaterThanOrEqual(44);
    expect(bounds.width).toBeLessThanOrEqual(56);
    await button.press("Enter");
    await expect(page.locator("#main")).toBeFocused();
    await expect(button).toHaveCount(0);
    expect(await page.evaluate(() => scrollY)).toBe(0);
  }
  await page.setViewportSize({ width: 375, height: 760 });
  await page.goto("/product/linen-blazer");
  await page.evaluate(() => window.scrollTo(0, 680));
  await expect(button).toBeVisible();
  const rect = (await button.boundingBox())!;
  expect(rect.y + rect.height).toBeLessThan(
    (await page.locator(".buy-actions").boundingBox())!.y,
  );
  await page.locator(".buy-actions .icon").click();
  await expect(page.locator(".toast")).not.toBeEmpty();
  const above = (await button.boundingBox())!;
  expect(above.y + above.height).toBeLessThan(
    (await page.locator(".toast").boundingBox())!.y,
  );
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.locator(".buy-actions .btn").click();
  await expect(page.locator("dialog[open]")).toBeVisible();
  await expect(page.locator(".floating-tools")).toBeHidden();
});

test("footer contact links remain clickable next to the floating stack", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openHome(page);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 481, 768, 960, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await page.evaluate(() =>
      scrollTo(0, document.documentElement.scrollHeight),
    );
    await expect(page.locator(".back-top")).toBeVisible();
    await expect
      .poll(
        async () =>
          page.locator(".social-links a").evaluateAll((links) => {
            window.scrollTo(0, document.documentElement.scrollHeight);
            return links.every((link) => {
              const r = link.getBoundingClientRect();
              return (
                link.contains(
                  document.elementFromPoint(
                    r.left + r.width / 2,
                    r.top + r.height / 2,
                  ),
                ) &&
                [...document.querySelectorAll(".floating-tools button")].every(
                  (button) => {
                    const b = button.getBoundingClientRect();
                    return (
                      b.right <= r.left ||
                      b.left >= r.right ||
                      b.bottom <= r.top ||
                      b.top >= r.bottom
                    );
                  },
                )
              );
            });
          }),
        { message: "Footer links at " + width },
      )
      .toBe(true);
  }
});
