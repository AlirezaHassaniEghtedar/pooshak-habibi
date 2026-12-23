"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, Search, X } from "lucide-react";
import { filterProducts, normalize, type Product } from "@/lib/catalog";
import { fa } from "@/lib/format";
import { IconButton, Price } from "./ui";
import "@/styles/search.css";

const key = "habibi.queries.v1";
const popular = ["لینن", "شلوار", "زیتونی", "کت زنانه"];
const shortcuts = [
  ["زنانه", "women", 1],
  ["مردانه", "men", 2],
  ["اکسسوری", "accessories", 3],
] as const;

// Search ignores half-spaces and Arabic letter variants. Map matches back
// to the original string so neither the spelling nor the shaping is lost.
function Highlight({ text, words }: { text: string; words: string[] }) {
  const chars = Array.from(text);
  const positions: number[] = [];
  let folded = "";
  for (const [index, char] of chars.entries()) {
    const value = normalize(char);
    folded += value;
    for (let i = 0; i < value.length; i++) positions.push(index);
  }
  const matches = new Set<number>();
  for (const word of words) {
    for (
      let i = folded.indexOf(word);
      i >= 0;
      i = folded.indexOf(word, i + word.length)
    ) {
      for (let j = positions[i]; j <= positions[i + word.length - 1]; j++)
        matches.add(j);
    }
  }
  const parts = [];
  for (let i = 0; i < chars.length;) {
    let j = i + 1;
    while (j < chars.length && matches.has(j) === matches.has(i)) j++;
    const part = chars.slice(i, j).join("");
    parts.push(matches.has(i) ? <mark key={i}>{part}</mark> : part);
    i = j;
  }
  return <>{parts}</>;
}

function ResultLabel({ item, words }: { item: Product; words: string[] }) {
  const name = normalize(item.name).replaceAll(" ", "");
  const extra = [...item.colors, item.material, item.id, item.slug].find(
    (field) =>
      words.some(
        (word) =>
          !name.includes(word) &&
          normalize(field).replaceAll(" ", "").includes(word),
      ),
  );
  return (
    <div>
      <strong>
        <Highlight text={item.name} words={words} />
      </strong>
      {extra && (
        <small>
          <bdi>
            <Highlight text={extra} words={words} />
          </bdi>
        </small>
      )}
      <Price price={item.price} original={item.original} />
    </div>
  );
}

