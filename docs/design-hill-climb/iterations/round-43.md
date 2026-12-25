# Round 43 · Shot F · The sticker sum becomes a paper price tag

- **Date:** 2026-12-25
- **Frame:** [Home](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6), states `load-error`, `offline-at-load` and `catalog-version-error` (`CounterClosed` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** none. These states have no price list and show no price; the only figure is computed from what the shopper types.
- **Champion before:** round 42 (these states unchanged since round 27).

## Critique of the champion

At 1280 and 360px, light and dark, the one useful thing on the card, the sticker sum, looks like a plain form: a cramped two-line heading, small fields and a line of grey text where the answer will be. The headings are system messages. Voice and type craft (both 6.0) were the lowest scores left on these states after round 27.

**Highest-impact defect:** the sum that rescues a shopper does not look like the counter or show where the answer goes.

## Change

One change: the sum is a cream price tag headed "Show me the sticker.", with the price typed in large Bodoni and the answer under a perforation. The three failure headings are reworded in the same voice, each followed by the plain fact.

## Scores

Judge: a fresh subagent with no design context, side-by-side sheets labelled X and Y in random order (the champion was X). It runs on the same model that made the change, so it is independent in context only. It saw static screenshots; contrast was judged by eye.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 5.5 |
| Typographic craft and instant price clarity | 5.5 | 7.5 |
| Milanese editorial / fishmonger voice | 4.5 | 7.5 |
| 360px ergonomics and responsive density | 7.5 | 7.0 |
| Light/dark surface craft and contrast | 7.0 | 6.5 |
| States, micro-delight and trust signals | 5.5 | 6.5 |
| **Total (60)** | **35.5** | **40.5** |

The judge found the cream panel glaring in dark, the large "$ –" reading as a broken glyph, the large "0.00" reading as a real price, "The delivery is late" suggesting that fish was late, and the tag's second line repeating itself.


## Fixes after scoring (not rescored)

The "$ –" is gone and the result line is a full sentence; the placeholder is smaller and lighter; the tag is dimmer in dark; the heading is "The list didn’t arrive"; the second line is "One price and I will do the sum."

## Checks on the promoted build

- `load-error`, `offline-at-load` and `catalog-version-error`, light and dark, at 320 to 1440px: no horizontal scroll, clipped text, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- At 360px: 8.88 per lb gives $19.58/kg and $3.33 for 170 g; 1.96 per 100 g gives $19.60/kg; "8,88" shows the format message; Retry reaches the hero.
- The four `f-load-error` renders are retaken.

## Verdict

**Keep.** 40.5 against 35.5, led by voice (+3) and type (+2). Phone density and surface craft each fell half a point because of the boxed tag; the tag was dimmed in dark afterwards, and the whole card still fits above the tab bar at 360×740.

Still open: the stall drawing is slight and there is no salmon art in these states.
