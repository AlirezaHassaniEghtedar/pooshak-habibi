import { filterProducts, getProduct, normalize } from "./catalog";
import { shippingMethods } from "./checkout";
import { toman } from "./format";
import type { Order } from "./orders";

const labels = {
  track: "پیگیری سفارش",
  size: "راهنمای انتخاب سایز",
  shipping: "هزینه و زمان ارسال",
  returns: "تعویض و بازگشت",
  coupon: "کد تخفیف",
  human: "صحبت با پشتیبان",
  product: "جست‌وجوی محصول",
  greeting: "سلام",
  thanks: "سپاس",
  bye: "خداحافظ",
  unknown: "پرسش دیگر",
};
export const suggestions = [
  labels.track,
  labels.size,
  labels.shipping,
  labels.returns,
  labels.coupon,
  labels.human,
];
export const chatKey = "habibi.chat.v1";
export const messageLimit = 300;
export type Intent = keyof typeof labels;
type Answer = { text: string; link?: [string, string]; chips: string[] };
const fallback: Answer = {
  text: "در این نسخهٔ نمایشی، ارتباط با پشتیبان انسانی فعال نیست. می‌توانید راه‌های تماس را ببینید یا یکی از موضوع‌ها را انتخاب کنید.",
  link: ["/contact", "تماس با ما"],
  chips: [labels.track, labels.size, labels.shipping],
};
const responses: Record<Intent, Answer> = {
  greeting: {
    text: "سلام، خوش آمدید! دربارهٔ چه چیزی راهنمایی می‌خواهید؟",
    chips: suggestions,
  },
  thanks: {
    text: "خواهش می‌کنم! اگر پرسش دیگری دارید، اینجا هستم.",
    chips: [labels.product, labels.track],
  },
  bye: {
    text: "به امید دیدار دوباره. روز خوبی داشته باشید!",
    chips: [labels.greeting, labels.product],
  },
  size: {
    text: "دور سینه، کمر و باسن را با متر اندازه بگیرید و با جدول همان لباس مقایسه کنید.",
    link: ["/size-guide", "مشاهدهٔ راهنمای سایز"],
    chips: [labels.returns, labels.product],
  },
  shipping: {
    text:
      Object.values(shippingMethods)
        .map((m) => m.title + " " + toman(m.price))
        .join(" و ") +
      " است. ارسال آزمایشی است و زمان تحویل واقعی هنوز مشخص نیست.",
    link: ["/shipping", "روش‌های ارسال"],
    chips: [labels.track, labels.returns],
  },
  returns: {
    text: "شرایط نهایی تعویض و بازگشت هنوز اعلام نشده است. پیش از خرید، راهنمای بازگشت را بررسی کنید.",
    link: ["/returns", "شرایط بازگشت"],
    chips: [labels.size, labels.human],
  },
  coupon: {
    text: "کد آزمایشی «حبیبی۱۰» را در مرحلهٔ مرور سفارش وارد کنید تا ۱۰٪ از مبلغ کالاها کم شود.",
    chips: [labels.shipping, labels.product],
  },
  track: {
    text: "شمارهٔ سفارش را با پیشوند HB- از روی رسید وارد کنید. فقط سفارش‌های همین مرورگر قابل پیگیری‌اند.",
    link: ["/track", "پیگیری سفارش"],
    chips: [labels.shipping, labels.human],
  },
  product: {
    text: "نام، رنگ یا جنس لباس را بنویسید، مثلاً «کت لینن».",
    link: ["/shop", "همهٔ محصولات"],
    chips: ["کت لینن", "شلوار", "کیف"],
  },
  human: fallback,
  unknown: fallback,
};

