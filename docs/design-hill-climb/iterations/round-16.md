# Round 16 · Shot D · The calculator shows its answer first, with the sum written out

- **Date:** 2026-12-25
- **Frame:** [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) (`Calculator` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. The example is Metro's 113 g Atlantic portion at $4.99.
- **Champion before:** round 15 design (shot D unchanged since the baseline).

## Critique of the champion

Reviewed at 1280 and 360px, light and dark. At 360px the true price sat below the whole form, about 1,000px down, so the first screen showed no price at all. The result listed four figures and never said how any of them was reached. At 1280px the form dwarfed the answer.

**Highest-impact defect:** the maths, the point of the screen, is neither shown nor visible.

## Change

One change: the salmon result slab comes first and writes out its sum on a marble slip: `$4.99 ÷ 113 g × 1000 = $44.16`, then per lb, per 100g and per 170g serving with their multipliers, the comparison with the Catch of the Week in bold, and the example's store, verified date and source link. The form follows it on phones and sits to its left from 768px.

The first candidate stacked every conversion on its own row. A blind judge preferred it (43.0 to 35.0) but saw that it pushed every input off the first phone screen. It was tightened before the scoring below: the three conversions share one row, and the example chips moved under the form.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 7.5 |
| Typographic craft and instant price clarity | 6.5 | 7.5 |
| Milanese editorial / fishmonger voice | 5.5 | 5.5 |
| 360px ergonomics and responsive density | 4.5 | 7.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 5.5 | 7.0 |
| **Total (60)** | **35.0** | **42.0** |

The judge checked every sum on screen and found them correct.

## Fixes after scoring (not rescored)

The judge said a shopper could take the example for a general price, and that the three multipliers did not say what they multiply. The source line now begins "Example from", and the multipliers read "kg × 0.4536", "kg ÷ 10", "kg × 0.170".

## Checks on the promoted build

- Calculator, compare, list and deal card, every state, both themes, at 320, 360, 576, 768, 992, 1200, 1280 and 1440px: no horizontal scroll, page errors or console errors; no new clipped or overflowing text.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations except `target-size` "partially obscured", where the sticky tab bar covers a control at the first scroll position. It rose from 4 rows to 12 across the four screens, because more calculator controls now land under the bar. They clear on scroll.
- Already present in the champion and unchanged: the deal card price overflows its box at 320px and from 1200px; "Il Taglio" overflows its cell at 768px; one notice overflows at 320px.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 42.0 against 35.0.
