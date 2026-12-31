"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { clearOrder, orderMessage, orderTotal, setQty, toLines, useOrder } from "@/lib/order";
import { formatPrice, formatUnit } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";
import { QtyInput } from "./QtyInput";
import { WhatsAppIcon } from "./WhatsAppLink";

export function OrderForm() {
  const lines = toLines(useOrder());
  const [openedIn, setOpenedIn] = useState<"WhatsApp" | "email" | null>(null);

  if (!lines.length) {
    return (
      <div className="empty">
        <h2>Your order is empty</h2>
        <p>Choose a product and tap “Add to order”. It will show up here.</p>
        <Link href="/products" className="btn btn-primary">See all products</Link>
      </div>
    );
  }

  const total = orderTotal(lines);

  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const text = orderMessage(lines, {
      name: field("name"),
      phone: field("phone"),
      town: field("town"),
      note: field("note"),
    });
    const { submitter } = e.nativeEvent as SubmitEvent;
    if (submitter instanceof HTMLButtonElement && submitter.value === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("New order from website")}&body=${encodeURIComponent(text.replaceAll("\n", "\r\n"))}`;
      setOpenedIn("email");
    } else {
      window.open(whatsappLink(text), "_blank", "noopener");
      setOpenedIn("WhatsApp");
    }
  }

  return (
    <div className="order">
      <section aria-labelledby="items">
        <h2 id="items">Products</h2>
        <ul className="lines">
          {lines.map(({ product, qty }) => (
            <li key={product.slug}>
              <Image src={product.image} alt="" width={96} height={72} />
              <div className="line-name">
                <Link href={`/products/${product.slug}`}>{product.name}</Link>
                {product.price !== undefined && <span>{formatPrice(product.price * qty)}</span>}
              </div>
              <div className="line-qty">
                <QtyInput label={`Quantity of ${product.name}`} hideLabel value={qty} onChange={(n) => setQty(product.slug, n)} />
                <span>{formatUnit(product.unit, qty)}</span>
              </div>
              <button className="remove" onClick={() => setQty(product.slug, 0)}>
                Remove<span className="sr-only"> {product.name}</span>
              </button>
            </li>
          ))}
        </ul>
        {total !== null && <p className="total">Total: <strong>{formatPrice(total)}</strong></p>}
        <Link href="/products">Add more products</Link>
      </section>

      <section aria-labelledby="details">
        <h2 id="details">Your details</h2>
        <form onSubmit={send}>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>
            Phone number
            <input name="phone" type="tel" autoComplete="tel" required pattern="[\d+ \-]{10,16}" title="Enter a phone number with at least 10 digits" />
          </label>
          <label>Town or city (optional)<input name="town" autoComplete="address-level2" /></label>
          <label>Anything else we should know? (optional)<textarea name="note" rows={3} /></label>
          <p>You do not pay on this website. We will reply with the price and delivery date.</p>
          <button className="btn btn-whatsapp" value="whatsapp"><WhatsAppIcon /> Send order on WhatsApp</button>
          <button className="btn btn-quiet" value="email">Send by email instead</button>
        </form>
        <div role="status">
          {openedIn && (
            <div className="sent">
              <p><strong>One more step.</strong> Your order is written in {openedIn}. Press send there so it reaches us.</p>
              <button className="btn btn-quiet" onClick={clearOrder}>I have sent it. Clear my order</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
