const number = new Intl.NumberFormat("fa-IR");
export const fa = (n: number) => number.format(n);
export const toman = (n: number) => fa(n) + " تومان";
export const digits = (v: string) =>
  v.replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) & 15));
