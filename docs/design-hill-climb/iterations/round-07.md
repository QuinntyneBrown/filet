# Round 07 · Shot B · The filter ribbon moves into a thumb dock

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (dock: `Board` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24.
- **Champion before:** round 06.

## Critique of the champion

At 360px "Sort by" and "Filters" sat in the middle of the first screen and scrolled away with the list. The Filters button opened a separate screen, so what was picked there never reached the list behind it.

**Highest-impact defect:** the filter ribbon cannot be used with one thumb.

## Change

One change: below 768px the ribbon is a dock that rides just above the tab bar while the leaderboard is on screen: a sideways row of one-tap filters (fillet or side, within 5 km, fresh, wild, Coho, smoked), then Cheapest, Il Taglio and Closest, and Filters. Filters opens a bottom sheet bound to the same list. The top ribbon is hidden on phones and unchanged from 768px.

## Scores

Judge: a new subagent with no design context, shown unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.0 | 3.0 |
| Typographic craft and instant price clarity | 6.5 | 6.5 |
| Milanese editorial / fishmonger voice | 4.0 | 4.0 |
| 360px ergonomics and responsive density | 4.5 | 6.5 |
| Light/dark surface craft and contrast | 7.0 | 7.0 |
| States, micro-delight and trust signals | 5.5 | 6.0 |
| **Total (60)** | **30.5** | **33.0** |

Each round has a new judge, so compare the two columns, not totals across rounds.

## Fixed after judging, before promotion

Not re-scored: the judge read the fourth chip as cut off. The chip row now fades at its right edge and has room to scroll the last chip clear of the fade.

## Checks on the promoted build

- At 360×740 with touch, every dock button is 40 to 48px tall. Fillet or side narrowed 50 offers to 22, Closest re-ordered the list, the sheet opened, applied and closed, and the dock stayed in place after scrolling.
- Three prices share the 327 to 577px band above the dock on the first screen; one right edge for every price.
- No horizontal overflow or clipped text at 320 to 1440px across the eight states and three units; no page errors.
- axe, eight states, light and dark, 360 and 1280px: none at 1280px. At 360px only `target-size` "partially obscured" reports on a row control under the dock at the first scroll position; it scrolls clear, and `scroll-padding-bottom` is raised to 184px on phones.
- The 1280px view is unchanged.

## Verdict

**Keep.** 33.0 against 30.5.

## Left open

- Header, dock and tab bar leave about four rows on screen; the judge called the dock too tall.
- The unit switch is still at the top, out of thumb reach.
- Coho and Smoked need a sideways swipe.
- The separate Filter sheet screen still keeps its own filter state.
