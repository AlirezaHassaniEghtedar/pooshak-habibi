import { expect, test } from "@playwright/test";
test("Persian RTL pages fit all target widths", async ({ page }) => {
  test.setTimeout(125000);
  const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
  const issues: string[] = [];
  page.on("pageerror", (err) => issues.push(err.message));
  page.on("response", (r) => {
    if (r.status() >= 400) issues.push(r.status() + " " + r.url());
  });
  await page.goto("/product/linen-blazer");
  await page.locator(".option").filter({ hasText: "M" }).click();
  await page.locator(".buy-actions .btn").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  for (const path of [
    "/",
    "/shop",
    "/category/men",
    "/product/linen-blazer",
    "/cart",
    "/checkout",
    "/account/login",
    "/track",
    "/about",
    "/contact",
    "/faq",
    "/shipping",
    "/returns",
    "/terms",
    "/privacy",
    "/wishlist",
    "/collections/earth",
    "/lookbook",
    "/collections",
    "/search?q=linen",
    "/size-guide",
  ]) {
    await page.goto(path);
    await page.locator("h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".brand svg, .foot svg[role=img]")).toHaveCount(
      2,
    );
    const brand = await page.evaluate(() =>
      [
        document.title,
        document.body.innerText,
        ...Array.from(
          document.querySelectorAll(
            "[alt],[aria-label],[placeholder],meta[name=description],meta[property^='og:']",
          ),
          (node) =>
            ["alt", "aria-label", "placeholder", "content"]
              .map((attr) => node.getAttribute(attr))
              .join(" "),
        ),
      ].join("\n"),
    );
    expect(brand, path).not.toMatch(/habibi/i);
    await expect(page.locator(".brand svg")).toHaveAccessibleName(
      "پوشاک حبیبی",
    );
    await expect(page.locator(".foot svg[role=img]")).toHaveAccessibleName(
      "پوشاک حبیبی",
    );
    for (const width of widths) {
      await page.setViewportSize({
        width,
        height: Math.max(720, Math.min(width, 1050)),
      });
      const data = await page.evaluate(async () => {
        await new Promise(requestAnimationFrame);
        const root = document.documentElement;
        const overflow = root.scrollWidth - root.clientWidth;
        const brand = document.querySelector(".brand")!.getBoundingClientRect();
        const util = document
          .querySelector(".utilities")!
          .getBoundingClientRect();
        const nav = document
          .querySelector(innerWidth >= 960 ? ".main-nav" : ".mobile-nav")!
          .getBoundingClientRect();
        const email = document.querySelector<HTMLInputElement>("#mail")!;
        const placeholder = getComputedStyle(email, "::placeholder");
        const canvas = document.createElement("canvas").getContext("2d")!;
        canvas.font = placeholder.fontSize + " " + placeholder.fontFamily;
        const fits =
          canvas.measureText(email.placeholder).width <= email.clientWidth;
        return [
          fits,
          placeholder.color ===
            getComputedStyle(document.querySelector(".foot-note")!).color,
          root.dir,
          root.lang,
          overflow,
          util.right <= brand.left + 1,
          nav.left >= brand.right - 1,
        ];
      });
      expect
        .soft(data, path + " " + width)
        .toEqual([true, true, "rtl", "fa", 0, true, true]);
      if (path === "/") {
        const services = await page
          .locator(".service-links a")
          .evaluateAll((links) =>
            links.map((link) => [
              link.clientWidth,
              link.clientHeight,
              link.getBoundingClientRect().top,
            ]),
          );
        expect(services).toHaveLength(4);
        expect(new Set(services.map((s) => s[2])).size).toBe(
          width >= 1024 ? 1 : width >= 620 ? 2 : 4,
        );
        for (const [w, h] of services) {
          expect(Math.abs(w - services[0][0])).toBeLessThanOrEqual(1);
          expect(Math.abs(h - services[0][1])).toBeLessThanOrEqual(1);
        }
        const social = page.locator(".social-links a");
        await expect(social).toHaveCount(2);
        for (const link of await social.all()) {
          await expect(link).toHaveAttribute("href", "/contact#social");
          const bounds = (await link.boundingBox())!;
          expect(Math.min(bounds.width, bounds.height)).toBeGreaterThanOrEqual(
            44,
          );
          await expect(link).toHaveCSS("border-width", "1px");
        }
      }
    }
  }
  expect(issues).toEqual([]);
});

test("login code and the open support panel reflow without losing keyboard access", async ({
  page,
}) => {
  await page.goto("/account/login");
  await page.locator("#phone").fill("۰۹۰۰۰۰۰۰۰۰۰");
  await page.locator("#phone").press("Enter");
  const fields = page.locator(".verification input");
  await expect(fields).toHaveCount(6);
  const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 720 });
    const r = await fields.evaluateAll((nodes) =>
      nodes.map((node) => node.getBoundingClientRect()),
    );
    expect(r[0].left).toBeGreaterThanOrEqual(0);
    expect(r[5].right).toBeLessThanOrEqual(width);
    for (let i = 1; i < 6; i++)
      expect(r[i].left).toBeGreaterThan(r[i - 1].right);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  }
  const launch = page.locator(".support-launch");
  await launch.click();
  const panel = page.locator(".support-panel");
  const input = panel.getByRole("textbox");
  await input.fill("سایز");
  for (const width of [375, 1024, 320]) {
    await page.setViewportSize({ width, height: 720 });
    await expect
      .poll(() => panel.evaluate((el) => el.matches(":modal")))
      .toBe(width < 700);
    await expect(input).toBeFocused();
    await expect(input).toHaveValue("سایز");
  }
  await page.keyboard.press("Escape");
  await expect(launch).toBeFocused();
  await expect(page.locator("body")).not.toContainText(/habibi/i);
});
