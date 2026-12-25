# Round 15 · Shot C · The dossier opens on the price, with directions pinned

- **Date:** 2026-12-25
- **Frame:** [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) (`Dossier` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 14.

## Critique of the champion

At 360px the open sheet showed address, two map buttons, four travel facts, hours and counter notes, and no salmon or price. The offers were the sixth block. The map buttons scrolled away with the rest.

**Highest-impact defect:** the store dossier hides what the store sells and for how much.

## Change

One change: the dossier leads with its offers, cheapest first, and the first one is a salmon-flesh ticket with a silver-skin edge and a 44px price. Google Maps and Apple Maps moved into a foot that stays on screen however far the sheet is scrolled. The repeated store name in each offer is gone. A store with no price opens on its "No verified price" note.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 8.0 |
| Typographic craft and instant price clarity | 7.0 | 8.0 |
| Milanese editorial / fishmonger voice | 6.5 | 6.5 |
| 360px ergonomics and responsive density | 6.0 | 7.0 |
| Light/dark surface craft and contrast | 7.5 | 8.0 |
| States, micro-delight and trust signals | 6.5 | 7.5 |
| **Total (60)** | **40.5** | **45.0** |

## Checks on the promoted build

- Both map buttons are on screen without scrolling in all eight dossier states at 320×640, 360×740 and 1280×860.
- Keyboard: Enter on a list row opened the dossier, Shift+Tab reached the last control inside it, and Escape closed it.
- No horizontal overflow or clipped text at 320 to 1440px across the radar and dossier states, light and dark; no page errors; no axe violations at 360 or 1280px.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 45.0 against 40.5.

## State of shot C after rounds 11 to 15

All five rounds were kept. The champion is the round 15 design.

Open, in rough order, for later rounds:

1. At 360px list rows wrap names to three or four lines beside the price and Directions columns.
2. The dossier's first view no longer shows the address, travel times or hours; they are one scroll down.
3. The slab on the radar is tall, so most of the map is below the first 360px screen, and its foot is cut at 1280×860.
4. The 1280px list cuts a row mid-line.
5. The radar intro no longer says that 24 stores are in Mississauga.
6. Every offer in the list shows its verified date, but its source link is in the dossier.
