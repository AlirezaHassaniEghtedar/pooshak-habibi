"use client";
import Link from "next/link";
import { Heart, MapPin, Ruler, ArrowUpLeft } from "lucide-react";
import { useStore } from "@/components/Store";
import { useAccount } from "./AccountShell";
import { OrderList } from "./OrderList";
import { fa } from "@/lib/format";

export default function AccountHome() {
  const { orders, account } = useAccount();
  const { saved } = useStore();
  const cards = [
    {
      title: "علاقه‌مندی‌ها",
      icon: Heart,
      value: fa(saved.length) + " کالا",
      href: "/wishlist",
    },
    {
      title: "نشانی‌ها",
      icon: MapPin,
      value: fa(account.addresses.length) + " نشانی",
      href: "/account/addresses",
    },
    {
      title: "سایز دلخواه",
      icon: Ruler,
      value: account.size || "انتخاب سایز",
      href: "/account/profile",
    },
  ];
  return (
    <>
      <div className="account-stats">
        {cards.map(({ title, icon: Icon, value, href }) => (
          <Link key={title} href={href} prefetch={false}>
            <span>
              <Icon aria-hidden />
              {title}
            </span>
            <strong>
              <bdi>{value}</bdi>
              <ArrowUpLeft aria-hidden />
            </strong>
          </Link>
        ))}
      </div>
      <div className="spread">
        <h2>آخرین سفارش</h2>
        <Link className="text-link" href="/account/orders">
          همه سفارش‌ها
        </Link>
      </div>
      <OrderList orders={orders.slice(0, 1)} />
    </>
  );
}
