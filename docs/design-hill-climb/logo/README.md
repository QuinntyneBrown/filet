# Logo hill climb — filet (`filet.to`)

An agentic hill climb for the logo: each round changes one thing, a blind judge compares it with the champion, and only a clear improvement is kept. The harness is [tools/logo-climb/render.mjs](../../../tools/logo-climb/render.mjs).

## Layout

| Path | Contents |
| --- | --- |
| `champion/` | The incumbent. The current champion comes from [round 08](rounds/08.md). It holds the drawn 16, 32 and 180 px icons, `favicon.svg` and `icon-maskable.svg`. It also holds the [stacked and mark-only versions](lockups.md). The round 00 placeholder is kept in `rounds/round-00/placeholder/`. `npm run logo:brand` publishes this champion to [docs/assets](../../assets/brand/README.md). |
| `rounds/NN.md`, `rounds/NN.png` | The round record (critique, hypothesis, challengers, blind scores, verdict, what next) and the winning or best sheet. |
| `rounds/round-NN/<name>/` | One logo folder per challenger, kept whether it wins or loses. |
| `rounds/round-00/placeholder/` | The round 00 placeholder, kept so the baseline can still be rendered. |
| `verdict.md`, `rounds/final/` | The closing audit and blind re-score of the 10-round climb, with its six sheets. |
| `lockups.md` | Horizontal, stacked and mark-only versions, smallest sizes and clear space. |
| `scoreboard.json` | Rubric, gates, the current champion and every scored round. Checked by `npm test`. |
| `.cache/logo-climb/` | Scratch sheets and keys. Never committed. |

## A logo folder

| File | Needed | Rules |
| --- | --- | --- |
| `logo-light.svg`, `logo-dark.svg` | yes | Full lockup. Same geometry; colours may differ. |
| `logo-mono.svg` | yes (except round 00) | Full lockup in one solid ink: every paint is `currentColor` or `none`, no transparency. |
| `logo.json` | yes | `{ "round": N, "markViewBox": "x y width height" }`. The box crops the mark out of the lockup, including any stroke. |
| `mark-light.svg`, `mark-dark.svg`, `mark-mono.svg` | optional | A separately drawn small-size mark, instead of the crop. All three together. In `champion/` they are derived by `npm run logo:versions`, not drawn separately. |
| `icon-16-*.svg`, `icon-32-*.svg`, `icon-180-*.svg` (`light`, `dark`, `mono`) | optional | Drawn for one pixel size, on a `0 0 size size` viewBox. Replaces the scaled mark at that size on the sheet. All three per size; `mono` follows the one-colour rule. |

Every SVG needs a `viewBox`, `<title>` and `<desc>`. Draw light and dark with the same elements in the same order; the geometry check compares them element by element.

## Rendering

```bash
npm ci && npx playwright install chromium   # once
npm run logo:render -- docs/design-hill-climb/logo/champion docs/design-hill-climb/logo/rounds/round-01 --baseline docs/design-hill-climb/logo/champion
```

It prints only the sheet path and the key path. The sheet shows both sides as **A** and **B** in random order: lockup, mark, 180, 32 and 16 px (with pixel zooms), on light (`#FAF7F2`) and dark (`#110F0D`) grounds from [R02](../../research/filet-v1/r02-superbowl-editorial-benchmarks/report.md), then the same in one colour. The key in `.cache/logo-climb/keys/` says which folder is which.

`--baseline` lets the **round 00** placeholder be rendered although it fails gates; its failures go into the key. It is refused for any other round, so drop it once a challenger has been promoted.

## Round protocol

1. **Pick one defect.** Take the criterion with the most points missing from the champion's scoreboard entry and name the concrete defect.
2. **Make one challenger** in `rounds/round-NN/`, changing the champion only as needed for that defect.
3. **Render.** A gate failure stops here: no sheet is written. Fix it or record the round as rejected.
4. **Judge blind.** Start a fresh judge. Give it `sheet.png` and the rubric below, nothing else. It must not see the key, the folders, the scoreboard or earlier notes. It scores A and B on every criterion with a reason for each number.
5. **Open the key,** then check the gates the harness cannot (original, device fonts, contrast, clipping).
6. **Decide** with the promotion rule.
7. **Record** the round in `rounds/NN.md` and `scoreboard.json`, run `npm test`, commit and push. On promotion also copy the files into `champion/` and run `npm run logo:versions`.

Blindness has a limit: a judge that has seen the champion before can recognise it. Use a new judge every round, and compare the two scores from the same sheet rather than against older numbers.

## Rubric (100)

| Id | Criterion | Max | Full marks | Half marks or less |
| --- | --- | ---: | --- | --- |
| `distinctiveness` | Distinctiveness and memorability | 20 | One idea that could be drawn from memory and belongs to no one else | Generic food-app tile or stock fish |
| `reads-salmon-filet` | Reads as salmon and as filet within one second | 15 | Both, with no wordmark | Needs the word, or reads as sushi or a generic fish |
| `small-size-silhouette` | Silhouette at 16 and 32 px | 15 | Identifiable by outline alone at 16 px | Detail turns to mush; only the container is recognisable |
| `geometry` | Geometry, optical balance and curve quality | 15 | Deliberate construction, smooth curves, optically centred | Lumpy curves, overshooting strokes, visible imbalance |
| `wordmark` | Wordmark craft and lockup spacing | 15 | Drawn and spaced letterforms, shared alignments | Off-the-shelf type, collisions, unrelated edges |
| `character` | Milanese fishmonger character without cliche | 10 | Feels like a Milan counter | No character, or tricolour, anchors, chef hats, cartoon fish |
| `versions` | Light, dark and one-colour versions | 10 | All three equally strong | One is missing or collapses |

## Hard gates

A challenger must pass all seven. "Harness" gates block rendering.

| Id | Gate | Checked by |
| --- | --- | --- |
| `original` | Original work | Judged: no traced, stock or borrowed artwork |
| `external-reference` | No external fonts, rasters or scripts in the SVG | Harness (links, `url()`, imports, images, scripts, handlers); judged for device fonts |
| `live-text` | Wordmark drawn as outlines so it renders the same everywhere | Harness: any text element fails |
| `title-desc` | Accessible title and desc | Harness |
| `contrast` | Text and essential shapes meet WCAG 2.2 AA on their background (4.5:1 text, 3:1 large text and shapes) | Measured on both grounds and between adjacent shapes |
| `clipped` | Nothing clipped | Judged on the sheet, including icon sizes |
| `geometry` | Light and dark share one geometry | Harness: shapes, paths, transforms, clips and stroke presence and width |

The harness also requires the one-colour files. The geometry check is strict: the same shape written with different commands (relative and absolute, say) is reported as a difference.

## Promotion rule

- The challenger passes every hard gate, **and**
- while the champion is the round 00 placeholder: its total is at least the champion's on the same sheet;
- afterwards: its total is at least **3 points** higher.
- In both cases no criterion drops by more than **1** point.

Ties keep the champion. Stop when the champion scores 85 or more, after 5 rejected rounds in a row, or at round 20.

## Round 00 baseline: 40 / 100

Reasons for each number are in [scoreboard.json](scoreboard.json). The placeholder **fails four hard gates**:

- `external-reference`: depends on Georgia and system fonts on the viewer's device (no file is fetched).
- `live-text`: wordmark and strapline are `<text>`.
- `contrast`: marbling falls to 2.26–2.70:1.
- `geometry`: only the dark tile is stroked.

It passes `original`, `title-desc` and `clipped` (clipping checked with Georgia only). It also has no one-colour version.
