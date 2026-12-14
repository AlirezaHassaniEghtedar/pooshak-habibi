import { fa } from "@/lib/format";
export function SizeGuide() {
  return (
    <div className="stack text-sm">
      <p>
        دور سینه، کمر و پهن‌ترین بخش باسن را با متر نرم اندازه بگیرید. متر را
        موازی زمین نگه دارید و آن را نکشید.
      </p>
      <table className="w-full text-center">
        <caption className="mb-3">جدول نمونه بر حسب سانتی‌متر</caption>
        <thead>
          <tr>
            {["سایز", "سینه", "کمر", "باسن"].map((t) => (
              <th key={t} scope="col">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {["S", "M", "L", "XL"].map((v, i) => (
            <tr key={v} className="even:bg-[var(--wash)]">
              <th scope="row" className="py-3">
                {v}
              </th>
              {[88, 68, 94].map((n) => (
                <td key={n}>
                  {fa(n + 6 * i)} تا {fa(n + 6 * i + 5)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        اندازه‌ها برای نمایش نحوه انتخاب لباس‌اند. برای خرید واقعی، جدول اختصاصی
        همان مدل لازم است. اندازه کمربند برحسب سانتی‌متر است.
      </p>
    </div>
  );
}