// Only predefined intents, verified catalog identifiers and times may leave memory.
export type HistoryItem = { intent: Intent; slugs: string[]; time: number };
export function replay({ intent, slugs, time }: HistoryItem) {
  const items = slugs.map(getProduct).filter((item) => item !== undefined);
  const answer = responses[intent];
  return {
    intent,
    slugs,
    time,
    items,
    question: labels[intent],
    ...answer,
    text: items.length
      ? "این مدل‌ها را ببینید. برای بررسی موجودی، رنگ و سایز را در صفحهٔ محصول انتخاب کنید."
      : answer.text,
  };
}
export function answerSupport(
  message: string,
  orders: Pick<Order, "id">[] = [],
  time = Date.now(),
) {
  const query = normalize(message)
    .replace(/[؟!،?.]/g, " ")
    .trim();
  function reply(intent: Intent, slugs: string[] = []) {
    return { ...replay({ intent, time, slugs }), question: message };
  }
  const id = query.match(/\bhb\s*(\d{10,16})\b/i)?.[1];
  if (id) {
    const order = orders.find((o) => o.id === "HB-" + id);
    const result = reply("track");
    if (order) {
      result.text =
        "سفارش آزمایشی ثبت شد. وضعیت و جزئیات را در صفحهٔ پیگیری ببینید.";
      result.link = ["/track?id=" + order.id, "مشاهدهٔ وضعیت سفارش"];
    } else
      result.text =
        "این سفارش در مرورگر پیدا نشد. شمارهٔ روی رسید را بررسی کنید.";
    return result;
  }
  if (/پیگیر|رهگیر|کد مرسوله|وضعیت سفارش/.test(query)) return reply("track");
  if (/پشتیبان|اپراتور|انسان|تماس|کارشناس/.test(query)) return reply("human");
  if (/مرجوع|تعویض|بازگشت|بازگردان|پس دادن|برگردا/.test(query)) return reply("returns");
  if (/سایز|اندازه|راهنمای قد/.test(query)) return reply("size");
  if (/ارسال|پست|تحویل|حمل/.test(query)) return reply("shipping");
  if (/تخفیف|کوپن|کپن/.test(query)) return reply("coupon");
  // A generic order reference is weaker than an explicit shipping or returns question.
  if (/سفارش/.test(query)) return reply("track");
  if (/خداحافظ|خدا حافظ|بدرود/.test(query)) return reply("bye");
  if (/ممنون|تشکر|سپاس|مرسی/.test(query)) return reply("thanks");
  const terms = query
    .split(/\s+/)
    .filter(
      (word) =>
        ![
          "سلام",
          "درود",
          "جستجوی",
          "جست",
          "وجوی",
          "محصول",
          "موجودی",
          "موجود",
          "دارید",
          "دارین",
          "هست",
          "است",
          "قیمت",
          "می",
          "خواهم",
          "خوام",
          "چنده",
          "لطفا",
          "رنگ",
          "برای",
          "دنبال",
          "هستم",
        ].includes(word),
    );
  const items = terms.length
    ? filterProducts(new URLSearchParams({ q: terms.join(" ") })).slice(0, 3)
    : [];
  if (items.length || /موجود|محصول|دارید|دارین|قیمت/.test(query))
    return reply(
      "product",
      items.map((p) => p.slug),
    );
  if (/سلام|درود/.test(query)) return reply("greeting");
  return reply("unknown");
}
export function historySnapshot(messages: HistoryItem[]) {
  return JSON.stringify(
    messages
      .slice(-20)
      .map(({ intent, slugs, time }) => ({ intent, slugs, time })),
  );
}
export function restoreChat(raw: string | null) {
  try {
    const list: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(list)) return [];
    return list
      .slice(-20)
      .filter(
        (row): row is HistoryItem =>
          row &&
          Object.hasOwn(labels, row.intent) &&
          typeof row.intent === "string" &&
          Number.isSafeInteger(row.time) &&
          row.time > 0 &&
          row.time < 8640000000000000 &&
          Array.isArray(row.slugs) &&
          row.slugs.length <= 3 &&
          row.slugs.every(
            (slug: unknown) => typeof slug === "string" && !!getProduct(slug),
          ),
      )
      .map(replay);
  } catch {
    return [];
  }
}
