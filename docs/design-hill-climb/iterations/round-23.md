# Round 23 · Shot E · A flyer expiry board on the guide (candidate)

- **Date:** 2026-12-25
- **Frame:** [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) (holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. All 55 offers.
- **Champion before:** round 21.

## Critique of the champion

At 1280 and 360px, light and dark, flyer expiry is one paragraph and a yellow box at the very bottom of the page. Nothing says that 25 of the 55 prices held end at midnight on Dec 24, the day they were checked.

**Highest-impact defect:** expiry, the thing most likely to make a price wrong, is nearly invisible.

## Change (candidate)

One change: "How we verify" became a board under the cut chart, computed from the offers: "25 of our 55 prices end tonight" on a salmon slab, then one row for each end date (already ended struck through, tonight marked, counter prices stale from Jan 1) with its count, a bar and the stores.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.0 | 6.0 |
| Typographic craft and instant price clarity | 6.0 | 6.0 |
| Milanese editorial / fishmonger voice | 5.5 | 6.0 |
| 360px ergonomics and responsive density | 6.5 | 5.5 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 5.5 | 7.0 |
| **Total (60)** | **37.0** | **38.0** |

The judge checked that the ledger totals 55. It found the board very long on a phone, a large empty area under the slab on desktop, and the promise that every price has a source link gone.

## Checks on the candidate

No overflow, clipping, console errors or axe violations (320 to 1440px, both themes). The canvas built.

## Verdict

**Revert.** One point, with phone density down a full point, is not a clear gain without regression. The champion was restored: the 1280px captures and the 360px dark captures are identical to those taken before the candidate; the 360px light captures differ only along anti-aliased glyph edges (239 pixels on the first screen, nothing visible side by side). The same checks are clean. Renders are unchanged. Round 24 tries a compact form of the idea.
