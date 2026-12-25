# Round 20 · Shot D · Solid price figures (candidate)

- **Date:** 2026-12-25
- **Frames:** [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH), [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4), [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn), [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) (the frames hold the champion again; the candidate was reverted)
- **Data:** pinned to 2026-12-24, from R01 `verified-prices.json`, verified 2026-12-24.
- **Champion before:** round 19.

## Critique of the champion

At 360 and 1280px, light and dark, shot D's large prices keep Bodoni's hairline "$", which nearly disappears beside the heavy digits. Judges in rounds 16, 17 and 19 named these hairlines.

**Highest-impact defect:** the thin strokes make the price figures, the point of these screens, look fragile.

## Change (candidate)

One change: price figures at Bodoni's optical size 7, with the "$" set small, raised and heavy in the interface face.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order, on the first screens of all four views. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 8.0 | 7.5 |
| Typographic craft and instant price clarity | 7.0 | 8.5 |
| Milanese editorial / fishmonger voice | 8.0 | 7.5 |
| 360px ergonomics and responsive density | 7.5 | 8.0 |
| Light/dark surface craft and contrast | 7.5 | 8.0 |
| States, micro-delight and trust signals | 7.0 | 7.0 |
| **Total (60)** | **45.0** | **46.5** |

The judge would ship the candidate only "narrowly". It saw the raised "$" sit visibly low on the calculator, "like it is floating", and found the sans "$" a weaker pairing that costs the hero price some punch.

## Checks on the candidate

No horizontal scroll, page errors or new clipped text in any calculator, compare, list or deal state from 320 to 1440px; the same axe rows as the champion. The canvas project type-checked and built.

## Verdict

**Revert.** A narrow 1.5-point gain, with two dimensions down and a new alignment flaw, is not the clear net improvement the gate asks for. The champion was restored: its source files are byte-identical to the round 19 copies, its checks match, and its sixteen first-screen captures match the committed renders (15 pixel-identical within tolerance, one differing in 19 anti-aliased pixels).

## State of shot D after rounds 16 to 20

Rounds 16 to 19 were kept and 20 was reverted. The champion is the round 19 design.

Open, in rough order, for later rounds:

1. Bodoni's hairline "$" is still fragile. A candidate should keep the "$" in Bodoni and thicken it, not swap the face.
2. At 360px the calculator's example result fills most of the first screen; only the price field is fully visible below it, and "Example" is in small type at the foot of the card.
3. The La Mia Lista phone page is long, and its serving-difference stub is at the foot.
4. "Il Taglio" is a bare number on the deal card, styled like an empty field.
5. The sticky tab bar covers a control at the first scroll position in several calculator, list and deal states.
6. Comparator columns are tight at 360px with long store names.
