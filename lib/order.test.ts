import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { orderMessage, orderTotal, parseOrder, toLines, withQty } from "./order.ts";
import { products } from "./products.ts";

test("saved orders are cleaned before use", () => {
  assert.deepEqual(parseOrder(null), {});
  assert.deepEqual(parseOrder("not json"), {});
  assert.deepEqual(parseOrder("null"), {});
  assert.deepEqual(parseOrder('{"mixer":2,"gone":1,"chimney":-1,"automobile":1.5,"generator":"3"}'), { mixer: 2 });
});

test("quantities are added, changed and removed", () => {
  const order = withQty(withQty({}, "mixer", 2), "chimney", 1);
  assert.deepEqual(Object.entries(withQty(order, "mixer", 5)), [["mixer", 5], ["chimney", 1]]);
  assert.deepEqual(withQty(order, "mixer", 0), { chimney: 1 });
  assert.deepEqual(withQty(order, "mixer", NaN), { chimney: 1 });
  assert.equal(withQty({}, "mixer", 1e9).mixer, 99999);
});

test("total needs a price on every line", () => {
  const [a, b] = products;
  assert.equal(orderTotal([{ product: { ...a, price: 120 }, qty: 2 }, { product: { ...b, price: 10 }, qty: 1 }]), 250);
  assert.equal(orderTotal([{ product: { ...a, price: 120 }, qty: 2 }, { product: { ...b, price: undefined }, qty: 1 }]), null);
});

test("order message lists every product and the customer", () => {
  const text = orderMessage(toLines({ mixer: 1, "flexible-wire": 100 }), { name: "Asha", phone: "98", town: "", note: "" });
  assert.match(text, /1\. Mixer wiring harness: 1 piece\n2\. Flexible wire: 100 metres/);
  assert.match(text, /Name: Asha\nPhone: 98$/);
});

test("catalogue has unique slugs and every image exists", () => {
  assert.equal(new Set(products.map((p) => p.slug)).size, products.length);
  for (const p of products) assert.ok(existsSync(`public${p.image}`), `missing ${p.image}`);
});
