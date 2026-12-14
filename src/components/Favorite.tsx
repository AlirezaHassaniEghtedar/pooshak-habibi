"use client";
import { Heart } from "lucide-react";
import { useStore } from "./Store";
import { IconButton } from "./ui";
export function Favorite({ slug, name }: { slug: string; name: string }) {
  const { saved, toggle, ready } = useStore(),
    active = saved.includes(slug);
  return (
    <IconButton
      disabled={!ready}
      label={"علاقه‌مندی‌ها، " + name}
      aria-pressed={active}
      onClick={() => toggle(slug)}
    >
      <Heart fill={active ? "currentColor" : "none"} />
    </IconButton>
  );
}
