# Round 38 · Shot D · The comparator opens with the fishmonger's call

- **Date:** 2026-12-25
- **Frame:** [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) (`Compare` and `Verdict` in `shared/tools.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24: Loblaws Atlantic fillet $19.58/kg, Walmart coho side $19.78/kg, Marché Adonis fillet $22.02/kg. These are December 24 prices; flyers that ended that night are over.
- **Champion before:** round 37.

## Critique of the champion

At 360 and 1280px, light and dark: a page name, a button and a bare table. The answer is spread over three columns, nothing sounds like a counter, and the screen scored lowest of shot D on voice.

**Highest-impact defect:** the comparator never says which to buy.

## Change

One change: with two or more offers the page name shrinks to a kicker and a verdict leads between double rules: "Take the *Loblaws* fillet.", the serving price, the gap to the next offer and any difference in species or cut. It is worked from the same sums as the table, and only current, confirmed prices are called; otherwise it says "No call to make." "Clear comparison" moves below the table.

## Scores

Judge: a fresh subagent with no design context, screenshot sheets labelled X and Y in random order. It runs on the same model that made the change, so it is independent in context only. It checked the sentence's sums against the table and found them correct.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.0 | 5.5 |
| Typographic craft and instant price clarity | 7.0 | 8.0 |
| Milanese editorial / fishmonger voice | 4.0 | 7.0 |
| 360px ergonomics and responsive density | 7.0 | 6.5 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 6.0 | 6.5 |
| **Total (60)** | **35.5** | **41.0** |

## Fixed after judging, before promotion

Not re-scored: the judge could not tell which offer "Ends tonight" meant, so the line now reads "The Loblaws price: ends tonight, verified Dec 24."

## Checks on the promoted build

- No horizontal scroll or page errors in the seven comparator states, light and dark, at 320 to 1440px. The one overflow, 3px in the one-offer notice at 320px, is in the champion too.
- axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations.
- Renders of the comparator are retaken.

## Verdict

**Keep.** 41.0 against 35.5.

## Trade-off accepted

At 360px the verdict costs about two table rows on the first screen; the judge scored ergonomics half a point lower. The answer now comes before the rows, so the gain is clear.

## Left open

- The line under the call is small and dense, above all beside the 52px headline at 1280px.
- The hairlines of the display "$" nearly vanish on coral (also open from rounds 17 and 20).
