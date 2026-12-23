"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Breadcrumbs } from "@/components/ui";

import { readOrders, type Order } from "@/lib/orders";
import {accountDestination} from "./model";
import {useSession} from "@/components/SessionProvider"
const loginPath="/account/login"
const Context=createContext<Order[]>([])
export function useAccount(){
const {account,save}=useSession(),orders=useContext(Context)
if(!account) throw Error("Missing demo account")
return {account,save,orders}
}
const pages = [
  ["/account", "نمای کلی"],
  ["/account/orders", "سفارش‌ها"],
  ["/account/tracking", "پیگیری سفارش"],
  ["/account/profile", "اطلاعات حساب"],
  ["/account/addresses", "نشانی‌ها"],
];

export function AccountShell({ children }: { children: ReactNode }) {
  const pathname = usePathname(),
    router = useRouter();
  const {account,ready,leaving}=useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const login = pathname === loginPath;
  useEffect(() => {
    if(!account)return;
    const refresh = () => setOrders(readOrders());
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [account]);
  useEffect(() => {
    if(!ready||leaving)return;
if(!account && pathname==="/account/tracking"){
const id=new URLSearchParams(window.location.search).get("id");
router.replace("/track"+(id?"?id="+encodeURIComponent(id):""))
return;}
    if (!account && !login) {
      const next = accountDestination(pathname + window.location.search);
      router.replace(loginPath + "?next=" + encodeURIComponent(next));
    } else if (account && login) {
      router.replace(
        accountDestination(
          new URLSearchParams(window.location.search).get("next"),
        ),
      );
    }
  }, [account,ready,leaving, login, pathname, router]);
if (!ready|| Boolean(account) === login)
    return <p role="status">در حال بررسی حساب نمایشی…</p>;
  const current =
    pages.find(([href]) => href === pathname)?.[1] ?? "جزئیات سفارش";
  return (
    <Context.Provider value={orders}>
      {account ? (
        <>
          <Breadcrumbs
            title={pathname === "/account" ? "حساب کاربری" : current}
            parents={
              pathname === "/account" ? [] : [["حساب کاربری", "/account"]]
            }
          />
          <div className="account-grid">
            <aside>
              <div className="spread account-user">
                <div>
                  <p>{account.name || "کاربر نمایشی"}</p>
                  <bdi className="muted" dir="ltr">
                    {account.phone}
                  </bdi>
                </div>
                
              </div>
              <nav aria-label="بخش‌های حساب">
                {pages.map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={
                      pathname === href ||
                      (href === "/account/orders" &&
                        pathname.startsWith(href + "/"))
                        ? "page"
                        : undefined
                    }
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </aside>
            <section className="stack">
              <h1>{pathname === "/account" ? "حساب کاربری" : current}</h1>
              <p className="muted text-sm">
                {pathname === "/account/profile" ||
                pathname === "/account/addresses"
                  ? "فقط اطلاعات ساختگی وارد کنید. با خروج از حساب یا بستن این زبانه، مشخصات و نشانی‌ها پاک می‌شوند."
                  : "سفارش‌ها آزمایشی‌اند و بین همهٔ حساب‌های نمایشی این مرورگر مشترک‌اند."}
              </p>
              {children}
            </section>
          </div>
        </>
      ) : (
        children
      )}
    </Context.Provider>
  );
}
