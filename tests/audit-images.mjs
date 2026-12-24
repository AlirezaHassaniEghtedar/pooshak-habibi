import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import sharp from "sharp";
const before = process.argv.includes("--before");
const output = "docs/qa/images-" + (before ? "before" : "after") + ".csv";
const baseURL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ baseURL });
  const sizes = {};
  for (const src of readdirSync("public/images").filter((n) =>
    /\.(avif|webp)$/.test(n),
  )) {
    const { width, height } = await sharp("public/images/" + src).metadata();
    sizes[src] = [width, height];
  }
  const rows = [
    "route,viewport,index,file,masterWidth,masterHeight,cssWidth,cssHeight,dpr2WidthNeeded",
  ];
  const products = [
    ...readFileSync("src/lib/catalog.ts", "utf8").matchAll(/slug: "([^"]+)"/g),
  ].map((m) => "/product/" + m[1]);
  async function measure(route, selector = "img") {
    for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({
        width,
        height: Math.max(720, Math.min(1050, width)),
      });
      const images = await page.evaluate(async (selector) => {
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
        return [...document.querySelectorAll(selector)].map((img, i) => {
          const rect = img.getBoundingClientRect(),
            url = new URL(img.currentSrc || img.src),
            src = (url.searchParams.get("url") || url.pathname)
              .split("/")
              .pop();
          return [i, src, Math.round(rect.width), Math.round(rect.height)];
        });
      }, selector);
      for (const [i, file, w, h] of images)
        rows.push(
          [
            route,
            width,
            i,
            file,
            ...(sizes[file] || ["", ""]),
            w,
            h,
            w * 2,
          ].join(","),
        );
    }
  }
  await page.goto("/product/linen-blazer");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.locator(".buy-actions .icon").click();
  await page.locator(".buy-actions .btn").click();
  await page.locator("dialog[open]").waitFor();
  await measure("bag");
  await page.keyboard.press("Escape");
  for (const path of [
    "/",
    "/checkout",
    "/cart",
    "/wishlist",
    "/lookbook",
    "/about",
    "/account/login",
    "/shop",
    "/collections",
    "/collections/new",
    "/collections/earth",
    "/collections/mono",
    "/search?q=linen",
    ...["women", "men", "tops", "pants", "outerwear", "accessories"].map(
      (k) => "/category/" + k,
    ),
    ...products,
  ]) {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await page.locator("h1").first().waitFor();
    if (!before && path === "/checkout") {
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
      await page.locator(".review-item img").waitFor();
    }
    if (!before && (path === "/cart" || path === "/wishlist"))
      await page.locator("main img").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    await measure(path);
    if (!before && products.includes(path)) {
      for (const [index, view] of ["product", "detail"].entries()) {
        await page.locator(".thumbs button").nth(index).click();
        if (index === 1) await measure(path + "#detail", ".main-photo img");
        await page.locator(".main-photo").click();
        const zoom = "dialog[open] .zoom img";
        await page.locator(zoom).evaluate((img) => img.decode());
        await measure(path + "#zoom-" + view, zoom);
        await page.keyboard.press("Escape");
        await page.locator("dialog[open]").waitFor({ state: "hidden" });
      }
    }
    if (path === "/")
      for (const i of [1, 2]) {
        await page.locator(".progress button").nth(i).click();
        await page.locator(".hero.slide" + i).waitFor();
        await measure("slide" + i);
      }
    writeFileSync(output, rows.join("\n") + "\n");
  }
  console.log(output, rows.length - 1, products.length);
} finally {
  await browser.close();
}
