"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { type Line, validLine } from "@/lib/bag";
import { getProduct } from "@/lib/catalog";
type Panel = "bag" | "menu" | "search" | null;
type Data = { lines: Line[]; saved: string[] };
type Store = Data & {
  ready: boolean;
  panel: Panel;
  open: (name: Panel) => void;
  setLines: (lines: Line[]) => void;
  toggle: (slug: string) => void;
  notify: (text: string) => void;
};
const Context = createContext<Store | null>(null);
export function useStore() {
  const context = useContext(Context);
  if (!context) throw Error("Missing StoreProvider");
  return context;
}
const key = "habibi.store.v1";
function read(): Data {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    return {
      lines: Array.isArray(data.lines) ? data.lines.filter(validLine) : [],
      saved: Array.isArray(data.saved)
        ? data.saved.filter((slug: string) => getProduct(slug))
        : [],
    };
  } catch {
    return { lines: [], saved: [] };
  }
}
export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, set] = useState<Data>({ lines: [], saved: [] }),
    [ready, readySet] = useState(false);
  const [panel, open] = useState<Panel>(null),
    [message, say] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const notify = useCallback((text: string) => {
    clearTimeout(timer.current);
    say(text);
    timer.current = setTimeout(() => say(""), 2400);
  }, []);
  const path = usePathname();
  useEffect(() => {
    open(null);
  }, [path]);
  useEffect(() => {
    const sync = (event?: StorageEvent) => {
      if (!event?.key || event.key === key) set(read());
    };
    sync();
    readySet(true);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("storage", sync);
      clearTimeout(timer.current);
    };
  }, []);
  function save(next: Data) {
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      notify("ذخیره در مرورگر امکان‌پذیر نیست.");
    }
  }
  function toggle(slug: string) {
    const found = data.saved.includes(slug);
    notify(found ? "از علاقه‌مندی‌ها حذف شد." : "به علاقه‌مندی‌ها اضافه شد.");
    save({
      ...data,
      saved: found
        ? data.saved.filter((s) => s !== slug)
        : [slug, ...data.saved],
    });
  }
  return (
    <Context.Provider
      value={{
        ...data,
        ready,
        panel,
        open,
        toggle,
        setLines: (lines) => save({ ...data, lines }),
        notify,
      }}
    >
      {children}
      <div className="toast" role="status">
        {message}
      </div>
    </Context.Provider>
  );
}
