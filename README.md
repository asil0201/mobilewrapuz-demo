# MobileWrapUz demo shop

A portfolio project: an online shop for phone wraps and accessories, based on a phone accessories and computer service shop I ran in Tashkent from 2023 to 2026.

**Live demo:** https://asil0201.github.io/mobilewrapuz-demo/

## What it does

- Wrap designer: pick a phone size, pattern and colour and the drawn phone updates at once
- Accessories list with category filters
- Cart with quantities and a running total, kept in the browser between visits
- Sample checkout form (nothing is sent or charged)

Products, prices and service times are samples.

## Built with

React, TypeScript and Vite. The phone and product pictures are hand-written SVG. I built it with AI assistance and reviewed and tested the code myself.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
npm run build   # production build in dist/
```

## Project structure

```
src/
  types.ts            data types
  data.ts             products, prices, colours, services
  App.tsx             cart state and page layout
  useStoredState.ts   useState that persists to localStorage
  components/
    WrapStudio.tsx    wrap designer
    PhoneArt.tsx      phone drawing (SVG patterns)
    ProductList.tsx   accessories and filters
    ProductArt.tsx    product drawings
    CartDialog.tsx    cart and checkout form
docs/index.html       built single-file site served by GitHub Pages
```

Author: Asilbek Nurmamatov
