import { Receipt } from "./Receipt";
export const metadata = { title: "تأیید سفارش آزمایشی" };
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <Receipt id={(await params).id} />;
}
