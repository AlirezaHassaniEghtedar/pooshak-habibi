"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { useStore } from "./Store";
import { Price, IconButton, Empty, Button, Skeleton } from "./ui";
import { quantity, totals, keyOf } from "@/lib/bag";
import { getProduct } from "@/lib/catalog";
import { fa, toman } from "@/lib/format";
export function Summary({
  amounts,
  children,
}: {
  amounts: ReturnType<typeof totals>;
  children?: React.ReactNode;
}) {
  const { subtotal, savings, total, shipping } = amounts;
  return (
    <section className="summary stack">
      <h2>خلاصه سفارش</h2>
      <div className="spread">
        <span>جمع کالاها</span>
        <span>{toman(subtotal)}</span>
      </div>
      <div className="spread">
        <span>هزینه ارسال</span>
        <span>{shipping ? toman(shipping) : "در مرحله بعد"}</span>
      </div>
      {savings > 0 && (
        <div className="spread">
          <span>تخفیف</span>
          <span>{toman(savings)}</span>
        </div>
      )}
      <strong className="spread" aria-live="polite">
        <span>مبلغ نهایی</span>
        <span>{toman(total)}</span>
      </strong>
      {children}
    </section>
  );
}
export function Cart({ mini = false }: { mini?: boolean }) {
  const { lines, setLines, open, ready } = useStore(),
    [confirm, set] = useState("");
  const path = usePathname();
  const close = () => open(null);
  const items = useRef<HTMLDivElement>(null);
  const shop = useRef<HTMLAnchorElement>(null);
  const restore = useRef<number | null>(null);
  function finish(index: number) {
    restore.current = index;
    set("");
  }
  useLayoutEffect(() => {
    if (restore.current === null) return;
    const buttons =
      items.current?.querySelectorAll<HTMLButtonElement>("[data-remove]");
    const target = buttons?.length
      ? buttons[Math.min(restore.current, buttons.length - 1)]
      : shop.current;
    target?.focus();
    restore.current = null;
  }, [confirm, lines]);
  if (!ready) return <Skeleton />;
  if (!lines.length)
    return (
      <Empty title="سبد خرید شما خالی است">
        <Link ref={shop} href="/shop" className="btn" onClick={close}>
          ادامه خرید
        </Link>
      </Empty>
    );
  return (
    <div className={mini ? "stack" : "order-layout"}>
      <div ref={items}>
        {lines.map((l, index) => {
          const item = getProduct(l.slug)!;
          const key = keyOf(l);
          const change = (n: number) => setLines(quantity(lines, l, n));
          return (
            <article
              key={key}
              className="cart-item"
              aria-label={[item.name, l.color, l.size].join("، ")}
            >
              <Link href={"/product/" + item.slug} onClick={close}>
                <Image
                  src={item.image}
                  loading={index === 0 ? "eager" : "lazy"}
                  alt={item.name}
                  width={148}
                  height={185}
                  quality={90}
                />
              </Link>
              <div className="stack">
                <Link href={"/product/" + item.slug} onClick={close}>
                  {item.name}
                </Link>
                <p className="text-sm muted">
                  {l.color}، سایز <bdi>{l.size}</bdi>
                </p>
                <Price price={item.price * l.qty} />
                {confirm === key ? (
                  <div
                    className="row"
                    role="group"
                    aria-label={item.name + " از سبد حذف شود؟"}
                  >
                    <Button
                      onClick={() => {
                        change(0);
                        finish(index);
                      }}
                    >
                      حذف
                    </Button>
                    <button
                      autoFocus
                      className="text-link"
                      onClick={() => finish(index)}
                    >
                      انصراف
                    </button>
                  </div>
                ) : (
                  <div className="spread">
                    <div className="quantity">
                      <IconButton
                        label="افزایش تعداد"
                        onClick={() => change(l.qty + 1)}
                        disabled={l.qty >= 99}
                      >
                        <Plus />
                      </IconButton>
                      <output>{fa(l.qty)}</output>
                      <IconButton
                        label="کاهش تعداد"
                        onClick={() => change(l.qty - 1)}
                        disabled={l.qty === 1}
                      >
                        <Minus />
                      </IconButton>
                    </div>
                    <IconButton
                      data-remove
                      label={"حذف " + item.name}
                      onClick={() => set(key)}
                    >
                      <Trash2 />
                    </IconButton>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <Summary amounts={totals(lines)}>
        {mini && path === "/checkout" ? (
          <Button onClick={close}>بازگشت به سفارش</Button>
        ) : (
          <Link className="btn" href="/checkout" onClick={close}>
            تکمیل سفارش
          </Link>
        )}
        {mini && (
          <Link href="/cart" className="btn outline-btn" onClick={close}>
            مشاهده سبد خرید
          </Link>
        )}
        <Link className="text-link text-center" onClick={close} href="/shop">
          ادامه خرید
        </Link>
      </Summary>
    </div>
  );
}
