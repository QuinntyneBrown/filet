# Round 01 · Shot A · The slab becomes the whole verdict

- **Date:** 2026-12-25
- **Frame:** [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (hero code: `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** the design is pinned to 2026-12-24 at noon; offers come from R01 `verified-prices.json`, verified 2026-12-24. Loblaws, No Frills and Real Canadian Superstore fresh Atlantic fillet at $8.88/lb ($19.58/kg), flyer valid 2026-12-17 to 2026-12-24. These flyers have since expired: the renders are not current prices.
- **Champion before:** the baseline with the published logo (commit `027be41`).

## Critique of the champion

The first 360px screen did not hold the verdict. The unit read "kg" because the slash of "/kg" was a near-invisible Bodoni hairline, detached from the price. The saving sat in a second card as a four-line serif sentence, the other stores at the same price were below the fold, and five chips and a product name repeated each other.

**Highest-impact defect:** the answer (price per kg, why it is a deal, where) could not be read in one pass in three seconds.

## Change

One change: the salmon slab states the whole verdict, top to bottom: price, a solid "per kg", the saving against the median with its sample size, the store, the stores tied at that price, a one-line description and the expiry. The chips, product name and duplicate saving and tie rows are gone. The advertised $/lb, serving price, drive time, directions and source stay in the card below.

## Scores

Judge: a fresh subagent with no design context, shown the two versions as unlabelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only. Scores are its own.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.5 | 8.0 |
| Typographic craft and instant price clarity | 5.0 | 7.5 |
| Milanese editorial / fishmonger voice | 6.0 | 6.5 |
| 360px ergonomics and responsive density | 5.0 | 7.0 |
| Light/dark surface craft and contrast | 6.0 | 7.0 |
| States, micro-delight and trust signals | 6.0 | 6.5 |
| **Total (60)** | **34.5** | **42.5** |

## Regressions found and fixed before promotion

The judge scored the candidate before these fixes; the fixed version was not re-scored.

- A vertical seam in the slab (the whole art layer had been shifted). Now only the marbling lines move.
- "Catch of the Week" almost touched the price. Added space.
- At 1280px the side card had large empty areas. It now ends with its content.

## Checks on the promoted build

At 360×740 and 1280×860, light and dark: price, saving, store and expiry are all on the first 360px screen (expiry ends at 547px; the bottom bar starts at 683px). No horizontal overflow or clipped text at 320 to 1440px across the default, christmas-day, boxing-day, no-current-deal, loading and focus states ($/kg and $/lb; $/100g on default). axe (WCAG 2.0 to 2.2 A and AA) reported no violations on the header and hero, and there were no page errors.

## Verdict

**Keep.** 42.5 against 34.5, with the three regressions fixed.

## Left open

- The leaderboard's first row is a $17.59/kg steak, lower than the hero's $19.58/kg fillet. The hero does not say plainly that it is the lowest **fillet**.
- Directions are below the first 360px screen.
- The art is abstract stripes; nothing shows a fillet.
