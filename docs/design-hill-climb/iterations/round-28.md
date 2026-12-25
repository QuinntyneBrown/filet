# Round 28 · Shot F · The stale home shows the last price as lapsed, and where to ask

- **Date:** 2026-12-25
- **Frame:** [Home](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6), state `no-current-deal` (clock at 2027-01-01; `Hero` in `shared/deals.tsx`, styles: the `filet` design's `index.css`)
- **Data:** R01 `verified-prices.json`, verified 2026-12-24. Shown: Loblaws (Port Credit) $19.58/kg, the lowest fresh fillet on 2026-12-24, expired that day.
- **Champion before:** the baseline stale state.

## Critique of the champion

At 1280 and 360px, light and dark, the state was a dashed box repeating the banner above it, with no salmon, no price to sanity-check against and no next step outside the page.

**Highest-impact defect:** it says nothing is current but offers no yardstick and nowhere to go.

## Change

One change: the box is a lapsed counter card. It keeps the required heading and date, shows the last lowest price struck through under "Dec 24's lowest. Not today's price." with its store, expiry and source, and leads with directions to that counter. "Check a sticker price" and "Show expired and stale offers" follow.

## Scores

Judge: a new subagent with no design context, unlabelled X and Y in random order. Same model as the designer, so independent in context only. It saw static screenshots.

| Dimension (0–10) | Champion | Candidate |
| --- | ---: | ---: |
| Hero magnetism and salmon art direction | 4.0 | 7.0 |
| Typographic craft and instant price clarity | 6.5 | 7.0 |
| Milanese editorial / fishmonger voice | 5.5 | 7.0 |
| 360px ergonomics and responsive density | 6.5 | 7.0 |
| Light/dark surface craft and contrast | 7.0 | 7.0 |
| States, micro-delight and trust signals | 5.5 | 6.5 |
| **Total (60)** | **35.0** | **41.5** |

The judge noted that a large struck price carries some risk of being read at a glance as a deal, lower because of the tag and expiry line. The champion showed no price. L2-001.6 asks for no price shown as current, which the label, strike and date meet.

## Checks on the promoted build

`no-current-deal`, both themes, 320 to 1440px: no horizontal scroll, clipped or off-screen text, page errors or console errors; axe (WCAG 2.0 to 2.2 A and AA) at 360 and 1280px: no violations. The check flags the inline "Source" link as under 24px, on the champion too (an inline link in a sentence).

The judge questioned a Farm Boy row marked "Ends tonight" below the card. It is right: that offer runs to 2027-01-01, the clock in this state.

## Verdict

**Keep.** 41.5 against 35.0, no dimension down.

Still open: the strike crosses the digits, and the card floats narrow on desktop.
