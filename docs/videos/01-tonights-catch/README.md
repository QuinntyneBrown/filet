# J01 · Tonight’s catch

Mississauga shoppers · 25.5 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Find best deal

Find the lowest verified fresh fillet price and see which store is closer when two offers tie.

## On screen

The dated Filet build and [frontend/src/app/domain/hero.ts](../../../frontend/src/app/domain/hero.ts#L21-L26) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.7 | Opening | Two stores. One price. Which way would you drive? |
| 4.7–13.0 | Find | Start with the catch of the week. On December twenty seventh, Fresh Palace and Adonis tied for the lowest fresh fillet price. |
| 13.0–19.1 | Inspect | Open the deal card for Fresh Palace. Check the serving cost and the date before you go. |
| 19.1–25.5 | Inside Filet | When prices tie, the shorter drive gets the spotlight. |

## Render after setup

```sh
node tools/video-build/capture.cjs 1
node tools/video-build/render.cjs --slides-only 1
node tools/video-build/render.cjs 1
python3 tools/video-build/finish.py 1
```

The local export is `01-tonights-catch.mp4`. The slide review uses the generated stills in the film cache.
