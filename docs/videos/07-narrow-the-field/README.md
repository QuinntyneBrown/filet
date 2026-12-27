# J07 · Narrow the field

Mississauga shoppers · 23.3 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Filter and sort offers

Limit the board to fillets or sides and put the closest matching store first.

## On screen

The dated Filet build and [frontend/src/app/domain/filters.ts](../../../frontend/src/app/domain/filters.ts#L55-L63) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.5 | Opening | What if dinner has to be a fillet? |
| 3.5–8.6 | Find | In the leaderboard, choose fillet or side. See how many offers are left. |
| 8.6–16.1 | Inspect | Change the sort to closest drive. Now the first row answers a different question. Which stop is nearest? |
| 16.1–23.3 | Inside Filet | The filter checks the cut before the board puts those matches in order. |

## Render after setup

```sh
node tools/video-build/capture.cjs 7
node tools/video-build/render.cjs --slides-only 7
node tools/video-build/render.cjs 7
python3 tools/video-build/finish.py 7
```

The local export is `07-narrow-the-field.mp4`. The slide review uses the generated stills in the film cache.
