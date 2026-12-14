"use client";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { IconButton } from "./ui";
export function Newsletter() {
  const [done, set] = useState(false);
  return (
    <div className="signup">
      <h2>خبرنامه حبیبی</h2>
      {done ? (
        <p role="status">فرم آزمایشی تکمیل شد. ایمیلی ذخیره یا ارسال نشد.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            set(true);
          }}
        >
          <label htmlFor="mail">ایمیل آزمایشی</label>
          <div className="search-line">
            <input
              dir="ltr"
              id="mail"
              autoComplete="off"
              type="email"
              required
              placeholder="a@example.com"
            />
            <IconButton type="submit" label="عضویت آزمایشی">
              <ArrowLeft />
            </IconButton>
          </div>
          <small>نسخه نمایشی، بدون ارسال ایمیل</small>
        </form>
      )}
    </div>
  );
}
