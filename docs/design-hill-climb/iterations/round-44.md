# Round 44 · Shot E · The proof links are pinned to the foot of the sheet

- **Date:** 2026-12-25
- **Frame:** [Price source](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) (`Provenance` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws, $8.88 per lb; Longo's members-only tray, $30.00 per 900 g.
- **Champion before:** round 43 (the dialog unchanged since round 25).

## Critique of the champion

At 360×740, light and dark, whenever a notice sits above the ticket (members-only, online anomaly) "Open the source" and the proof screenshot fall below the fold, while a "Done" button that repeats the close button holds a pinned bar. Phone ergonomics (6.0) was the lowest score left on the dialog after round 25.

**Highest-impact defect:** the way to check the price is the thing that scrolls out of sight.

## Change

One change: "Open the source" and "Proof screenshot" replace "Done" in the pinned foot. Step 3 says in words where the price was seen (the source's host name, taken from its link) and whether a screenshot was kept.

## Scores

Judge: a fresh subagent with no design context, side-by-side sheets labelled X and Y in random order (the champion was Y). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.0 | 6.0 |
| Typographic craft and instant price clarity | 7.5 | 8.0 |
| Milanese editorial / fishmonger voice | 7.0 | 7.5 |
| 360px ergonomics and responsive density | 5.0 | 8.0 |
| Light/dark surface craft and contrast | 7.5 | 8.0 |
| States, micro-delight and trust signals | 5.5 | 7.5 |
| **Total (60)** | **38.5** | **45.0** |

The judge saw the champion's footer cut through "Open the source" and hide "Proof screenshot" on the members-only phone view. In the candidate it noted that the ticket's torn edge is cut by the foot there, and that the member price is not labelled beside the figure.


## Fixes after scoring (not rescored)

The Longo's figure now reads "per kg, members' price". With the links gone from the scrolling body, axe reported that the body had nothing focusable to scroll it with; the ticket is now a focusable, labelled group.

## Checks on the promoted build

- `default`, `member-price`, `anomaly`, `expired` and `no-proof-image`, light and dark, at 320 to 1440px: no horizontal scroll, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations. The only clipped text reported is in the horizontally scrolling filter strip behind the dialog.
- Members-only at 320 and 360×740: both links are inside the window without scrolling, Tab stays in the dialog and reaches both, and Escape closes it.
- The four `e-source` renders are retaken.

## Verdict

**Keep.** 45.0 against 38.5, with phone ergonomics up three points and no dimension down.

Still open: the ticket scrolls under the foot when a notice is shown.
