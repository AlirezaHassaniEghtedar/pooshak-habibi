import { Suspense } from "react";
import OrderTracking from "@/components/OrderTracking";
export default function Tracking() {
  return (
    <Suspense>
      <OrderTracking inside />
    </Suspense>
  );
}
