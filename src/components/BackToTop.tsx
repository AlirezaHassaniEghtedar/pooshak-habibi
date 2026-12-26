"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ example = false }: { example?: boolean }) {
  const [visible, setVisible] = useState(example);
  const returning = useRef(false);
  useEffect(() => {
    function update() {
      setVisible(
        example || window.scrollY >= Math.min(600, window.innerHeight),
      );
      if (returning.current && window.scrollY <= 1) {
        returning.current = false;
        document.getElementById("main")?.focus({ preventScroll: true });
      }
    }
    function interrupt() {
      returning.current = false;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
    };
  }, [example]);
  return visible ? (
    <button
      className="float-button back-top"
      type="button"
      aria-label="بازگشت به بالای صفحه"
      onClick={() => {
        returning.current = true;
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
        if (window.scrollY <= 1) {
          returning.current = false;
          document.getElementById("main")?.focus({ preventScroll: true });
        }
      }}
    >
      <ArrowUp aria-hidden />
    </button>
  ) : null;
}
