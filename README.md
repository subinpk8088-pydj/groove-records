# Groove — Vinyl Record Shop

A React e-commerce site for a record store, with a real shopping cart,
quantity management, and a validated checkout flow — the feature set that
separates a store from a marketing page.

## What's inside
- **Shopping cart with quantities** — add, increase/decrease, remove, all
  persisted to `localStorage` via React Context (`src/context/CartContext.jsx`)
- **Live cart badge** — item count in the navbar updates instantly, with a
  small pop animation
- **Dynamic product routing** — `/shop/:id` renders any record from the
  catalog, with a graceful redirect if the id doesn't exist
- **Genre filter + search** — the Shop page filters and searches in real
  time (`src/pages/Shop.jsx`)
- **Free shipping threshold logic** — cart and checkout both calculate
  shipping based on subtotal ($50 threshold), matching real store logic
- **Full checkout flow** — shipping form with field-level validation, a
  generated order number, and a confirmation state that clears the cart
- **Hover interaction** — album art "spins" slightly and reveals a groove
  ring on hover, echoing the vinyl subject matter

## Setup
```bash
npm install
npm run dev
```
Open the local URL shown (usually http://localhost:5173).

## Deploy to Vercel
1. Push this folder to a GitHub repo
2. vercel.com → New Project → Import the repo (Vite auto-detected)
3. Deploy

A `vercel.json` rewrite is included so dynamic routes like `/shop/midnight-hours`
and `/checkout` work correctly on direct load/refresh.

Or via CLI:
```bash
npm install -g vercel
vercel
```

## Tech stack
- React 18 + Vite
- React Router DOM 6
- Framer Motion
- Tailwind CSS
- lucide-react (icons)

## Folder structure
```
src/
  components/
    Layout.jsx
    Navbar.jsx           cart count badge
    Footer.jsx
    Reveal.jsx
    RecordCard.jsx       spinning hover art + quick add-to-cart
  context/
    CartContext.jsx      cart state: add/remove/updateQty/clearCart
  data/
    records.js           sample catalog (edit this for real inventory)
  pages/
    Home.jsx
    Shop.jsx
    RecordDetail.jsx
    Cart.jsx
    Checkout.jsx
    About.jsx
    NotFound.jsx
  App.jsx
  main.jsx
```

## Customizing
- **Swap in real inventory**: edit `src/data/records.js` — every page reads
  from this one file
- Colors & fonts: `tailwind.config.js` (cream/ink/mustard/maroon tokens)
- Free shipping threshold: the `50` value in `Cart.jsx` and `Checkout.jsx`
- Store info: `src/components/Footer.jsx`
