# Round 45 · Shot F · Mark the whole offer that holds keyboard focus (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (styles: the `filet` design's `index.css`; holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 44.

## Critique of the champion

At 1280 and 360px, light and dark, keyboard focus on a ledger row is a small box round one link. Nothing ties it to the price, which at 1280px is most of the page away. Phone ergonomics (5.5) and states (6.0) on round 30's focus capture were the lowest scores left on shot F.

**Highest-impact defect:** a keyboard shopper cannot see at a glance which offer they are on.

## Change (candidate)

One change, following round 30's note to try a marker without a tint: the offer holding focus gets an ink bar down its edge and its price inverted on a plate. The thin focus ring is unchanged.

## Scores

Judge: a fresh subagent with no design context, side-by-side sheets labelled X and Y in random order (the champion was Y). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 8.5 | 8.0 |
| Typographic craft and instant price clarity | 8.5 | 7.0 |
| Milanese editorial / fishmonger voice | 8.0 | 8.0 |
| 360px ergonomics and responsive density | 8.0 | 8.0 |
| Light/dark surface craft and contrast | 8.5 | 8.0 |
| States, micro-delight and trust signals | 8.0 | 9.0 |
| **Total (60)** | **49.5** | **48.0** |

The judge, shown real keyboard focus on a row's "Source" link and on the first row's "More", preferred the edge bar for finding your place (states 9.0 against 8.0). It found the plate too small for the display figures, so the "$" spills past it, crowding the Il Taglio pill and reading as "selected" or "best price", not focus.


## Checks on the candidate

Not promoted, so not swept. After the restore, keyboard captures of both focus targets at 360 and 1280px in both themes match the champion by eye; 212 anti-aliased pixels differ in one of the eight, none in the other seven beyond a threshold of 40 levels. `check` type-checked cleanly.

## Verdict

**Revert.** 48.0 against 49.5: price clarity fell 1.5. The stylesheet was restored byte for byte. No renders change.

Next to try: the edge bar alone, with the price left as it is. The judge's totals here are higher than in earlier rounds for the same surfaces, so compare scores only within this row.
