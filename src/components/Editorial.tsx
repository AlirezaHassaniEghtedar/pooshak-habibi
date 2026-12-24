import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Products } from "./Products";
import type { Product } from "@/lib/catalog";
export function SectionHead({
  title,
  href,
  label = "مشاهده همه",
}: {
  title: string;
  href: string;
  label?: string;
}) {
  return (
    <div className="spread section-head">
      <h2>{title}</h2>
      <Link prefetch={false} className="row text-sm" href={href}>
        {label}
        <ArrowLeft aria-hidden />
      </Link>
    </div>
  );
}
export function Shelf({
  title,
  items,
  href,
}: {
  title: string;
  items: Product[];
  href: string;
}) {
  return (
    <section className="wrap section">
      <SectionHead title={title} href={href} />
      <Products items={items} />
    </section>
  );
}
export function Tile({
  title,
  href,
  image,
  eager = false,
  sizes = "(max-width:699px) 46vw, 22vw",
}: {
  title: string;
  href: string;
  image: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <Link prefetch={false} href={href} className="category">
      <Image
        src={image}
        alt=""
        quality={90}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
      />
      <span>
        {title}
        <ArrowLeft aria-hidden />
      </span>
    </Link>
  );
}
