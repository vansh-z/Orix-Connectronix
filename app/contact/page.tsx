import type { Metadata } from "next";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { mapLink, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email Orix Connectronix, or visit us in Kasar Amboli, Pune.",
};

export default function ContactPage() {
  return (
    <div className="page wrap">
      <h1>Contact us</h1>
      <p className="lead">WhatsApp is the easiest way to reach us. You can send photos of the wiring you need.</p>
      <WhatsAppLink text="Hello Orix Connectronix, I have a question.">Message us on WhatsApp</WhatsAppLink>
      <dl className="contact">
        <div>
          <dt>Call</dt>
          {site.phones.map((phone) => (
            <dd key={phone}><a href={`tel:${phone.replaceAll(" ", "")}`}>{phone}</a></dd>
          ))}
        </div>
        <div>
          <dt>Email</dt>
          <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
        </div>
        <div>
          <dt>Visit</dt>
          <dd><address>{site.address}</address></dd>
          <dd><a href={mapLink}>Open in Google Maps</a></dd>
        </div>
      </dl>
    </div>
  );
}