export function SearchContent({ close }: { close: () => void }) {
  const [value, setValue] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const router = useRouter();
  const term = value.trim();
  const words = normalize(term).split(" ").filter(Boolean);
  const matches = words.length
    ? filterProducts(new URLSearchParams({ q: term }))
    : [];
  const results = matches.slice(0, 4);
  const selected = results[active];
  const optionId = (index: number) => id + "-" + index;

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
    try {
      const list: unknown = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(list)) {
        setRecent(
          [
            ...new Set(
              list.filter(
                (q): q is string =>
                  typeof q === "string" && !!q.trim() && q.length <= 100,
              ),
            ),
          ].slice(0, 4),
        );
      }
    } catch {
      /* Search still works without storage. */
    }
  }, []);

  function remember(list: string[]) {
    setRecent(list);
    try {
      if (list.length) localStorage.setItem(key, JSON.stringify(list));
      else localStorage.removeItem(key);
    } catch {
      /* Keep history in the open dialog only. */
    }
  }

  function finish(query: string) {
    if (query)
      remember([query, ...recent.filter((q) => q !== query)].slice(0, 4));
    close();
  }

  function search(query: string) {
    finish(query);
    router.push("/search?q=" + encodeURIComponent(query));
  }

  function change(query: string) {
    setValue(query);
    setActive(-1);
    input.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <form
        className="catalog-query"
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          if (selected) {
            finish(term);
            router.push("/product/" + selected.slug);
          } else if (term) search(term);
          else input.current?.focus();
        }}
      >
        <IconButton type="submit" label="نمایش نتایج">
          <Search aria-hidden />
        </IconButton>
        <input
          ref={input}
          name="q"
          type="text"
          role="combobox"
          inputMode="search"
          enterKeyHint="search"
          maxLength={100}
          autoComplete="off"
          spellCheck={false}
          aria-label="جست‌وجوی محصول"
          aria-autocomplete="list"
          aria-controls={id}
          aria-expanded={!!results.length}
          aria-activedescendant={selected ? optionId(active) : undefined}
          placeholder="نام، رنگ یا کد محصول"
          value={value}
          onChange={(event) => change(event.target.value)}
          onBlur={() => setActive(-1)}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing || !results.length) return;
            if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
            event.preventDefault();
            const next =
              event.key === "ArrowDown"
                ? (active + 1) % results.length
                : active <= 0
                  ? results.length - 1
                  : active - 1;
            setActive(next);
            document
              .getElementById(optionId(next))
              ?.scrollIntoView({ block: "nearest" });
          }}
        />
        {value && (
          <IconButton label="پاک کردن جست‌وجو" onClick={() => change("")}>
            <X aria-hidden />
          </IconButton>
        )}
        <kbd dir="ltr" aria-hidden>
          Esc
        </kbd>
      </form>

      <div className="search-body">
        {!term && !!recent.length && (
          <section>
            <div className="spread">
              <h3>جست‌وجوهای اخیر</h3>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  remember([]);
                  change("");
                }}
              >
                پاک کردن همه
              </button>
            </div>
            <div className="query-tags">
              {recent.map((q) => (
                <div key={q}>
                  <button type="button" onClick={() => search(q)}>
                    <bdi>{q}</bdi>
                  </button>
                  <IconButton
                    label={"حذف جست‌وجوی " + q}
                    onClick={() => {
                      remember(recent.filter((x) => x !== q));
                      change("");
                    }}
                  >
                    <X aria-hidden />
                  </IconButton>
                </div>
              ))}
            </div>
          </section>
        )}
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="search-count"
        >
          {term &&
            (matches.length
              ? fa(matches.length) + " محصول پیدا شد"
              : "محصولی پیدا نشد")}
        </div>
        <div
          role="listbox"
          id={id}
          aria-label="محصولات مرتبط"
          hidden={!results.length}
        >
          {results.map((item, i) => (
            <Link
              key={item.id}
              id={optionId(i)}
              href={"/product/" + item.slug}
              prefetch={false}
              tabIndex={-1}
              role="option"
              aria-selected={i === active}
              onClick={() => finish(term)}
            >
              <Image
                src={item.image}
                width={60}
                height={75}
                quality={90}
                alt=""
              />
              <ResultLabel item={item} words={words} />
              <ChevronLeft aria-hidden />
            </Link>
          ))}
        </div>
        {!!results.length && (
          <button
            type="button"
            className="btn all-results"
            onClick={() => search(term)}
          >
            مشاهده همه نتایج <ArrowLeft aria-hidden />
          </button>
        )}
        {!results.length && (
          <>
            {term && (
              <p className="muted">
                نام کوتاه‌تر، رنگ یا جنس لباس را امتحان کنید.
              </p>
            )}
            <section>
              <h3>جست‌وجوهای محبوب</h3>
              <div className="query-tags">
                {popular.map((q) => (
                  <button
                    className="state"
                    type="button"
                    key={q}
                    onClick={() => change(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </section>
            <section>
              <h3>خرید بر اساس دسته‌بندی</h3>
              <div className="search-categories">
                {shortcuts.map(([title, category, photo]) => (
                  <Link
                    key={category}
                    href={"/category/" + category}
                    prefetch={false}
                    onClick={close}
                  >
                    <Image
                      src={"/images/p" + photo + ".webp"}
                      alt=""
                      width={210}
                      height={160}
                      sizes="(max-width:699px) 30vw, 210px"
                      quality={90}
                    />
                    <span>
                      {title}
                      <ChevronLeft aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </>
  );
}
