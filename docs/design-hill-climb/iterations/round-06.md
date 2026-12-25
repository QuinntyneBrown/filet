# Round 06 · Shot B · The leaderboard becomes a ledger with one price column

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (row code: `LedgerRow` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon; offers from R01 `verified-prices.json`, verified 2026-12-24. Most of these flyers have since ended: the renders are not current prices.
- **Champion before:** the round 00 baseline leaderboard with the published logo.

## Critique of the champion

At 360×740 one price was on the first screen, and a row was so tall (details, five buttons, provenance) that the next price sat about 450px lower. The prices were right-aligned but never read as a column. At 1280px the same buttons repeated on every card.

**Highest-impact defect:** prices do not scan as a column.

## Change

One change: each offer is a ledger line. Rank, store, cut and distance, expiry, verified date and source on the left; price, Il Taglio score and "More" in a fixed right-hand column under one "Price per kg" head. Product name, origin, advertised price and the actions open under "More". The dossier drawer keeps the old card.

## Scores

Judge: a new subagent with no design context, shown unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 2.5 | 2.5 |
| Typographic craft and instant price clarity | 5.5 | 8.0 |
| Milanese editorial / fishmonger voice | 5.5 | 5.0 |
| 360px ergonomics and responsive density | 3.0 | 7.0 |
| Light/dark surface craft and contrast | 7.0 | 7.0 |
| States, micro-delight and trust signals | 6.0 | 5.5 |
| **Total (60)** | **29.5** | **35.0** |

## Fixed after judging, before promotion

Not re-scored: the judge saw that rows had lost fresh or frozen and farmed or wild, so two prices might not be like for like. Both are back in the row's second line.

## Checks on the promoted build

- Every price shares one right edge (331px at 360, 1219px at 1280). Two prices are on the first 360px screen (one before), three at 1280×860.
- No horizontal overflow or clipped text at 320 to 1440px in the eight leaderboard states, and in $/lb, $/kg and $/100g. No page errors.
- axe (WCAG 2.0 to 2.2 A and AA), eight states, light and dark, 360 and 1280px: no violations at 1280px. At 360px one `target-size` "partially obscured" report on a row the bottom bar covers at the first scroll position; the baseline has the same class of report.
- The home hero (shot A) looks the same; the leaderboard below it uses the new rows.

## Verdict

**Keep.** 35.0 against 29.5.

## Left open

- Sort and Filters sit mid-screen and the unit switch at the top: nothing is in thumb reach while reading the list.
- No salmon art on this screen.
- Saving, comparing and the deal card are now one tap further away.
