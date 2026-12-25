# Round 09 · Shot B · Move the unit switch into the thumb dock (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (the frame holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24.
- **Champion before:** round 08.

## Critique of the champion

At 360px the header and unit strip take about 130px and the dock and tab bar about 175px, so little of the list shows, and $/lb · $/kg · $/100g sits at the top, out of thumb reach.

**Highest-impact defect:** too much chrome, with the unit switch in the wrong place.

## Change (candidate)

On the phone leaderboard the header's unit strip is removed. The dock's second row becomes the unit switch, a native Sort select and an icon-only Filters button.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 5.5 | 6.0 |
| Typographic craft and instant price clarity | 7.5 | 7.5 |
| Milanese editorial / fishmonger voice | 6.0 | 6.0 |
| 360px ergonomics and responsive density | 6.5 | 6.0 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.5 | 6.0 |
| **Total (60)** | **39.5** | **39.0** |

## Checks on the candidate

Every dock control was 40 to 48px tall at 360px; unit, sort and filters all worked by tap. No horizontal overflow, clipped text or page errors. axe reported `label-content-name-mismatch` on the Filters button when a filter count showed, fixed after capture, and the usual `target-size` "partially obscured" reports.

## Verdict

**Revert.** The candidate showed more of the second row, but hid the sort choices inside a select and dropped the word "Filters". Half a point down is not a net gain.

The champion was restored: its four first-screen renders are pixel-identical to round 08's. The canvas project type-checked and built cleanly.

## Left open

- Moving the unit switch within thumb reach is still worth doing, but not at the cost of one-tap sort and a labelled Filters button.
