# J13 · Pass it along

Mississauga shoppers · 24.1 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Share a deal

Open the deal card and find the text to copy when the browser cannot share automatically.

## On screen

The dated Filet build and [frontend/src/app/share/share-service.ts](../../../frontend/src/app/share/share-service.ts#L24-L29) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.3 | Opening | Someone else picking up dinner? |
| 3.3–9.6 | Find | Open the deal card beside the catch. The price, the store and the evidence travel together. |
| 9.6–17.0 | Inspect | Choose Share. If your browser offers a copy instead, paste the card into a message and check it before sending. |
| 17.0–24.1 | Inside Filet | The browser tries its share menu first, then offers a way to copy. |

## Render after setup

```sh
node tools/video-build/capture.cjs 13
node tools/video-build/render.cjs --slides-only 13
node tools/video-build/render.cjs 13
python3 tools/video-build/finish.py 13
```

The local export is `13-pass-it-along.mp4`. The slide review uses the generated stills in the film cache.
