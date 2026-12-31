import type { Metadata } from "next";
import { ProductBrowser } from "@/components/ProductBrowser";

export const metadata: Metadata = {
  title: "Products",
  description: "Wiring harnesses for vehicles, appliances and machines, plus wires and cables by the metre.",
};

export default function ProductsPage() {
  return (
    <div className="page wrap">
      <h1>Products</h1>
      <ProductBrowser />
    </div>
  );
}
