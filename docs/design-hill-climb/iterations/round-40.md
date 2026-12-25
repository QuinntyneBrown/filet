# Round 40 · Shot D · The ticket opens with what it adds up to (candidate)

- **Date:** 2026-12-25
- **Frame:** [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) (the frame holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24: Loblaws $19.58/kg, Marché Adonis $22.02/kg, Angelo's $61.71/kg; a 170g serving costs $3.33 to $10.49.
- **Champion before:** round 38 (round 39 was reverted).

## Critique of the champion

At 360×740 and 1280×860, light and dark: the ticket's one conclusion, $7.16 a serving between its cheapest and dearest lines, is a stub at the foot, out of sight on the first screen (open item 3 after round 20).

**Highest-impact defect:** the shortlist does not say what it adds up to until the end.

## Change (candidate)

One change: the stub becomes a compact call under the ticket head, "$7.16 less for a 170g serving at Loblaws", with the subtraction written out; the head's "stays on this device" line moves to the foot.

## Scores

Judge: a fresh subagent with no design context, screenshot sheets of La Mia Lista labelled X and Y in random order. Same model as the designer, so independent in context only. It found the sums correct.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 6.5 | 7.5 |
| Typographic craft and instant price clarity | 8.0 | 7.5 |
| Milanese editorial / fishmonger voice | 7.0 | 6.5 |
| 360px ergonomics and responsive density | 8.0 | 6.5 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 7.5 | 7.0 |
| **Total (60)** | **44.5** | **42.5** |

## Checks on the candidate

No horizontal scroll or page errors in the six list states at 320 to 1440px, light and dark. No new overflow: the line numbers in the 30-offer state overflow their column as they do in the champion. axe reported only `target-size` "partially obscured" under the tab bar.

## Verdict

**Revert.** 42.5 against 44.5. The big "$7.16" competed with the per-kg prices, its sentence was squeezed into a narrow column and read awkwardly, and a phone lost the second offer from its first screen. The source files were restored byte for byte.

## State of shots C and D after rounds 36 to 40

Rounds 37 (calculator) and 38 (comparator) were kept; 36, 39 and 40 were reverted. After the last restore, all 24 committed C and D renders match the live design, apart from anti-aliasing noise, and the radar, dossier, calculator, comparator, list and deal states were checked at 320 to 1440px in both themes: no horizontal scroll or page errors; axe at 360 and 1280px reported only `target-size` "partially obscured" on the calculator.

Open, in rough order, for later rounds:

1. Fishmonger voice on the radar and dossier. A counter note must cost no extra line (rounds 36 and 39).
2. "Il Taglio" on the deal card is a bare number in an empty-looking field (open since round 20).
3. The display "$" hairlines nearly vanish on coral (rounds 17, 20 and 38).
4. The comparator's line under the call is small and dense.
5. With the calculator's example filled at 360px, the tab bar cuts the example chips.
6. Line numbers from 10 up overflow their column in the 30-offer list.
