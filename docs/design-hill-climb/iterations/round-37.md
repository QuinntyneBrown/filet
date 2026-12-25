# Round 37 · Shot D · The sticker row first, its true price right under it

- **Date:** 2026-12-25
- **Frame:** [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) (`Calculator` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24: the example is Metro's 113g tray at $4.99 ($44.16/kg), compared with $19.58/kg at Loblaws. Those flyers ended 2026-12-24.
- **Champion before:** round 34 (rounds 35 and 36 were reverted).

## Critique of the champion

At 360×740, light and dark: the example answer (round 16) fills the screen, and only the price field shows under it. A shopper holding a tray cannot enter its price and weight without scrolling, and the empty state shows a placeholder before any field. This was open item 2 after round 20.

**Highest-impact defect:** on a phone the calculator shows someone else's sum before it lets you type yours.

## Change

One change, below 768px only: price, price basis and weight form one compact row above the answer, which follows directly. Edible yield, the verified examples and Reset come after it. The fields now come before the answer in the document, so keyboard order follows the screen; desktop keeps its two columns.

## Scores

Judge: a fresh subagent with no design context, screenshot sheets of the calculator (example and empty) labelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.0 | 6.0 |
| Typographic craft and instant price clarity | 8.0 | 8.0 |
| Milanese editorial / fishmonger voice | 6.0 | 6.0 |
| 360px ergonomics and responsive density | 6.0 | 7.5 |
| Light/dark surface craft and contrast | 8.0 | 8.0 |
| States, micro-delight and trust signals | 6.0 | 6.5 |
| **Total (60)** | **40.0** | **42.0** |

## Fixed after judging, before promotion

Not re-scored (the judged states are unchanged): with "for a number of fillets" the price basis was cut to "for a num" in the three-field row, so that menu now takes the width it needs and count and weight share the next row.

## Checks on the promoted build

- At 360×740 the inputs, the answer, its working and the source link are all above the tab bar.
- No horizontal scroll, clipped text or page errors in the seven calculator states, light and dark, at 320, 360, 768, 1200, 1280 and 1440px.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: only `target-size` "partially obscured" on controls under the tab bar at the first scroll position, the class carried since round 16. It rose from 4 reports to 8 on the calculator; all clear on scroll.
- Desktop renders are unchanged. The 360px calculator renders are retaken.

## Verdict

**Keep.** 42.0 against 40.0.

## Left open

- The judge's weakest point: with the example filled, the yield field and example chips sit below the answer and the tab bar cuts the chips.
- The "/" before "kg" is very faint in the display face.
