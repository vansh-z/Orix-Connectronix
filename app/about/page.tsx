import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About us",
  description: "Orix Connectronix has made wiring harnesses in Pirangut, Pune since 2007. ISO 9001:2015 certified.",
};

const photos = [
  { src: "/factory/production-line-1.jpg", caption: "Production line 1" },
  { src: "/factory/production-line-2.jpg", caption: "Production line 2" },
  { src: "/factory/testing-lab.jpg", caption: "Testing lab" },
];

const reasons = [
  ["Everything in one place", "Harnesses, connectors, wires and cables from a single supplier."],
  ["Made to your needs", "We change length, colour and plugs to suit your machine."],
  ["Checked for quality", "Products are tested in our own lab before delivery."],
  ["Clear, honest pricing", "You know the price before you say yes."],
  ["On-time delivery", "We agree a date with you and work to it."],
];

export default function AboutPage() {
  return (
    <div className="page wrap about">
      <h1>We make wiring, and we make it well</h1>
      <p className="lead">
        Orix Connectronix is a partnership firm that has supplied wiring harnesses to the electronics and automobile
        industries since 2007. We work from a 2,000 sq. ft. factory in Pirangut, a leading industrial area near Pune, and
        we are ISO 9001:2015 certified.
      </p>
      <ul className="photos">
        {photos.map(({ src, caption }) => (
          <li key={src}>
            <figure>
              <Image src={src} alt="" width={522} height={353} sizes="(max-width: 700px) 100vw, 380px" />
              <figcaption>{caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <section className="section">
        <h2>Why customers choose us</h2>
        <dl className="reasons">
          {reasons.map(([title, text]) => (
            <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
          ))}
        </dl>
      </section>
      <section className="section two-col">
        <div>
          <h2>Our machines</h2>
          <p>
            We cut, strip and crimp wire on our own machines. We use push-pull testers to check that plugs hold,
            and continuity testers to check that wires are connected.
          </p>
        </div>
        <div>
          <h2>Our wires and cables</h2>
          <p>
            Our wires and cables are made by Prism Industries, a cable maker at the same address in Kasar Amboli that
            started in 1996.
          </p>
        </div>
      </section>
      <Link href="/products" className="btn btn-primary">See all products</Link>
    </div>
  );
}
