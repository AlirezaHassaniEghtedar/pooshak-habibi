import { Saved } from "./Saved";
import { Breadcrumbs } from "@/components/ui";
export const metadata = { title: "علاقه‌مندی‌ها" };
export default function Page() {
  return (
    <div className="wrap page">
      <Breadcrumbs title="علاقه‌مندی‌ها" />
      <h1 className="mb-8">علاقه‌مندی‌ها</h1>
      <Saved />
    </div>
  );
}
