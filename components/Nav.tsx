"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOrder } from "@/lib/order";

const links = [
  ["/products", "Products"],
  ["/about", "About us"],
  ["/contact", "Contact"],
] as const;

export function Nav() {
  const path = usePathname();
  const count = Object.keys(useOrder()).length;
  return (
    <nav aria-label="Main">
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
      <Link href="/order" className="order-link" aria-current={path === "/order" ? "page" : undefined}>
        My order <span className="count" aria-label={`${count} ${count === 1 ? "product" : "products"}`}>{count}</span>
      </Link>
    </nav>
  );
}
