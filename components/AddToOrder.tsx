"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { setQty, useOrder } from "@/lib/order";
import { formatUnit, startQty, type Product } from "@/lib/products";
import { QtyInput } from "./QtyInput";

type Props = { product: Pick<Product, "slug" | "name" | "unit"> };

function AddButton({ product, qty, look }: Props & { qty: number; look: string }) {
  const inOrder = product.slug in useOrder();
  const justAdded = useRef(false);
  if (inOrder) {
    return (
      <Link
        href="/order"
        className="btn btn-added"
        // The button turns into this link, so keep keyboard focus on it.
        ref={(link) => {
          if (link && justAdded.current) {
            justAdded.current = false;
            link.focus();
          }
        }}
      >
        Added. View order
      </Link>
    );
  }
  return (
    <button
      className={`btn ${look}`}
      onClick={() => {
        justAdded.current = true;
        setQty(product.slug, qty);
      }}
    >
      Add to order<span className="sr-only">: {product.name}</span>
    </button>
  );
}

/** One-tap button used on product cards. */
export const QuickAdd = ({ product }: Props) => (
  <AddButton product={product} qty={startQty[product.unit]} look="btn-quiet" />
);

/** Quantity and button used on the product page. */
export function AddToOrder({ product }: Props) {
  const saved = useOrder()[product.slug];
  const [draft, setDraft] = useState(startQty[product.unit]);
  return (
    <div className="add">
      <QtyInput
        label={`How many ${formatUnit(product.unit, 2)}?`}
        value={saved ?? draft}
        onChange={(qty) => (saved ? setQty(product.slug, qty) : setDraft(qty))}
      />
      <AddButton product={product} qty={draft} look="btn-primary" />
    </div>
  );
}
