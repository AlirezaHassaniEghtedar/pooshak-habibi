import { describe, expect, it } from "vitest";
import {
  available,
  categories,
  filterProducts,
  getProduct,
  matchesCategory,
  normalize,
  palette,
  products,
} from "../src/lib/catalog";

const search = (options: Record<string, string>) =>
  filterProducts(new URLSearchParams(options));

describe("catalog", () => {
  it("links every product to its own record, photo, detail and swatches", () => {
    expect(products).toHaveLength(24);
    expect(new Set(products.map((item) => item.id)).size).toBe(24);
    products.forEach((item, i) => {
      expect(getProduct(item.slug)).toBe(item);
      expect(item.image).toBe(`/images/p${i + 1}.webp`);
      expect(item.detail).toBe(`/images/detail${i + 1}.webp`);
      expect(item.price).toBeGreaterThan(0);
      if (item.original) expect(item.original).toBeGreaterThan(item.price);
      expect(["women", "men"]).toContain(item.gender);
      expect(["tops", "pants", "outerwear", "accessories"]).toContain(
        item.category,
      );
      expect(item.colors.length).toBeGreaterThan(1);
      for (const color of item.colors) {
        expect(palette[color]).toMatch(/^#[a-f0-9]{6}$/i);
      }
    });
    expect(getProduct("unknown")).toBeUndefined();
  });

  it("supports both collection and clothing category filters", () => {
    const blazer = products[0];
    expect(matchesCategory(blazer, "women")).toBe(true);
    expect(matchesCategory(blazer, "outerwear")).toBe(true);
    expect(matchesCategory(blazer, "men")).toBe(false);
    expect(matchesCategory(blazer, "unknown")).toBe(false);
    for (const category of Object.keys(categories)) {
      const items = search({ category });
      expect(items.length).toBeGreaterThan(0);
      expect(
        items.every((p) => [p.gender, p.category].includes(category)),
      ).toBe(true);
    }
  });

  it("narrows category pages to the selected gender", () => {
    expect(search({ category: "pants", gender: "women" })).toEqual([
      products[3],
      products[21],
    ]);
    expect(search({ category: "pants", gender: "men" })).toEqual([
      products[8],
      products[15],
    ]);
  });
});

describe("Persian search", () => {
  it("recognizes Arabic letters, vowel marks, half spaces and digits", () => {
    expect(normalize("  كِيف‌  چرمى ١۲  ")).toBe(normalize("کیف چرمی 12"));
    expect(search({ q: "كُت لِينن زنانه" })).toEqual([products[0]]);
    expect(search({ q: "تی شرت" })).toEqual(search({ q: "تی‌شرت" }));
    expect(search({ q: "تیشرت" })).toContain(products[10]);
  });

  it("matches slugs, mixed digit IDs and color terms", () => {
    for (const item of products) {
      expect(search({ q: item.slug.toUpperCase() })).toEqual([item]);
      expect(search({ q: item.id })).toEqual([item]);
    }
    expect(search({ q: "hb-۱۰۰١" })).toEqual([products[0]]);
    expect(search({ q: "شیری کت لینن" })).toContain(products[0]);
    expect(search({ q: "نامعتبر" })).toEqual([]);
  });
});

describe("variant availability", () => {
  it("disallows unlisted combinations and checks size for each color", () => {
    const blazer = products[0];
    expect(available(blazer, "شیری", "M")).toBe(true);
    expect(available(blazer, "شیری", "XL")).toBe(false);
    expect(available(blazer, "زیتونی", "XL")).toBe(true);
    expect(available(blazer, "قرمز", "M")).toBe(false);
    expect(available(blazer, "شیری", "XS")).toBe(false);
  });

  it("filters stock against the chosen pair instead of matching two variants", () => {
    const options = { stock: "1", size: "XL", q: "linen-blazer" };
    expect(search(options)).toEqual([products[0]]);
    expect(search({ ...options, color: "شیری" })).toEqual([]);
    expect(search({ ...options, color: "زیتونی" })).toEqual([products[0]]);
    expect(search({ color: "قرمز" })).toEqual([]);
    expect(search({ size: "unlisted" })).toEqual([]);
  });

  it("shows the sold-out scarf unless stock is required", () => {
    const inStock = search({ stock: "1" });
    expect(inStock).toHaveLength(23);
    expect(inStock).not.toContain(products[23]);
    expect(search({ stock: "0" })).toContain(products[23]);
  });
});

describe("price and order", () => {
  it("uses discounted toman amounts and inclusive localized bounds", () => {
    expect(
      search({ min: "۲٬۴۹۰٬۰۰۰", max: "2,490,000", q: "linen-blazer" }),
    ).toEqual([products[0]]);
    expect(search({ max: "۲۴۸۹۹۹۹", q: "linen-blazer" })).toEqual([]);
    expect(search({ min: "3000000", max: "1000000" })).toEqual([]);
    expect(search({ min: "bad", max: "" })).toHaveLength(24);
  });

  it("sorts without mutating or expanding a custom source", () => {
    const items = products.slice(0, 6);
    const ordered = (sort: string) =>
      filterProducts(new URLSearchParams({ sort }), items);
    expect(ordered("low").map((p) => p.price)).toEqual(
      items.map((p) => p.price).sort((a, b) => a - b),
    );
    expect(ordered("high")).toEqual(ordered("low").reverse());
    expect(ordered("popular").map((p) => p.rank)).toEqual(
      items.map((p) => p.rank).sort((a, b) => b - a),
    );
    expect(ordered("new")).toEqual(products.slice(0, 6));
    expect(items).toEqual(products.slice(0, 6));
  });
});
