import { z } from "zod";
import { schema } from "../../lib/checkout";
import { digits } from "../../lib/format";

export const demoCode = "123456";
export const loginPhone = schema.shape.phone.transform(digits);
export const sizes = ["", "S", "M", "L", "XL"] as const;
export const profileSchema = schema
  .pick({ name: true })
  .extend({ size: z.enum(sizes) });
export const addressSchema = schema.pick({
  province: true,
  city: true,
  address: true,
  postal: true,
});
export type Address = z.infer<typeof addressSchema>;
export const sessionSchema = z.object({
  phone: loginPhone,
  name: z.union([schema.shape.name, z.literal("")]),
  size: z.enum(sizes),
  addresses: z.array(addressSchema),
});
export type Account = z.infer<typeof sessionSchema>;

const sessionKey = "habibi.account.v1";

const sessionChanged="habibi:session"
export function sessionSnapshot(){
try{return sessionStorage.getItem(sessionKey)}catch{return null}
}
export function subscribeSession(onChange:()=>void){
 window.addEventListener(sessionChanged,onChange)
 window.addEventListener('storage',onChange)
 return ()=>{window.removeEventListener(sessionChanged,onChange);window.removeEventListener("storage",onChange)}
}
export function readSession(raw:string|null=sessionSnapshot()): Account | null {
  try {
    const result = sessionSchema.safeParse(
      JSON.parse(raw ?? "null"),
    );
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function writeSession(next: Account | null) {
  if (next)
    sessionStorage.setItem(
      sessionKey,
      JSON.stringify(sessionSchema.parse(next)),
    );
  else sessionStorage.removeItem(sessionKey);
 window.dispatchEvent(new Event(sessionChanged));
}

export function orderNumber(raw: string) {
  const id = digits(raw).trim().toUpperCase();
  return /^\d+$/.test(id) ? "HB-" + id : id;
}

// Only accept internal account destinations, including the optional tracking number.
export function accountDestination(next: string | null) {
  if (
    next &&
    /^\/account\/(?:profile|addresses|orders(?:\/[\w%-]+)?|tracking(?:\?id=[\w%-]*)?)$/.test(
      next,
    )
  )
    return next;
  return "/account";
}
