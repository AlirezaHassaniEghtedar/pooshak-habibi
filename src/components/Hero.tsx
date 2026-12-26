"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { IconButton } from "./ui";
const slides = [
  {
    image: "/images/hero.webp",
    alt: "کت شیری و پیراهن شکلاتی کنار دیوار آفتاب‌گیر",
    title: "سادگی، همیشه ماندگار است.",
    copy: "پوششی برای هر روز، استایلی برای خودت.",
    action: "مشاهده مجموعه جدید",
    href: "/collections/new",
  },
  {
    image: "/images/studio.webp",
    alt: "ترکیب شال روشن و بارانی زیتونی در حیاط",
    title: "به رنگِ خاک و زیتون",
    copy: "رنگ‌های گرم و بافت‌های نرم، کنار هم.",
    action: "کشف مجموعه",
    href: "/collections/earth",
  },
  {
    image: "/images/knit-hero.webp",
    alt: "پولوشرت بافت روشن مردانه",
    title: "بافت‌های سبک",
    copy: "برای روزهایی که یک لایه کافی است.",
    action: "مشاهده لباس‌های مردانه",
    href: "/category/men",
  },
];
// With object-fit: cover, tall frames draw more pixels than the visible width.
// Two thirds of the phone hero height, capped at 75svh in home.css.
const portraitSizes = "max(100vw, min(50svh, clamp(352px, 45.34svh, 433.34px)))";
// The 3840:1400 artwork must also cover the taller 386px campaign (max 82svh).
const wideSizes = "max(100vw, min(225svh, 1060px))";

function mobileSrcSet(format: "avif" | "webp") {
  return [480, 768, 828, 1024]
    .map((w) => `/images/mobile${w === 1024 ? "" : "-" + w}.${format} ${w}w`)
    .join(", ");
}

export function CampaignImage({
  src,
  alt,
  first = false,
}: {
  src: string;
  alt: string;
  first?: boolean;
}) {
  const key = src.slice(0, -5);
  const portrait = first ? mobileSrcSet("webp") : key + "-compact.webp";
  const landscape = [1280, 1920, 2160, 2880, 3840]
    .map((w) => (w === 3840 ? src : key + "-" + w + ".webp") + " " + w + "w")
    .join(", ");
  return (
    <picture>
      {first && (
        <source
          type="image/avif"
          media="(max-width:699px)"
          sizes={portraitSizes}
          srcSet={mobileSrcSet("avif")}
        />
      )}
      <source
        media="(max-width:699px)"
        sizes={first ? portraitSizes : undefined}
        srcSet={portrait}
      />
      <img
        src={src}
        srcSet={landscape}
        sizes={wideSizes}
        width={3840}
        height={1400}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : "auto"}
        alt={alt}
      />
    </picture>
  );
}
export function Hero({ study = false }: { study?: boolean }) {
  const [index, set] = useState(0),
    slide = slides[index];
  return (
    <section
      aria-label="مجموعه‌های حبیبی"
      aria-roledescription="اسلایدشو"
      className={"hero " + (study ? "study " : "") + "slide" + index}
    >
      <div className="hero-img" key={slide.image}>
        {!study ? (
          <CampaignImage
            src={slide.image}
            alt={slide.alt}
            first={index === 0}
          />
        ) : (
          <Image
            src="/images/p1.webp"
            alt={slide.alt}
            fill
            quality={90}
            sizes="100vw"
            preload={index === 0}
          />
        )}
      </div>
      {study && (
        <div className="cut">
          <Image src="/images/detail1.webp" alt="کت لینن" fill sizes="20vw" />
        </div>
      )}
      <div className="hero-copy" aria-live="polite" key={index}>
        <h1>{slide.title}</h1>
        <p>{slide.copy}</p>
        <div className="hero-actions">
          <Link href={slide.href} className={"btn " + (study ? "" : "light")}>
            {slide.action}
            <ArrowLeft aria-hidden />
          </Link>
          <Link prefetch={false} className="text-link" href="/shop">
            مشاهده همه محصولات
          </Link>
        </div>
      </div>
      <div className="hero-controls" dir="ltr">
        <IconButton label="اسلاید بعدی" onClick={() => set((index + 1) % 3)}>
          <ArrowLeft />
        </IconButton>
        <IconButton label="اسلاید قبلی" onClick={() => set((index + 2) % 3)}>
          <ArrowRight />
        </IconButton>
      </div>
      <div className="progress">
        {slides.map((s, i) => (
          <button
            key={s.href}
            aria-label={s.title}
            aria-current={i === index}
            onClick={() => set(i)}
          />
        ))}
      </div>
    </section>
  );
}
