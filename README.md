# ShipYard

A product-catalog storefront built with **Next.js + TypeScript**, optimized and configured for static export to GitHub Pages.

- **Live site:** https://vivegan-21-7.github.io/shipyard/
- **Lighthouse Performance:** **99** (mobile — FCP 1.1 s, LCP 2.1 s, TBT 10 ms, CLS 0; Accessibility 100, Best Practices 100, SEO 100) — [screenshot](docs/lighthouse.png)

## What it does

- Responsive **product grid** on the home page with category jump links.
- Dynamic **`/products/[id]`** detail routes pre-rendered at build time with per-page metadata, specs, related items, and dynamically loaded interactive customer reviews.
- Optimized with `next/image` dimensions and `sizes`, `preload` on above-the-fold LCP images, lazy loading for below-the-fold cards, and `next/font` (`Inter`).
- Resilient UI states: `app/loading.tsx`, `app/error.tsx` (Client Component error boundary with retry), and `app/not-found.tsx`.
- Static export (`output: "export"`, `basePath: "/shipyard"`, `trailingSlash: true`, `images: { unoptimized: true }`) deployed via `.github/workflows/deploy.yml`.

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build the static site

```bash
npm run build
# static output is written to ./out
```

## Project structure

```text
.github/workflows/
  deploy.yml              GitHub Actions workflow for GitHub Pages
app/
  layout.tsx              root layout (font, nav, footer)
  page.tsx                home page product catalog
  globals.css             global styles and status UI
  loading.tsx             route loading fallback
  error.tsx               client error boundary with retry
  not-found.tsx           404 page
  components/
    ProductCard.tsx       typed product card
    Stars.tsx             accessible star rating display
  data/
    products.ts           Product type, catalog data, and basePath helper
  products/[id]/
    page.tsx              static product detail page
    Reviews.tsx           client-side customer reviews (dynamically loaded)
```
