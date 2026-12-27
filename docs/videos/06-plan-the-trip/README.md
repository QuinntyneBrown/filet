# J06 · Plan the trip

Mississauga shoppers · 21.2 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Get to the store

Check the address, travel estimates and hours before choosing Google Maps or Apple Maps.

## On screen

The dated Filet build and [frontend/src/app/domain/directions.ts](../../../frontend/src/app/domain/directions.ts#L5-L10) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.1 | Opening | Before you grab your keys, check the counter. |
| 4.1–7.8 | Find | Open the store dossier beside the catch of the week. |
| 7.8–13.5 | Inspect | Check the street address and the store notes. Pick the directions link for the map you use. |
| 13.5–21.2 | Inside Filet | Both links start in the same Mississauga neighbourhood and point to the store’s address. |

## Render after setup

```sh
node tools/video-build/capture.cjs 6
node tools/video-build/render.cjs --slides-only 6
node tools/video-build/render.cjs 6
python3 tools/video-build/finish.py 6
```

The local export is `06-plan-the-trip.mp4`. The slide review uses the generated stills in the film cache.
