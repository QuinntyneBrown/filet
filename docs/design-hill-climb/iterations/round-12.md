# Round 12 · Shot C · The store list states each store's lowest price

- **Date:** 2026-12-25
- **Frame:** [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) (`Radar` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 11.

## Critique of the champion

The radar of a salmon-price site showed no salmon price. A shopper had to open 26 dossiers to compare stores, and the only price signal was a "No current price" badge on some rows.

**Highest-impact defect:** the list cannot answer which nearby store is cheapest.

## Change

One change: each list row carries the store's lowest current unit price in a right-aligned Bodoni figure that follows the unit switch, with the cut under it, when the offer ends and when it was verified. The store at the lowest fresh fillet price is badged "Lowest fillet" in words. Stores with nothing current say so where the price would be. Source links stay in the dossier, one tap from the row.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.5 | 5.0 |
| Typographic craft and instant price clarity | 4.5 | 7.0 |
| Milanese editorial / fishmonger voice | 5.0 | 6.0 |
| 360px ergonomics and responsive density | 6.0 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 5.0 | 7.0 |
| **Total (60)** | **32.5** | **38.5** |

## Fixed after judging, before promotion

Not re-scored: a counter price printed "verified Dec 24" twice in one line.

## Checks on the promoted build

- 26 Directions links, 76×56px at 360px; one tap still opens Google Maps (stubbed). Enter opens the dossier and Escape closes it.
- No horizontal overflow or clipped text at 320 to 1440px across the four radar and eight dossier states, light and dark; no page errors; no axe violations at 360 or 1280px.
- The canvas project type-checked and its builds passed for the first candidate; the one-line fix type-checked and built too.

## Verdict

**Keep.** 38.5 against 32.5.

## Left open

- Pins pile up near the centre-west; some numbers cannot be read, mostly at 360px.
- Rows with a price are taller and leave a gap above the distance line.
- At 360×740 the first screen still shows no price and no Directions.
- "Price verified" rows link to their source only through the dossier.
