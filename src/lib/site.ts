import { categories } from "./catalog";
export const shopLinks = [
  ["تازه‌ها", "/collections/new"],
  [categories.women, "/category/women"],
  [categories.men, "/category/men"],
  [categories.accessories, "/category/accessories"],
  ["مجموعه‌ها", "/collections"],
  ["لوک‌بوک", "/lookbook"],
];
export const helpLinks = [
  ["راهنمای اندازه", "/size-guide"],
  ["روش‌های ارسال", "/shipping"],
  ["تعویض و بازگشت", "/returns"],
  ["پرسش‌های متداول", "/faq"],
  ["پیگیری سفارش", "/track"],
];
export const brandLinks = [
  ["درباره حبیبی", "/about"],
  ["تماس با ما", "/contact"],
  ["حریم خصوصی", "/privacy"],
  ["شرایط استفاده", "/terms"],
];
export const contact: {
  phone?: string;
  email?: string;
  instagram?: string;
  telegram?: string;
} = {};
