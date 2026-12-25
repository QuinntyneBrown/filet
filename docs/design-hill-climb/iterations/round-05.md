# Round 05 · Shot A · Put "lowest fillet price" in the saving box

- **Date:** 2026-12-25
- **Frame:** [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (the frame holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24 ($19.58/kg, flyer ended 2026-12-24).
- **Champion before:** round 02.

## Critique of the champion

"15.3% less" than a median does not say this is the lowest fresh fillet price, and the word "fillet" is only in that box's small print. Rounds 03 and 04 failed by adding elements.

**Highest-impact defect:** the lead claim does not say why this is the best deal.

## Change (candidate)

The saving box leads with "Lowest fillet price". The species, percentage, median and count move to its small print. No new element.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order, same model as the designer (independent in context only).

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 7.0 |
| Typographic craft and instant price clarity | 7.0 | 7.5 |
| Milanese editorial / fishmonger voice | 6.0 | 6.5 |
| 360px ergonomics and responsive density | 7.0 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.0 | 6.5 |
| **Total (60)** | **40.5** | **41.0** |

## Checks on the candidate

axe reported no violations, with no horizontal overflow, clipped text or page errors. At 360×740 the expiry ended at 647px, above the bar at 683px.

## Verdict

**Revert.** Half a point is not a clear net gain. The box grew about 18px, density fell a point, and the comparison lost the word "fresh", leaving its set unclear.

The champion was restored; new renders are pixel-identical to it. The canvas project type-checked and built cleanly.

## State of shot A after rounds 01 to 05

Rounds 01 and 02 were kept; 03, 04 and 05 were reverted. The champion is the round 02 design. It was also checked in the christmas-day, boxing-day, no-current-deal, loading, $/lb and $/100g states.

Open, in rough order, for later rounds:

1. The hero does not say "lowest fresh fillet", while the leaderboard's first row is a cheaper steak.
2. "Catch of the Week" crowds the top of the price.
3. The drive time and matching stores are one bold run-on line.
4. No directions button or verification date on the first 360px screen.
5. The unit switch takes a whole row at 360px.
6. The fillet art is flat and small on phones.
7. In the christmas-day state the countdown reads "0 days 12 h left" (present since the baseline).
8. The art's colours are literals in the SVG; they need tokens before translation to `docs/design-system/`.
