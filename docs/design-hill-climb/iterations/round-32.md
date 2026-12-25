# Round 32 · Shot B · The winning price, poster size, on the ice (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (the frame holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24 ($17.59/kg steak at Fresh Palace, flyer ended 2026-12-24).
- **Champion before:** round 31.

## Critique of the champion

The cheapest price on the board is set at the same 30px as every other price. The top slab says "Cheapest per kg" and shows a fish, but the answer is a small figure off to one side.

**Highest-impact defect:** the leaderboard has no price a shopper reads first.

## Change (candidate)

The top row's price moves onto the ice band at 54px (76px from 768px), with "/kg", and leaves the price column empty for that row.

## Scores

Judge: a new subagent with no design context, screenshot sheets labelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.5 | 8.0 |
| Typographic craft and instant price clarity | 8.0 | 7.0 |
| Milanese editorial / fishmonger voice | 6.5 | 7.0 |
| 360px ergonomics and responsive density | 6.5 | 5.5 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 7.0 | 6.5 |
| **Total (60)** | **42.0** | **41.0** |

## Checks on the candidate

No horizontal overflow, clipped text or page errors (default and focus-ring states, 320 to 1440px, three units). axe reported one `target-size` "partially obscured" row control under the dock at 360px in each theme.

## Verdict

**Revert.** The bigger price broke the price column, separated the winner from its store and left less of the second offer on the first 360px screen.

The champion was restored; new renders of shots A and B are pixel-identical to the round 31 champion.

## Carried forward

The judges of rounds 31 and 32 both named the same weakest point: at 360px the header, unit strip, heading, dock and tab bar leave room for about one offer.
