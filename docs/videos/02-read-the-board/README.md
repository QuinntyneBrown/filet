# J02 · Read the board

Mississauga shoppers · 25.5 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Compare local prices

Compare a case of portions and a steak on the same weight basis, then check the price you would pay at the counter.

## On screen

The dated Filet build and [frontend/src/app/domain/leaderboard.ts](../../../frontend/src/app/domain/leaderboard.ts#L47-L52) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–3.7 | Opening | A whole case, or just one steak? |
| 3.7–11.7 | Find | Scroll to the leaderboard. Read across the first row. That low price per kilogram means buying a five pound case. |
| 11.7–17.9 | Inspect | Open the steak just below it. Compare the advertised price with what one serving costs. |
| 17.9–25.5 | Inside Filet | The board ranks by weight so those very different packages can share a column. |

## Render after setup

```sh
node tools/video-build/capture.cjs 2
node tools/video-build/render.cjs --slides-only 2
node tools/video-build/render.cjs 2
python3 tools/video-build/finish.py 2
```

The local export is `02-read-the-board.mp4`. The slide review uses the generated stills in the film cache.
