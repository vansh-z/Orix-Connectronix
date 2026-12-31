import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToOrder } from "@/components/AddToOrder";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { formatPrice, formatUnit, getProduct, groups, products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  return { title: product?.name, description: product?.description };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const group = groups.find((g) => g.id === product.group)!;
  const related = products.filter((p) => p.group === product.group && p.slug !== product.slug).slice(0, 4);

  return (
    <div className="page wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/products">Products</Link>
        <Link href={`/products#${group.id}`}>{group.name}</Link>
      </nav>
      <div className="product">
        <Image src={product.image} alt={product.name} width={800} height={600} sizes="(max-width: 900px) 100vw, 600px" priority />
        <div>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <dl>
            <div><dt>Used for</dt><dd>{product.uses.join(", ")}</dd></div>
            <div><dt>Sold by</dt><dd>{formatUnit(product.unit)}</dd></div>
            <div>
              <dt>Price</dt>
              <dd>{product.price === undefined ? "We confirm it when you order" : `${formatPrice(product.price)} per ${formatUnit(product.unit)}`}</dd>
            </div>
          </dl>
          <AddToOrder product={{ slug: product.slug, name: product.name, unit: product.unit }} />
          <p>Not sure if this is the right one?</p>
          <WhatsAppLink text={`Hello Orix Connectronix, I have a question about: ${product.name}`}>Ask on WhatsApp</WhatsAppLink>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section">
          <h2>Similar products</h2>
          <ul className="cards">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</ul>
        </section>
      )}
    </div>
  );
}
