"use client";
import { SupportChat } from "@/components/SupportChat";
import { BackToTop } from "@/components/BackToTop";
import { useState } from "react";
import { Dialog, Sizes, Swatches, Tabs } from "@/components/controls";
import { Button, Field, Select, Check, Accordion } from "@/components/ui";
import { useStore } from "@/components/Store";
import { AccountMenu } from "@/components/AccountMenu";
import { VerificationCode, emptyCode } from "@/components/VerificationCode";
export default function Demo() {
  const [code, setCode] = useState(emptyCode);
  const { open } = useStore();
  const [show, set] = useState(false),
    [size, select] = useState("M"),
    [color, pick] = useState("زیتونی");
  return (
    <section className="stack">
      <h2>کنترل‌ها و انتخاب‌ها</h2>
      <div className="row">
        <div className="relative account-example">
          <AccountMenu onOpen={() => open(null)} />
        </div>
        <Button variant="outline-btn" onClick={() => open("search")}>
          جست‌وجوی محصول
        </Button>
      </div>
      <div className="row">
        <Button onClick={() => set(true)}>باز کردن پنجره</Button>
        <Button variant="outline-btn" onClick={() => set(true)}>
          گزینه دوم
        </Button>
        <Button disabled>غیرفعال</Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Field name="name" label="نام" placeholder="نام خود را بنویسید" />
        <Field name="phone" label="همراه" error="شماره را کامل وارد کنید." />
        <Select label="ترتیب">
          <option>جدیدترین</option>
          <option>کمترین قیمت</option>
        </Select>
        <div>
          <Check label="فقط موجود" />
          <Check name="method" type="radio" label="ارسال عادی" />
        </div>
      </div>
      <div className="row">
        <SupportChat example />
        <BackToTop example />
        بازگشت به بالای صفحه
      </div>
      <VerificationCode value={code} onChange={setCode} />
      <Swatches
        values={["زیتونی", "شنی"]}
        palette={{ زیتونی: "var(--accent)", شنی: "var(--sand)" }}
        value={color}
        onSelect={pick}
      />
      {color}
      <Sizes
        values={["S", "M", "L", "XL"]}
        value={size}
        onSelect={select}
        disabled={["XL"]}
      />
      <Tabs
        items={[
          ["مشخصات", "پارچه لینن"],
          ["نگهداری", "شست‌وشو با آب سرد"],
        ]}
      />
      <Accordion title="راهنمای انتخاب">
        اندازه دلخواهتان را انتخاب کنید.
      </Accordion>
      {show && (
        <Dialog title="انتخاب شما" onClose={() => set(false)}>
          {color} · {size}
        </Dialog>
      )}
    </section>
  );
}
