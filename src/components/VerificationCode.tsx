"use client";
import { useRef } from "react";
import { digits, fa } from "@/lib/format";

export const emptyCode = () => Array<string>(6).fill("");

export function VerificationCode({
  value,
  onChange,
  error,
  autoFocus = false,
  disabled = false,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  error?: string;
  autoFocus?: boolean;
  disabled?: boolean;
}) {
  const cells = useRef<(HTMLInputElement | null)[]>([]);
  function focus(i: number) {
    cells.current[i]?.focus();
    cells.current[i]?.select();
  }
  function enter(index: number, raw: string) {
    const sequence = digits(raw).replace(/\D/g, "").slice(0, 6);
    if (raw && !sequence) return;
    const next = [...value];
    const start = sequence.length === 6 ? 0 : index;
    if (!sequence) next[start] = "";
    for (let j = 0; j < sequence.length && start + j < 6; j++)
      next[start + j] = sequence[j];
    onChange(next);
    focus(Math.min(5, start + sequence.length));
  }
  return (
    <fieldset disabled={disabled} className="verification">
      <legend>کد تأیید ۶ رقمی</legend>
      <div dir="ltr">
        {value.map((v, i) => (
          <input
            className="input"
            id={i ? "code-" + i : "code"}
            key={i}
            ref={(node) => {
              cells.current[i] = node;
            }}
            aria-label={"رقم " + fa(i + 1) + " از ۶"}
            aria-invalid={!!error}
            aria-describedby={error ? "code-error" : undefined}
            autoFocus={autoFocus && i === 0}
            autoComplete={i === 0 ? "one-time-code" : "off"}
            inputMode="numeric"
            value={v}
            onFocus={(e) => e.target.select()}
            onClick={(e) => e.currentTarget.select()}
            onChange={(e) => enter(i, e.target.value)}
            onPaste={(e) => {
              e.preventDefault();
              enter(i, e.clipboardData.getData("text"));
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !v && i > 0) {
                e.preventDefault();
                enter(i - 1, "");
              }
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                focus(i + (e.key === "ArrowLeft" ? -1 : 1));
              }
            }}
          />
        ))}
      </div>
      {error && (
        <p id="code-error" role="alert" className="error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
