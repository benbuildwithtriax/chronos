# CHRONOS — The Internet Time Machine

An interactive museum of world history. Travel through thirteen decades, follow a filterable
timeline of world events, walk a technology museum, see what happened on any date, explore
clearly labelled alternate histories, and see the world as it was in the year you were born.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.
Every page is statically generated, so the site needs no database, no API keys and no
environment variables to run.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (statically generates every page)
npm run lint
```

## Deploy

Push to `main`; Vercel builds it with no configuration. The canonical site URL is taken from
`NEXT_PUBLIC_SITE_URL` if set, otherwise from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. Set
`NEXT_PUBLIC_SITE_URL` (for example `https://chronos.example`) once a custom domain is attached,
so canonical URLs, the sitemap and Open Graph tags point at it.

## The experiences

| Route | Experience |
| --- | --- |
| `/` | The Time Portal: year dial, decades, today in history, featured events |
| `/decades`, `/decades/[slug]` | The Decade Explorer, 1900s–2020s |
| `/timeline`, `/events/[slug]` | World Events Timeline with category filters; one page per event |
| `/technology`, `/technology/[category]` | Technology museum with side-by-side comparison |
| `/on-this-day`, `/on-this-day/[day]` | A Day in History (`/on-this-day/july-20`) |
| `/what-if`, `/what-if/[slug]` | Alternate histories, labelled as speculation |
| `/time-machine`, `/time-machine/[year]` | Personal Time Machine (shareable, with its own social card) |
| `/eras`, `/people`, `/search`, `/about`, `/credits` | The long view, biographies, search, method, image credits |

`sitemap.xml`, `robots.txt`, a web manifest, canonical URLs, Open Graph metadata and JSON-LD
structured data are generated from the content.

## How content works

All history lives as typed data in [`src/content`](src/content). The types and the rules for each
field are in [`src/lib/types.ts`](src/lib/types.ts); pages read content only through
[`src/lib/content.ts`](src/lib/content.ts).

- **Add an event**: append a `HistoricalEvent` to a file in `src/content/events/`. It appears on
  the timeline, its decade page, the calendar (if its date is exact), search and the sitemap.
- **Add a decade, person, technology exhibit, era or scenario**: add an object to the matching
  file. No routing or layout changes are needed.
- Read [`src/content/EDITORIAL_GUIDE.md`](src/content/EDITORIAL_GUIDE.md) first. The short version:
  never invent anything, give dates only at the precision that is documented, present contested
  matters as contested, and cite credible institutions.

### Integrity labels

Every passage is one of four kinds, and the interface says which: **established fact**,
**historical interpretation**, **disputed**, or **hypothetical** (What If? only).

### Checking sources

```bash
node scripts/check-links.mjs          # every reference URL
npx tsx scripts/check-content.ts     # every internal cross-link, spec field and year
```

Requests every reference URL in the content and reports dead links. Some institutions refuse
automated requests; those are listed separately for checking by hand.

## Images

Every photograph is public-domain or freely licensed and comes from Wikimedia Commons. Nothing is
AI-generated.

```bash
node scripts/commons.mjs search "Fela Kuti"      # find candidates and their licences
node scripts/commons.mjs category "Nnamdi Azikiwe"
node scripts/commons.mjs fetch                    # download everything in the manifest
```

`scripts/image-manifest.json` maps a content key (`event:<slug>`, `decade:<slug>`,
`person:<slug>`, `tech:<id>`, `era:<slug>`) to a Commons file, with the alt text and caption.
`fetch` verifies the licence with the Commons API, refuses anything that is not free, downloads a
web-sized copy to `public/archive/` and writes credits to `src/content/images.generated.json`.
Credits shown on the site and on `/credits` come from that file, never from hand-typed text.
Pages render correctly without an image, so a missing photograph is never a reason to use a
doubtful one.

## Persistence

The brief allowed Supabase "where persistent data is necessary". Nothing in this version needs it:
there are no accounts, comments or saved state, and the Personal Time Machine keeps the year in
the URL. If editorial tooling or user collections are added later, `src/lib/content.ts` is the
single seam to swap the data source.

## Privacy

No accounts, no analytics, no tracking cookies. The only input the site asks for is a birth year,
which is used to open a page and is not stored.
