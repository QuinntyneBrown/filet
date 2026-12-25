# Round 03 · Shot A · A paper price tag that names the product

- **Date:** 2026-12-25
- **Frame:** [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (the frame now holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24 ($19.58/kg, flyer ended 2026-12-24).
- **Champion before:** round 02.

## Critique of the champion

The first thing on the slab is a large price with no product beside it. "Fillet" survives only inside the saving sentence, and nothing says this is the lowest fresh fillet price, while the leaderboard's first row is a cheaper steak.

**Highest-impact defect:** a three-second reader cannot tell what $19.58 per kg buys or why it leads.

## Change (candidate)

A cream paper price tag tucked into the ice: "Catch of the Week", "Atlantic salmon fillet", the price, "per kg" and "Lowest verified fresh fillet price in Mississauga".

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order, same model as the designer (independent in context only).

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 6.5 |
| Typographic craft and instant price clarity | 6.5 | 7.5 |
| Milanese editorial / fishmonger voice | 5.0 | 6.0 |
| 360px ergonomics and responsive density | 7.0 | 6.0 |
| Light/dark surface craft and contrast | 6.5 | 7.0 |
| States, micro-delight and trust signals | 6.5 | 7.0 |
| **Total (60)** | **38.5** | **40.0** |

## Checks on the candidate

axe reported no violations, with no horizontal overflow, clipped text or page errors. At 360×740 the expiry ended at 647px, above the bar at 683px.

## Verdict

**Revert.** The margin is narrow and comes with regressions: the tag covered the bottom of the fillet and most of the dill, mobile density fell a point, and the taller hero pushed the leaderboard controls below the fold at 1280px. The gate asks for a clear net gain with none.

The champion was restored by reversing the edits. New renders are pixel-identical to the round 02 champion, so the repository renders are unchanged.

## Carried forward

Naming the product and the "lowest" claim did help. Try them as words only, with no new container and no added height.
