# Round 25 · Shot E · The price source dialog becomes a proof ticket

- **Date:** 2026-12-25
- **Frame:** [Price source](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) (`Provenance` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws, advertised $8.88 per lb.
- **Champion before:** the baseline dialog (unchanged by rounds 01 to 24).

## Critique of the champion

At 1280 and 360px, light and dark, the dialog that has to earn a shopper's trust was a plain form: four small labelled values, a raw screenshot file name and an empty "proof" box. It never said how $8.88 per lb became $19.58/kg, and "Ends tonight" gave no date.

**Highest-impact defect:** the provenance view shows fields, not proof.

## Change

One change: the dialog body is a counter ticket. A stamp states the flyer's end (or "Expired", or the counter-price rule), the per-kg price sits large under it, then three numbered steps: what the store advertised, our arithmetic, and the check date with the source and proof links.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 2.5 | 6.0 |
| Typographic craft and instant price clarity | 5.5 | 8.5 |
| Milanese editorial / fishmonger voice | 3.5 | 7.0 |
| 360px ergonomics and responsive density | 7.5 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 5.5 | 7.5 |
| **Total (60)** | **32.0** | **42.0** |

## Fixes after scoring (not rescored)

The judge found the proof link below the 360px first view, "Dec / 24" wrapping, and two dimensions lower than the champion, chiefly on the phone. On phones the ticket is tighter, so both links show at 360×740 without scrolling; the stamp carries the date ("Ends tonight, Dec 24") and keeps it on one line. A first fix clipped the two buttons at 320px; they now wrap. The judge's notes on the cream paper in dark mode and the faint top perforation stand: the paper stays cream, as on the list and deal card.

## Checks on the promoted build

- Default state (Loblaws), both themes, 320 to 1440px: no horizontal scroll, clipped or off-screen text, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- The expired, member-price, anomaly and no-proof-image states were viewed as canvas previews at 390 or 1280px before the last phone-only spacing fixes (expired again after them). Each reads correctly; they were not run through the width and axe checks.
- The canvas type-checked cleanly; the six frames `check` built passed.

## Verdict

**Keep.** 42.0 against 32.0.

Still open: once the ticket is scrolled (member and anomaly states on phones) the stamp leaves the view; the catalog notes are research wording ("retained as stale-flyer benchmark") and need neutral copy.
