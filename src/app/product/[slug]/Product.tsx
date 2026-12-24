"use client";
import { useState, useRef } from "react";
import { ZoomIn, Ruler, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { available, palette, type Product } from "@/lib/catalog";
import { addLine } from "@/lib/bag";
import { useStore } from "@/components/Store";
import { Dialog, Sizes, Swatches } from "@/components/controls";
import { Button, Price } from "@/components/ui";
import { Favorite } from "@/components/Favorite";
import { SizeGuide } from "@/components/SizeGuide";
export function Gallery({ item: p }: { item: Product }) {
  const [current, set] = useState(0),
    [zoom, show] = useState(false);
  const images = [p.image, p.detail],
    labels = [p.name, "نمای نزدیک " + p.name];
  return (
    <div className="gallery">
      <button
        className="main-photo"
        aria-label="بزرگ‌نمایی تصویر"
        onClick={() => show(true)}
      >
        <Image
          src={images[current]}
          alt={labels[current]}
          fill
          sizes="(min-width:850px) min(43vw, 68svh), min(92vw, 54svh)"
          quality={90}
          preload
        />
        <span>
          <ZoomIn />
        </span>
      </button>
      <div className="thumbs">
        {images.map((src, i) => (
          <button key={src} onClick={() => set(i)} aria-pressed={i === current}>
            <Image src={src} width={96} height={120} sizes="(min-width:850px) clamp(62px, 6vw, 96px),60px" alt={labels[i]} />
          </button>
        ))}
      </div>
      {zoom && (
        <Dialog title={labels[current]} onClose={() => show(false)}>
          <div
            className="zoom"
            tabIndex={0}
            role="region"
            aria-label="تصویر بزرگ‌شده"
          >
            {/* Load the original file on demand so zoom retains every available pixel. */}
            <img
              src={images[current]}
              width={1122}
              height={1402}
              decoding="async"
              alt={labels[current]}
            />
          </div>
        </Dialog>
      )}
    </div>
  );
}
export function Purchase({ item: p }: { item: Product }) {
  const [color, pick] = useState(p.colors[0]),
    [size, select] = useState(""),
    [guide, show] = useState(false),
    [error, warn] = useState("");
  const options = useRef<HTMLDivElement>(null);
  const { lines, setLines, open, ready } = useStore();
  const disabled = p.sizes.filter((s) => !available(p, color, s)),
    sold = disabled.length === p.sizes.length;
  function add() {
    if (!available(p, color, size)) {
      warn("ابتدا سایز را انتخاب کنید.");
      options.current?.scrollIntoView({ block: "center" });
      options.current
        ?.querySelector<HTMLButtonElement>("button.option:not([disabled])")
        ?.focus({ preventScroll: true });
      return;
    }
    const updated = addLine(lines, { slug: p.slug, color, size, qty: 1 });
    if (lines === updated) {
      warn("تعداد این کالا به سقف سبد رسیده است.");
      return;
    }
    setLines(updated);
    open("bag");
  }
  return (
    <div className="stack purchase">
      <div>
        <bdi className="caption muted latin">{p.id}</bdi>
        <h1>{p.name}</h1>
        <Price {...p} />
      </div>
      <p>{p.description}</p>
      <div>
        <p className="text-sm">رنگ انتخابی، {color}</p>
        <Swatches
          values={p.colors}
          palette={palette}
          value={color}
          onSelect={(c) => {
            pick(c);
            select("");
            warn("");
          }}
        />
        {color !== p.colors[0] && (
          <small className="muted">
            تصاویر مربوط به رنگ {p.colors[0]} هستند.
          </small>
        )}
      </div>
      <div ref={options}>
        <div className="spread mb-3">
          <span>انتخاب سایز</span>
          <button className="row text-link" onClick={() => show(true)}>
            <Ruler />
            راهنمای سایز
          </button>
        </div>
        <Sizes
          values={p.sizes}
          disabled={disabled}
          value={size}
          onSelect={(s) => {
            select(s);
            warn("");
          }}
        />
      </div>
      <div className="text-sm" aria-live="polite">
        {error ? (
          <p className="error" role="alert">
            {error}
          </p>
        ) : sold ? (
          "این رنگ موجود نیست."
        ) : size ? (
          <>
            سایز <bdi>{size}</bdi>، رنگ {color} موجود است.
          </>
        ) : disabled.length ? (
          "سایزهای خط‌خورده موجود نیستند."
        ) : (
          "همه سایزها موجودند."
        )}
      </div>
      <div className="buy-actions">
        <Button disabled={!ready || sold} onClick={add}>
          <ShoppingBag />
          {sold ? "ناموجود" : "افزودن به سبد خرید"}
        </Button>
        <Favorite name={p.name} slug={p.slug} />
      </div>
      {guide && (
        <Dialog title="راهنمای سایز" onClose={() => show(false)}>
          <SizeGuide />
        </Dialog>
      )}
    </div>
  );
}
