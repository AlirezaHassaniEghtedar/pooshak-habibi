"use client";
import { useStore } from "@/components/Store";
import { Products } from "@/components/Products";
import { Skeleton, Empty } from "@/components/ui";
import { getProduct } from "@/lib/catalog";
export function Saved() {
  const { saved, ready } = useStore();
  if (!ready) return <Skeleton />;
  return saved.length ? (
    <Products aboveFold items={saved.map((slug) => getProduct(slug)!)} />
  ) : (
    <Empty title="هنوز لباسی ذخیره نکرده‌اید" />
  );
}
