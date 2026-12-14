import { describe, it, expect } from "vitest";
import { addLine, quantity, totals, validLine } from "../src/lib/bag";
import { digits, fa, toman } from "../src/lib/format";
const base = { slug: "linen-blazer", size: "M", color: "شیری", qty: 1 };
describe("bag", () => {
  it("rejects blank, unavailable and malformed choices", () => {
    for (const size of ["", "XL", "invalid"])
      expect(addLine([], { ...base, size })).toEqual([]);
    for (const qty of [-1, 0, 1.25, 100])
      expect(validLine({ ...base, qty })).toBe(false);
  });
  it("merges only the same option", () => {
    const lines = addLine(addLine([base], base), { ...base, color: "زیتونی" });
    expect(lines.map((x) => x.qty)).toEqual([2, 1]);
    expect(quantity(lines, base, 0)).toEqual([lines[1]]);
    expect(quantity(lines, base, 101)).toEqual(lines);
  });
  it("calculates in integer toman using current sale price", () => {
    expect(totals([{ ...base, qty: 2 }], 80000, true)).toEqual({
      subtotal: 4980000,
      savings: 498000,
      shipping: 80000,
      total: 4562000,
    });
    expect(totals([]).total).toBe(0);
  });
  it("supports Persian and Arabic digits", () => {
    expect(fa(1234567)).toBe("۱٬۲۳۴٬۵۶۷");
    expect(toman(200)).toBe("۲۰۰ تومان");
    expect(digits("۵٦7")).toBe("567");
  });
});
