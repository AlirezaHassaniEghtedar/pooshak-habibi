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
    precompressed: true,
    alt: "پولوشرت بافت روشن مردانه",
    title: "بافت‌های سبک",
    copy: "برای روزهایی که یک لایه کافی است.",
    action: "مشاهده لباس‌های مردانه",
    href: "/category/men",
  },
];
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
        {index === 0 && !study ? (
          <picture>
            <source media="(max-width:699px)" srcSet="/images/mobile.webp" />
            <img
              src="/images/hero.webp"
              fetchPriority="high"
              alt={slide.alt}
              width={1962}
              height={801}
            />
          </picture>
        ) : (
          <Image
            src={study ? "/images/p1.webp" : slide.image}
            alt={slide.alt}
            fill
            unoptimized={!study && slide.precompressed}
            quality={85}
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
