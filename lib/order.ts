import { useSyncExternalStore } from "react";
import { formatPrice, formatUnit, getProduct, type Product } from "./products.ts";

// The order lives in the visitor's browser: { "product-slug": quantity }.
export type Order = Record<string, number>;
export type Line = { product: Product; qty: number };
export type Customer = { name: string; phone: string; town: string; note: string };

const KEY = "orix-order";
const MAX_QTY = 99999;

/** Reads saved text. Drops unknown products and bad quantities. */
export function parseOrder(raw: string | null): Order {
  try {
    const saved: unknown = JSON.parse(raw ?? "{}");
    if (typeof saved !== "object" || saved === null) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([slug, qty]) => getProduct(slug) && Number.isInteger(qty) && qty >= 1 && qty <= MAX_QTY,
      ),
    );
  } catch {
    return {};
  }
}

/** Quantity 0 removes the product. */
export function withQty(order: Order, slug: string, qty: number): Order {
  const { [slug]: _, ...rest } = order;
  const whole = Math.min(MAX_QTY, Math.floor(qty) || 0);
  if (whole < 1) return rest;
  return slug in order ? { ...order, [slug]: whole } : { ...rest, [slug]: whole };
}

export const toLines = (order: Order): Line[] =>
  Object.entries(order).flatMap(([slug, qty]) => {
    const product = getProduct(slug);
    return product ? [{ product, qty }] : [];
  });

/** Total in rupees, or null when any product has no price yet. */
export function orderTotal(lines: Line[]): number | null {
  let total = 0;
  for (const { product, qty } of lines) {
    if (product.price === undefined) return null;
    total += product.price * qty;
  }
  return total;
}

export function orderMessage(lines: Line[], customer: Customer): string {
  const total = orderTotal(lines);
  return [
    "Hello Orix Connectronix, I would like to order:",
    "",
    ...lines.map(({ product, qty }, i) => `${i + 1}. ${product.name}: ${qty} ${formatUnit(product.unit, qty)}`),
    "",
    total === null ? "Please send me the price and delivery date." : `Total shown on website: ${formatPrice(total)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    ...(customer.town ? [`Town or city: ${customer.town}`] : []),
    ...(customer.note ? [`Note: ${customer.note}`] : []),
  ].join("\n");
}

// Small browser store, so every part of the page shows the same order.
const EMPTY: Order = {};
const listeners = new Set<() => void>();
let current: Order | undefined;

function read(): Order {
  if (current) return current;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {} // storage blocked: the order lasts until the tab closes
  return (current = parseOrder(raw));
}

function write(next: Order) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    current = undefined; // changed in another tab
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

export const useOrder = () => useSyncExternalStore(subscribe, read, () => EMPTY);
export const setQty = (slug: string, qty: number) => write(withQty(read(), slug, qty));
export const clearOrder = () => write({});
