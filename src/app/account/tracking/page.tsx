"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Field, Notice } from "@/components/ui";
import { useAccount } from "../AccountShell";
import { orderNumber } from "../model";
import { OrderInfo } from "../OrderList";

export default function Tracking() {
  const router = useRouter();
  const id = orderNumber(useSearchParams().get("id") ?? "");
  const { orders } = useAccount();
  const order = orders.find((o) => o.id === id);
  const [error, setError] = useState("");
  return (
    <>
      <form
        className="stack account-form"
        autoComplete="off"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const value = orderNumber(
            String(new FormData(event.currentTarget).get("id")),
          );
          if (!/^HB-\d{10,16}$/.test(value)) {
            setError("شماره سفارش را از فهرست سفارش‌ها وارد کنید.");
            return;
          }
          setError("");
          router.replace("/account/tracking?id=" + value);
        }}
      >
        <Field
          key={id}
          name="id"
          label="شماره سفارش"
          dir="ltr"
          placeholder="HB-0000000000000"
          defaultValue={id}
          required
          error={error}
          onChange={() => setError("")}
        />
        <div className="row">
          <Button type="submit">پیگیری سفارش</Button>
          <Link className="text-link" href="/account/orders">
            فهرست سفارش‌ها
          </Link>
        </div>
      </form>
      {!error &&
        (order ? (
          <section className="stack" aria-live="polite">
            <OrderInfo order={order} />
            <ol className="account-progress">
              <li aria-current="step">سفارش ثبت شد</li>
              <li>آماده‌سازی</li>
              <li>ارسال</li>
              <li>تحویل</li>
            </ol>
            <p>این مراحل نمایشی‌اند. سفارش آزمایشی ارسال نمی‌شود.</p>
            <Link className="text-link" href={"/account/orders/" + order.id}>
              جزئیات سفارش
            </Link>
          </section>
        ) : id ? (
          <Notice tone="error">
            این شماره در سفارش‌های این مرورگر پیدا نشد.
          </Notice>
        ) : !orders.length ? (
          <p>در این مرورگر سفارشی برای پیگیری وجود ندارد.</p>
        ) : null)}
    </>
  );
}
