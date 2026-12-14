import Checkout from "./Checkout";
import { Breadcrumbs } from "@/components/ui";
import "./checkout.css";
export const metadata = { title: "تکمیل سفارش" };
export default function Page() {
  return (
    <div className="wrap page">
      <Breadcrumbs parents={[["سبد خرید", "/cart"]]} title="تکمیل سفارش" />
      <h1>تکمیل سفارش</h1>
      <Checkout />
    </div>
  );
}
