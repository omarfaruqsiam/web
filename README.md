# Hadiya — Next.js migration (Step 2)

This is the first working version of the new architecture. The visual
design, hero slider, animations, and shop layout are ported **verbatim**
from the original single-file `hadiya_2.html` — nothing was redesigned.

## What changed vs. the old file

- Split into React components: `HeroSlider`, `HeroSlide`, `TopNav`,
  `CategoryScroll`, `ProductRow`, `ProductCard`.
- Real routes instead of scroll-jump links: `/`, `/shop`, `/product/[slug]`,
  `/cart`, `/checkout`, `/login`, `/register`, `/account`, `/orders`,
  `/about`, `/contact`, `/admin` (the last several are placeholder pages —
  see Step 2 plan).
- Product data now flows through `lib/data/products.ts` functions
  (`getCategories`, `getBestSellers`, etc.) instead of being typed directly
  into HTML. Today those functions return placeholder data; swapping them
  for real Supabase queries later won't require touching any component.
- Page `<title>` fixed to "Hadiya — Naturally Made, Small-Batch".
- `lib/supabase/client.ts` and `lib/supabase/server.ts` are scaffolded and
  ready, but not yet wired to real data (see `.env.local.example`).

## Deliberately not carried over yet

- The "Customize — upload your own PNG" bottom sheet (base64 image
  preview) from the original hero. It was a demo feature, not real product
  data, so it's out of scope for the e-commerce rebuild. Can be restored
  later as a decorative feature if you want it.

## Running locally

This project needs `npm install` to fetch dependencies, which isn't
possible in the environment that generated these files. On your own
machine:

```bash
npm install
cp .env.local.example .env.local   # fill in your Supabase project keys
npm run dev
```

Then open http://localhost:3000 — the home page should look identical to
the original `hadiya_2.html`.

## Folder structure

```
app/            Routes (Next.js App Router)
components/     hero/, nav/, shop/, ui/
lib/            data/ (data-access functions), supabase/ (client setup), types.ts
styles/         tokens.css — the full original stylesheet, ported as-is
public/images/products/   for future optimized product photos
```

## Next steps (Step 3)

1. Create the Supabase project and the tables described in the architecture
   doc (products, categories, product_images, orders, order_items,
   customers, reviews, coupons, inventory).
2. Replace the bodies of the functions in `lib/data/products.ts` with real
   Supabase queries — no component changes needed.
3. Upload real product photos to Supabase Storage and swap the placeholder
   SVG art in `ProductCard.tsx` for `next/image`.
4. Build out cart/checkout state and wire up Supabase Auth for
   login/register/account/orders.
