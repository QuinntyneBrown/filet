# Round 14 · Shot C · The radar opens with the lowest fillet, on a salmon slab

- **Date:** 2026-12-25
- **Frame:** [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) (`Radar` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 `verified-prices.json`, verified 2026-12-24 ($19.58/kg fresh Atlantic fillet at Loblaws, Vito's No Frills and Real Canadian Superstore; flyers ended 2026-12-24).
- **Champion before:** round 13.

## Critique of the champion

At 360×740 the first screen was a title, an intro and a map. It named no store and no price, and the key to the two-ring pins sat under the bottom bar. Nothing on the screen looked like a fishmonger's.

**Highest-impact defect:** a shopper in the aisle cannot learn what is cheap and where without scrolling.

## Change

One change: a salmon-flesh slab with a silver-skin edge sits above the map. It states the lowest fresh fillet price in Mississauga, the verified date, and each store tied at that price with its road distance, expiry and a Directions button. The store name opens its dossier. From 992px it runs as one band across the page. The intro is shorter and the desktop map is at most 560px.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.5 | 7.5 |
| Typographic craft and instant price clarity | 7.0 | 8.0 |
| Milanese editorial / fishmonger voice | 6.0 | 6.5 |
| 360px ergonomics and responsive density | 5.5 | 7.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.5 | 7.5 |
| **Total (60)** | **37.0** | **44.0** |

## Fixed before judging

The first render let the large price overlap its own label. It was fixed and rendered again; only the fixed version was scored.

## Checks on the promoted build

- 29 Directions links (26 in the list, 3 on the slab), all at least 44px tall. One tap on the first slab button opened Google Maps (stubbed).
- No horizontal overflow or clipped text at 320 to 1440px across the radar and dossier states, light and dark; no page errors; no axe violations at 360 or 1280px.
- Pins still do not overlap; smallest 24px at 360px.
- The canvas project type-checked and its builds passed.

## Verdict

**Keep.** 44.0 against 37.0.

## Left open

- The slab is tall: at 360px the map is mostly below the first screen, and at 1280×860 the map's foot and key are cut.
- The intro no longer says that 24 stores are in Mississauga.
- In greyscale the slab is a heavy mid-grey block.
- The 1280px list still cuts a row mid-line.
