import type { ReactNode } from "react";
import { AccountShell } from "./AccountShell";
import "./account.css";

export const metadata = { title: "حساب کاربری" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="wrap page account">
      <AccountShell>{children}</AccountShell>
    </div>
  );
}
