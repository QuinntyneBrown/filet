# J03 · Fresh figures

Catalog maintainers · 25.4 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Refresh verified prices

Match the Fresh Palace record to its flyer, validate the catalog, and build the dated data file before publishing.

## On screen

The dated Filet build and [tools/catalog/build.ts](../../../tools/catalog/build.ts#L10-L16) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.2 | Opening | How does a flyer become a price you can trust? |
| 4.2–10.8 | Find | Start with the store’s flyer. Check the cut, the price, and both dates against the catalog entry. |
| 10.8–17.3 | Inspect | Run the validator. Then build the catalog and check the number of stores and offers it reports. |
| 17.3–25.4 | Inside Filet | The build stops on a bad record. Rebuild and publish the site after the checks pass. |

## Render after setup

```sh
node tools/video-build/capture.cjs 3
node tools/video-build/render.cjs --slides-only 3
node tools/video-build/render.cjs 3
python3 tools/video-build/finish.py 3
```

The local export is `03-fresh-figures.mp4`. The slide review uses the generated stills in the film cache.
