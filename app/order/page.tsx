import type { Metadata } from "next";
import { OrderForm } from "@/components/OrderForm";

export const metadata: Metadata = { title: "My order" };

export default function OrderPage() {
  return (
    <div className="page wrap">
      <h1>My order</h1>
      <OrderForm />
    </div>
  );
}
