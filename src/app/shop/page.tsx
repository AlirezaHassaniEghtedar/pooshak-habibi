import { connection } from "next/server";
import { Listing } from "@/components/Listing";

export const metadata = {
  title: "همه محصولات",
  description:
    "لباس‌های زنانه، مردانه و اکسسوری‌های حبیبی را با انتخاب رنگ، سایز و بازهٔ قیمت ببینید.",
  alternates: { canonical: "/shop" },
};

export default async function Shop() {
  await connection();
  return <Listing />;
}
