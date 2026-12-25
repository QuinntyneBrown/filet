# filet.to brand assets

The round 08 champion of the [10-round logo climb](../../design-hill-climb/logo/verdict.md): a salmon steak with two short marbling lines, and the drawn wordmark `filet.to`. Everything is drawn outlines; no font is needed.

Do not edit the SVG, PNG or ICO files by hand. `npm run logo:brand` rebuilds them from the champion, and `npm test` fails if they are stale.

## Files

| File | Use |
| --- | --- |
| [logo-light.svg](../logo-light.svg), [logo-dark.svg](../logo-dark.svg) | Primary horizontal logo for light and dark grounds |
| [logo-mono.svg](logo-mono.svg) | Horizontal, one colour |
| [stacked-light.svg](stacked-light.svg), [stacked-dark.svg](stacked-dark.svg), [stacked-mono.svg](stacked-mono.svg) | Square or narrow spaces |
| [mark-light.svg](mark-light.svg), [mark-dark.svg](mark-dark.svg), [mark-mono.svg](mark-mono.svg) | Mark alone, only where "filet.to" is already named |
| [favicon.svg](favicon.svg) | Browser tab; follows the colour scheme |
| [favicon.ico](favicon.ico) | Fallback with 16, 32 and 48 px images, light colour |
| [apple-touch-icon.png](apple-touch-icon.png) | 180 px iOS home screen |
| [icon-maskable.svg](icon-maskable.svg), [icon-maskable-192.png](icon-maskable-192.png), [icon-maskable-512.png](icon-maskable-512.png) | Web app manifest, with `"purpose": "maskable"` |

One-colour files paint with `currentColor`: inline the SVG and set `color`. Loaded through `<img>`, they are black.

When the app exists, its head needs:

```html
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
```

## Clear space

Keep text, rules, edges and other logos at least **X** away, measured from the ink rather than the file edge (the files carry only 8 units of padding).

![Clear space: a margin X around the horizontal logo](clear-space.png)

- **Horizontal and stacked:** X is one third of the wordmark's ink height, on all four sides.
- **Mark alone:** X is one quarter of the mark's width, on all four sides.
- Favicons and app icons are exempt: the platform sets their margin.

## Minimum sizes

| Version | Smallest width on screen |
| --- | ---: |
| Horizontal | 120 px |
| Stacked | 88 px |
| Mark alone | 16 px (use `favicon.svg` or `favicon.ico` at 16 and 32 px, not a scaled mark) |

No print sizes have been tested.

## Colours

| Role | Light | On `#FAF7F2` | Dark | On `#110F0D` |
| --- | --- | ---: | --- | ---: |
| Salmon: mark and `.to` | `#D9552B` | 3.72:1 | `#FF8A5C` | 8.24:1 |
| Ink: `filet` | `#181512` | 17.02:1 | `#F5F0E8` | 16.86:1 |
| Ground | `#FAF7F2` | | `#110F0D` | |

The maskable and touch icons use `#D9552B` and `#FAF7F2`.

Light-theme salmon meets WCAG 2.2 AA for graphics and large text (3:1), **not** for small text (4.5:1). Use it for the logo, not for body copy. The dark file goes on dark grounds only.

One colour: use a solid ink with at least 3:1 against the ground. Do not use tints, gradients or transparency.

## Misuse

![Six things not to do with the logo](misuse.png)

- Don't stretch or squash it.
- Don't recolour it, or swap which parts are salmon and ink.
- Don't rotate or tilt it.
- Don't put the light version on a dark ground, or the dark version on a light one.
- Don't crowd it.
- Don't add shadows, outlines, gradients or other effects.
- Don't retype the wordmark in a font, or redraw or rearrange the mark.
- Don't put the mark inside a new tile or badge; use the supplied app icons.

## Before launch

No trademark search has been done. Include a comparison with the Open Source Initiative keyhole logo, which one blind judge raised.
