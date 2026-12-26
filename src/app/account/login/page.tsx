"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Smartphone, RotateCcw, PencilLine } from "lucide-react";
import { Brand } from "@/components/Brand";
import { Button, Field } from "@/components/ui";
import { emptyCode, VerificationCode } from "@/components/VerificationCode";
import { digits, fa } from "@/lib/format";
import { useSession } from "@/components/SessionProvider";
import { useStore } from "@/components/Store";
import { demoCode, loginPhone } from "../model";

export default function Login() {
  const { save } = useSession(),
    { notify } = useStore();
  const [phone, setPhone] = useState(""),
    [code, setCode] = useState(emptyCode);
  const [deadline, setDeadline] = useState(0),
    [remaining, setRemaining] = useState(0);
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const pending = useRef<number | undefined>(undefined);
  const checking = deadline !== 0;
  useEffect(() => () => window.clearTimeout(pending.current), []);
  useEffect(() => {
    if (!deadline) return;
    const timer = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (!left) window.clearInterval(timer);
    }, 500);
    return () => window.clearInterval(timer);
  }, [deadline]);
  function send() {
    setError("");
    setCode(emptyCode());
    setDeadline(Date.now() + 30000);
    setRemaining(30);
    if (checking) {
      document.getElementById("code")?.focus();
      notify("کد نمایشی دوباره آماده شد");
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (!checking) {
      const result = loginPhone.safeParse(phone);
      if (!result.success) {
        setError(result.error.issues[0].message);
        document.getElementById("phone")?.focus();
        return;
      }
      setPhone(result.data);
      send();
      return;
    }
    if (code.join("") !== demoCode) {
      setError(
        code.includes("")
          ? "هر شش رقم کد را وارد کنید."
          : "کد واردشده با کد نمایشی یکسان نیست.",
      );
      const first = code.indexOf("");
      document.getElementById(first > 0 ? "code-" + first : "code")?.focus();
      return;
    }
    setBusy(true);
    pending.current = window.setTimeout(() => {
      if (save({ phone, name: "", size: "", addresses: [] }))
        notify("با موفقیت وارد شدید");
      else {
        setBusy(false);
        setError("ذخیرهٔ نشست در این زبانه ممکن نیست.");
      }
    }, 300);
  }
  return (
    <div className="account-login">
      <form className="stack" noValidate onSubmit={submit} aria-busy={busy}>
        <div className="login-heading">
          <Brand size={150} />
          <div className="login-stage">
            مرحلهٔ {fa(checking ? 2 : 1)} از ۲ <span />
            <span data-active={checking} />
          </div>
          <h1>{checking ? "تأیید شماره موبایل" : "ورود به حساب کاربری"}</h1>
        </div>
        {checking ? (
          <>
            <div className="spread login-number">
              <bdi dir="ltr">{phone}</bdi>
              <button
                className="text-link"
                type="button"
                disabled={busy}
                onClick={() => {
                  setDeadline(0);
                  setError("");
                }}
              >
                <PencilLine />
                ویرایش شماره
              </button>
            </div>
            <p className="demo-code" role="status">
              کد نمایشی <strong dir="ltr">{demoCode}</strong>
            </p>
            <VerificationCode
              autoFocus
              value={code}
              onChange={(next) => {
                setCode(next);
                setError("");
              }}
              error={error}
              disabled={busy}
            />
            <button
              className="text-link resend"
              type="button"
              disabled={remaining > 0 || busy}
              onClick={send}
            >
              <RotateCcw /> ارسال دوباره{" "}
              {remaining > 0 && "(" + fa(remaining) + " ثانیه)"}
            </button>
          </>
        ) : (
          <>
            <p className="muted">
              شماره‌ای ساختگی وارد کنید. کد را همین‌جا می‌بینید و پیامکی ارسال
              نمی‌شود.
            </p>
            <div className="login-phone">
              <Field
                autoFocus
                name="phone"
                label="شماره موبایل"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                dir="ltr"
                placeholder="09000000000"
                value={phone}
                onChange={(e) => {
                  setPhone(digits(e.target.value));
                  setError("");
                }}
                required
                error={error}
              />
              <Smartphone aria-hidden />
            </div>
          </>
        )}
        <Button type="submit" disabled={busy}>
          {busy ? "در حال ورود…" : checking ? "تأیید و ورود" : "نمایش کد تأیید"}
        </Button>
        <p className="muted text-sm">
          مشخصات حساب فقط در این زبانه نگهداری می‌شود.
        </p>
      </form>
    </div>
  );
}
