# Round 24 · Shot E · A compact expiry strip above the cut chart (candidate)

- **Date:** 2026-12-25
- **Frame:** [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) (holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24. All 55 offers.
- **Champion before:** round 21.

## Critique of the champion

As in round 23: expiry is one paragraph at the foot of a long page, at both widths and in both themes, while 25 of the 55 prices end at midnight on Dec 24.

**Highest-impact defect:** expiry is nearly invisible.

## Change (candidate)

One change, a small form of round 23's: a strip under the introduction with "25 of our 55 prices end tonight", one bar split into already ended, ending tonight, ending later and counter prices, its four counts, and a "How we verify" link to the foot.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 5.5 |
| Typographic craft and instant price clarity | 6.0 | 6.0 |
| Milanese editorial / fishmonger voice | 5.5 | 5.5 |
| 360px ergonomics and responsive density | 7.0 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.0 |
| States, micro-delight and trust signals | 5.5 | 7.5 |
| **Total (60)** | **37.0** | **37.5** |

The judge called the strip the best trust signal on either page. It also saw it push the first price under the tab bar at 360px, and judged the pale blue segment faint.

## Checks on the candidate

No overflow, clipping, console errors or axe violations (320 to 1440px, both themes). The canvas built.

## Verdict

**Revert.** Half a point with two dimensions down is not a clear gain. The champion was restored: the 1280px and 360px dark captures are identical to the champion's, and the 360px light captures differ only along anti-aliased glyph edges. The same checks are clean. Renders are unchanged.

## Open on the guide after rounds 21 to 24

1. Bodoni's hairlines make prices misreadable: the judge in this round read the tail's $48.48 as $18.48.
2. "$10.56/kg" under Whole dressed has no store or date and may be the expired Nations price.
3. Expiry visibility is still unsolved: both forms tried cost phone density. A candidate should fit it into the chart's own heading rather than add height.
