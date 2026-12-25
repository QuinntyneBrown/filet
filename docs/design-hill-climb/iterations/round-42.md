# Round 42 · Shot F · The empty counter answers like a fishmonger

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien), state `no-matches` (`NoMatches` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24. Filters: Coho, Wild, within 2 km. Shown: Food Basics & Pharmacy $22.48/kg, Longo's $64.95/kg.
- **Champion before:** round 41 (this state unchanged since round 26 and its later copy fix).

## Critique of the champion

At 1280 and 360px, light and dark, the card's art is a tiny tray that reads as a doodle, the heading is flat, and the ways back are labelled like filter commands ("Drop “Coho”"). Voice (5.5) and hero magnetism (6.0) were among the lowest scores left on shot F after round 26.

**Highest-impact defect:** the empty result has no fishmonger in it.

## Change

One change: the card is a fishmonger's answer. A bed of crushed ice with a planted price card reading *niente* replaces the tray, the heading says "Not today, amico.", and the ways back are spoken ("Let go of Coho", "Drive past 2 km").

## Scores

Judge: a fresh subagent with no design context, side-by-side sheets labelled X and Y in random order (the champion was X). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.5 | 6.5 |
| Typographic craft and instant price clarity | 8.0 | 8.0 |
| Milanese editorial / fishmonger voice | 5.5 | 8.0 |
| 360px ergonomics and responsive density | 8.5 | 7.0 |
| Light/dark surface craft and contrast | 8.0 | 8.0 |
| States, micro-delight and trust signals | 7.5 | 7.0 |
| **Total (60)** | **42.0** | **44.5** |

This is the second judging. The first candidate scored 41.0 against 36.5 (hero 3.5 to 6.0, voice 4.0 to 7.5, 360px 8.0 to 6.0), but its *niente* card was cut off at the top at 1280px. It was fixed, the header tightened, "1 offer to compare" and "this comes back" reworded, and the result rescored by a new judge. The second judge found the card about 70px taller, the ice drawn like confetti with seams, still no salmon, and "today's offers" overstating freshness beside a Dec 24 verification.


## Fix after scoring (not rescored)

"None of today's offers" now reads "None of the current offers".

## Checks on the promoted build

- `no-matches`, light and dark, at 320 to 1440px: no horizontal scroll, clipped text, page errors or console errors. axe at 1280px: no violations. At 360px one `target-size` "partially obscured": a chip in the list below the card sits under the tab bar at the first scroll position and clears on scroll.
- At 360px, "Let go of Coho", "Drive past 2 km" and "Clear filters" each leave the empty state and show offers.
- The four `f-no-matches` renders are retaken.

## Verdict

**Keep.** 44.5 against 42.0, and both judges preferred the candidate. Voice and art rose; phone density fell 1.5 and states 0.5 because the card is taller. At 360×740 the card and all its actions still fit above the tab bar, and nothing clips. At 1280×860 the card's "Prices verified" line now falls just below the first screen.

Still open: no salmon in this state.
