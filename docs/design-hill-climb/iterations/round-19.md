# Round 19 · Shot D · The deal card becomes a ticket with the catch on ice

- **Date:** 2026-12-25
- **Frame:** [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) (`DealCard` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws, advertised $8.88 per lb.
- **Champion before:** round 18.

## Critique of the champion

The card a shopper shares was a plain coral block. At 1280px, and at 320px, "$19.58/kg" spilled out of its box, with "/kg" against the edge. It showed no salmon and did not say how the per-kg price came from the flyer's per-lb one.

**Highest-impact defect:** the one screen made to be passed around has a price that overflows its box and nothing behind it.

## Change

One change: the card is the counter ticket from La Mia Lista with the drawn fillet on ice at its head. Under the price, two lines of working: `$8.88 per lb ÷ 0.4536 kg = $19.58/kg` and `$19.58 × 0.170 kg = $3.33`, then the verified date, source and proof.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.5 | 7.5 |
| Typographic craft and instant price clarity | 6.5 | 7.5 |
| Milanese editorial / fishmonger voice | 3.5 | 7.0 |
| 360px ergonomics and responsive density | 8.0 | 6.5 |
| Light/dark surface craft and contrast | 7.0 | 8.5 |
| States, micro-delight and trust signals | 5.0 | 7.5 |
| **Total (60)** | **33.5** | **44.5** |

The judge checked both sums and found them correct.

## Fixes after scoring (not rescored)

The judge found Share and the source line below the first 360×740 screen, "per kg" on its own line, and the ticket narrower than the buttons under it. On phones the art and head are shorter, "per kg" stands beside the price, and the ticket fills the card's width. The final capture at 360×740 shows the price, both sums, the source and Share without scrolling.

## Checks on the promoted build

- Calculator, compare, list and deal card, every state, both themes, at 320 to 1440px: no horizontal scroll, page errors or console errors. The champion's overflowing deal price is gone at every width.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: only `target-size` "partially obscured" under the sticky tab bar, two rows more than before, at the first scroll position.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 44.5 against 33.5.
