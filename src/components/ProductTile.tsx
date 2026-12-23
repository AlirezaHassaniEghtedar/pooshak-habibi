import Link from "next/link";
import Image from "next/image";
import { Price } from "./ui";
import { fa } from "@/lib/format";
export type TileData = {
  name: string;
  slug: string;
  image: string;
  price: number;
  original?: number;
};
export function ProductTile({
  item,
  children,
  eager = false,
}: {
  item: TileData;
  eager?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <article className="product-card">
      <Link prefetch={false} href={"/product/" + item.slug}>
        <div className="product-photo">
          <Image
            src={item.image}
            alt={item.name}
            loading={eager ? "eager" : "lazy"}
            fill
            quality={90} sizes={"(max-width:699px) 46vw,(max-width:959px) 30vw,"+(eager?"(min-width:1600px) 24vw,23vw":"22vw")}
          />
          {item.original && (
            <span className="sale">
              {fa(Math.round((1 - item.price / item.original) * 100))}٪ تخفیف
            </span>
          )}
        </div>
        <h3>{item.name}</h3>
        <Price {...item} />
      </Link>
      {children}
    </article>
  );
}
