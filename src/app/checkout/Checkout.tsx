"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dialog } from "@/components/controls";
import {useSession} from "@/components/SessionProvider";
import { type Address } from "../account/model";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  customerAutocomplete, schema, validCoupon,
  shippingMethods,
  paymentLabels,
  type Customer,
} from "@/lib/checkout";
import { demoOrders } from "@/lib/orders";
import { type Line, keyOf, totals } from "@/lib/bag";
import { fa, toman } from "@/lib/format";
import { getProduct } from "@/lib/catalog";
import { Summary } from "@/components/Cart";
import { useStore } from "@/components/Store";
import { Field, Button, Check, Empty, Skeleton, Notice } from "@/components/ui";
const fields = {
  name: "نام و نام خانوادگی",
  phone: "شماره موبایل",
  province: "استان",
  city: "شهر",
  address: "نشانی کامل",
  postal: "کد پستی",
} as const;
function Review({ lines }: { lines: Line[] }) {
  return (
    <ul aria-label="کالاهای سفارش">
      {lines.map((line) => {
        const product = getProduct(line.slug)!;
        return (
          <li className="review-item" key={keyOf(line)}>
            <Image src={product.image} width={80} height={100} quality={90} alt="" />
            <div className="spread">
              <div>
                <Link prefetch={false} href={"/product/" + line.slug}>
                  {product.name}
                </Link>
                <p className="muted text-sm">
                  {line.color}، سایز <bdi>{line.size}</bdi>، {fa(line.qty)} عدد
                </p>
              </div>
              <span>{toman(product.price * line.qty)}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
export default function Checkout() {
  const { ready, lines, setLines, open } = useStore(),
    router = useRouter();
  const { account }=useSession();
  const [picker, showPicker] = useState(false);

  const signature = JSON.stringify(
    lines.map((line) => [keyOf(line), line.qty]),
  );
  const [review, setReview] = useState<(Customer & { bag: string }) | null>(
      null,
    ),
    [processing, busy] = useState(false),
    [failed, fail] = useState(false);
  const [code, change] = useState(""),
    [coupon, apply] = useState<boolean | null>(null);
  const top = useRef<HTMLOListElement>(null),
    errorRef = useRef<HTMLDivElement>(null);
  const {
    register,
    setValue,
    handleSubmit,
    watch,
    formState: { errors, submitCount },
  } = useForm<Customer>({
    resolver: zodResolver(schema),
    shouldFocusError: false,
    defaultValues: { payment: "online", delivery: "standard" },
  });
  const delivery = shippingMethods[watch("delivery")];
  useEffect(() => {
    if (submitCount && errorRef.current) errorRef.current.focus();
  }, [submitCount]);
  const changed = review && review.bag !== signature;
  function choose(address: Address) {
    if (!account) return;
    const values = { name: account.name, phone: account.phone, ...address };
    for (const key of Object.keys(values) as (keyof typeof values)[]) {
      if (values[key])
        setValue(key, values[key], { shouldValidate: true, shouldDirty: true });
    }
    showPicker(false);
  }
  function move(data: Customer | null) {
    setReview(data ? { ...data, bag: signature } : null);
    fail(false);
    top.current?.focus();
  }
  function pay() {
    if (processing || !review || changed || !lines.length) return;
    busy(true);
    try {
      const order = demoOrders.place(
        lines,
        review.delivery,
        !!coupon,
        review.payment,
      );
      setLines([]);
      router.replace("/confirmation/" + order.id);
    } catch {
      fail(true);
      busy(false);
    }
  }
  if (!ready || processing)
    return (
      <div className="my-10">
        {processing ? <Notice>در حال ثبت سفارش آزمایشی…</Notice> : <Skeleton />}
      </div>
    );
  if (!lines.length)
    return <Empty title="برای ثبت سفارش، ابتدا کالایی انتخاب کنید." />;
  return (
    <>
      <ol ref={top} tabIndex={-1} className="steps">
        {[
          ["اطلاعات", " و ارسال"],
          ["بازبینی", " و پرداخت"],
          ["تأیید", ""],
        ].map(([step, detail], i) => (
          <li
            key={step}
            aria-current={i === (review ? 1 : 0) ? "step" : undefined}
          >
            {fa(i + 1)}. {step}
            <span>{detail}</span>
          </li>
        ))}
      </ol>
      <div className="order-layout">
        <div className="stack">
          <Notice>
            خرید آزمایشی است. از اطلاعات ساختگی استفاده کنید. پرداخت و ارسال
            واقعی انجام نمی‌شود.
          </Notice>
          {!review ? (
            <form
              noValidate
              className="stack checkout-form"
              onSubmit={handleSubmit((data) => move(data))}
            >
              <div className="spread">
                <h2>اطلاعات گیرنده</h2>
                {account && account.addresses.length > 0 && (
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => showPicker(true)}
                    aria-haspopup="dialog"
                  >
                    انتخاب از حساب
                  </button>
                )}
              </div>
              {Object.keys(errors).length > 0 && (
                <div
                  tabIndex={-1}
                  ref={errorRef}
                  className="notice error"
                  role="alert"
                >
                  لطفاً این موارد را بررسی کنید
                  <ul>
                    {Object.entries(errors).map(([key, error]) => (
                      <li key={key}>
                        <a className="underline" href={"#" + key}>
                          {error.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="form-fields">
                {(Object.keys(fields) as (keyof typeof fields)[]).map((key) => {
                  const numeric = key === "phone" || key === "postal";
                  return (
                    <Field
                      key={key}
                      {...register(key)}
                      autoComplete={customerAutocomplete[key]}
                      required
                      label={fields[key]}
                      error={errors[key]?.message}
                      dir={numeric ? "ltr" : "rtl"}
                      type={key === "phone" ? "tel" : "text"}
                      inputMode={numeric ? "numeric" : "text"}
                    />
                  );
                })}
              </div>
              <fieldset>
                <legend>روش ارسال</legend>
                {(Object.keys(shippingMethods) as Customer["delivery"][]).map(
                  (k) => (
                    <Check
                      type="radio"
                      key={k}
                      {...register("delivery")}
                      value={k}
                      label={
                        shippingMethods[k].title +
                        " · " +
                        toman(shippingMethods[k].price)
                      }
                    />
                  ),
                )}
              </fieldset>
              <fieldset>
                <legend>روش پرداخت</legend>
                <Check
                  type="radio"
                  {...register("payment")}
                  value="online"
                  label={paymentLabels.online}
                />
                <Check
                  type="radio"
                  {...register("payment")}
                  value="arrival"
                  label={paymentLabels.arrival}
                />
              </fieldset>
              <Button type="submit">بازبینی سفارش</Button>
            </form>
          ) : (
            <section className="stack">
              <div className="spread">
                <h2>بازبینی سفارش</h2>
                <button className="text-link" onClick={() => move(null)}>
                  ویرایش اطلاعات
                </button>
              </div>
              <p>
                {review.name} · <bdi dir="ltr">{review.phone}</bdi>
                <br />
                {review.province}، {review.city}، {review.address}
                <br />
                کد پستی {review.postal}
              </p>
              <p>
                {delivery.title} · {paymentLabels[review.payment]}
              </p>
              <Review lines={lines} />
              <button
                type="button"
                className="text-link self-start"
                onClick={() => open("bag")}
              >
                ویرایش سبد خرید
              </button>
            </section>
          )}
        </div>
        <Summary amounts={totals(lines, delivery.price, !!coupon)}>
          {!review && (
            <button
              className="text-link self-start"
              type="button"
              onClick={() => open("bag")}
            >
              مشاهده و ویرایش سبد خرید
            </button>
          )}
          <form
            className="coupon"
            onSubmit={(e) => {
              e.preventDefault();
              if (coupon) {
                change("");
                apply(null);
                return;
              }
              apply(validCoupon(code));
            }}
          >
            <Field
              name="coupon"
              label="کد تخفیف آزمایشی"
              dir="ltr"
              placeholder="حبیبی۱۰"
              value={code}
              readOnly={!!coupon}
              maxLength={24}
              onChange={(e) => {
                change(e.target.value);
                apply(null);
              }}
            />
            <Button variant="outline-btn" type="submit">
              {coupon ? "حذف کد" : "اعمال کد"}
            </Button>
            {coupon !== null && (
              <Notice tone={coupon ? "success" : "error"}>
                {coupon
                  ? "۱۰٪ تخفیف اعمال شد."
                  : "کد معتبر نیست. حبیبی۱۰ را امتحان کنید."}
              </Notice>
            )}
          </form>
          {changed ? (
            <>
              <Notice tone="warning">
                سبد خرید تغییر کرده است. لطفاً کالاها و مبلغ نهایی را دوباره
                بررسی کنید.
              </Notice>
              <Button onClick={() => move(review)}>بازبینی دوباره</Button>
            </>
          ) : (
            review && (
              <Button onClick={pay}>
                {review.payment === "online"
                  ? "پرداخت آزمایشی و ثبت سفارش"
                  : "ثبت سفارش آزمایشی"}
              </Button>
            )
          )}
          {failed && (
            <Notice tone="error">
              ذخیره سفارش در مرورگر ممکن نشد. دسترسی به حافظه محلی را بررسی
              کنید.
            </Notice>
          )}
        </Summary>
      </div>
      {picker && account && (
        <Dialog title="انتخاب نشانی" onClose={() => showPicker(false)}>
          <div className="stack">
            <p>
              {account.name || "حساب نمایشی"} ·{" "}
              <bdi dir="ltr">{account.phone}</bdi>
            </p>
            <p className="muted text-sm">
              با انتخاب نشانی، مشخصات گیرنده از حساب نمایشی شما وارد می‌شود.
              می‌توانید آن‌ها را ویرایش کنید.
            </p>
            <div>
              {account.addresses.map((a, i) => (
                <button
                  type="button"
                  className="address-choice"
                  key={i}
                  onClick={() => choose(a)}
                >
                  <span className="spread">
                    <span>
                      {a.province}، {a.city}
                    </span>
                    <span className="text-link">انتخاب</span>
                  </span>
                  <span>{a.address}</span>
                  <span className="muted text-sm">
                    کد پستی <bdi>{a.postal}</bdi>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
