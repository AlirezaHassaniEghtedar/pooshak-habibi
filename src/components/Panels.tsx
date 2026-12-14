"use client";
import { useEffect, useState, useRef, useDeferredValue } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowLeft } from "lucide-react";
import { useStore } from "./Store";
import { Dialog } from "./controls";
import { Price, IconButton } from "./ui";
import { filterProducts } from "@/lib/catalog";
import { Cart } from "./Cart";
const key = "habibi.queries.v1";
function SearchContent({ close }: { close: () => void }) {
  const [value, set] = useState(""),
    [recent, save] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const term = useDeferredValue(value.trim());
  const router = useRouter();
  useEffect(() => {
    input.current?.focus();
    try {
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(list))
        save(list.filter((x) => typeof x === "string").slice(0, 4));
    } catch {}
  }, []);
  function remember(list: string[]) {
    save(list);
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {}
  }
  function submit(q: string) {
    if (q) remember([q, ...recent.filter((x) => x !== q)].slice(0, 4));
    close();
    router.push("/search?q=" + encodeURIComponent(q));
  }
  const results = filterProducts(new URLSearchParams({ q: term })).slice(0, 4);
  return (
    <div className="stack">
      <form
        className="search-line"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value.trim());
        }}
      >
        <Search />
        <input
          ref={input}
          type="search"
          name="q"
          maxLength={100}
          aria-label="جست‌وجوی محصول"
          placeholder="نام، رنگ یا کد محصول"
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        <IconButton type="submit" label="نمایش نتایج">
          <ArrowLeft />
        </IconButton>
      </form>
      {!term && (
        <>
          {recent.length > 0 && (
            <>
              <div className="spread text-sm">
                جست‌وجوهای اخیر
                <button className="text-link" onClick={() => remember([])}>
                  پاک کردن
                </button>
              </div>
              <div className="row">
                {recent.map((q) => (
                  <button
                    className="text-link break-all"
                    onClick={() => submit(q)}
                    key={q}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="row">
            {["لینن", "شلوار", "زیتونی", "کت زنانه"].map((q) => (
              <button
                key={q}
                className="option"
                onClick={() => {
                  set(q);
                  input.current?.focus();
                }}
              >
                {q}
              </button>
            ))}
          </div>
        </>
      )}
      <h3 className="text-lg" role="status">
        {term !== value.trim()
          ? "در حال جست‌وجو…"
          : !term
            ? "پیشنهادهای حبیبی"
            : results.length
              ? "محصولات مرتبط"
              : "محصولی پیدا نشد"}
      </h3>
      {results.map((p) => (
        <Link
          key={p.id}
          href={"/product/" + p.slug}
          className="row"
          onClick={() => {
            if (term)
              remember([term, ...recent.filter((x) => x !== term)].slice(0, 4));
            close();
          }}
        >
          <Image src={p.image} width={64} height={78} alt="" />
          <div>
            {p.name}
            <Price price={p.price} />
          </div>
        </Link>
      ))}
      {results.length ? (
        <button className="btn" onClick={() => submit(term)}>
          مشاهده همه نتایج
        </button>
      ) : (
        <button
          className="text-link"
          onClick={() => {
            set("");
            input.current?.focus();
          }}
        >
          جست‌وجوی دوباره
        </button>
      )}
    </div>
  );
}
export function Panels() {
  const { panel, open } = useStore();
  const close = () => open(null);
  if (panel === "search")
    return (
      <Dialog title="جست‌وجو" onClose={close} side="right">
        <SearchContent close={close} />
      </Dialog>
    );
  if (panel === "bag")
    return (
      <Dialog title="سبد خرید" onClose={close} side="left">
        <Cart mini />
      </Dialog>
    );
  return null;
}
