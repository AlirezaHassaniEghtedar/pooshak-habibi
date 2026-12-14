import { products } from "./catalog";
export const collections = [
  {
    slug: "new",
    title: "تازه‌های حبیبی",
    copy: "از کت روشن تا پیراهن کتان، برش‌های آزاد برای روزهای بلند.",
    image: "/images/p1.webp",
    items: products.slice(0, 12),
  },
  {
    slug: "earth",
    title: "به رنگِ خاک و زیتون",
    copy: "لایه‌هایی در طیف زیتونی، شتری و قهوه‌ای برای روزهای خنک.",
    image: "/images/p12.webp",
    items: [12, 13, 23, 10, 17, 5, 19, 15].map((i) => products[i - 1]),
  },
  {
    slug: "mono",
    title: "روشن و تیره",
    copy: "خطوط ساده و تضاد مشکی و شیری در یک کمد کوچک.",
    image: "/images/p14.webp",
    items: [14, 6, 20, 9, 21, 22, 7, 1].map((i) => products[i - 1]),
  },
];
