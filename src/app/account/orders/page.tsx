"use client";
import { useAccount } from "../AccountShell";
import { OrderList } from "../OrderList";
export default function History() {
  return <OrderList orders={useAccount().orders} />;
}
