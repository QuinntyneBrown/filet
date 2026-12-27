# J11 · La Mia Lista

Mississauga shoppers · 22.8 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Keep a shopping list

Save the catch and find its verification date on the shopping ticket.

## On screen

The dated Filet build and [frontend/src/app/shortlist/shortlist-store.ts](../../../frontend/src/app/shortlist/shortlist-store.ts#L71-L76) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.0 | Opening | Found the one you want? Keep it for the trip. |
| 4.0–8.7 | Find | Save the featured fillet. Watch the list count change at the top. |
| 8.7–16.0 | Inspect | Open La Mia Lista. There’s your pick, with the store and the price together. Check the date again at the counter. |
| 16.0–22.8 | Inside Filet | The list stays on this device when local storage is available. |

## Render after setup

```sh
node tools/video-build/capture.cjs 11
node tools/video-build/render.cjs --slides-only 11
node tools/video-build/render.cjs 11
python3 tools/video-build/finish.py 11
```

The local export is `11-la-mia-lista.mp4`. The slide review uses the generated stills in the film cache.
