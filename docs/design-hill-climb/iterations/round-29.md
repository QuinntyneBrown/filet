# Round 29 · Shot F · Loading keeps the catch on ice and offers the sticker check

- **Date:** 2026-12-25
- **Frame:** [Home](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6), state `loading` (`HeroLoading` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** none. No price or placeholder digit shows while loading.
- **Champion before:** the baseline skeleton.

## Critique of the champion

At 1280 and 360px, light and dark, loading was a large featureless grey block under one line of small text. On a phone it filled the screen, matched neither the hero's look nor its height (about 420px against 517px), and gave a shopper on a slow signal nothing to do.

**Highest-impact defect:** the wait is blank and has no way out.

## Change

One change: the skeleton is the salmon slab itself, at the hero's height, with the fillet already on ice, a paper plate saying "Loading verified prices" beside a turning dial, blank bars where facts will land, and "Check a sticker price now". The side card keeps its labels.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only. It saw static screenshots and was told the loaded hero's size.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 1.5 | 7.5 |
| Typographic craft and instant price clarity | 4.0 | 7.0 |
| Milanese editorial / fishmonger voice | 2.0 | 6.5 |
| 360px ergonomics and responsive density | 4.5 | 7.0 |
| Light/dark surface craft and contrast | 6.5 | 7.0 |
| States, micro-delight and trust signals | 2.5 | 7.0 |
| **Total (60)** | **21.0** | **42.0** |

## Fix after scoring (not rescored)

"per kg, on its way from the counter" read as a broken sentence; it is now "Your price per kg is on its way".

## Checks on the promoted build

- `loading`, both themes, 320 to 1440px: no horizontal scroll, clipped or off-screen text, undersized targets, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- The slab is 517, 644 and 507px tall at 360, 768 and 1280px, the same as the loaded hero.
- "Check a sticker price now" opens the Truth Calculator.
- The dial and pulse stop under reduced motion through the design's global rule.

## Verdict

**Keep.** 42.0 against 21.0, no dimension down.

Still open: the side card is shorter than the loaded one, and the leaderboard below still shows filter counts and its own "Loading verified prices" line.

## Correction (found in the round 30 sweep)

The skeleton matches the loaded hero only at 360, 768 and 1280px. It is shorter at 320px (517 against 551), 576px (517 against 560), 992px (644 against 656) and 1200px (507 against 523), so content still shifts there.
