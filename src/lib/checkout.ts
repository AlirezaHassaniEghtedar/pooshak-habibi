import { z } from "zod";
import { digits } from "./format";
export const customerAutocomplete = {
 name:"name",phone:"tel",province:"address-level1",city:"address-level2",address:"street-address",postal:"postal-code"
} as const;
export const shippingMethods = {
  standard: { title: "ارسال عادی", price: 65000 },
  express: { title: "ارسال سریع", price: 110000 },
};
export const paymentLabels = {
  online: "پرداخت آنلاین آزمایشی",
  arrival: "پرداخت هنگام تحویل آزمایشی",
} as const;
const text = (msg: string) =>
  z
    .string()
    .trim()
    .min(2, msg)
    .max(60, "حداکثر ۶۰ نویسه وارد کنید.")
    .regex(/^[\p{L}\s‌-]+$/u, msg);
export const schema = z.object({
  name: text("نام و نام خانوادگی را با حروف بنویسید.").refine(
    (s) => s.split(/\s+/).filter(Boolean).length >= 2,
    "نام خانوادگی را هم وارد کنید.",
  ),
  phone: z
    .string()
    .trim()
    .refine(
      (s) => /^09[0-9]{9}$/.test(digits(s)),
      "شماره موبایل باید ۱۱ رقم باشد و با ۰۹ شروع شود.",
    ),
  province: text("نام استان را وارد کنید."),
  city: text("نام شهر را وارد کنید."),
  address: z
    .string()
    .trim()
    .min(10, "نشانی را با نام خیابان، کوچه و پلاک کامل کنید.")
    .max(250, "نشانی را کوتاه‌تر بنویسید."),
  postal: z
    .string()
    .trim()
    .refine((s) => /^\d{10}$/.test(digits(s)), "کد پستی باید ۱۰ رقم باشد."),
  delivery: z.enum(["standard", "express"]),
  payment: z.enum(["online", "arrival"]),
});
export type Customer = z.infer<typeof schema>;
export function validCoupon(code:string){
 const value=digits(code.trim()).replace(/[يى]/g,"ی").replace(/‌/g,"").toUpperCase()
 return value==="حبیبی10"||value==="HABIBI10"
}
