# Round 26 · Shot F · "No matches" offers each filter back with a real price

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien), state `no-matches` (`NoMatches` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Filters: Coho, Wild, within 2 km. Shown: Food Basics & Pharmacy $22.48/kg (drop Coho), Longo's $64.95/kg (drop the distance limit).
- **Champion before:** the baseline empty state.

## Critique of the champion

At 360px, light and dark, the thumb dock covered the empty state's only way forward, "Clear filters", and the count read "0 offers: 0 ranked, 0 unranked". At 1280 and 360px it named the filters but not what relaxing one would bring back, and offered a button for "expired and stale offers (0)".

**Highest-impact defect:** the empty state is a dead end on a phone.

## Change

One change: the empty result is a counter card. It says which filters emptied the ice, then lists each single filter that can be dropped to get offers back, with the real count, lowest price, store, distance and expiry. "Clear filters" and "Change filters" follow. While it shows, phones hide the sort ribbon and thumb dock, the duplicate chips are gone and the zero-count button is hidden.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only. It saw static screenshots.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 1.5 | 6.0 |
| Typographic craft and instant price clarity | 4.0 | 7.5 |
| Milanese editorial / fishmonger voice | 2.5 | 5.5 |
| 360px ergonomics and responsive density | 3.0 | 8.0 |
| Light/dark surface craft and contrast | 6.5 | 7.5 |
| States, micro-delight and trust signals | 4.5 | 7.5 |
| **Total (60)** | **22.0** | **42.0** |

## Fix after scoring (not rescored)

The distance no longer breaks between "1.8" and "km".

## Checks on the promoted build

`no-matches`, both themes, 320 to 1440px: no horizontal scroll, clipped or off-screen text, undersized targets, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations. The drop buttons were not clicked in this check.

## Verdict

**Keep.** 42.0 against 22.0, no dimension down.

Still open from the judge: the ice tray drawing is weak, the card floats narrow and centred on desktop, and "ranked" is system wording.

## Later copy fix (after round 30, not rescored)

A review against the `frontend-design` skill found "2 ranked" to be system wording; the judge had said the same. It now reads "2 offers to compare". Rechecked: both drop buttons and "Clear filters" leave the empty state and show offers, and `no-matches` is clean from 320 to 1440px with no axe violations at 360 and 1280px. The `f-no-matches` renders are retaken.
