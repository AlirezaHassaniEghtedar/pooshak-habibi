"use client";
import { Button } from "@/components/ui";
export default function ErrorPage({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <div role="alert" className="wrap empty">
      <h1>صفحه بارگذاری نشد</h1>
      <p>اتصال را بررسی و دوباره تلاش کنید.</p>
      <Button onClick={retry}>تلاش دوباره</Button>
    </div>
  );
}
