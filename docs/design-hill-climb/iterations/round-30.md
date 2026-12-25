# Round 30 · Shot F · A two-tone focus ring and a marked row (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) and [Home](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (styles: the `filet` design's `index.css`; holds the champion again)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** the baseline focus styles, on the champion of round 29.

## Critique of the champion

At 1280 and 360px, light and dark, keyboard focus on a ledger row is a thin box round the store name. The price it belongs to sits outside it, at 1280px most of the page away.

**Highest-impact defect:** a keyboard shopper cannot see at a glance which offer they are on.

## Change (candidate)

One change to focus: an ink ring inside a saffron halo on every control, and the offer row holding focus tinted, with an ink bar at its edge.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order, on real keyboard focus (a price row and "Store dossier"). Same model as the designer, so independent in context only. It saw static screenshots.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 7.0 |
| Typographic craft and instant price clarity | 8.0 | 8.0 |
| Milanese editorial / fishmonger voice | 7.5 | 7.5 |
| 360px ergonomics and responsive density | 5.5 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 6.0 | 7.5 |
| **Total (60)** | **41.5** | **43.0** |

The judge preferred the marked row, but saw the halo crowd the line below, fade into the cream tint in light and turn the row olive in dark.

## Checks on the candidate

`focus-rings` on home and leaderboard, 320 to 1440px, both themes: no overflow, clipping or axe violations; the only findings are the inline "Source" and "Proof" links under 24px. A focused row at 360 and 1280px passed axe contrast in both themes.

## Verdict

**Revert.** A point and a half with surface craft down is not a clear gain with no regression. The champion was restored: 24 keyboard and focus-state captures match it pixel for pixel. The `f-focus` renders are retaken from the champion, since the old ones still showed the placeholder logo.

Next to try: keep the champion's thin ring and add only the row marker, as an edge bar without a tint.
