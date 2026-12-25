# Round 08 · Shot B · The top of the ledger becomes a salmon slab on ice

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (`LedgerRow` with `lead` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24 ($17.59/kg steak at Fresh Palace, flyer ended 2026-12-24).
- **Champion before:** round 07.

## Critique of the champion

Nothing on the screen showed salmon beyond the logo, and the cheapest offer looked like rank nine. Judges had scored art direction 2.5 to 3.0 in rounds 06 and 07.

**Highest-impact defect:** no salmon art direction and no focal point.

## Change

One change: the first ranked row is a salmon-flesh slab with a silver-skin edge, under a band of crushed ice carrying the hero's original fillet drawing and a label that follows the sort ("Cheapest per kg", "Top Il Taglio score", "Closest drive"). Its price stays in the shared column. The home page's shorter leaderboard does not use it.

## Scores

Judges: a new subagent for each scoring, no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

**First candidate** (92px ice band, label on its own line): champion 35.0, candidate 37.5. **Not promoted:** only one price was left on the first 360px screen, a scannability regression. The candidate was reworked (56px band with the label on the ice, smaller phone heading and top padding) and scored again by a new judge.

| Dimension (0–10), reworked candidate | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 2.5 | 6.0 |
| Typographic craft and instant price clarity | 7.5 | 8.0 |
| Milanese editorial / fishmonger voice | 4.5 | 6.5 |
| 360px ergonomics and responsive density | 5.5 | 6.5 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 6.0 | 6.0 |
| **Total (60)** | **33.5** | **40.0** |

## Fixed after judging, before promotion

Not re-scored: "Ends tonight" on the slab is amber again (the judge saw the warning had turned neutral).

## Checks on the promoted build

- The judge counted the same first-screen prices for both: two at 360px, three at 1280px.
- One right edge for every price. No horizontal overflow or clipped text at 320 to 1440px across the eight states and three units; no page errors.
- axe, eight states, light and dark, 360 and 1280px: only `target-size` "partially obscured" reports at 360px for a row control under the dock at the first scroll position.
- The thumb journey of round 07 gives the same results. The home hero (shot A) looks the same.

## Verdict

**Keep.** 40.0 against 33.5 for the reworked candidate.

## Left open

- The drawing is a fillet while the cheapest offer in this data is a steak.
- The judge read the ice facets as confetti, muddy in dark.
- The header and dock take about 40% of a 740px screen; the unit switch is out of thumb reach.
- At 1280px the band pushes the fourth price below the fold.
