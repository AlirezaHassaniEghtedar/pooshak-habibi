import { Cart } from "@/components/Cart";
import { Breadcrumbs } from "@/components/ui";
export const metadata = { title: "سبد خرید" };
export default function Page() {
  return (
    <div className="wrap page">
      <Breadcrumbs title="سبد خرید" />
      <h1 className="mb-8">سبد خرید</h1>
      <Cart />
    </div>
  );
}
