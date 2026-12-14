import Link from "next/link";
export const metadata = { title: "صفحه پیدا نشد" };
export default function Missing() {
  return (
    <div className="wrap empty">
      <h1>۴۰۴ · صفحه پیدا نشد</h1>
      <p>این نشانی در فروشگاه وجود ندارد.</p>
      <Link className="btn" href="/shop">
        بازگشت به فروشگاه
      </Link>
    </div>
  );
}
