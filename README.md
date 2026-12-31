# Urban Sports Studio

The website for urbansportsstudio.in: one brand, four businesses.

| Address | What it is |
| --- | --- |
| `/` | Four colour blocks, about us, what we do, our work, people, contact |
| `/shop` | The store. Admin is at `/shop/admin` |
| `/sportswear` | Jersey designer and quote request |
| `/auction-house` | League websites and auctions, with a playable demo |
| `/uscl` | Sends visitors to the league site, which has its own repo |

## Run it

```
npm install
npm run dev
```

Without `TURSO_DATABASE_URL` it makes a sample shop in `data/`, which is never committed. Settings are listed in `.env.example`.

## Change the words

- Contact details, team, story, legal name: `src/lib/site.ts`. Empty values are marked on preview links and hidden on the live site.
- Policies: `src/lib/policies.ts`. These are drafts to check before launch.

## Change the photos

Replace the file in `public/photos` and keep its name. The four big pictures are in `public/cutouts`: see-through backgrounds, about 900 pixels wide. If the size changes, update `size` in `src/lib/site.ts`.

## Rules worth keeping

- Every admin or write route starts with `requireAdmin`.
- Prices, discounts and stock are worked out only in `src/lib/pricing.ts`. Never trust totals from the browser.
- Online payment is off until Razorpay is connected. Orders are confirmed in chat.
