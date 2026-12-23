"use client";
import {
  useLayoutEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { IconButton } from "./ui";
export function Dialog({
  title,
  children,
  onClose,
  side,
  className = "",
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  side?: "left" | "right";
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  useLayoutEffect(() => {
    const node = ref.current!;
    const trigger = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      className={side ? "drawer " + side : className}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dialog-head">
        <h2 id={id}>{title}</h2>
        <IconButton label="بستن" onClick={onClose}>
          <X />
        </IconButton>
      </div>
      {children}
    </dialog>
  );
}
type Choice = {
  values: string[];
  value: string;
  onSelect: (s: string) => void;
};
export function Sizes({
  values,
  value,
  onSelect,
  disabled = [],
}: Choice & { disabled?: string[] }) {
  return (
    <div className="options" dir="ltr" role="group" aria-label="اندازه">
      {values.map((v) => (
        <button
          type="button"
          key={v}
          className="option"
          disabled={disabled.includes(v)}
          aria-pressed={value === v}
          onClick={() => onSelect(v)}
        >
          {v}
        </button>
      ))}
    </div>
  );
}
export function Swatches({
  values,
  value,
  onSelect,
  palette,
}: Choice & { palette: Record<string, string> }) {
  return (
    <div className="options" role="group" aria-label="رنگ">
      {values.map((v) => (
        <button
          key={v}
          type="button"
          className="swatch"
          title={v}
          aria-label={v}
          aria-pressed={value === v}
          onClick={() => onSelect(v)}
        >
          <span style={{ backgroundColor: palette[v] }} />
        </button>
      ))}
    </div>
  );
}
export function Tabs({ items }: { items: [string, ReactNode][] }) {
  const [index, set] = useState(0),
    id = useId();
  return (
    <div className="stack">
      <div
        role="tablist"
        className="options"
        onKeyDown={(e) => {
          const offset =
            e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0;
          if (offset) {
            const next = (index + offset + items.length) % items.length;
            set(next);
            document.getElementById(id + next)?.focus();
          }
        }}
      >
        {items.map(([label], i) => (
          <button
            className="option aria-selected:underline"
            key={label}
            id={id + i}
            role="tab"
            tabIndex={i === index ? 0 : -1}
            aria-selected={i === index}
            aria-controls={id}
            onClick={() => set(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" tabIndex={0} id={id} aria-labelledby={id + index}>
        {items[index][1]}
      </div>
    </div>
  );
}
