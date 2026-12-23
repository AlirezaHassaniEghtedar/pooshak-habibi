import { notFound } from "next/navigation";
import { Brand } from "@/components/Brand";
import { Breadcrumbs, Notice, Skeleton, Empty } from "@/components/ui";
import { ProductTile } from "@/components/ProductTile";
import Demo from "./Demo";
import { Favorite } from "@/components/Favorite";
import { fa } from "@/lib/format";
export const metadata = { title: "راهنمای طراحی" };
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="wrap page stack">
      <Breadcrumbs title="راهنمای طراحی" />
      <div className="spread">
        <h1>زبان بصری حبیبی</h1>
        <Brand />
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6">
        {["ivory", "sand", "clay", "primary","primary-container","on-primary-container","surface","surface-container","surface-container-high","outline","outline-variant","error"].map((v) => (
          <div key={v}>
            <div style={{ height: 100, background: "var(--" + v + ")" }} />
            <span className="latin text-xs break-all">{v}</span>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-10 my-8">
        <section className="stack">
          <h2>سلسله‌مراتب نوشتار</h2>
          {[
            "xl",
            "lg",
            "h1",
            "h2",
            "h3",
            "h4",
            "lead",
            "body",
            "small",
            "caption",
          ].map((v, i) => (
            <div
              key={v}
              className={i < 6 ? "display" : ""}
              style={{ fontSize: "var(--" + v + ")" }}
            >
              <small dir="ltr" className="muted latin block">
                --{v}
              </small>{" "}
              سادگی، همیشه ماندگار است.
            </div>
          ))}
        </section>
        <section className="stack">
          <h2>فاصله‌ها</h2>
          {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 30, 40].map((v) => (
            <div className="row text-xs" key={v}>
              <div
                style={{
                  background: "var(--accent)",
                  width: "var(--s" + v + ")",
                  height: 8,
                }}
              />
              {fa(v * 4)}
            </div>
          ))}
        </section>
      </div>
      <Demo />
      <h2>کارت محصول و بارگذاری</h2>
      <div className="product-grid">
        <ProductTile
          item={{
            name: "کت لینن زنانه",
            slug: "linen-blazer",
            image: "/images/p1.webp",
            price: 2490000,
            original: 2990000,
          }}
        >
          <Favorite name="کت لینن زنانه" slug="linen-blazer" />
        </ProductTile>
        <Skeleton />
      </div>
      <h2>پیام‌ها و وضعیت خالی</h2>
      <Notice tone="success">کالا به سبد اضافه شد.</Notice>
      <Notice tone="warning">اندازه را انتخاب کنید.</Notice>
      <Notice tone="error">بارگذاری انجام نشد. دوباره تلاش کنید.</Notice>
      <Notice>این فروشگاه آزمایشی است.</Notice>
      <Empty title="سبد خرید شما خالی است" />
      <div className="p-12 text-center bg-[var(--ink)] text-white">
        <Brand />
      </div>
    </div>
  );
}
