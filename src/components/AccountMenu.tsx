"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  Ruler,
  Truck,
  UserRound,
} from "lucide-react";
import { fa } from "@/lib/format";
import { useSession } from "./SessionProvider";
import { useStore } from "./Store";
import { IconButton } from "./ui";

const signedIn = [
  ["حساب من", "/account", UserRound],
  ["سفارش‌های من", "/account/orders", Package],
  ["علاقه‌مندی‌ها", "/wishlist", Heart],
  ["نشانی‌ها", "/account/addresses", MapPin],
  ["اندازه‌ها و مشخصات", "/account/profile", Ruler],
  ["پیگیری سفارش", "/account/tracking", Truck],
] as const;
const guest = [
  ["ورود به حساب", "/account/login", UserRound],
  ["پیگیری سفارش", "/track", Truck],
  ["علاقه‌مندی‌ها", "/wishlist", Heart],
] as const;

export function AccountMenu({ onOpen }: { onOpen: () => void }) {
  const { account, ready, logout } = useSession();
  const { saved, panel } = useStore();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [start, setStart] = useState<"first" | "last" | null>(null);
  const expanded = start !== null && !panel;
  const items = () =>
    Array.from(
      root.current!.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );

  useEffect(() => {
    if (!expanded) return;
    const list = items();
    list[start === "last" ? list.length - 1 : 0]?.focus();
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) setStart(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [expanded, start]);

  useEffect(() => {
    if (panel) setStart(null);
  }, [panel]);

  function open(edge: "first" | "last") {
    onOpen();
    setStart(edge);
  }
  function dismiss() {
    setStart(null);
    trigger.current?.focus({ preventScroll: true });
  }
  function navigate(event: KeyboardEvent) {
    if (event.key === "Tab" && event.shiftKey) {
      event.preventDefault();
      dismiss();
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
      return;
    }
    const list = items();
    const index = list.indexOf(document.activeElement as HTMLElement);
    if (event.key === " " && index >= 0) {
      event.preventDefault();
      list[index].click();
      return;
    }
    let next: number;
    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % list.length;
        break;
      case "ArrowUp":
        next = (index - 1 + list.length) % list.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = list.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    list[next]?.focus();
  }

  return (
    <div className="account-menu" ref={root}>
      <IconButton
        ref={trigger}
        className={"account-trigger" + (account ? " signed-in" : "")}
        label="منوی حساب کاربری"
        aria-haspopup="menu"
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        disabled={!ready}
        onClick={() => (expanded ? setStart(null) : open("first"))}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            open(event.key === "ArrowUp" ? "last" : "first");
          } else if (expanded && event.key === "Escape") dismiss();
        }}
      >
        <UserRound aria-hidden />
      </IconButton>
      {expanded && (
        <div className="account-popover">
          {account && (
            <div className="menu-identity">
              <strong>{account.name || "کاربر نمایشی"}</strong>
              <bdi dir="ltr">{account.phone}</bdi>
            </div>
          )}
          <div
            id={id}
            role="menu"
            aria-label="گزینه‌های حساب"
            onKeyDown={navigate}
          >
            {(account ? signedIn : guest).map(([title, href, Icon]) => (
              <Link
                role="menuitem"
                tabIndex={-1}
                key={href}
                href={href}
                prefetch={false}
                className={href === "/account/login" ? "btn" : "state"}
                onClick={dismiss}
              >
                <Icon aria-hidden />
                {title}
                {href === "/wishlist" && <span>{fa(saved.length)}</span>}
              </Link>
            ))}
            {account && (
              <>
                <hr role="separator" />
                <button
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  className="state menu-logout"
                  onClick={() => {
                    dismiss();
                    logout();
                  }}
                >
                  <LogOut aria-hidden />
                  خروج از حساب
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
