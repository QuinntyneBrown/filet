# Round 47 · All shots (type and spacing) · One title style that costs no height (candidate)

- **Date:** 2026-12-25
- **Frame:** [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV) (holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 45 (unchanged by round 46).

## Critique of the champion

At 1280 and 360px, light and dark, page titles still come in five sizes (20 to 64px). Round 46's judges found its fix cost height on phones.

**Highest-impact defect:** the pages read as separate products because no two titles share a style.

## Change (candidate)

One title style (26 to 44px) with a salmon bar beside it instead of a rule under it, on every page. The compare verdict grew to stay above its title, and lost its top double rule.

## Scores

Judge: a fresh subagent with no design context, side-by-side images of 13 screens labelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.5 | 7.0 |
| Typographic craft and instant price clarity | 7.5 | 7.0 |
| Milanese editorial / fishmonger voice | 7.0 | 7.0 |
| 360px ergonomics and responsive density | 7.0 | 6.5 |
| Light/dark surface craft and contrast | 8.0 | 8.0 |
| States, micro-delight and trust signals | 6.5 | 6.5 |
| **Total (60)** | **43.5** | **42.0** |

The judge found the candidate's titles more consistent, but the bar pushed "Salmon price leaderboard" onto two lines at 360px in its images, hiding part of the second offer.

## Checks on the candidate

The capture sweep of 15 views at 360 and 1280px in both themes found no horizontal scroll or console errors, and only `target-size` findings of the kind the champion already has. Not promoted.

## Verdict

**Revert.** 43.5 against 42.0 for the champion. The edited files were restored byte for byte. No renders change.

The differing title sizes stay open. Judges named the phone leaderboard's two-row dock as a bigger defect; round 48 takes it.
