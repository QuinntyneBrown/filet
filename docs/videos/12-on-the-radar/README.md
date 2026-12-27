# J12 · On the radar

Mississauga shoppers · 22.5 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Explore store radar

Select a store pin, then compare the straight-line rings with the road distance in its dossier.

## On screen

The dated Filet build and [frontend/src/app/domain/geo.ts](../../../frontend/src/app/domain/geo.ts#L27-L30) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.4 | Opening | Where’s the fish counter from here? |
| 3.4–9.1 | Find | Scroll to store radar. North is up. The rings show distance in a straight line. |
| 9.1–15.4 | Inspect | Select a store on the map. Use the dossier to check the road distance before planning the trip. |
| 15.4–22.5 | Inside Filet | The map spreads out the centre so nearby counters are easier to pick. |

## Render after setup

```sh
node tools/video-build/capture.cjs 12
node tools/video-build/render.cjs --slides-only 12
node tools/video-build/render.cjs 12
python3 tools/video-build/finish.py 12
```

The local export is `12-on-the-radar.mp4`. The slide review uses the generated stills in the film cache.
