# Round 31 · Shots A and B · A thick cut of salmon on a cold counter

- **Date:** 2026-12-25
- **Frame:** [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) and [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (art: `SalmonOnIce` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24: fresh Atlantic fillet $8.88/lb ($19.58/kg) at Loblaws, No Frills and Real Canadian Superstore; cheapest ranked offer $17.59/kg at Fresh Palace. Those flyers ended 2026-12-24: the renders are not current prices.
- **Champion before:** round 29 (the tip after round 30's revert).

## Critique of the champion

At 360 and 1280px, light and dark: art direction was the lowest score left on both shots (2.5 to 6 on shot B, 6.5 to 7 on shot A). The fillet was a flat shape with even stripes on a pale checked bed, and on phones only 104px tall. The ice read as confetti, and pale facets behind pale fat lines gave the salmon no contrast.

**Highest-impact defect:** nothing on either shot looks like food.

## Change

One change, to the shared drawing: a thick side of salmon with a cut wall and silver skin, fat chevrons with an uneven edge, grain, wet highlights and salt, a lemon half and dill, on faceted ice over a deep petrol counter (new `--counter` and `--counter-deep` values in both themes). The phone band grows from 104 to 140px. Original inline SVG; no photography or retailer artwork.

## Scores

Judge: a fresh subagent with no design context, shown screenshot sheets of the two versions as unlabelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only. Scores are its own, for both shots together.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 8.0 |
| Typographic craft and instant price clarity | 8.0 | 8.0 |
| Milanese editorial / fishmonger voice | 6.5 | 7.0 |
| 360px ergonomics and responsive density | 6.5 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 7.5 | 7.5 |
| **Total (60)** | **41.5** | **44.0** |

## Fixed after judging, before promotion

Not re-scored: the judge saw the taller leaderboard banner half hide the second row's "More" behind the dock, so that banner is back to 56px; and the desktop fish ran into the edges of its tray, so it is drawn about 8% smaller there.

## Checks on the promoted build

- At 360×740 the price (ends 423px), saving (516px), store (557px) and expiry (665px) are above the bottom bar (683px). The leaderboard shows the same count of first-screen prices as before: two at 360px, three at 1280px.
- No horizontal overflow or clipped text at 320 to 1440px in $/kg, $/lb and $/100g across the default, christmas-day, boxing-day, no-current-deal, loading and focus-ring states of home, and default and focus-ring leaderboard. No page errors.
- axe (WCAG 2.0 to 2.2 A and AA) on both shots, light and dark, 360 and 1280px, and on the deal card, loading and focus renders: no violations.
- Renders retaken: shots A and B, deal card (shot D), loading and focus (shot F), which all draw the same salmon.

## Verdict

**Keep.** 44.0 against 41.5.

## Left open

- The 360px hero has less room: the price starts 36px lower than before.
- The leaderboard's first screen is crowded by header, unit switch, dock and tab bar.
- The drawing is a side while the cheapest offer in this data is a steak.
- At 1280px the side card ends well above the hero.
