# Round 11 · Shot C · Every store row gets one-tap directions

- **Date:** 2026-12-25
- **Frame:** [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) (`Radar` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** the baseline radar with the published logo.

## Critique of the champion

Seen at 1280×860 and 360×740, light and dark, and in greyscale. The radar list offered no way to leave for a store: directions took a tap to open the dossier and a second on a map button. At 360px the list sat in a 560px nested scroller that clipped its distance column by 15px ("1.77 kr"), 21px at 320px.

**Highest-impact defect:** directions are not one tap from the radar or its list.

## Change

One change: each list row is now two targets, the store (opens the dossier) and a solid 84×56px Directions button that opens Google Maps from L5A 4E6 in a new tab. Its accessible name carries the store and provider; Apple Maps stays in the dossier. The road distance moved into the line under the name to make room, and the nested scroller is gone below 992px.

## Scores

Judge: a fresh subagent with no design context, shown the two versions as unlabelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.0 | 4.0 |
| Typographic craft and instant price clarity | 6.5 | 6.5 |
| Milanese editorial / fishmonger voice | 5.0 | 5.0 |
| 360px ergonomics and responsive density | 4.0 | 6.5 |
| Light/dark surface craft and contrast | 7.0 | 7.0 |
| States, micro-delight and trust signals | 4.5 | 7.0 |
| **Total (60)** | **31.0** | **36.0** |

## Checks on the promoted build

- 26 Directions links, all 84×56px at 360px, with origin L5A 4E6, `target="_blank"` and `rel="noopener noreferrer"`. One touch tap opened the Google Maps URL (stubbed, not loaded).
- Enter on a row opened that store's dossier and Escape closed it.
- No horizontal overflow or clipped text at 320 to 1440px across the four radar and eight dossier states, light and dark; no page errors. axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px reported no violations.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 36.0 against 31.0.

## Left open

- The list states no salmon price; a shopper must open each store to compare.
- Pins overlap near the centre-west and hide some numbers.
- The judge found 26 solid buttons heavy, distances harder to scan than in the old right-hand column, and "(estimate)" wrapping onto its own line at 360px.
- At 360×740 the first screen shows the map but none of the list.
