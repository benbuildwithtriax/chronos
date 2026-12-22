# CHRONOS editorial guide

CHRONOS is a public educational website: an interactive museum of history. Everything in
`src/content` is published to real readers, so it has to be right.

## Accuracy — non-negotiable

1. **Never invent** events, dates, quotations, statistics, names, specifications or sources.
2. **Write only what you are certain of.** If you are not sure of a date, figure or attribution,
   check it against a reliable source if you have a web search tool; otherwise leave it out or
   state it at the precision you are sure of ("in the autumn of 1929", "roughly", "an estimated").
   An omitted fact is fine. A wrong fact is a defect.
3. **Dates** use the precision that is documented. Do not give a day when only a month is certain.
4. **No direct quotations** unless the wording is famous, short and securely documented
   (e.g. "one small step"). Never paraphrase inside quotation marks.
5. **Contested matters** (death tolls, motives, who was "first", responsibility) must be presented
   as contested, with ranges and attribution ("estimates range from … to …"). Where the type has a
   `disputed` field, use it.
6. **Fact vs interpretation.** `background` and `whatHappened` are documented fact.
   `whyItMattered` is interpretation and should read that way ("historians widely see…",
   "it is often read as…"). Do not state causal judgements as bare fact.
7. **Living people**: neutral, factual, nothing speculative.
8. **Nigeria before 1914** was not one political unit. Refer to the Lagos Colony, the Northern and
   Southern Protectorates, the Sokoto Caliphate, the Kingdom of Benin, etc., as appropriate.

## Perspective

- This is world history, not Western history with footnotes. African, Asian, Latin American and
  Middle Eastern developments are part of the main story in every list.
- Nigerian and wider African history must be substantial and specific (names, places, years),
  never token.
- Describe colonialism, slavery, apartheid and genocide plainly and without euphemism.

## Voice

- British English spelling (colour, organisation, programme).
- Museum-label prose: concrete, vivid, economical. Short paragraphs (2–4 sentences).
  No textbook throat-clearing, no rhetorical questions, no hype words ("revolutionary",
  "game-changing"), no exclamation marks.
- Lead with the specific image or fact, then the meaning.
- Plain strings only: no Markdown, no HTML. Use real typographic characters (’ “ ” – —).

## References

- Every event, person, decade, era, scenario and technology item needs references.
- Sources must be credible institutions: museums, national archives, universities, government
  historical offices, UN bodies, the Nobel Foundation, NASA/ESA/CERN, peer-reviewed journals,
  Encyclopaedia Britannica, the Library of Congress, BlackPast, South African History Online, etc.
  Not Wikipedia, not blogs, not news aggregators.
- **URLs must be real.** Only give a URL you are confident exists. Prefer stable, canonical pages
  (e.g. `https://www.nobelprize.org/prizes/literature/1986/soyinka/facts/`,
  `https://www.britannica.com/event/Cuban-missile-crisis`,
  `https://history.state.gov/milestones/1961-1968/cuban-missile-crisis`).
  If you have a web tool, verify. If you cannot verify a deep link, link to the most specific
  page you are sure of. Every URL will be machine-checked after you finish.
- 2–4 references per event; 1–3 per person or technology item.

## Mechanics

- Import types with `import type { … } from "@/lib/types";` and read `src/lib/types.ts` first:
  the doc comments define length and content for each field.
- Cross-links may only use slugs listed in `src/content/MASTER.md`.
- Write only the file you were asked to write. Do not touch other files, do not run git,
  do not install packages, do not start a dev server.
- When finished, run `npx tsc --noEmit` from the project root and fix any errors **in your own
  file** (ignore errors in other files; other people are writing them at the same time).
