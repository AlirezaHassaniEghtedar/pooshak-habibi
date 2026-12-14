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
import { Breadcrumbs, Notice } from "@/components/ui";
import { useStore } from "@/components/Store";
import { readOrders, type Order } from "@/lib/orders";
import {
  readSession,
  writeSession,
  accountDestination,
  type Account,
} from "./model";

const loginPath = "/account/login";
type Session = {
  account: Account | null;
  save: (next: Account | null) => boolean;
  orders: Order[];
};
const Context = createContext<Session | null>(null);

export function useSession() {
  const session = useContext(Context);
  if (!session) throw Error("Missing account layout");
  return session;
}
export function useAccount() {
  const { account, save, orders } = useSession();
  if (!account) throw Error("Missing demo account");
  return { account, save, orders };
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
  const [account, setAccount] = useState<Account | null | undefined>();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState(false);
  const { notify } = useStore();
  const login = pathname === loginPath;
  useEffect(() => {
    setAccount(readSession());
    const refresh = () => setOrders(readOrders());
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  useEffect(() => {
    if (account === undefined) return;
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
  }, [account, login, pathname, router]);
  function save(next: Account | null) {
    try {
      writeSession(next);
      setError(false);
      setAccount(next);
      return true;
    } catch {
      setError(true);
      notify("ذخیره در این زبانه ممکن نیست.");
      return false;
    }
  }
  if (account === undefined || Boolean(account) === login)
    return <p role="status">در حال بررسی حساب نمایشی…</p>;
  const current =
    pages.find(([href]) => href === pathname)?.[1] ?? "جزئیات سفارش";
  return (
    <Context.Provider value={{ account, save, orders }}>
      {error && (
        <Notice tone="error">
          برای استفاده از حساب نمایشی، ذخیره‌سازی مرورگر را فعال کنید.
        </Notice>
      )}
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
                <button
                  type="button"
                  className="text-link"
                  onClick={() => save(null)}
                >
                  خروج
                </button>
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
