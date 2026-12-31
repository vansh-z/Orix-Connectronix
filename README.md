# Orix Connectronix website

A shop-style website for Orix Connectronix: wiring harnesses, wires and cables.

Visitors choose products, set quantities and send the order by WhatsApp or email. There is no backend, no login and no online payment. The order is kept in the visitor's own browser until they clear it.

Built with [Next.js](https://nextjs.org), React and TypeScript. Every page is generated in advance, so the site loads fast.

## Install and run

You need [Node.js](https://nodejs.org) 22.18 or newer.

```bash
git clone git@github.com:vansh-z/Orix-Connectronix.git
cd Orix-Connectronix
npm install
npm run dev
```

Open <http://localhost:3000>. The page updates as you edit files.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site while you work on it |
| `npm run build` | Checks the code and builds the final site |
| `npm start` | Runs the built site (run `npm run build` first) |
| `npm test` | Checks the order logic and the product list |

## Change the content

| To change | Edit |
| --- | --- |
| Products, descriptions, units, prices | `lib/products.ts` |
| WhatsApp number, phones, email, address | `lib/site.ts` |
| Product pictures | `public/products/` |
| Logo | `public/logo.svg` |
| Browser tab icon | `app/icon.svg` |
| Factory photos | `public/factory/` |
| Colours, sizes and spacing | `app/globals.css` (colours are at the top) |
| Page text | `app/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx` |

### Replace a placeholder picture with a photo

The product pictures are drawings that stand in until real photos are ready.

1. Save the photo in `public/products/`, for example `mixer.jpg`. A 4:3 photo at least 1200 px wide works best.
2. In `lib/products.ts`, change that product's `image` to `"/products/mixer.jpg"`.

Next.js resizes and compresses photos automatically.

### Add prices

Products have no price yet, so the site says the price is confirmed after ordering. To show one, add `price` in rupees per piece, metre or kg:

```ts
{
  slug: "mixer",
  name: "Mixer wiring harness",
  unit: "pieces",
  price: 120,
  // ...
}
```

"My order" shows a total once every product in the order has a price.

### Add a product

Copy an existing entry in `lib/products.ts`, then change its details. `slug` becomes the web address (`/products/your-slug`), so keep it unique, in lowercase, with hyphens instead of spaces. Run `npm test` to check that the slug is unique and the picture exists.

## Check before going live

- The WhatsApp number in `lib/site.ts` is the first phone number from the brochure. Confirm it is on WhatsApp.
- Product descriptions, uses and selling units (piece, metre, kg) were written for this template. Have someone who knows the products check them.
- Confirm the ISO 9001:2015 certificate is current. It is mentioned on the About page.
- Confirm the About page is right to say that Prism Industries makes the wires and cables.

## Put it online with Vercel

Import this repository at [vercel.com/new](https://vercel.com/new) and press Deploy. No settings or environment variables are needed.
