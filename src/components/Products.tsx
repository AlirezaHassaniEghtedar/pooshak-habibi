import { ProductTile } from "./ProductTile";
import { Favorite } from "./Favorite";
import type { Product } from "@/lib/catalog";
export function Products({
  items,
  aboveFold = false,
}: {
  items: Product[];
  aboveFold?: boolean;
}) {
  return (
    <div className="product-grid">
      {items.map((item, i) => (
        <ProductTile eager={aboveFold && i < 3} item={item} key={item.id}>
          <Favorite slug={item.slug} name={item.name} />
        </ProductTile>
      ))}
    </div>
  );
}
