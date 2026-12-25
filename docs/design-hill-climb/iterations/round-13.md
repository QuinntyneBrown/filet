# Round 13 · Shot C · No radar pin hides another, and each reads without colour

- **Date:** 2026-12-25
- **Frame:** [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) (`Radar` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 12.

## Critique of the champion

Pins sat on top of each other around the centre-west: several numbers could not be read at all, so those stores were missing from the map in practice. At 360px a pin was about 12px across with tiny numerals, priced and unpriced pins differed in greyscale mostly by a faint dash, the rings were pale, and the map did not show where the cheapest fillet was.

**Highest-impact defect:** the radar cannot be read without colour, or at all where stores cluster.

## Change

One change: the pins are redrawn. They are larger (24px at 360px wide, with the map bled to the screen edges), pushed apart until none overlaps, and a moved pin keeps a dot and a leader line at its true position. Solid ink means a current price, a dashed diamond none, a square outside Mississauga, and the lowest fresh fillet carries two rings. A drawn key replaces the text glyphs, the rings are darker and their labels run along the empty east axis. Each pin's accessible name now states its price.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 7.0 |
| Typographic craft and instant price clarity | 7.0 | 7.5 |
| Milanese editorial / fishmonger voice | 6.0 | 6.0 |
| 360px ergonomics and responsive density | 6.0 | 6.0 |
| Light/dark surface craft and contrast | 6.0 | 8.0 |
| States, micro-delight and trust signals | 6.0 | 7.5 |
| **Total (60)** | **36.5** | **42.0** |

## Checks on the promoted build

- 26 pins with no overlap at 320, 360, 768 and 1280px. Smallest pin 24px at 360px and 41px at 1280px; at 320px it is 21.3px and the list is the equivalent control (L2-019.4).
- A pin's name reads, for example, "7 Loblaws, 2.8 km straight-line, $19.58 per kg fillet, lowest fillet"; Space on it opened the dossier.
- 26 Directions links; one tap still opens Google Maps (stubbed). No horizontal overflow or clipped text at 320 to 1440px across the radar and dossier states, light and dark; no page errors; no axe violations at 360 or 1280px.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 42.0 against 36.5.

## Left open

- At 360×740 the first screen shows the map but no store name or price, and the foot of the key is under the bottom bar.
- The judge found ring labels along the east axis harder to match to their rings than the old stacked ones.
- The north-west cluster still looks busy, with several leader lines.
