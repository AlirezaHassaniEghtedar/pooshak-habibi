import { Skeleton } from "./ui";
import "@/styles/listing.css";

export function ListingLoading() {
  return (
    <div className="wrap page stack">
      <div className="skeleton w-1/4" />
      <div className="skeleton" />
      <div className="listing-layout">
        <div className="listing-sidebar skeleton" />
        <div className="product-grid">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
