# J14 · At the counter

Mississauga shoppers · 24.3 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Learn to buy salmon

Use the cut illustration and the sockeye entry to prepare a question for the fishmonger.

## On screen

The dated Filet build and [frontend/src/app/guide-page/guide.content.ts](../../../frontend/src/app/guide-page/guide.content.ts#L58-L61) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.3 | Opening | What would you ask about sockeye? |
| 3.3–9.7 | Find | Open the guide. Use the illustration to get your bearings, then find sockeye in the topics. |
| 9.7–16.5 | Inspect | Select it. You’ll see a short description and a question for the fishmonger. Was this previously frozen? |
| 16.5–24.3 | Inside Filet | Each entry pairs a fish with a practical question. Take yours to the counter. |

## Render after setup

```sh
node tools/video-build/capture.cjs 14
node tools/video-build/render.cjs --slides-only 14
node tools/video-build/render.cjs 14
python3 tools/video-build/finish.py 14
```

The local export is `14-at-the-counter.mp4`. The slide review uses the generated stills in the film cache.
