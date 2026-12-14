import { connection } from "next/server";
import { Listing } from "@/components/Listing";

export const metadata = {
  title: "جست‌وجوی محصولات",
  description:
    "در میان محصولات حبیبی با نام، رنگ، جنس یا کد محصول جست‌وجو کنید.",
  robots: { index: false, follow: false },
};

export default async function Search() {
  await connection();
  return <Listing search />;
}
