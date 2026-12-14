"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDownWideNarrow,
  ChevronDown,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  categories,
  filterProducts,
  matchesCategory,
  products,
} from "@/lib/catalog";
import { fa, toman } from "@/lib/format";
import { Products } from "./Products";
import { Breadcrumbs, Button, Empty, IconButton, Notice } from "./ui";
import { Dialog } from "./controls";
import {
  ListingFilters,
  queryLimit,
  readFilters,
  resetFilters,
  update,
} from "./ListingFilters";
import "@/styles/listing.css";

const pageSize = 12;
const options = {
  new: "جدیدترین",
  popular: "پرفروش‌ترین",
  low: "کمترین قیمت",
  high: "بیشترین قیمت",
};

function chip(key: string, value: string) {
  switch (key) {
    case "category":
    case "gender":
      return categories[value];
    case "min":
      return "از " + toman(Number(value));
    case "max":
      return "تا " + toman(Number(value));
    case "stock":
      return "فقط موجود";
    case "size":
      return "سایز " + value;
    default:
      return value;
  }
}

export function Listing({
  slug = "",
  search = false,
}: {
  slug?: string;
  search?: boolean;
}) {
  const raw = useSearchParams();
  const params = readFilters(raw, slug);
  const q = params.get("q") || "";
  const tooLong = (raw.get("q")?.trim().length || 0) > queryLimit;
  const title = search ? "جست‌وجوی محصولات" : categories[slug] || "همه محصولات";
  const [drawer, setDrawer] = useState(false);
  const filtered = filterProducts(
    params,
    products.filter((item) => matchesCategory(item, slug)),
  );
  const page = Math.max(
    1,
    Math.min(
      Math.ceil(filtered.length / pageSize),
      Math.trunc(Number(raw.get("page"))) || 1,
    ),
  );
  const shown = filtered.slice(0, pageSize * page);
  const active = [...params].filter(
    ([key]) => key !== "sort" && (!search || key !== "q"),
  );
  const clear = resetFilters(params);
  if (!search) clear.delete("q");
  const focusIndex = useRef<number | null>(null);

  function apply(next: URLSearchParams) {
    setDrawer(false);
    const url = window.location.pathname + (next.size ? "?" + next : "");
    if (url !== window.location.pathname + window.location.search)
      window.history.pushState(null, "", url);
  }

  return (
    <section className="wrap page listing">
      <Breadcrumbs
        title={title}
        parents={slug ? [["همه محصولات", "/shop"]] : []}
      />
      <div className="listing-heading spread">
        <h1>
          {search && q ? (
            <>
              نتایج جست‌وجوی «<bdi>{q}</bdi>»
            </>
          ) : (
            title
          )}
        </h1>
        <span className="muted" role="status">
          {fa(filtered.length)} محصول
        </span>
      </div>
      {search && (
        <form
          role="search"
          className="listing-query"
          method="get"
          action="/search"
          onSubmit={(event) => {
            event.preventDefault();
            const term = String(
              new FormData(event.currentTarget).get("q") || "",
            ).trim();
            apply(update(new URLSearchParams(), { q: term }));
          }}
        >
          <input
            type="search"
            key={q}
            name="q"
            defaultValue={q}
            maxLength={queryLimit}
            placeholder="نام، جنس، رنگ یا کد محصول"
            aria-label="جست‌وجوی محصولات"
          />
          <IconButton type="submit" label="جست‌وجو">
            <Search aria-hidden />
          </IconButton>
        </form>
      )}
      {tooLong && (
        <Notice tone="warning">
          جست‌وجو با {fa(queryLimit)} نویسهٔ اول انجام شد.
        </Notice>
      )}
      <div className="listing-bar spread">
        <div className="listing-label">
          <SlidersHorizontal aria-hidden />
          فیلترها
        </div>
        <button
          className="listing-toggle"
          aria-haspopup="dialog"
          onClick={() => setDrawer(true)}
        >
          <SlidersHorizontal aria-hidden />
          فیلترها {active.length > 0 && fa(active.length)}
        </button>
        <label className="listing-order">
          <ArrowDownWideNarrow aria-hidden />
          <span>مرتب‌سازی</span>
          <select
            aria-label="مرتب‌سازی"
            name="sort"
            value={params.get("sort") || "new"}
            onChange={(e) =>
              apply(
                update(params, {
                  sort: e.target.value === "new" ? "" : e.target.value,
                }),
              )
            }
          >
            {Object.entries(options).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="listing-layout">
        <aside aria-label="فیلترها" className="listing-sidebar">
          <ListingFilters
            key={[params.get("min"), params.get("max")].join("-")}
            params={params}
            slug={slug}
            apply={apply}
          />
        </aside>
        <div
          className="listing-results"
          ref={(node) => {
            if (node && focusIndex.current !== null) {
              node
                .querySelectorAll<HTMLAnchorElement>("article a")
                [focusIndex.current]?.focus({ preventScroll: true });
              focusIndex.current = null;
            }
          }}
        >
          <h2 className="sr-only">محصولات</h2>
          {active.length > 0 && (
            <div className="listing-chips">
              {active.map(([key, value]) => (
                <button
                  key={key}
                  aria-label={"حذف " + chip(key, value)}
                  onClick={() => apply(update(params, { [key]: "" }))}
                >
                  <bdi>{chip(key, value)}</bdi>
                  <X aria-hidden />
                </button>
              ))}
              <button className="text-link" onClick={() => apply(clear)}>
                حذف همه فیلترها
              </button>
            </div>
          )}
          {shown.length ? (
            <Products aboveFold items={shown} />
          ) : (
            <Empty title="محصولی پیدا نشد">
              {active.length ? (
                <Button onClick={() => apply(clear)}>پاک کردن فیلترها</Button>
              ) : (
                <>
                  <p className="muted">
                    املای عبارت را بررسی کنید یا با واژه‌های کمتری جست‌وجو کنید.
                  </p>
                  <Button onClick={() => apply(new URLSearchParams())}>
                    مشاهده همه محصولات
                  </Button>
                </>
              )}
            </Empty>
          )}
          {filtered.length > pageSize && (
            <div className="listing-more">
              <p role="status">
                {fa(shown.length)} از {fa(filtered.length)} محصول
              </p>
              <progress
                value={shown.length}
                max={filtered.length}
                aria-label="محصولات نمایش داده شده"
              />
              {shown.length < filtered.length && (
                <Button
                  variant="outline-btn"
                  onClick={() => {
                    focusIndex.current = shown.length;
                    apply(update(params, { page: String(page + 1) }));
                  }}
                >
                  نمایش بیشتر <ChevronDown aria-hidden />
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      {drawer && (
        <Dialog title="فیلترها" side="right" onClose={() => setDrawer(false)}>
          <ListingFilters mobile params={params} slug={slug} apply={apply} />
        </Dialog>
      )}
    </section>
  );
}
