import { expect, it } from "vitest";
import { createOrder, parseOrder, receiptAmounts } from "../src/lib/orders";

const line = { slug: "linen-blazer", color: "شیری", size: "M", qty: 2 };

it("records the catalog price, selected methods and no extraneous fields", () => {
  const extra = { ...line, address: "example", unitPrice: 10 };
  const order = createOrder([extra], "express", true, "arrival");
  expect(order.lines).toEqual([
    { ...line, unitPrice: 2490000, name: "کت لینن زنانه" },
  ]);
  expect(order.payment).toBe("arrival");
  expect(receiptAmounts(order)).toEqual({
    subtotal: 4980000,
    savings: 498000,
    shipping: 110000,
    total: 4592000,
  });
  expect(() =>
    createOrder([{ ...line, size: "XL" }], "standard", false, "online"),
  ).toThrow();
});

it("keeps historical prices even when the product is retired", () => {
  const order = createOrder([line], "standard", false, "online");
  const restored = parseOrder({
    ...order,
    lines: [{ ...line, slug: "retired", name: "کت قدیمی", unitPrice: 890000 }],
    total: 1845000,
  });
  expect(restored).not.toBeNull();
  expect(receiptAmounts(restored!)?.subtotal).toBe(1780000);
});
it("preserves v1 receipts with known totals and unknown historical prices", () => {
  const order = createOrder([line], "standard", false, "online");
  const restored = parseOrder({ ...order, payment: undefined, lines: [line] });
  expect(restored?.total).toBe(5045000);
  expect(receiptAmounts(restored!)).toBeNull();
});
it("ignores malformed receipts and inconsistent line totals", () => {
  const order = createOrder([line], "standard", false, "online");
  for (const entry of [
    null,
    {},
    { ...order, created: 1e16 },
    { ...order, total: 5 },
    { ...order, lines: [] },
    { ...order, lines: [{ ...order.lines[0], qty: -2 }] },
  ]) {
    expect(parseOrder(entry)).toBeNull();
  }
});
