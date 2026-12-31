import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { WirePicker } from "@/components/WirePicker";
import { products } from "@/lib/products";

const popularWires = ["flexible-wire", "multicore-cable", "auto-cable", "silicone-rubber-cable"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <h1>Making the right connection</h1>
            <p>
              Ready-made wiring sets for vehicles, home appliances and machines. Made in Pune since 2007.
            </p>
            <div className="actions">
              <Link href="/products" className="btn btn-primary">See all products</Link>
              <WhatsAppLink text="Hello Orix Connectronix, I need help choosing a product.">Ask on WhatsApp</WhatsAppLink>
            </div>
          </div>
          <nav aria-labelledby="picker-title">
            <h2 id="picker-title">What do you need wiring for?</h2>
            <WirePicker />
          </nav>
        </div>
      </section>

      <section className="section wrap">
        <h2>How to order</h2>
        <ol className="steps">
          <li>
            <h3>Choose your products</h3>
            <p>Tap “Add to order” on anything you need and set the quantity.</p>
          </li>
          <li>
            <h3>Send us your order</h3>
            <p>Fill in your name and phone number. Your order opens in WhatsApp or email, ready to send.</p>
          </li>
          <li>
            <h3>We confirm the price</h3>
            <p>We reply with the price and delivery date. You do not pay on this website.</p>
          </li>
        </ol>
      </section>

      <section className="section wrap">
        <h2>Wires and cables</h2>
        <p className="lead">Need loose wire? Order it by length or weight.</p>
        <ul className="cards">
          {popularWires.map((slug) => {
            const product = products.find((p) => p.slug === slug);
            return product && <ProductCard key={slug} product={product} />;
          })}
        </ul>
        <Link href="/products#wires" className="btn btn-quiet">See all wires and cables</Link>
      </section>

      <section className="custom">
        <div className="wrap">
          <Image
            src="/factory/production-line-1.jpg"
            alt="Workers assembling wiring harnesses at long benches in the Orix Connectronix factory"
            width={522}
            height={353}
            sizes="(max-width: 900px) 100vw, 522px"
          />
          <div>
            <h2>Not on the list? We can make it.</h2>
            <p>
              Send a photo of your old wiring, a sample or a drawing. We design and make harnesses to match, and test
              them in our own lab.
            </p>
            <WhatsAppLink text="Hello Orix Connectronix, I need a custom wiring harness. I will send a photo.">
              Send a photo on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
