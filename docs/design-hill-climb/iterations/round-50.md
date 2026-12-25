# Round 50 · All shots (dark theme) · Kraft paper and night ice (candidate)

- **Date:** 2026-12-25
- **Frame:** [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV) (holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 49.

## Critique of the champion

At 360 and 1280px in dark, the cream tickets (La Mia Lista, deal card, price source), the calculator sum, the sticker form and the pale *niente* ice stay at daylight brightness on a night-blue ground. Light theme had no comparable problem.

**Highest-impact defect:** large pale surfaces glare in the dark theme.

## Change (candidate)

One change, to the dark theme only: a dark-theme paper token for every large cream surface, and darker ice behind *niente*.

## Scores

Each judge was a fresh subagent with no design context, side-by-side dark captures labelled X and Y in random order. They run on the same model that made the change, so they are independent in context only. They saw static screenshots; contrast was judged by eye.

The third and final version (paper `#efe3d1`, mid-grey ice, coral unchanged, white-cream sticker fields with ink borders):

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 8.0 | 8.0 |
| Typographic craft and instant price clarity | 8.5 | 8.5 |
| Milanese editorial / fishmonger voice | 8.5 | 8.5 |
| 360px ergonomics and responsive density | 7.0 | 7.5 |
| Light/dark surface craft and contrast | 6.5 | 7.5 |
| States, micro-delight and trust signals | 8.5 | 8.0 |
| **Total (60)** | **47.0** | **48.0** |

Two earlier versions, each with its own judge, champion → candidate:

1. Paper `#e6d8c4`, night-blue ice: 46.0 → 47.0, typography down 0.5. The ice read as holes and small text weakened.
2. Paper `#efe3d1`, lighter ice, coral dimmed one step: 47.0 → 48.0, hero and typography each down 0.5. The sticker fields blended into their card.

Before the third judging it was settled that the candidate would be kept only with a higher total and no dimension lower.

## Checks on the candidate

Capture sweeps at 360 and 1280px found no horizontal scroll or contrast findings, and the light theme was pixel-identical to the champion. Not promoted, so the full state sweep was not run.

## Verdict

**Revert.** States fell 0.5: the grey-blue *niente* art reads as disabled and the heavy field borders read as focused. The files were restored byte for byte, and the champion's captures match the committed renders. No renders change.

Next to try: the paper token alone, leaving the ice and the fields, and a measured deeper coral for dark.
