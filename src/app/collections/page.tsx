import { collections } from "@/lib/collections";
import { Tile } from "@/components/Editorial";
import { Breadcrumbs } from "@/components/ui";
import "../home.css";
export const metadata = {
  title: "مجموعه‌ها",
  alternates: { canonical: "/collections" },
};
export default function Collections() {
  return (
    <div className="wrap page">
      <Breadcrumbs title="مجموعه‌ها" />
      <h1>مجموعه‌ها</h1>
      <div className="grid gap-5 mt-8 md:grid-cols-3">
        {collections.map((c) => (
          <Tile
            eager
            sizes="(max-width:767px) 92vw,30vw"
            key={c.slug}
            title={c.title}
            image={c.image}
            href={"/collections/" + c.slug}
          />
        ))}
      </div>
    </div>
  );
}
