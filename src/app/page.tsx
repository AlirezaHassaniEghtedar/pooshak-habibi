import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Shelf, Tile, SectionHead } from "@/components/Editorial";
import { products } from "@/lib/catalog";
import { Ruler, Truck, MessagesSquare, RefreshCcw } from "lucide-react";
import "./home.css";
export const metadata = { alternates: { canonical: "/" } };
const tiles = [
  ["زنانه", "women", 19],
  ["مردانه", "men", 5],
  ["اکسسوری", "accessories", 3],
  ["پوشاک فصلی", "outerwear", 17],
] as const;
const services = [
  [Ruler, "راهنمای سایز", "/size-guide"],
  [Truck, "روش‌های ارسال", "/shipping"],
  [RefreshCcw, "شرایط بازگشت", "/returns"],
  [MessagesSquare, "پشتیبانی", "/contact"],
] as const;
export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap categories">
        <SectionHead
          title="خرید بر اساس دسته‌بندی"
          label="همه محصولات"
          href="/shop"
        />
        <div className="tiles">
          {tiles.map(([title, key, n]) => (
            <Tile
              key={key}
              title={title}
              href={"/category/" + key}
              image={"/images/p" + n + ".webp"}
            />
          ))}
        </div>
      </section>
      <Shelf
        title="تازه‌های حبیبی"
        items={[0, 1, 3, 7].map((i) => products[i])}
        href="/collections/new"
      />
      <section className="campaign">
        <Image
          src="/images/studio.webp"
          fill
          alt="بارانی زیتونی و شال شیری زیر سایه درختان"
          sizes="100vw"
        />
        <div className="stack">
          <h2>به رنگِ خاک و زیتون</h2>
          <p>لایه‌های روشن، کنار سبزِ برگ و قهوه‌ایِ چرم.</p>
          <Link
            prefetch={false}
            className="text-link"
            href="/collections/earth"
          >
            دیدن مجموعه
          </Link>
        </div>
      </section>
      <Shelf
        title="انتخاب‌های فصل"
        items={[11, 12, 22, 9].map((i) => products[i])}
        href="/collections/earth"
      />
      <section className="wrap section look">
        <div>
          <Image
            src="/images/p14.webp"
            alt="کت مشکی با یقه اسکی کرم"
            fill
            sizes="50vw"
          />
        </div>
        <div className="stack">
          <Image
            src="/images/detail15.webp"
            width={210}
            height={230}
            alt="جزئیات چرم"
          />
          <h2>از نزدیک، در کنار هم</h2>
          <p>
            یک کت تیره با شلوار روشن یا پیراهنی آزاد روی جین؟ ترکیب‌های لوک‌بوک
            را ببینید.
          </p>
          <Link prefetch={false} className="text-link" href="/lookbook">
            مشاهده لوک‌بوک
          </Link>
        </div>
      </section>
      <section className="story stack">
        <h2>پوشاک حبیبی</h2>
        <p>
          برای ما انتخاب لباس از یک سؤال ساده شروع می‌شود. فردا هم دلمان
          می‌خواهد همین را بپوشیم؟
        </p>
        <Link prefetch={false} className="text-link" href="/about">
          درباره حبیبی
        </Link>
      </section>
      <nav className="wrap service-links" aria-label="راهنمای خرید">
        {services.map(([Icon, label, url]) => (
          <Link prefetch={false} key={url} href={url}>
            <Icon aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
