import Link from "next/link";
import Image from "next/image";
import { Hero, CampaignImage } from "@/components/Hero";
import { Shelf, Tile, SectionHead } from "@/components/Editorial";
import {shippingMethods} from "@/lib/checkout";
import {ArrowLeft} from "lucide-react";
import {toman} from "@/lib/format";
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
  [Ruler, "راهنمای سایز", "/size-guide","مقایسهٔ اندازه‌ها برای انتخاب لباس"],
  [Truck, "روش‌های ارسال", "/shipping","از "+toman(shippingMethods.standard.price)+" در نسخهٔ نمایشی"],
  [RefreshCcw, "شرایط بازگشت", "/returns","راهنمای درخواست تعویض و بازگشت"],
  [MessagesSquare, "پشتیبانی", "/contact","پرسش‌های خرید و راه‌های ارتباط"],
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
        <CampaignImage src="/images/studio.webp" alt="بارانی زیتونی و شال شیری در حیاط سنگی"/>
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
        <div className="look-frame">
          <Image
            src="/images/p14.webp"
            alt="کت مشکی با یقه اسکی کرم"
            fill
            quality={90} sizes="(max-width:699px) min(92vw,55svh),min(47vw,576px)"
          />
        </div>
        <div className="stack">
          <span className="caption muted">لوک‌بوک · تضاد روشن و تیره</span>
          <h2>از نزدیک، در کنار هم</h2>
          <p>
            یک کت تیره با شلوار روشن یا پیراهنی آزاد روی جین؟ ترکیب‌های لوک‌بوک
            را ببینید.
          </p>
          <Link className="spread look-price" href={"/product/"+products[13].slug}><strong>{products[13].name}</strong><span className="text-sm">{toman(products[13].price)}</span></Link>
          <Link prefetch={false} className="text-link" href="/lookbook">
            مشاهده لوک‌بوک
          </Link>
        </div>
      </section>
      <section className="story">
<div className="wrap story-grid">
<div className="stack">
<span className="muted text-sm">نگاه پوشاک حبیبی</span>
<h2>چه لباسی را فردا هم<br/>می‌پوشیم؟</h2>
<dl>
<div><dt>برش</dt><dd>کت‌های آزاد، آستین‌های رها و شلوارهای پیلی‌دار</dd></div>
<div><dt>رنگ</dt><dd>ترکیب شیری و شتری با سبز زیتونی و قهوه‌ای</dd></div>
<div><dt>بافت</dt><dd>از لینن و پنبهٔ سبک تا بافت گرم پشم</dd></div>
</dl>
<Link prefetch={false} className="btn" href="/about">درباره پوشاک حبیبی <ArrowLeft aria-hidden/></Link>
</div>
<Image src="/images/p6.webp" alt="بارانی مشکی با برش آزاد و کمربند پارچه‌ای" width={1122} height={1402} sizes="(max-width:699px) min(92vw,54svh), min(44vw,560px)" quality={90}/>
</div>
</section>
<nav className="wrap service-links" aria-label="راهنمای خرید">
{services.map(([Icon,label,url,note])=><Link className="state" prefetch={false} key={url} href={url}><span><Icon aria-hidden/></span><strong>{label}</strong><small>{note}</small><ArrowLeft aria-hidden/></Link>)}
</nav>
    </>
  );
}
