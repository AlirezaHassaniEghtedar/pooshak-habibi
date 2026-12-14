"use client";
import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { Empty } from "@/components/ui";
import { readOrders, type Order } from "@/lib/orders";
import { paymentLabels } from "@/lib/checkout";
import { toman } from "@/lib/format";
export function Receipt({ id }: { id: string }) {
  const [order, set] = useState<Order | null>();
  useEffect(() => set(readOrders().find((o) => o.id === id) ?? null), [id]);
  if (order === undefined)
    return (
      <div className="wrap page skeleton" role="status">
        در حال بازیابی سفارش…
      </div>
    );
  if (!order) return <Empty title="این سفارش در مرورگر پیدا نشد." />;
  return (
    <div className="wrap section stack items-center text-center">
      <CircleCheck className="[--icon:52px] text-[var(--success)]" />
      <h1>سفارش آزمایشی ثبت شد</h1>
      <p>
        شماره سفارش <bdi>{order.id}</bdi>
      </p>
      <p>
        {toman(order.total)} · {order.method}
      </p>
      {order.payment && <p>{paymentLabels[order.payment]}</p>}
      <p>هیچ مبلغی برداشت نمی‌شود و کالایی ارسال نخواهد شد.</p>
      <Link href={"/account/tracking?id=" + order.id} className="btn">
        پیگیری سفارش
      </Link>
      <Link className="text-link" href="/shop">
        بازگشت به فروشگاه
      </Link>
    </div>
  );
}
