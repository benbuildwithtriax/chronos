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
| `/` | The Time Portal: the circular Time Navigator (drag, keys, travel through the years), a featured journey, decades, today in history, Africa, everyday life |
| `/decades`, `/decades/[slug]` | The Decade Explorer, 1900s–2020s |
| `/timeline`, `/events/[slug]` | World Events Timeline with theme, region, decade and text filters, year jump and three zoom levels, all kept in the URL; one page per event |
| `/atlas` | The Atlas: events marked where they happened, filled in year by year (view, year, theme and place kept in the URL), and African states on a map with a band showing which existed together |
| `/connections` | The connections engine: any entry at the centre with what came before and after it, a remembered path, and the shortest stated route between two entries |
| `/compare` | Two years, two decades or two centuries side by side, section by section; the mode and both choices live in the URL |
| `/africa`, `/africa/[slug]` | Africa through time: fourteen kingdoms, empires and histories before 1900, with the states map |
| `/everyday-life`, `/everyday-life/[slug]` | What ordinary days were like, with fact kept apart from the general picture |
| `/journeys`, `/journeys/[slug]` | Curated pathways through connected events, each step with its stated reason |
| `/technology`, `/technology/[category]` | Technology museum with side-by-side comparison |
| `/on-this-day`, `/on-this-day/[day]` | A Day in History (`/on-this-day/july-20`) |
| `/what-if`, `/what-if/[slug]` | Alternate histories, labelled as speculation |
| `/time-machine`, `/time-machine/[year]` | Personal Time Machine (shareable, with its own social card), including a life set against every later event |
| `/search` | Search that understands plain questions, years and decades. It retrieves archive records only; it never generates answers. Quick search opens anywhere with Ctrl/⌘ K or `/` |
| `/eras`, `/people`, `/about`, `/credits` | The long view, biographies, method, image credits |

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

### The Atlas and the connections engine

- **Places** live in [`src/content/places.ts`](src/content/places.ts): one point per event (the first place named in its
  `location`), or an entry in `unplacedEvents` saying why no single point fits. A new event needs one or the other;
  `npm run check:content` fails otherwise. Sites for the Africa gallery are in the same file. Only points are recorded, never
  borders.
- **The base map** is Natural Earth (public domain) in the Equal Earth projection. `node scripts/build-map.mjs` regenerates
  `public/map/world.svg`; `src/lib/geo.ts` holds the matching projection.
- **Connections** are not authored separately. [`src/lib/connections.ts`](src/lib/connections.ts) gathers the links that already
  exist (related events, people, journey steps with their stated reasons, gallery ties) into one graph, so adding a `related`
  slug or a journey step is all it takes.
- **Compare** writes nothing new either. [`src/lib/compare.ts`](src/lib/compare.ts) turns a year, a decade or a century into one
  profile shape from entries that already exist, and `/data/compare/[kind]/[id]` serves each as a static file so the page
  fetches only the two it needs. Centuries before 1900 are assembled from the era surveys and the Africa gallery and say so.
  `npm run check:content` fails if a written date in an era survey cannot be read as years.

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

Claims that could not be confirmed against a primary source are listed in
[`src/content/EDITORIAL_REVIEW.md`](src/content/EDITORIAL_REVIEW.md) for an editor to settle.

### Tests

```bash
npm run build && npm test             # Playwright, desktop and mobile, against the production build
```

The suite covers the Atlas (year, theme, place, URL state, the African states band), the connections engine (re-centring, the
path, route tracing), quick search, lifetimes on year and person pages, the Time Navigator (drag, touch, keyboard, travel, speed, boundaries, direct entry),
the opening sequence (first visit, skip, returning visitor, reduced motion, no JavaScript), search,
the timeline, journeys, and a quality pass over the main routes (one `h1`, no console errors, no
horizontal overflow, no broken images or links). It uses the installed Microsoft Edge by default;
set `PW_CHANNEL=chrome` to use Chrome.


## Images

Every photograph is public-domain or freely licensed and comes from Wikimedia Commons. Nothing is
AI-generated.

```bash
node scripts/commons.mjs search "Fela Kuti"      # find candidates and their licences
node scripts/commons.mjs category "Nnamdi Azikiwe"
node scripts/commons.mjs fetch                    # download everything in the manifest
node scripts/shots.mjs <dir> desktop /atlas /@full  # screenshots of a running build, for visual review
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
