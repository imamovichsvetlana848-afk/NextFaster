import { OrderDynamic } from "./dynamic";
import { Suspense } from "react";

export default function OrderPage() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="mb-4 text-2xl font-bold">Order</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <OrderDynamic />
      </Suspense>
    </div>
  );
}
