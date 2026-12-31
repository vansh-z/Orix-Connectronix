"use client";

import { useState } from "react";
import { groups, products } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const searchable = products.map((product) => ({
  product,
  text: [product.name, product.summary, product.keywords, ...product.uses].join(" ").toLowerCase(),
}));

export function ProductBrowser() {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = searchable.filter(({ text }) => words.every((word) => text.includes(word))).map((s) => s.product);

  return (
    <>
      <div className="finder">
        <label htmlFor="search">Search products</label>
        <input
          id="search"
          type="search"
          placeholder="Try fridge, scooter or heat"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p role="status" className={words.length ? undefined : "sr-only"}>
          {words.length > 0 && `${found.length} ${found.length === 1 ? "product" : "products"} found`}
        </p>
      </div>
      {!words.length && (
        <nav className="jump" aria-label="Product types">
          {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.name}</a>)}
        </nav>
      )}
      {groups.map((g) => {
        const items = found.filter((p) => p.group === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} id={g.id} className="group">
            <h2>{g.name}</h2>
            <p>{g.blurb}</p>
            <ul className="cards">{items.map((p) => <ProductCard key={p.slug} product={p} />)}</ul>
          </section>
        );
      })}
      {!found.length && (
        <div className="empty">
          <h2>We could not find “{query.trim()}”</h2>
          <p>Try a shorter word, or see everything. We also make wiring to order, so you can ask us on WhatsApp.</p>
          <button className="btn btn-primary" onClick={() => setQuery("")}>Show all products</button>
        </div>
      )}
    </>
  );
}
