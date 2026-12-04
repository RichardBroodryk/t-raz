# T-RAZ — Travel Rugby Anthem Zone

*Every Rugby Journey starts here...*

A free travel guide for rugby fans: where to stay, eat, drink and explore in every
city hosting international and domestic rugby — starting with the 2027 World Cup in
Australia. Sister site of [Rugby Anthem Zone](https://www.rugbyanthemzone.com).

## How it works

- Built with Next.js as a **fully static site**: every page is pre-built HTML, so
  Google can read it.
- No accounts, no database, no backend.
- Hosted on Vercel.

## Where the content lives

| What | File |
|---|---|
| World Cup 2027 facts, cities, stadiums | `src/data/worldCup2027.ts` |
| Booking / affiliate partner IDs | `src/lib/booking.ts` |
| Site name, tagline, domain | `src/lib/site.ts` |

Content rules:

1. Tournament facts must come from an official source (listed in `sources`).
2. Each city and stadium has `verified: false` until every travel tip has been
   checked. While false, the page shows a "being verified" note.
3. Never add a named restaurant, bar or hotel unless it has been checked to exist
   and be open.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```bash
npm run build
```

The finished site is written to the `out` folder.
