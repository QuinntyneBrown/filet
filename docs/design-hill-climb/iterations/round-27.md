# Round 27 · Shot F · A failed or offline load still checks a sticker price

- **Date:** 2026-12-25
- **Frame:** [Home](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6), states `load-error`, `offline-at-load` and `catalog-version-error` (`CounterClosed` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** none. These states have no price list and show no price; the only figure is computed from what the shopper types.
- **Champion before:** the baseline error box.

## Critique of the champion

At 1280 and 360px, light and dark, a failed load was a dashed box with a warning icon, two sentences and "Retry". With no signal at the counter, Retry fails again and the page has nothing else to give. No salmon, no fishmonger.

**Highest-impact defect:** a dead end at the moment the shopper needs an answer.

## Change

One change: the state is a shuttered counter card. It says what happened, keeps "Retry", and adds a sum that needs no list: type the sticker price per lb or per 100 g and read the price per kg and for 170 g.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order, scoring the error and offline states together. Same model as the designer, so independent in context only. It saw static screenshots and was told the sum works offline.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 3.0 | 6.5 |
| Typographic craft and instant price clarity | 5.0 | 6.0 |
| Milanese editorial / fishmonger voice | 4.0 | 6.0 |
| 360px ergonomics and responsive density | 6.5 | 7.5 |
| Light/dark surface craft and contrast | 7.0 | 7.5 |
| States, micro-delight and trust signals | 4.0 | 7.0 |
| **Total (60)** | **29.5** | **40.5** |

## Fix after scoring (not rescored)

The empty price field now shows "0.00" as a placeholder, after the judge found no example.

## Checks on the promoted build

- `load-error`, `offline-at-load` (and `catalog-version-error` before the placeholder fix), both themes, 320 to 1440px: no horizontal scroll, clipped or off-screen text, undersized targets, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- At 360px: 8.88 per lb gives $19.58/kg and $3.33 for 170 g; 1.96 per 100 g gives $19.60/kg; "8,88" shows the format message; Retry reaches the hero.

## Verdict

**Keep.** 40.5 against 29.5, no dimension down.

Still open from the judge: the header's $/kg toggle beside "Priced per lb" could be misread, the stall drawing is slight, and the card floats narrow on desktop.
