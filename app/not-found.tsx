import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page wrap empty">
      <h1>We could not find that page</h1>
      <p>The link may be old or mistyped.</p>
      <Link href="/products" className="btn btn-primary">See all products</Link>
    </div>
  );
}
