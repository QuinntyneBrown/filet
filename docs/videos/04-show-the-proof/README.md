# J04 · Show the proof

Mississauga shoppers · 23.7 seconds · December 27, 2026

[Script](script.md) · [Slide review](slides.html) · [Build instructions](../README.md)

## Verify a price

Trace the featured price back to the advertised amount. Distinguish the verification date from the last day of the offer.

## On screen

The dated Filet build and [frontend/src/app/domain/offer-status.ts](../../../frontend/src/app/domain/offer-status.ts#L61-L65) illustrate this [journey](../../journeys.md). Keep the catalog date fixed for this edition. Current offers can change.

## Run sheet

| Seconds | Shot | Narration |
| --- | --- | --- |
| 0.0–4.8 | Opening | Would you drive across town on the strength of a price tag? |
| 4.8–10.4 | Find | Look just below the catch. Find the date someone checked the price, then choose Proof. |
| 10.4–16.9 | Inspect | Read the evidence alongside the offer. Match the product and price, then check when the flyer ends. |
| 16.9–23.7 | Inside Filet | The end date decides when a flyer leaves the current offers. |

## Render after setup

```sh
node tools/video-build/capture.cjs 4
node tools/video-build/render.cjs --slides-only 4
node tools/video-build/render.cjs 4
python3 tools/video-build/finish.py 4
```

The local export is `04-show-the-proof.mp4`. The slide review uses the generated stills in the film cache.
