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
    <div>
      {orders.map((order) => {
        const item = getProduct(order.lines[0].slug);
        return (
          <article key={order.id} className="account-entry account-order">
            {item && (
              <Image width={80} height={100} alt={item.name} src={item.image} />
            )}
            <div className="spread">
              <OrderInfo order={order} />
              <div>
                <p>{toman(order.total)}</p>
                <div className="row">
                  <Link
                    className="text-link"
                    href={"/account/orders/" + order.id}
                  >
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
            </div>
          </article>
        );
      })}
    </div>
  );
}
