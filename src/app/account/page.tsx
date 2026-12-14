"use client";
import Link from "next/link";
import { useAccount } from "./AccountShell";
import { OrderList } from "./OrderList";
import { fa } from "@/lib/format";

export default function AccountHome() {
  const { orders, account } = useAccount();
  return (
    <>
      <div className="spread">
        <h2>آخرین سفارش</h2>
        <Link className="text-link" href="/account/orders">
          همه سفارش‌ها
        </Link>
      </div>
      <OrderList orders={orders.slice(0, 1)} />
      <div className="spread account-entry">
        <p>
          {account.name || "نامی ثبت نشده است."}
          {account.size && (
            <>
              ، سایز <bdi>{account.size}</bdi>
            </>
          )}
        </p>
        <Link className="text-link" href="/account/profile">
          ویرایش اطلاعات حساب
        </Link>
      </div>
      <div className="spread account-entry">
        <p>{fa(account.addresses.length)} نشانی ثبت‌شده</p>
        <Link className="text-link" href="/account/addresses">
          مدیریت نشانی‌ها
        </Link>
      </div>
    </>
  );
}
