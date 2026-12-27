# J08 · Inside the tray

Mississauga shoppers · 24.4 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Check flyer math

Use the Metro tray example to compare the pack price, kilogram price and serving cost.

## On screen

The dated Filet build and [frontend/src/app/domain/calculator.ts](../../../frontend/src/app/domain/calculator.ts#L20-L24) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.8 | Opening | That little tray looks cheap. Is it? |
| 3.8–9.4 | Find | Find the truth calculator. Try the Metro tray to bring in its shelf price and weight. |
| 9.4–17.1 | Inspect | Read the cost per kilogram, then look at the cost of a hundred and seventy grams. That’s a larger portion than this tray. |
| 17.1–24.4 | Inside Filet | The calculator divides by the pack weight so you can compare like with like. |

## Render after setup

```sh
node tools/video-build/capture.cjs 8
node tools/video-build/render.cjs --slides-only 8
node tools/video-build/render.cjs 8
python3 tools/video-build/finish.py 8
```

The local export is `08-inside-the-tray.mp4`. The slide review uses the generated stills in the film cache.
