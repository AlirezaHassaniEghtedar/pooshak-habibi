"use client";
import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { OrderTimeline } from "@/components/OrderTracking";
import { Summary } from "@/components/Cart";
import { Empty, Price } from "@/components/ui";
import { getProduct } from "@/lib/catalog";
import { keyOf } from "@/lib/bag";
import { paymentLabels } from "@/lib/checkout";
import { receiptAmounts } from "@/lib/orders";
import { fa, toman } from "@/lib/format";
import { useAccount } from "../../AccountShell";
import { orderNumber } from "../../model";
import { OrderInfo } from "../../OrderList";

export default function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = orderNumber(use(params).id);
  const order = useAccount().orders.find((o) => o.id === id);
  if (!order)
    return (
      <Empty title="این سفارش در مرورگر پیدا نشد">
        <Link href="/account/orders" className="btn">
          بازگشت به سفارش‌ها
        </Link>
      </Empty>
    );
  const amounts = receiptAmounts(order);
  return (
    <>
      <div className="spread">
        <OrderInfo order={order} />
        <Link className="btn" href={"/account/tracking?id=" + order.id}>
          پیگیری سفارش
        </Link>
      </div>
      <OrderTimeline />
      <div className="order-card">
        {order.lines.map((line) => {
          const item = getProduct(line.slug);
          const name = "name" in line ? line.name : (item?.name ?? line.slug);
          return (
            <article className="account-entry account-order" key={keyOf(line)}>
              {item && (
                <Image
                  src={item.image}
                  width={80}
                  height={100}
                  quality={90}
                  alt=""
                />
              )}
              <div>
                {item ? (
                  <Link href={"/product/" + item.slug}>{name}</Link>
                ) : (
                  <bdi>{name}</bdi>
                )}
                <p className="text-sm muted">
                  {line.color}، سایز <bdi>{line.size}</bdi>، {fa(line.qty)} عدد
                </p>
                {"unitPrice" in line && (
                  <Price price={line.unitPrice * line.qty} />
                )}
              </div>
            </article>
          );
        })}
      </div>
      {amounts && order.payment ? (
        <Summary amounts={amounts}>
          <p>
            {order.method} · {paymentLabels[order.payment]}
          </p>
        </Summary>
      ) : (
        <p>
          مبلغ نهایی {toman(order.total)} · {order.method}
        </p>
      )}
      <Link href="/account/orders" className="text-link">
        بازگشت به سفارش‌ها
      </Link>
    </>
  );
}
