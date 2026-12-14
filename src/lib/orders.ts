import { z } from "zod";
import { type Line, validLine, totals, calculateAmounts } from "./bag";
import { getProduct } from "./catalog";
import { type Customer, shippingMethods, schema } from "./checkout";

const key = "habibi.orders.v1";
const money = z.number().int().nonnegative();
const variant = z.object({
  slug: z
    .string()
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  color: z.string().min(1).max(50),
  size: z.string().min(1).max(24),
  qty: z.number().int().min(1).max(99),
});
const snapshot = variant.extend({
  name: z.string().min(1).max(160),
  unitPrice: money,
});
const header = z.object({
  id: z.string().regex(/^HB-[0-9]{10,16}$/),
  created: z.number().int().nonnegative().max(8640000000000000),
  shipping: money,
  discount: z.boolean(),
  total: money,
  method: z.string().min(1).max(100),
});
// Legacy receipts have only a final total. Never infer past prices from today's stock.
const receipt = z.union([
  header.extend({
    lines: z.array(snapshot).nonempty(),
    payment: schema.shape.payment,
  }),
  header.extend({ lines: z.array(variant).nonempty(), payment: z.undefined() }),
]);
export type Order = z.infer<typeof receipt>;

export function receiptAmounts(order: Order) {
  if (!order.payment) return null;
  const subtotal = order.lines.reduce(
    (sum, line) => sum + line.unitPrice * line.qty,
    0,
  );
  return calculateAmounts(subtotal, order.shipping, order.discount);
}
export function parseOrder(value: unknown): Order | null {
  const result = receipt.safeParse(value);
  if (!result.success) return null;
  const order = result.data;
  const amounts = receiptAmounts(order);
  return amounts &&
    (amounts.total !== order.total || !Number.isSafeInteger(amounts.subtotal))
    ? null
    : order;
}
export function readOrders(): Order[] {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(values)) return [];
    return values
      .map(parseOrder)
      .filter((order): order is Order => order !== null);
  } catch {
    return [];
  }
}
// The order boundary accepts only variants and non-personal choices.
export function createOrder(
  lines: Line[],
  delivery: Customer["delivery"],
  discount: boolean,
  payment: Customer["payment"],
) {
  if (!lines.length || !lines.every(validLine)) throw Error("Invalid items");
  const created = Date.now();
  const { title: method, price: shipping } = shippingMethods[delivery];
  const order = parseOrder({
    id: "HB-" + created,
    created,
    lines: lines.map(({ slug, color, size, qty }) => {
      const { name, price: unitPrice } = getProduct(slug)!;
      return { slug, color, size, qty, name, unitPrice };
    }),
    shipping,
    discount,
    method,
    payment,
    total: totals(lines, shipping, discount).total,
  });
  if (!order) throw Error("Invalid order");
  return order;
}

// Replace this port with a server-authorized order and payment session.
export const demoOrders = {
  place(...args: Parameters<typeof createOrder>) {
    const order = createOrder(...args);
    localStorage.setItem(
      key,
      JSON.stringify([order, ...readOrders()].slice(0, 30)),
    );
    return order;
  },
};
