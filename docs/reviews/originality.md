# Originality review (L2-050.1)

Manual review of everything the built application ships. Reviewed 2026-12-26 for issue #016; art added and reviewed for #050. No retailer logo or
artwork is used.

| Asset | Kind | Source | Verdict |
|---|---|---|---|
| `logo-light.svg`, `logo-dark.svg` | Wordmark | filet logo climb (`docs/design-hill-climb/logo/`), outlined paths | Original |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Icons | Rendered from the filet mark (`docs/assets/brand/`) | Original |
| `icon-maskable.svg`, `icon-maskable-192.png`, `icon-maskable-512.png` | App icons | Rendered from the filet mark | Original |
| Fish, marble seam and tab icons drawn inline | Illustration and icons | Fish and seam: filet design. Tab icons: Lucide (ISC licence, see below) | Original / licensed |
| `archivo-normal-latin.woff2` | Font | Archivo, SIL Open Font License 1.1 (`docs/design-system/assets/fonts/OFL-archivo.txt`) | Licensed |
| `bodoni-moda-normal-latin.woff2`, `bodoni-moda-italic-latin.woff2` | Fonts | Bodoni Moda, SIL Open Font License 1.1 (`OFL-bodonimoda.txt`) | Licensed |
| `slab-ice-bed-1-light.svg`, `slab-ice-bed-1-dark.svg`, `slab-fish-1-light.svg`, `slab-fish-1-dark.svg` | Loading illustration | Vector art drawn for the filet mocks (`docs/mocks/assets/art/`, commits 4133c05 and 4e14a86); no embedded raster or external reference | Original |
| `closed-art-1-light.svg`, `closed-art-1-dark.svg` | Load-error illustration | Same source as above | Original |
| Page copy | Text | Written for filet | Original |

## Licences

Tab-bar icons are from Lucide, copyright Lucide Contributors, ISC licence: permission to use, copy, modify and
distribute for any purpose with or without fee, provided the copyright notice and this permission notice appear in
all copies. Parts derived from Feather are MIT, copyright Cole Bemis.

## Proof crops (#044, removed by #060)

The site ships no retailer or flyer-service image. The 13 crops of research screenshots that #044 added were neither
filet's own nor licensed, so #060 removed them and their `proofImage` fields on 2026-12-27. Every offer keeps its
source link, the printed wording the catalog records and the date it was checked, and its proof reads "No proof image".
The research screenshots stay in `docs/research/`, which is not part of the site. An image may be added again once this
review records it as original or licensed; `L2-050.1` is checked against the built site by
`tools/build/tests/originality.test.ts`.

## Cut chart art (#045)

Original filet drawings of a salmon marked with its cuts, made for this project in the mock set and design system.

| Asset | Kind | Source | Verdict |
|---|---|---|---|
| `cuts-fish-light.svg`, `cuts-fish-dark.svg` | Cut chart | filet mocks and design system | Original |
