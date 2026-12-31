// Company details used across the site. Change them here only.
export const site = {
  name: "Orix Connectronix",
  whatsapp: "919145205734", // country code + number, digits only
  phones: ["+91 91452 05734", "+91 82089 33610"],
  email: "orixconnectronix@gmail.com",
  address: "2nd Floor, Plot No. 18, No. 281/2, Kasar Amboli, Taluka Mulshi, District Pune, Maharashtra",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Kasar Amboli, Mulshi, Pune, Maharashtra",
)}`;
