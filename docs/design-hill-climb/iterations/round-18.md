# Round 18 · Shot D · La Mia Lista becomes a ticket off the fish counter

- **Date:** 2026-12-25
- **Frame:** [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) (`Lista` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws $19.58/kg, Adonis $22.02/kg, Angelo's $61.71/kg.
- **Champion before:** round 17.

## Critique of the champion

At 360px and 1280px the "butcher ticket" was a plain white box with a zigzag edge, the same as any receipt, with salmon only in its links. Six outlined buttons drew the eye before the prices did, and nothing on it did any maths.

**Highest-impact defect:** the ticket has no counter character and tells the shopper nothing they did not already save.

## Change

One change: a torn cream paper ticket, the same in both themes, with a salmon head and silver-skin edge holding the title, the shop line and a stamped count. Lines are numbered, with dot leaders running to large prices. Each line writes out its serving sum, the lowest is highlighted and labelled, and a boxed stub subtracts the cheapest serving from the dearest. Only current, rankable prices take part in the lowest mark and the stub.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.5 | 8.0 |
| Typographic craft and instant price clarity | 6.5 | 7.5 |
| Milanese editorial / fishmonger voice | 5.0 | 7.5 |
| 360px ergonomics and responsive density | 7.0 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 5.5 | 7.5 |
| **Total (60)** | **35.0** | **43.5** |

The judge checked every sum and found them correct. It saw no clipped text or horizontal scroll, and judged contrast by eye.

## Fixes after scoring (not rescored)

- The judge saw "Angelo's Waterfront Seafood Market" squeezed into four lines beside its price. A price that does not fit now drops to its own line.
- The stub said "Cuts and species differ" when every offer shown was Atlantic. It now names only what differs between the two it subtracts.

## Also fixed in this round

The online-only Food Basics listing marked as an anomaly is never the lowest on the ticket and now says "confirm in store". In the comparator (round 17) it can no longer take the salmon "Lowest" cell either.

## Checks on the promoted build

- Calculator, compare, list and deal card, every state, both themes, at 320 to 1440px: no horizontal scroll, page errors or console errors; no new clipped or overflowing text.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: only `target-size` "partially obscured" under the sticky tab bar, two rows more than before, on the list's buttons at the first scroll position.
- The canvas project type-checked and its builds passed.

## Trade-off accepted

The phone page is about a fifth longer than before, and the second line's buttons are no longer on the first screen. The judge scored 360px ergonomics a point lower. The ticket was kept for a clear net gain with no clipping, scroll or contrast regression.

## Verdict

**Keep.** 43.5 against 35.0.
