import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { mapLink, site, whatsappLink } from "@/lib/site";
import "./globals.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Orix Connectronix | Wiring harnesses, wires and cables from Pune",
    template: "%s | Orix Connectronix",
  },
  description:
    "Ready-made wiring harnesses for vehicles, home appliances and machines, plus wires and cables. Choose what you need and order on WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#2e3192" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={anek.className}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="logo">
              <Image src="/logo.svg" alt="Orix Connectronix, home" width={179} height={65} priority />
            </Link>
            <Nav />
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap">
            <div>
              <h2>{site.name}</h2>
              <p>Making the right connection since 2007.</p>
            </div>
            <div>
              <h2>Talk to us</h2>
              <ul>
                <li><a href={whatsappLink("Hello Orix Connectronix, I have a question.")}>WhatsApp</a></li>
                {site.phones.map((phone) => (
                  <li key={phone}><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></li>
                ))}
                <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              </ul>
            </div>
            <div>
              <h2>Visit us</h2>
              <address>{site.address}</address>
              <a href={mapLink}>Open in Google Maps</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
