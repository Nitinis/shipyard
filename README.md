# ShipYard

A small Next.js and TypeScript product catalog for gear built to move. The
homepage renders a responsive grid from a typed product list, and each card
links to a statically generated product detail page.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to browse the catalog.

## Project structure

- `app/data/products.ts` defines the `Product` type, catalog data, and lookup helper.
- `public/products/` contains the locally served product artwork.
- `app/components/ProductCard.tsx` renders a reusable, typed catalog card.
- `app/page.tsx` renders the responsive product grid.
- `app/products/[id]/page.tsx` renders product details and pre-builds a page for
  each catalog item.
- `app/products/[id]/Reviews.tsx` is loaded as a separate client chunk below the
  product details.
- `app/fonts/` contains the self-hosted Geist font used by the root layout.
- `app/not-found.tsx` provides the friendly not-found page.

## Validation

```bash
npm run lint
npm run build
```
