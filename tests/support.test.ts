import { expect, it } from "vitest";
import {
  answerSupport,
  historySnapshot,
  restoreChat,
  suggestions,
} from "../src/lib/support";
import { shippingMethods, validCoupon } from "../src/lib/checkout";
import { toman } from "../src/lib/format";

it("answers the six starter chips with local links, shipping rules and demo discount", () => {
  const results = suggestions.map((s) => answerSupport(s));
  expect(results.map((m) => m.intent)).toEqual([
    "track",
    "size",
    "shipping",
    "returns",
    "coupon",
    "human",
  ]);
  expect(results.map((m) => m.link?.[0])).toEqual([
    "/track",
    "/size-guide",
    "/shipping",
    "/returns",
    undefined,
    "/contact",
  ]);
  expect(results.every((m) => m.chips.length)).toBe(true);
  for (const method of Object.values(shippingMethods))
    expect(results[2].text).toContain(toman(method.price));
  expect(validCoupon(results[4].text.split("«")[1].split("»")[0])).toBe(true);
  expect(results[3].text).toContain("هنوز");
});
it("keeps the requested topic when a question also mentions an order", () => {
  expect(answerSupport("هزینه ارسال سفارش چقدر است؟").intent).toBe("shipping");
  expect(answerSupport("بازگرداندن سفارش").intent).toBe("returns");
  expect(answerSupport("کد تخفیف برای سفارش").intent).toBe("coupon");
  expect(answerSupport("صحبت با پشتیبان درباره سفارش").intent).toBe("human");
  expect(answerSupport("پیگیری ارسال سفارش").intent).toBe("track");
  expect(answerSupport("سفارشم کجاست؟").intent).toBe("track");
});
it("normalizes digits and matches only a known local order", () => {
  const orders = [{ id: "HB-1234567890123" }];
  const result = answerSupport("پيگيري hb-۱۲۳۴۵۶۷۸۹۰۱۲۳", orders);
  expect(result.link?.[0]).toBe("/track?id=" + orders[0].id);
  expect(result.text).toContain("ثبت شد");
  expect(answerSupport("HB-1234567890123").text).toContain("پیدا نشد");
  expect(answerSupport("پیگیری سفارش").link?.[0]).toBe("/track");
});
it("matches local products and conversational intents, including Arabic spellings", () => {
  const result = answerSupport("سلام كت لينن داريد؟");
  expect(result.items.map((i) => i.slug)).toContain("linen-blazer");
  expect(answerSupport("شلوار").items.length).toBeLessThanOrEqual(3);
  expect(answerSupport("چه سایزی بخرم؟").intent).toBe("size");
  expect(answerSupport("درود").intent).toBe("greeting");
  expect(answerSupport("مرسی").intent).toBe("thanks");
  expect(answerSupport("خداحافظ").intent).toBe("bye");
  expect(answerSupport("ناشناخته").link?.[0]).toBe("/contact");
});
it("persists only intent, catalog slugs and time, rejecting corrupt input", () => {
  const answer = answerSupport(
    "نام خصوصی HB-1234567890123",
    [{ id: "HB-1234567890123" }],
    100,
  );
  const raw = historySnapshot([answer]);
  expect(JSON.parse(raw)).toEqual([{ intent: "track", slugs: [], time: 100 }]);
  expect(restoreChat(raw)[0].link?.[0]).toBe("/track");
  expect(restoreChat("bad json")).toEqual([]);
  expect(
    restoreChat('[{"intent":"constructor","slugs":[],"time":40}]'),
  ).toEqual([]);
  expect(restoreChat(historySnapshot(Array(30).fill(answer)))).toHaveLength(20);
});
