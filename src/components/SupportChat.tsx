"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Minus, RotateCcw, SendHorizontal } from "lucide-react";
import { Brand } from "./Brand";
import { IconButton } from "./ui";
import { useStore } from "./Store";
import { readOrders } from "@/lib/orders";
import { toman } from "@/lib/format";
import {
  answerSupport,
  chatKey,
  historySnapshot,
  messageLimit,
  restoreChat,
  suggestions,
} from "@/lib/support";

const clock = new Intl.DateTimeFormat("fa-IR", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
type Message = ReturnType<typeof answerSupport>;

export function SupportChat({ example = false }: { example?: boolean }) {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState("");
  const [ready, setReady] = useState(false);
  const { panel } = useStore();
  const path = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const latest = history.at(-1);
  const id = example ? "example-support" : "store-support";
  function close() {
    dialog.current?.close();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!example)
      try {
        setHistory(restoreChat(sessionStorage.getItem(chatKey)));
      } catch {
        /* Memory only. */
      }
    setReady(true);
    return () => window.clearTimeout(timer.current);
  }, [example]);
  useEffect(() => {
    setOpen(false);
  }, [path, panel]);
  useLayoutEffect(() => {
    const node = dialog.current;
    if (!node || !open) return;
    const small = matchMedia("(max-width:699px)");
    function display() {
      if (!node) return;
      if (node.open) node.close();
      if (small.matches) node.showModal();
      else node.show();
      input.current?.focus({ preventScroll: true });
    }
    display();
    small.addEventListener("change", display);
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !document.querySelector("dialog:modal")) {
        e.preventDefault();
        close();
      }
    }
    document.addEventListener("keydown", escape);
    return () => {
      small.removeEventListener("change", display);
      document.removeEventListener("keydown", escape);
      node.close();
    };
  }, [open]);
  useLayoutEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [open, pending, history]);
  function update(next: Message[]) {
    setHistory(next);
    if (!example)
      try {
        if (next.length) sessionStorage.setItem(chatKey, historySnapshot(next));
        else sessionStorage.removeItem(chatKey);
      } catch {
        /* Still usable when storage is blocked. */
      }
  }
  function send(raw: string) {
    const question = raw.trim().slice(0, messageLimit);
    if (!question || pending) return;
    setDraft("");
    setPending(question);
    input.current?.focus({ preventScroll: true });
    timer.current = window.setTimeout(
      () => {
        update([...history.slice(-19), answerSupport(question, readOrders())]);
        setPending("");
      },
      600 + Math.floor(Math.random() * 601),
    );
  }
  function restart() {
    window.clearTimeout(timer.current);
    update([]);
    setDraft("");
    setPending("");
    input.current?.focus();
  }
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="float-button support-launch"
        aria-label={example ? "نمونهٔ گفت‌وگو" : "گفت‌وگو با پشتیبانی"}
        aria-haspopup="dialog"
        aria-expanded={open}
        disabled={!ready}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <MessageCircle aria-hidden />
        <span>پشتیبانی</span>
      </button>
      {open && (
        <dialog
          className="support-panel"
          ref={dialog}
          aria-labelledby={id}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
        >
          <header>
            <Brand size={92} />
            <div>
              <h2 id={id}>پشتیبانی پوشاک حبیبی</h2>
              <p>پاسخ‌گوی نمایشی</p>
            </div>
            <IconButton label="کوچک کردن گفت‌وگو" onClick={close}>
              <Minus />
            </IconButton>
          </header>
          <div className="chat-tools">
            <small>گفت‌وگو آزمایشی است. اطلاعات شخصی ننویسید.</small>
            <button type="button" onClick={restart}>
              <RotateCcw aria-hidden />
              شروع دوباره
            </button>
          </div>
          <div
            className="messages"
            ref={log}
            role="log"
            aria-live="polite"
            aria-label="پیام‌های پشتیبانی"
          >
            <p className="bubble">سلام، خوش آمدید! چطور می‌توانم کمکتان کنم؟</p>
            {history.map((entry, i) => (
              <div className="exchange" key={entry.time + "-" + i}>
                <p className="bubble mine">
                  <bdi>{entry.question}</bdi>
                  <time>{clock.format(entry.time)}</time>
                </p>
                <div className="bubble">
                  <p>{entry.text}</p>
                  {entry.link && (
                    <Link
                      href={entry.link[0]}
                      prefetch={false}
                      className="text-link"
                      onClick={() => setOpen(false)}
                    >
                      {entry.link[1]}
                    </Link>
                  )}
                  {entry.items.map((item) => (
                    <Link
                      className="chat-product"
                      key={item.slug}
                      prefetch={false}
                      href={"/product/" + item.slug}
                      onClick={() => setOpen(false)}
                    >
                      <Image src={item.image} width={48} height={60} alt="" />
                      <span>
                        {item.name}
                        <small>{toman(item.price)}</small>
                      </span>
                    </Link>
                  ))}
                  <time>{clock.format(entry.time)}</time>
                </div>
              </div>
            ))}
            {pending ? (
              <>
                <p className="bubble mine">
                  <bdi>{pending}</bdi>
                </p>
                <p className="bubble">در حال نوشتن…</p>
              </>
            ) : (
              <div className="chat-chips">
                {(latest?.chips ?? suggestions).map((label) => (
                  <button type="button" key={label} onClick={() => send(label)}>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(draft);
            }}
          >
            <input
              type="text"
              ref={input}
              dir="rtl"
              autoComplete="off"
              aria-label="پیام شما"
              placeholder="پیام خود را بنویسید…"
              maxLength={messageLimit}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <IconButton
              type="submit"
              label="ارسال پیام"
              disabled={!!pending || !draft.trim()}
            >
              <SendHorizontal />
            </IconButton>
          </form>
        </dialog>
      )}
    </>
  );
}
