import { getProduct, available } from "./catalog";
export type Line = { slug: string; color: string; size: string; qty: number };
export const keyOf = (l: Line) => [l.slug, l.color, l.size].join("|");
export const validLine = (line: Line) => {
  const p = line && getProduct(line.slug);
  return !!(
    p &&
    available(p, line.color, line.size) &&
    Number.isInteger(line.qty) &&
    line.qty > 0 &&
    line.qty <= 99
  );
};
export function quantity(lines: Line[], line: Line, qty: number) {
  const rest = lines.filter((l) => keyOf(l) !== keyOf(line));
  if (qty === 0) return rest;
  const next = { ...line, qty };
  if (!validLine(next)) return lines;
  return rest.length === lines.length
    ? [...rest, next]
    : lines.map((l) => (keyOf(l) === keyOf(line) ? next : l));
}
export function addLine(lines: Line[], line: Line) {
  const current = lines.find((l) => keyOf(l) === keyOf(line));
  return validLine(line)
    ? quantity(lines, line, line.qty + (current?.qty ?? 0))
    : lines;
}
export function totals(lines: Line[], shipping = 0, discount = false) {
  const subtotal = lines.reduce(
    (sum, l) => sum + (getProduct(l.slug)?.price ?? 0) * l.qty,
    0,
  );
  return calculateAmounts(subtotal, shipping, discount);
}

export function calculateAmounts(
  subtotal: number,
  shipping: number,
  discount: boolean,
) {
  const savings = discount ? Math.round(subtotal / 10) : 0;
  return { subtotal, savings, shipping, total: subtotal - savings + shipping };
}
