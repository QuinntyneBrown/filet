# Round 33 · Shots A and B · One header row on phones

- **Date:** 2026-12-25
- **Frame:** [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) and [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (header: `Shell` in `shared/app.tsx`, styles: the `filet` design's `index.css`)
- **Data:** pinned to 2026-12-24 at noon, from R01 verified 2026-12-24.
- **Champion before:** round 31.

## Critique of the champion

At 360×740 the logo row and a second row holding only the unit switch took 129px before any content. With the dock and tab bar, shot B showed one offer and a fragment; the judges of rounds 31 and 32 both named this as the weakest point.

**Highest-impact defect:** too little of a phone screen shows prices.

## Change

One change: below 768px the unit switch sits in the header between a smaller wordmark and the theme button, and the second row is gone. Sticky offsets follow the shorter header.

## Scores

Judge: a new subagent with no design context, screenshot sheets labelled X and Y in random order. Same model as the designer, so independent in context only.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 7.5 | 8.0 |
| Typographic craft and instant price clarity | 7.5 | 7.5 |
| Milanese editorial / fishmonger voice | 7.0 | 7.0 |
| 360px ergonomics and responsive density | 6.0 | 7.5 |
| Light/dark surface craft and contrast | 7.5 | 7.5 |
| States, micro-delight and trust signals | 7.0 | 7.0 |
| **Total (60)** | **42.5** | **44.5** |

## Checks on the promoted build

- At 360×740 the hero's expiry ends at 604px (665px before), and the second leaderboard offer is complete above the dock.
- No horizontal overflow or clipped text at 320 to 1440px in the states and units listed in round 31. At 320px the wordmark, switch and theme button neither touch nor overflow on any phone render screen. Text enlargement was not tested.
- axe on every 360px render screen in both themes: only `target-size` "partially obscured" on a leaderboard row control under the dock at the first scroll position (leaderboard and focus screens), the class of report carried since round 07.
- Every 360px render is retaken, since the header is on every screen. Desktop is unchanged.

## Verdict

**Keep.** 44.5 against 42.5.

## Left open

- The wordmark is smaller on phones and the header is tight.
- The judge's weakest point: the first 360px hero screen offers no way to act on the deal or check it.
