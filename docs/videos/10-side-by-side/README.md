# J10 · Side by side

Mississauga shoppers · 24.4 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Compare deals side-by-side

Select a fillet and steak, compare the cost of equal portions, then check the drive to each store.

## On screen

The dated Filet build and [frontend/src/app/domain/compare.ts](../../../frontend/src/app/domain/compare.ts#L27-L32) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.3 | Opening | Steak or fillet? Put them on the same table. |
| 4.3–10.0 | Find | Choose Compare on the featured fillet. Open the steak on the board and add it too. |
| 10.0–16.8 | Inspect | Open Compare in the menu. Read across the serving costs, then check the distance to each counter. |
| 16.8–24.4 | Inside Filet | Both cuts get the same serving size. That makes the difference easier to see. |

## Render after setup

```sh
node tools/video-build/capture.cjs 10
node tools/video-build/render.cjs --slides-only 10
node tools/video-build/render.cjs 10
python3 tools/video-build/finish.py 10
```

The local export is `10-side-by-side.mp4`. The slide review uses the generated stills in the film cache.
