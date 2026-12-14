import { expect, it } from "vitest";
import {
  accountDestination,
  orderNumber,
  sessionSchema,
} from "../src/app/account/model";

it("returns only to local account pages after sign-in", () => {
  const tracking = "/account/tracking?id=HB-1234567890123";
  expect(accountDestination(tracking)).toBe(tracking);
  for (const path of [
    "//external.test",
    "/account/login",
    "/account/../",
    "javascript:void(0)",
    null,
  ])
    expect(accountDestination(path)).toBe("/account");
});
it("handles localized numbers in order lookups and demo profiles", () => {
  expect(orderNumber("hb-۱۲۳٤٥٦۷۸۹۰")).toBe("HB-1234567890");
  expect(orderNumber("۱۲۳٤٥٦۷۸۹۰")).toBe("HB-1234567890");
  const demo = { phone: "۰۹٠٠۰۰۰۰۰۰۰", name: "", size: "", addresses: [] };
  expect(sessionSchema.parse(demo).phone).toBe("09000000000");
  expect(sessionSchema.safeParse({ ...demo, addresses: [null] }).success).toBe(
    false,
  );
});
