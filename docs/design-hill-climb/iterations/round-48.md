# Round 48 · Phone, shot B · Fold the leaderboard's two-row dock into one (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (the dock is in `shared/deals.tsx`; holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 45 (unchanged by rounds 46 and 47).

## Critique of the champion

At 360×740, light and dark, the thumb dock is two rows (about 125px) above the tab bar. Under the header and the list's head, a shopper sees only two whole offers. All three round 46 and 47 judgings that named a biggest defect named this one.

**Highest-impact defect:** controls crowd the prices off the phone screen.

## Change (candidate)

One row instead of two. The labelled sort switch and "Filters" button stay; the quick chips leave the dock, their choices remaining in the Filters sheet.

## Scores

Judge: a fresh subagent with no design context, side-by-side images labelled X and Y in random order (the champion was X). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 7.0 |
| Typographic craft and instant price clarity | 8.0 | 8.0 |
| Milanese editorial / fishmonger voice | 6.5 | 6.5 |
| 360px ergonomics and responsive density | 6.5 | 7.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.5 | 6.5 |
| **Total (60)** | **42.0** | **42.5** |

This is the second judging. The first candidate kept the chips, with the sort folded into a menu and "Filters" reduced to an icon. A different fresh judge scored it 45.0 against 44.5 and faulted the chip cut off mid-word, the hidden sort choices and the unlabelled button.

The second judge liked the third price on the first screen and counted the lost one-tap filters against it. It named a new defect in both versions: "Il Taglio" is never explained on the list.

## Checks on the candidate

`check` type-checked cleanly. At 320 and 360px, light and dark, sorting by "Closest", filtering to Coho through the sheet and removing the filter all worked, with no horizontal scroll or page errors; the dock was 65px. The capture sweep found only `target-size` findings. Not promoted.

## Verdict

**Revert.** Half a point, at the cost of one-tap filtering, is not a clear gain with no regression. The files were restored byte for byte. No renders change.
