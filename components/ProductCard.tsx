import Image from "next/image";
import Link from "next/link";
import { formatPrice, formatUnit, type Product } from "@/lib/products";
import { QuickAdd } from "./AddToOrder";

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="card">
      <Link href={`/products/${product.slug}`}>
        <Image src={product.image} alt="" width={400} height={300} sizes="(max-width: 700px) 50vw, 300px" />
        <h3>{product.name}</h3>
      </Link>
      <p>{product.summary}</p>
      {product.price !== undefined && (
        <p className="price">{formatPrice(product.price)} per {formatUnit(product.unit)}</p>
      )}
      <QuickAdd product={product} />
    </li>
  );
}
