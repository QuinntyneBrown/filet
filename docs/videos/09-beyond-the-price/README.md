# J09 · Beyond the price

Mississauga shoppers · 24.7 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Judge overall value

Sort by Il Taglio and open a score to see the contributions from price, quality, distance and recency.

## On screen

The dated Filet build and [frontend/src/app/domain/il-taglio.ts](../../../frontend/src/app/domain/il-taglio.ts#L97-L101) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.8 | Opening | What makes a good buy, besides price? |
| 3.8–9.3 | Find | Switch the board to highest Il Taglio. The biggest score moves to the top. |
| 9.3–16.8 | Inspect | Select that number. Look at the price component, then check how much the drive and the age of the information count. |
| 16.8–24.7 | Inside Filet | The score combines those measures with quality. You decide which part matters tonight. |

## Render after setup

```sh
node tools/video-build/capture.cjs 9
node tools/video-build/render.cjs --slides-only 9
node tools/video-build/render.cjs 9
python3 tools/video-build/finish.py 9
```

The local export is `09-beyond-the-price.mp4`. The slide review uses the generated stills in the film cache.
