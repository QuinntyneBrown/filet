# Round 49 · All shots (type) · One sturdy optical size for every price figure

- **Date:** 2026-12-25
- **Frame:** [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV) (`index.css`); the clearest case is the [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 45 (unchanged by rounds 46 to 48).

## Critique of the champion

At 1280 and 360px, light and dark, price figures used five Bodoni optical sizes (9 to 28). At 28, the default, the hairlines nearly vanish at row and card size: in the guide, "$48.48" reads like "$18.18". Round 41's judge saw the same.

**Highest-impact defect:** a price can be read as a different price.

## Change

One change: every price figure uses Bodoni Moda's lowest optical size, 6, which has the heaviest thin strokes. The hero poster price alone keeps 28.

## Scores

Judge: a fresh subagent with no design context, side-by-side images labelled X and Y in random order (the champion was X). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 8.0 | 8.0 |
| Typographic craft and instant price clarity | 7.0 | 8.5 |
| Milanese editorial / fishmonger voice | 8.5 | 8.5 |
| 360px ergonomics and responsive density | 7.5 | 7.5 |
| Light/dark surface craft and contrast | 8.0 | 8.5 |
| States, micro-delight and trust signals | 7.5 | 7.5 |
| **Total (60)** | **46.5** | **48.5** |

This is the second judging. The first candidate used optical size 11 and scored 47.0 against 46.5 with a different fresh judge, which said the 4 was still weak at 360px, so it was pushed to 6 and rescored.

The second judge found the heavier figures lose some Didone sparkle, the "$" looks denser at about 30px, and the "1" can look like a capital "I".

## Checks on the promoted build

- 146 state and theme combinations at 320, 360, 768, 1280 and 1440px: the findings are identical to the champion's (the decorative ice clipped by design at 1280 and 1440px). No new horizontal scroll, clipped figures or console errors; axe (WCAG A and AA, leaving `target-size` aside) reports nothing.
- Every render with a price figure is retaken.

## Verdict

**Keep.** 48.5 against 46.5: price clarity up 1.5, surface craft up 0.5, nothing down.

Still open: the phone leaderboard's two-row dock, and "Il Taglio" is not explained on the list.
