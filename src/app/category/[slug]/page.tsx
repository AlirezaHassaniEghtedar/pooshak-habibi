import { Suspense } from "react";
import { ListingLoading } from "@/components/ListingLoading";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Listing } from "@/components/Listing";
import { categories } from "@/lib/catalog";

type CategoryProps = { params: Promise<{ slug: string }> };

async function category(params: CategoryProps["params"]) {
  const { slug } = await params;
  if (!Object.hasOwn(categories, slug)) notFound();
  return slug;
}

export async function generateMetadata({ params }: CategoryProps) {
  const slug = await category(params);
  return {
    title: categories[slug],
    description: `مجموعهٔ ${categories[slug]} حبیبی را ببینید و رنگ‌ها، اندازه‌ها و قیمت‌ها را مقایسه کنید.`,
    alternates: { canonical: "/category/" + slug },
  };
}

export default async function Category({ params }: CategoryProps) {
  const slug = await category(params);
  return (
    <Suspense fallback={<ListingLoading />}>
      <CategoryProducts slug={slug} />
    </Suspense>
  );
}

async function CategoryProducts({ slug }: { slug: string }) {
  await connection();
  return <Listing key={slug} slug={slug} />;
}
