"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Brand } from "./Brand";
import { AccountMenu } from "./AccountMenu";
import { IconButton } from "./ui";
import { Dialog } from "./controls";
import { useStore } from "./Store";
import { categories } from "@/lib/catalog";
import { shopLinks } from "@/lib/site";
import { fa } from "@/lib/format";
const notices = [
  ["مجموعه جدید حبیبی را ببینید", "/collections/new"],
  ["راهنمای انتخاب سایز", "/size-guide"],
  ["استایل‌های فصل را ببینید", "/lookbook"],
];
function Announcement() {
  const [index, set] = useState(0);
  return (
    <div className="announcement">
      <IconButton
        label="پیام قبلی"
        onClick={() => set((i) => (i + notices.length - 1) % notices.length)}
      >
        <ChevronRight />
      </IconButton>
      <Link prefetch={false} href={notices[index][1]} aria-live="polite">
        {notices[index][0]}
      </Link>
      <IconButton
        label="پیام بعدی"
        onClick={() => set((i) => (i + 1) % notices.length)}
      >
        <ChevronLeft />
      </IconButton>
    </div>
  );
}
export function Header() {
  const { lines, panel, open, saved, ready } = useStore();
  const [mega, show] = useState(-1),
    path = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    show(-1);
    return () => clearTimeout(timer.current);
  }, [path]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  function close() {
    clearTimeout(timer.current);
    show(-1);
    open(null);
  }
  return (
    <>
      <Announcement />
      <header
        className="mast"
        onKeyDown={(e) => {
          if (e.key === "Escape") close();
        }}
      >
        <div className="wrap mast-row">
          <nav
            className="main-nav"
            aria-label="فروشگاه"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) show(-1);
            }}
            onMouseLeave={() => {
              clearTimeout(timer.current);
              show(-1);
            }}
          >
            {shopLinks.map(([title, url], i) => (
              <Link
                prefetch={false}
                key={url}
                href={url}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" && i < 5) {
                    e.preventDefault();
                    show(i);
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLAnchorElement>(".mega a")
                        ?.focus(),
                    );
                  }
                }}
                onFocus={() => show(i)}
                onClick={close}
                onMouseEnter={() => {
                  clearTimeout(timer.current);
                  timer.current = setTimeout(() => show(i), 140);
                }}
              >
                {title}
              </Link>
            ))}
            {mega >= 0 && mega < 5 && (
              <div
                className="mega"
                onKeyDown={(e) => {
                  if (e.key === "Escape")
                    document
                      .querySelectorAll<HTMLAnchorElement>(".main-nav>a")
                      [mega]?.focus();
                }}
                onClick={close}
              >
                <div className="wrap">
                  <div className="stack">
                    <Link
                      prefetch={false}
                      href={shopLinks[mega][1]}
                      className="display text-2xl"
                    >
                      {shopLinks[mega][0]}
                    </Link>
                    <Link prefetch={false} href="/shop">
                      همه محصولات
                    </Link>
                    <Link prefetch={false} href="/shop?sort=popular">
                      پرفروش‌ترین‌ها
                    </Link>
                  </div>
                  <div className="stack">
                    {["tops", "pants", "outerwear", "accessories"].map(
                      (key) => (
                        <Link
                          prefetch={false}
                          key={key}
                          href={
                            "/category/" +
                            key +
                            (mega === 1 || mega === 2
                              ? "?gender=" + (mega === 1 ? "women" : "men")
                              : "")
                          }
                        >
                          {categories[key]}
                        </Link>
                      ),
                    )}
                  </div>
                  <div className="stack">
                    <Link prefetch={false} href="/collections/new">
                      تازه‌های حبیبی
                    </Link>
                    <Link prefetch={false} href="/collections/earth">
                      رنگ‌های خاکی
                    </Link>
                    <Link prefetch={false} href="/track">
                      پیگیری سفارش
                    </Link>
                    <Link prefetch={false} href="/lookbook">
                      لوک‌بوک
                    </Link>
                  </div>
                  <Link prefetch={false} href={shopLinks[mega][1]}>
                    <Image
                      src={"/images/p" + [5, 1, 2, 3, 19][mega] + ".webp"}
                      width={220}
                      sizes="(min-width:960px) 24vw, 220px"
                      height={170}
                      className="object-cover w-full h-44"
                      alt={shopLinks[mega][0]}
                    />
                  </Link>
                </div>
              </div>
            )}
          </nav>
          <div className="mobile-nav">
            <IconButton
              label="منو"
              disabled={!ready}
              onClick={() => open("menu")}
            >
              <Menu />
            </IconButton>
            <IconButton
              label="جست‌وجو"
              disabled={!ready}
              onClick={() => open("search")}
            >
              <Search />
            </IconButton>
          </div>
          <Link
            prefetch={false}
            className="brand"
            aria-label="پوشاک حبیبی، خانه"
            href="/"
            onClick={close}
          >
            <Brand />
          </Link>
          <div className="utilities">
            <IconButton
              label="جست‌وجو"
              className="desktop-action"
              disabled={!ready}
              onClick={() => open("search")}
            >
              <Search />
            </IconButton>
            <AccountMenu key={path} onOpen={close} />
            <Link
              prefetch={false}
              className="icon saved-action"
              title="علاقه‌مندی‌ها"
              aria-label="علاقه‌مندی‌ها"
              href="/wishlist"
            >
              <Heart />
              {saved.length > 0 && (
                <span className="count">{fa(saved.length)}</span>
              )}
            </Link>
            <IconButton
              label="سبد خرید"
              disabled={!ready}
              onClick={() => open("bag")}
            >
              <ShoppingBag />
              {count > 0 && <span className="count">{fa(count)}</span>}
            </IconButton>
          </div>
        </div>
      </header>
      {panel === "menu" && (
        <Dialog title="پوشاک حبیبی" side="right" onClose={close}>
          <nav className="mobile-list">
            {[
              ["همه محصولات", "/shop"],
              ...shopLinks,
              ...["tops", "pants", "outerwear"].map((key) => [
                categories[key],
                "/category/" + key,
              ]),
              ["حساب کاربری", "/account"],
              ["علاقه‌مندی‌ها", "/wishlist"],
              ["پیگیری سفارش", "/track"],
              ["راهنمای خرید", "/faq"],
            ].map(([label, url]) => (
              <Link prefetch={false} key={url} href={url} onClick={close}>
                {label}
                <ChevronLeft />
              </Link>
            ))}
          </nav>
        </Dialog>
      )}
    </>
  );
}
