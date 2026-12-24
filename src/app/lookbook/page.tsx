import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/catalog";
import { Breadcrumbs, Price } from "@/components/ui";
export const metadata = {
  title: "لوک‌بوک",
  alternates: { canonical: "/lookbook" },
};
const looks = [
  {
    name: "ظهر روشن",
    items: [1, 4, 3],
    copy: "کت و شلوار روشن را با یک کیف عسلی همراه کنید.",
  },
  {
    name: "سبز و آبی",
    items: [5, 16, 15],
    copy: "پیراهن لینن زیتونی با جین راسته و چرم قهوه‌ای.",
  },
  {
    name: "عصر خنک",
    items: [19, 17, 22],
    copy: "یک لایه بافت زیر بارانی، کنار دامن پلیسه‌دار.",
  },
];
export default function Lookbook() {
  return (
    <div className="wrap page">
      <Breadcrumbs title="لوک‌بوک" />
      <h1>لوک‌بوک حبیبی</h1>
      {looks.map(({ name, items, copy }, i) => (
        <section
          key={name}
          className="grid md:grid-cols-2 gap-8 items-center my-12"
        >
          <Image
            className={"lookbook-photo " + (i % 2 ? "md:order-2" : "")}
            src={products[items[0] - 1].image}
            loading={i === 0 ? "eager" : "lazy"}
            width={800}
            height={1000} quality={90}
            alt={products[items[0] - 1].name}
            sizes="(min-width:768px) min(45vw,576px),min(92vw,55svh)"
          />
          <div className="stack md:px-[6%]">
            <h2>{name}</h2>
            <p>{copy}</p>
            {items.map((n) => {
              const p = products[n - 1];
              return (
                <Link
                  key={n}
                  className="row border-b border-[var(--line)] pb-3"
                  href={"/product/" + p.slug}
                >
                  <Image src={p.detail} width={72} height={84} alt="" />
                  <div>
                    {p.name}
                    <Price price={p.price} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
