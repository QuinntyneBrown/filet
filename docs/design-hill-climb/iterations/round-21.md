# Round 21 · Shot E · A drawn cut chart opens the buyer's guide

- **Date:** 2026-12-25
- **Frame:** [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) (`components/CutChart.tsx` in that screen, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. The chart computes its prices from that data.
- **Champion before:** round 20 (shot E unchanged since the baseline).

## Critique of the champion

Reviewed at 1280 and 360px, light and dark. The guide was one text column under a wave rule. It showed no salmon and no price; at 360px its nine topic chips filled much of the first screen, and at 1280px a third of the width was empty. Nothing in it looked like the R02 editorial benchmarks, and the header's unit switch changed nothing on the page.

**Highest-impact defect:** a salmon buyer's guide with no salmon in it.

## Change

One change: the guide opens with "Know your cut", an original drawing of a whole salmon on the ice tint with five numbered cuts (steak, fillet or side, portion, tail, whole dressed). Each has the lowest current fresh Mississauga price held for it, the store, the date the flyer ends or the price was verified, and a source link. Whole dressed has no current price and says so: Nations Fresh Foods' flyer expired Dec 20.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.0 | 6.5 |
| Typographic craft and instant price clarity | 5.5 | 6.0 |
| Milanese editorial / fishmonger voice | 6.0 | 6.5 |
| 360px ergonomics and responsive density | 6.5 | 7.0 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 4.5 | 6.0 |
| **Total (60)** | **33.0** | **39.0** |

Contrast was judged by eye by the judge; the axe results are below.

## Fixes after scoring (not rescored)

The judge found no species or harvest beside the prices, "Ends tonight" wording that is false after Dec 24, an unclear "lowest", marker 5 clipped, and button-like dots on the steaks. Each price now states species and farmed or wild, flyer prices give their end date, the line above says "the lowest current fresh price we hold", the drawing's frame is taller and the dots are bone lines. The five-column legend also clipped a price at 992px; it now starts at 1100px.

## Checks on the promoted build

- Guide, default state, both themes, at 320, 360, 576, 768, 992, 1200, 1280 and 1440px: no horizontal scroll, clipped or off-screen text, page errors or console errors.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px, both themes: no violations.
- `npm test` passed (issues viewer and logo climb). No app code changed.

## Verdict

**Keep.** 39.0 against 33.0.

Still open: the drawing is schematic and the "4" and "$" hairlines in Bodoni stay fragile; the species entries below carry no prices.
