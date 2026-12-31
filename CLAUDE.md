@AGENTS.md

# Urban Sports Studio: project notes

Read `README.md` first for how to run the site and where the words and photos live. This file holds the decisions and what is left to do. Update it when a decision changes or an item is finished. The repo is public: never put passwords, keys, customer details or private phone numbers here.

## What this is

The brand website for urbansportsstudio.in, with four businesses: Shop (cricket gear), Sportswear (team jerseys, kit bags, merchandise), Auction House (league websites and auction portals) and USCL (our own league).

- Work on the `new-website` branch. `main` still holds the old test shop, so don't merge until launch.
- The league site is a separate repo, `RohitRathi4494/uscl`. Today it is on the main domain. It moves to `uscl.urbansportsstudio.in` and this site takes the main domain. `/uscl` here only redirects to it.
- Use the name "Sportswear", never "Team Kits".
- Pull before starting and push when done. Work happens from more than one place.

## Design decisions (agreed 1 January 2027)

- Style: black, white and lime (`#c1f44f`). Big narrow capital headings (Archivo at 62% width), big real photos, lime only for buttons and a few blocks. The reference was a Dribbble sports event page. Take the feel, don't copy the layout.
- Tried and dropped: the cricket "gali" street, the shutters, and the four plain colour blocks. Don't bring them back.
- Phone first. Check 360, 390, 430, 820, 1366 and 1920 px wide, with no sideways scroll.
- Home page order: winning team photo, about and numbers, four cards, Champions Den, partners and league websites, people, questions, contact.
- Partners are the league logos (USCL, BPCCL, LPL, Champions Den), never the 14 team crests. The crests are only used inside the demo auction.
- Real photos only. No AI pictures of players, products or the team.
- Plain, short wording. Say only what is true: as of 1 January 2027 only USCL has held its auction on our portal, while BPCCL and LPL have had theirs built.

## How it fits together

- `src/app/site.css` styles the whole public site. Tailwind is used only in `/shop/admin`.
- `src/lib/site.ts` holds contact details, story, people, the four businesses, partners and leagues. Empty values show as "To add" on previews and are hidden on the live site.
- Each business has a backdrop (`tone`) and a cut-out photo. `Cutout.tsx` gives both a shared name, so the tapped card opens into the next page.
- Each page's `<main>` needs its own `viewTransitionName` for the fade. Keep the `<main>` style when adding a page.
- The auction panel uses the class `.card`, so don't reuse that name. The home cards are `.way`.
- Without Turso keys the shop uses a sample database in `data/`. Never test orders against the live database.

Before pushing: `npx tsc --noEmit`, `npx eslint src`, `npm run build`, then look at the page on a phone width.

## Still needed from Rohit

- [ ] Champions Den ground logo ("Champions Den, The Cricket Ground"), if that is the one he wants. The older league crest is standing in: `public/leagues/champions-den.webp`
- [ ] People: names, photos, roles
- [ ] The story: year started, who started it, why
- [ ] Instagram, address, legal business name, GSTIN, grievance officer
- [ ] The correct WhatsApp number. The one saved in Vercel looks wrong
- [ ] Jersey details: smallest order, starting price, delivery time
- [ ] Full-size photos: bats, pads, yellow jerseys, auction night, five or six match photos
- [ ] Permission from the players shown and the teams whose crests appear
- [ ] Which brands the shop really sells (the photos show Shrey, Masuri and DSC)
- [ ] A read through the draft policies in `src/lib/policies.ts`

## Before launch

- [ ] Vercel settings: `ADMIN_EMAIL_AUTH`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `NEXT_PUBLIC_WHATSAPP_NUMBER`. Turn on the `TURSO_*` values for Preview too
- [ ] Real products and photos in the shop
- [ ] Move USCL to `uscl.urbansportsstudio.in` first and check that login, registration and shared links work there
- [ ] Then merge to `main` and point the main domain here. `next.config.ts` already forwards old league links
- [ ] Online payment is off. Razorpay comes later, if wanted
