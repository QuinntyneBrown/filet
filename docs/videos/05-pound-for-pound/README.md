# J05 · Pound for pound

Mississauga shoppers · 23.0 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Switch price units

Switch from kilograms to pounds and then to a hundred grams while keeping the same offer in view.

## On screen

The dated Filet build and [frontend/src/app/domain/conversion.ts](../../../frontend/src/app/domain/conversion.ts#L58-L65) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.5 | Opening | Does the counter sell by the pound? |
| 3.5–8.6 | Find | Choose pounds at the top. Watch the big price change to match the flyer. |
| 8.6–14.6 | Inspect | Now choose a hundred grams. That’s handy for comparing a small portion with a full fillet. |
| 14.6–23.0 | Inside Filet | Each figure comes from the same unrounded price. Switching back won’t cost you a penny. |

## Render after setup

```sh
node tools/video-build/capture.cjs 5
node tools/video-build/render.cjs --slides-only 5
node tools/video-build/render.cjs 5
python3 tools/video-build/finish.py 5
```

The local export is `05-pound-for-pound.mp4`. The slide review uses the generated stills in the film cache.
