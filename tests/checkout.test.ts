import { it, expect } from "vitest";
import { schema, validCoupon } from "../src/lib/checkout";
const sample = {
  name: "مشتری نمونه",
  province: "تهران",
  city: "تهران",
  address: "خیابان نمونه، پلاک ۱",
  phone: "۰۹۱۲۳۴۵۶۷۸۹",
  postal: "١٢٣٤٥٦٧٨٩٠",
  delivery: "standard",
  payment: "online",
};
it("accepts Persian or Arabic digits", () =>
  expect(schema.safeParse(sample).success).toBe(true));
it("rejects invalid customer and fulfillment fields", () => {
  for (const key of Object.keys(sample))
    expect(schema.safeParse({ ...sample, [key]: "1" }).success, key).toBe(
      false,
    );
});
it('keeps existing coupons and normalizes Persian and Arabic input',()=>{
for(const value of ['حبیبی۱۰',' حبيبي١٠ ','habibi10','HABIBI10'])expect(validCoupon(value)).toBe(true);
expect(validCoupon('حبیبی۱۱')).toBe(false)
})
