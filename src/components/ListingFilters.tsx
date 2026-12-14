import { useId, useState, type FormEvent } from "react";
import {
  categories,
  filterProducts,
  matchesCategory,
  palette,
  products,
} from "@/lib/catalog";
import { digits, fa } from "@/lib/format";
import { Sizes, Swatches } from "./controls";
import { Button, Check, Field } from "./ui";

const genders = ["women", "men"];
const types = Object.keys(categories).filter((key) => !genders.includes(key));
const sizes = [...new Set(products.flatMap((item) => item.sizes))];
const colors = Object.keys(palette);
export const queryLimit = 100;

export function update(
  params: URLSearchParams,
  changes: Record<string, string>,
) {
  const next = new URLSearchParams(params);
  next.delete("page");
  for (const [key, value] of Object.entries(changes)) {
    if (value) next.set(key, value);
    else next.delete(key);
  }
  return next;
}

function price(value: string) {
  return digits(value).replace(/[\s,٬،]/g, "");
}

export function readFilters(input: URLSearchParams, slug: string) {
  const params = new URLSearchParams();
  const category = input.get("category") || "";
  const gender = input.get("gender") || category;
  if (genders.includes(gender) && !genders.includes(slug))
    params.set("gender", gender);
  if (types.includes(category) && !types.includes(slug))
    params.set("category", category);
  for (const [key, allowed] of Object.entries({
    color: colors,
    size: sizes,
    stock: ["1"],
    sort: ["low", "high", "popular"],
  })) {
    const value = input.get(key);
    if (value && allowed.includes(value)) params.set(key, value);
  }
  for (const key of ["min", "max"]) {
    const value = price(input.get(key) || "");
    if (/^\d{1,12}$/.test(value)) params.set(key, value);
  }
  const q = input.get("q")?.trim();
  if (q) params.set("q", q.slice(0, queryLimit));
  return params;
}

export function resetFilters(params: URLSearchParams) {
  return update(new URLSearchParams(), {
    q: params.get("q") || "",
    sort: params.get("sort") || "",
  });
}

type FilterProps = {
  params: URLSearchParams;
  slug: string;
  apply: (params: URLSearchParams) => void;
  mobile?: boolean;
};

export function ListingFilters({ params, slug, apply, mobile }: FilterProps) {
  // Keep controlled inputs responsive while the router reflects a history change.
  const [values, setDraft] = useState(params);
  const [previous, setPrevious] = useState(params.toString());
  if (previous !== params.toString()) {
    setPrevious(params.toString());
    setDraft(params);
  }
  const id = useId();
  const [min, setMin] = useState(values.get("min") || "");
  const [max, setMax] = useState(values.get("max") || "");
  const [submitted, setSubmitted] = useState(false);
  const floor = price(min);
  const ceiling = price(max);
  const error = [floor, ceiling].some((v) => !/^\d{0,12}$/.test(v))
    ? "قیمت را با عدد وارد کنید."
    : ceiling && Number(floor) > Number(ceiling)
      ? "حداقل قیمت نباید از حداکثر بیشتر باشد."
      : "";
  const next = update(values, { min: floor, max: ceiling });
  const priceError = submitted && !!error;

  function toggle(key: string, value: string) {
    const changed = update(values, {
      [key]: values.get(key) === value ? "" : value,
    });
    setDraft(changed);
    if (!mobile) apply(changed);
  }

  function reset() {
    setMin("");
    setMax("");
    setSubmitted(false);
    setDraft(resetFilters(params));
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
    if (!error) apply(next);
  }

  function choices(key: string, label: string, choices: string[]) {
    if (choices.includes(slug)) return null;
    return (
      <fieldset>
        <legend>{label}</legend>
        <div className="listing-options">
          {choices.map((choice) => (
            <button
              type="button"
              key={choice}
              aria-pressed={values.get(key) === choice}
              onClick={() => toggle(key, choice)}
            >
              {categories[choice]}
            </button>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <form className="listing-filters" onSubmit={submit}>
      <Check
        name="stock"
        checked={values.has("stock")}
        onChange={() => toggle("stock", "1")}
        label="فقط کالاهای موجود"
      />
      {choices("gender", "گروه", genders)}
      {choices("category", "دسته‌بندی", types)}
      <fieldset>
        <legend>سایز</legend>
        <Sizes
          values={sizes}
          value={values.get("size") || ""}
          onSelect={(size) => toggle("size", size)}
        />
      </fieldset>
      <fieldset>
        <legend>
          رنگ <span className="muted caption">{values.get("color")}</span>
        </legend>
        <Swatches
          values={colors}
          value={values.get("color") || ""}
          palette={palette}
          onSelect={(color) => toggle("color", color)}
        />
      </fieldset>
      <fieldset>
        <legend>
          قیمت <span className="muted caption">تومان</span>
        </legend>
        <div className="listing-prices">
          <Field
            name="min"
            id={id + "min"}
            label="حداقل قیمت"
            aria-invalid={priceError}
            aria-describedby={priceError ? id + "error" : undefined}
            inputMode="numeric"
            maxLength={15}
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <Field
            name="max"
            id={id + "max"}
            label="حداکثر قیمت"
            aria-invalid={priceError}
            aria-describedby={priceError ? id + "error" : undefined}
            inputMode="numeric"
            maxLength={15}
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
        {priceError && (
          <p className="error" id={id + "error"} role="alert">
            {error}
          </p>
        )}
      </fieldset>
      {mobile ? (
        <div className="listing-actions">
          <button type="button" className="text-link" onClick={reset}>
            پاک کردن
          </button>
          <Button type="submit">
            نمایش{" "}
            {error
              ? ""
              : fa(
                  filterProducts(
                    next,
                    products.filter((p) => matchesCategory(p, slug)),
                  ).length,
                )}{" "}
            محصول
          </Button>
        </div>
      ) : (
        <Button type="submit" variant="outline-btn">
          اعمال قیمت
        </Button>
      )}
    </form>
  );
}
