import Link from "next/link";
import Image from "next/image";
import { Empty } from "@/components/ui";
import { getProduct } from "@/lib/catalog";
import { fa, toman } from "@/lib/format";
import type { Order } from "@/lib/orders";

export function OrderInfo({ order }: { order: Order }) {
  return (
    <div>
      <p>
        سفارش <bdi dir="ltr">{order.id}</bdi>
      </p>
      <p className="muted text-sm">
        {new Date(order.created).toLocaleDateString("fa-IR", {
          dateStyle: "long",
        })}
        ، {fa(order.lines.reduce((sum, line) => sum + line.qty, 0))} کالا
      </p>
    </div>
  );
}
export function OrderList({ orders }: { orders: Order[] }) {
  if (!orders.length)
    return <Empty title="هنوز سفارشی در این مرورگر ثبت نشده است" />;
  return (
    <div className="stack">
      {orders.map((order, index) => (
        <article className="order-card" key={order.id}>
          <div className="spread">
            <OrderInfo order={order} />
            <span className="order-badge">سفارش ثبت شد</span>
          </div>
          <div className="order-photos">
            {order.lines.map((line, i) => {
              const item = getProduct(line.slug);
              return item ? (
                <Image
                  key={i}
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={100}
                  quality={90}
                  loading={index === 0 && i === 0 ? "eager" : "lazy"}
                />
              ) : null;
            })}
          </div>
          <div className="spread">
            <strong>{toman(order.total)}</strong>
            <div className="row">
              <Link className="text-link" href={"/account/orders/" + order.id}>
                جزئیات سفارش
              </Link>
              <Link
                className="text-link"
                href={"/account/tracking?id=" + order.id}
              >
                پیگیری
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
