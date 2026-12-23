"use client";
import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Field, Button } from "@/components/ui";
import { digits } from "@/lib/format";
import { useSession } from "@/components/SessionProvider";
import { demoCode, loginPhone } from "../model";

export default function Login() {
  const { save } = useSession();
  const [phone, setPhone] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checking) {
      const result = loginPhone.safeParse(phone);
      if (!result.success) {
        setError(result.error.issues[0].message);
        return;
      }
      setPhone(result.data);
      setError("");
      setChecking(true);
      return;
    }
    const code = String(new FormData(event.currentTarget).get("code"));
    if (digits(code.trim()) !== demoCode) {
      setError("کد واردشده با کد نمایشی یکسان نیست.");
      return;
    }
    save({ phone, name: "", size: "", addresses: [] });
  }
  return (
    <div className="account-login">
      <form
        className="stack"
        autoComplete="off"
        noValidate
        onSubmit={submit}
        onChange={() => setError("")}
      >
        <h1>ورود به حساب کاربری</h1>
        {checking ? (
          <>
            <div className="spread">
              <bdi dir="ltr">{phone}</bdi>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setChecking(false);
                  setError("");
                }}
              >
                ویرایش شماره
              </button>
            </div>
            <p role="status">
              کد نمایشی <strong dir="ltr">{demoCode}</strong> است. پیامکی ارسال
              نمی‌شود.
            </p>
            <Field
              key="code"
              name="code"
              label="کد تأیید ۶ رقمی"
              autoFocus
              inputMode="numeric"
              dir="ltr"
              required
              error={error}
            />
          </>
        ) : (
          <>
            <p>
              برای ورود آزمایشی از شمارهٔ ساختگی استفاده کنید. کد تأیید را
              همین‌جا می‌بینید و پیامکی ارسال نمی‌شود.
            </p>
            <Field
              key="phone"
              name="phone"
              label="شماره موبایل"
              type="tel"
              dir="ltr"
              placeholder="09000000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              error={error}
            />
          </>
        )}
        <Button type="submit">
          {checking ? "تأیید و ورود" : "نمایش کد تأیید"}
        </Button>
        <p className="muted text-sm">
          مشخصات حساب فقط تا زمان خروج یا بستن این زبانه می‌ماند.
        </p>
      </form>
      <Image
        src="/images/detail1.webp"
        width={560}
        height={600}
        alt=""
        sizes="(min-width: 768px) 45vw, 100vw"
        loading="eager"
      />
    </div>
  );
}
