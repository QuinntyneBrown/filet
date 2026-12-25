# Round 46 · All shots (type) · One title style for every page (candidate)

- **Date:** 2026-12-25
- **Frame:** [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV) (holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 45 (the round 44 champion).

## Critique of the champion

All six shots at 1280 and 360px, light and dark. Page titles come in five sizes: 24px (calculator, phone leaderboard), 26px (radar), 20px grey (compare), 36 to 64px (guide) and 28 to 42px elsewhere. Several subtitles sit against their title.

**Highest-impact defect:** the pages read as separate products because no two titles share a style.

## Change (candidate)

One title style on every page: the same size (27 to 48px) with a short salmon rule under it. "Salmon price leaderboard" became "Salmon prices" so it holds one line at 360px, and the compare verdict kept the larger size.

## Scores

Judge: a fresh subagent with no design context, side-by-side images of 13 screens labelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.5 | 7.5 |
| Typographic craft and instant price clarity | 7.5 | 8.0 |
| Milanese editorial / fishmonger voice | 7.0 | 7.5 |
| 360px ergonomics and responsive density | 7.0 | 6.5 |
| Light/dark surface craft and contrast | 8.0 | 8.0 |
| States, micro-delight and trust signals | 7.5 | 7.5 |
| **Total (60)** | **44.5** | **45.0** |

This is the second judging. The first candidate (30 to 52px titles, "Price leaderboard", a 36px compare verdict) scored 44.0 against 43.5 with a different fresh judge, which faulted the lost word "salmon" and the title competing with the verdict. Both were changed and the result rescored.

The second judge still found content pushed down: at 360px compare's "Cut" row is sliced by the tab bar and the calculator's example chip drops below the fold, and at 1280px the table starts about 18px lower.

## Checks on the candidate

`check` type-checked cleanly. The capture sweep of 15 views at 360 and 1280px in both themes found no horizontal scroll or console errors, and only `target-size` findings of the kind the champion already has. The candidate was not promoted, so no wider sweep was run.

## Verdict

**Revert.** 45.0 against 44.5 is not a clear net gain, and phone density fell. All edited files were restored byte for byte. No renders change.

Next to try: the same single title style, costing no height.
