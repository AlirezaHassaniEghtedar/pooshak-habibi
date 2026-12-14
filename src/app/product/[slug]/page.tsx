import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products, categories } from "@/lib/catalog";
import { Breadcrumbs, Accordion } from "@/components/ui";
import { Shelf } from "@/components/Editorial";
import { Gallery, Purchase } from "./Product";
import "./product.css";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  return {
    title: p.name,
    description: p.description,
    alternates: { canonical: "/product/" + p.slug },
    openGraph: { title: p.name, description: p.description, images: [p.image] },
  };
}
export default async function Page({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const base = process.env.SITE_URL || "http://127.0.0.1:3000";
  const parents: [string, string][] = [
    ["فروشگاه", "/shop"],
    [categories[p.gender], "/category/" + p.gender],
  ];
  const json = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.name,
        description: p.description,
        image: new URL(p.image, base).href,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["خانه", "/"],
          ...parents,
          [p.name, "/product/" + p.slug],
        ].map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: new URL(path, base).href,
        })),
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(json).replace(/</g, "\\u003c"),
        }}
      />
      <div className="wrap product-page">
        <Breadcrumbs title={p.name} parents={parents} />
        <div className="pdp">
          <Gallery item={p} />
          <div className="pdp-info">
            <Purchase item={p} />
            <Accordion title="جنس و نگهداری">
              <p>{p.material}</p>
              <p>{p.care}</p>
            </Accordion>
            <Accordion title="ارسال و بازگشت">
              <p>
                روش ارسال را هنگام تکمیل سفارش آزمایشی انتخاب کنید. شرایط نهایی
                ارسال و بازگشت هنوز اعلام نشده است.
              </p>
              <div className="row mt-4">
                <Link className="text-link" href="/shipping">
                  اطلاعات ارسال
                </Link>
                <Link className="text-link" href="/returns">
                  بازگشت کالا
                </Link>
              </div>
            </Accordion>
          </div>
        </div>
      </div>
      <Shelf
        title="پیشنهادهای دیگر"
        href={"/category/" + p.gender}
        items={products
          .filter((x) => x.gender === p.gender && p.id !== x.id)
          .slice(0, 4)}
      />
    </>
  );
}
