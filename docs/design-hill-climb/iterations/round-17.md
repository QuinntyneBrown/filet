# Round 17 · Shot D · Compare head to head, one row per fact

- **Date:** 2026-12-25
- **Frame:** [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) (`Compare` and `Versus` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws $19.58/kg, Walmart $19.78/kg, Adonis $22.02/kg.
- **Champion before:** round 16.

## Critique of the champion

At 360px three offers were three stacked cards of thirteen rows each, about 2,800px of page. No two prices were ever on screen together, the serving price was set like "Farmed", and no difference was stated.

**Highest-impact defect:** the comparator does not compare; the shopper must remember numbers between cards and subtract them.

## Change

One change: the cards became one table with a column per offer and a row per fact, at every width. The first row is the cost of a 170g serving in large figures, its sum underneath, the lowest on a salmon slab and every other column saying how much more. Per kg follows with its own difference. Store names stay pinned under the header while the facts scroll. An expired, stale or upcoming offer that has the lowest figure says so and gets no salmon slab.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.0 | 7.5 |
| Typographic craft and instant price clarity | 4.5 | 7.0 |
| Milanese editorial / fishmonger voice | 4.5 | 6.5 |
| 360px ergonomics and responsive density | 3.5 | 8.0 |
| Light/dark surface craft and contrast | 7.0 | 7.5 |
| States, micro-delight and trust signals | 5.5 | 7.0 |
| **Total (60)** | **28.0** | **43.5** |

The judge checked every sum and difference and found them correct.

## Fixes after scoring (not rescored)

The judge saw the sum break before "0.170" at 360px and said the multiplier had no unit. It now reads "$19.58/kg" then "× 0.170 kg", breaking only between the two.

## Checks on the promoted build

- Calculator, compare, list and deal card, every state, both themes, at 320 to 1440px: no horizontal scroll, page errors or console errors; no new clipped or overflowing text. The champion's "Il Taglio" overflow at 768px is gone.
- At 360 and 1280px the store names stay just under the header after scrolling.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: only the `target-size` rows under the sticky tab bar, the same count as the champion.
- The canvas project type-checked and its builds passed.

## Left open

The judge's top remaining defect: the display serif's hairlines make price figures fragile, notably "$" and "7".

## Verdict

**Keep.** 43.5 against 28.0.
