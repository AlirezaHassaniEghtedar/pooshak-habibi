import { notFound } from "next/navigation";
import { collections } from "@/lib/collections";
import { Breadcrumbs } from "@/components/ui";
import { Products } from "@/components/Products";
export const generateStaticParams = () =>
  collections.map(({ slug }) => ({ slug }));
async function get({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return collections.find((c) => c.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Parameters<typeof get>[0]) {
  const c = await get(props);
  return {
    title: c.title,
    description: c.copy,
    alternates: { canonical: "/collections/" + c.slug },
  };
}
export default async function Collection(props: Parameters<typeof get>[0]) {
  const c = await get(props);
  return (
    <div className="wrap page">
      <Breadcrumbs title={c.title} parents={[["مجموعه‌ها", "/collections"]]} />
      <h1>{c.title}</h1>
      <p className="muted mt-3 mb-10">{c.copy}</p>
      <Products aboveFold items={c.items} />
    </div>
  );
}
