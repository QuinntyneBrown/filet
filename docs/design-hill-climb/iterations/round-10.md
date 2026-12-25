# Round 10 · Shot B · Set the price column in a heavy grotesque (candidate)

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (the frame holds the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24.
- **Champion before:** round 08.

## Critique of the champion

Judges in rounds 07 to 09 said Bodoni's hairline "$" and thin strokes look fragile or broken at 30px, most on dark and on the salmon row. The digits are tabular: measured in the champion, "$11.11", "$88.88" and "$00.00" are each 107.2px wide.

**Highest-impact defect:** the prices, the thing this screen is for, are set in strokes too thin for their size.

## Change (candidate)

Column prices in Archivo 800 at 88% width, tabular, with a smaller raised "$".

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.0 | 6.5 |
| Typographic craft and instant price clarity | 7.0 | 8.0 |
| Milanese editorial / fishmonger voice | 8.0 | 6.5 |
| 360px ergonomics and responsive density | 6.0 | 6.5 |
| Light/dark surface craft and contrast | 6.5 | 7.0 |
| States, micro-delight and trust signals | 6.0 | 6.0 |
| **Total (60)** | **40.5** | **40.5** |

The judge broke the tie for the champion, whose prices carry the brand.

## Checks on the candidate

No horizontal overflow, clipped text or page errors in the eight states and three units. axe reported only the usual `target-size` "partially obscured" rows at 360px. The thumb journey was not completed on the candidate: its script still expected round 09's sort select.

## Verdict

**Revert.** A tie is not a clear net gain. Clarity rose a point and the fishmonger voice fell a point and a half.

The champion was restored: its four first-screen renders are pixel-identical to round 08's, and the thumb journey passes on it. The canvas project type-checked and built cleanly.

## State of shot B after rounds 06 to 10

Rounds 06, 07 and 08 were kept; 09 and 10 were reverted. The champion is the round 08 design.

Open, in rough order, for later rounds:

1. Header, unit switch, dock and tab bar leave little of a 360×740 screen for the list.
2. The unit switch is out of thumb reach (round 09 did not solve it).
3. Bodoni's hairline "$" is fragile at 30px; try a lower optical size before changing the face.
4. The fourth quick filter fades at the right edge; Coho and Smoked need a swipe.
5. At 1280px there is a wide gap in each row, and the filters push the list down.
6. The slab art is small, shows a fillet beside a steak offer, and its ice reads as confetti.
7. "Il Taglio" is not explained on screen.
8. The separate Filter sheet screen keeps its own filter state.
