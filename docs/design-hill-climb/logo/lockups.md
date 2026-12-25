# Logo versions and clear space — filet (`filet.to`)

Three versions of the current champion, each in light, dark and one colour. All are outlines with `<title>` and `<desc>`.

| Version | Files in `champion/` | Use | Smallest width |
| --- | --- | --- | ---: |
| Horizontal (primary) | `logo-{light,dark,mono}.svg` | Headers and anywhere width allows | 120 px |
| Stacked | `stacked-{light,dark,mono}.svg` | Square or narrow spaces, centred layouts | 88 px |
| Mark only | `mark-{light,dark,mono}.svg` | Avatars and large mark-only use (favicons and app icons use the drawn files below); only where "filet.to" is already named | 16 px |

At 16, 32 and 180 px use the drawn `icon-{size}-{light,dark,mono}.svg`, not a scaled mark. Browser tabs use `favicon.svg`; installable-app manifests use `icon-maskable.svg` with `"purpose": "maskable"`.

`light` goes on `#FAF7F2`, `dark` on `#110F0D`. `mono` paints with `currentColor`: inline the SVG and keep at least 3:1 against the ground (4.5:1 if the width makes the letters small text).

## Construction

- **Horizontal:** the mark stands on the baseline and reaches the top of `l`. The gap to the `f` crossbar is 16 lockup units.
- **Stacked:** the mark is 1.6 times its horizontal size, centred on the ink of the wordmark. The gap to the top of the letters is one third of the wordmark's ink height (about 18.5 units).
- **Mark only:** framed by `markViewBox` in `champion/logo.json`, the crop the judges see as the large mark.

## Clear space

Nothing else (text, rules, edges, other logos) may come inside this margin, measured from the ink:

- **Horizontal and stacked:** X = one third of the wordmark's ink height, on all four sides. Measure from the ink, not the file edge: the files carry only 8 units of padding.
- **Mark only:** X = one quarter of the mark's width, on all four sides. Favicons and platform app icons are exempt: the platform sets their margin.

## Regenerating

After promoting a new champion, run `npm run logo:versions` to rebuild the stacked and mark-only files from the lockups. `npm test` fails if they are stale. The lockup must list the mark first and end with one wordmark `<g>`.
