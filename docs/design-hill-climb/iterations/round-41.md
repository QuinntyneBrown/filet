# Round 41 · Shot E · The counter question becomes a spoken line

- **Date:** 2026-12-25
- **Frame:** [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) (styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24. No price, store or date changed.
- **Champion before:** round 38 (rounds 39 and 40 were reverted); the guide itself unchanged since round 21.

## Critique of the champion

At 1280 and 360px, light and dark, below the cut chart the guide is nine near-identical text blocks. The most fishmonger-like thing in them, the question to ask at the counter, is a bold run-in inside the body text, and six topics have none. Voice was among the lowest scores left on shot E (5.0 to 5.5 in rounds 22 to 24).

**Highest-impact defect:** the guide reads like a reference sheet, not like a fishmonger coaching you at the counter.

## Change

One change: every topic's counter question is set as a spoken line, "Ask at the *banco*", in italic Bodoni beside a salmon rule, under the topic's opening paragraph. It replaces the run-in "Ask the counter" text, and the six topics without a question gained one.

## Scores

Judge: a fresh subagent with no design context, side-by-side sheets labelled X and Y in random order (the champion was X). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 7.0 |
| Typographic craft and instant price clarity | 7.0 | 7.0 |
| Milanese editorial / fishmonger voice | 5.5 | 7.5 |
| 360px ergonomics and responsive density | 7.0 | 6.5 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.5 | 7.0 |
| **Total (60)** | **40.5** | **42.5** |

The judge found the longer phone page and nine repeating blocks, "per pound" in the Chinook question while the page shows $/kg, and the raw-fish caution trailing the sashimi question.


## Fixes after scoring (not rescored)

The Chinook question now asks "at what price?", the caution "filet does not advise on eating any fish raw" comes before the sashimi question, and the questions are set smaller and tighter on phones (19px). The phone page went from 4407px before the round to 5084px as judged and 4869px as promoted.

## Checks on the promoted build

- Guide `default` and `stale`, light and dark, at 320, 360, 576, 768, 992, 1200, 1280 and 1440px: no horizontal scroll, clipped text, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- `check` type-checked cleanly.
- The `e-*` renders are retaken and now cut at 1500px (desktop) or 1600px (phone) instead of one window, since the change sits below the first screen.

## Verdict

**Keep.** 42.5 against 40.5, led by two points of voice. Phone density is half a point lower because the page is about 460px longer (10%); the first screens are unchanged and nothing clips or loses contrast, so the gain is kept and the cost recorded.

Still open: the judge found the Bodoni hairlines make "$48.48" read like "$48.18" at small sizes.
