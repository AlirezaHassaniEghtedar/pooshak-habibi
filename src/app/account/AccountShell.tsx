"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { LayoutGrid, Package, Truck, UserRound, MapPin } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Breadcrumbs } from "@/components/ui";

import { readOrders, type Order } from "@/lib/orders";
import { accountDestination } from "./model";
import { useSession } from "@/components/SessionProvider";
const loginPath = "/account/login";
const Context = createContext<Order[]>([]);
export function useAccount() {
  const { account, save } = useSession(),
    orders = useContext(Context);
  if (!account) throw Error("Missing demo account");
  return { account, save, orders };
}
const icons = [LayoutGrid, Package, Truck, UserRound, MapPin];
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
  const { account, ready, leaving } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    const tab = document.querySelector<HTMLElement>(
      ".account-tabs [aria-current]",
    );
    if (
      tab &&
      tab.parentElement &&
      tab.parentElement.scrollWidth > tab.parentElement.clientWidth
    )
      tab.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: "instant",
      });
  }, [pathname, account]);
  const login = pathname === loginPath;
  useEffect(() => {
    if (!account) return;
    const refresh = () => setOrders(readOrders());
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [account]);
  useEffect(() => {
    if (!ready || leaving) return;
    if (!account && pathname === "/account/tracking") {
      const id = new URLSearchParams(window.location.search).get("id");
      router.replace("/track" + (id ? "?id=" + encodeURIComponent(id) : ""));
      return;
    }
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
  }, [account, ready, leaving, login, pathname, router]);
  if (!ready || Boolean(account) === login)
    return <p role="status">در حال بررسی حساب نمایشی…</p>;
  const current =
    pages.find(([href]) => href === pathname)?.[1] ?? "جزئیات سفارش";
  return (
    <Context.Provider value={orders}>
      {account ? (
        <>
          <Breadcrumbs
            title={pathname === "/account" ? "حساب من" : current}
            parents={pathname === "/account" ? [] : [["حساب من", "/account"]]}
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
              <nav className="account-tabs" aria-label="بخش‌های حساب">
                {pages.map(([href, label], i) => {
                  const Icon = icons[i];
                  return (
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
                      <Icon aria-hidden />
                      {label}
                    </Link>
                  );
                })}
              </nav>
            </aside>
            <section
              className="stack account-content"
              aria-labelledby="account-title"
            >
              <header>
                <h1 id="account-title">
                  {pathname === "/account" ? "حساب من" : current}
                </h1>
                {pathname === "/account" && (
                  <p className="welcome">
                    {account.name ? account.name + "، " : ""}خوش آمدید
                  </p>
                )}
                {pathname !== "/account/tracking" && (
                  <p className="muted text-sm">
                    {pathname === "/account/profile" ||
                    pathname === "/account/addresses"
                      ? "اطلاعات ساختگی وارد کنید. با خروج از حساب یا بستن زبانه پاک می‌شوند."
                      : "سفارش‌های آزمایشی بین حساب‌های این مرورگر مشترک‌اند."}
                  </p>
                )}
              </header>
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
