# Il Taglio value index

## Overview

A low price alone does not describe a good purchase. **Il Taglio**, also called the Filet Value Index, is a whole-number score from 0 to 100 that combines price, cut and species, proximity and freshness of verification.

**format class** — group of comparable formats: fillet, steak, portion, frozen, smoked or whole

**cohort** — every rankable offer of one format class on the evaluation date

**rankable offer** — current offer that has a `$/kg` and no anomaly caveat

The score is deterministic: the same catalog and Toronto date give the same numbers on every device.

## Description

### Components

- **`formatClass(format)`** and **`qualityPoints(offer)`** — total lookup tables; an unknown value is a compile error and a validation failure.
- **`priceComponent(offer, cohort)`** — percentile `100 × (h + e ÷ 2) ÷ (n − 1)` on cent-rounded `$/kg`, or 50 when `n` is 1.
- **`scoreAll(listed)`** — takes every offer with its store and Toronto status, picks the rankable ones and returns a map from offer id to `Score`, computed with `Rational`.
- **`compareByValue`** — comparator implementing the tie-break chain of `L2-015`.
- **`OfferRow`** — shows the score chip, or a "Not rated" chip and the reason on the row.
- **`ScoreDialog`** (`score-dialog/`) — native modal dialog titled "How this is scored", showing four weights and the offer's four components, or why there is no score.
- **`Leaderboard`** — computes `scoreAll` once over every offer, offers the "Sort by" control (dock below 768px) and lists upcoming offers under "Starting soon".

### Interfaces

| Function | Result |
|---|---|
| `scoreAll(listed)` | `Map<OfferId, Score>` |
| `Score` | `{total: number; p: Rational; q: Rational; d: Rational; f: Rational; cohort: {n, higher, equal}}` |
| `notRatedReason(listed)` | `'expired' \| 'stale' \| 'upcoming' \| 'weight not published' \| 'price anomaly'` |

### Data

Weights are the constants 0.45, 0.25, 0.15 and 0.15 (assumption A-10). Scores are never stored. The cohort comes from the unfiltered `OfferIndex`, so filters do not move a score.

### Failure handling

A non-rankable offer has no entry in the map. A species or format outside the tables (including a Sockeye or unnamed Pacific fish not recorded as wild) fails validation at build and rejects the record in the browser.

### Security

Pure computation on validated catalog data; no input from the shopper affects a score.

### Dependencies

[Offer status](../../catalog/offer-status/README.md) for currency and today's date; [conversions](../units-calculator/README.md) for `$/kg`.

### Test strategy

Unit tests cover both point tables, percentile edges and tie-breaks, and shuffle record order. One browser spec reads scores and the explanation from the running build.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-012` | `L1-004` | Offers are compared within one format class: **fillet** (fresh fillets, sides, sashimi-grade), **steak** (steaks, tails), **portion**, **frozen** (frozen value packs, marinated or tataki), **smoked**, **whole**. The cohort is every rankable offer of that class on the evaluation date, in all cities. With `n` offers, `h` having a higher rounded `$/kg` and `e` others having the same: `P = 100 × (h + e ÷ 2) ÷ (n − 1)`; if `n = 1`, `P = 50`. |
| `L2-013` | `L1-004` | `Q = (species points + cut points) ÷ 2`. Cut points drop by 15 when the fish is labelled frozen or previously frozen in a fresh format. (The accompanying table is in `L2.md`.) |
| `L2-014` | `L1-004` | `score = round-half-up(0.45·P + 0.25·Q + 0.15·D + 0.15·F)`, an integer 0–100, with components unrounded (A-10). <br>• `D = max(0, 100 × (1 − driving km ÷ 20))` <br>• `F = max(0, 100 × (1 − age ÷ 7))`, where `age` is whole Toronto calendar days from the verification date to today, never below 0 Only rankable offers have a score. |
| `L2-015` | `L1-004` | Sorting by value orders by score descending, then lower unrounded `$/kg`, then shorter driving km, then later verification time, then offer id ascending by code point. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Scores are computed once per `OfferIndex` recalculation and read by the badge and the explainer.

![C4 component view: Il Taglio value index](diagrams/c4-component.png)

### Class structure

`Score` keeps the unrounded components so the explanation matches the total.

![Class diagram: Il Taglio value index](diagrams/class-structure.png)

### Behaviour — score offers and explain one

The index scores the unfiltered cohort, and the explainer reads the same object.

![Sequence diagram: score offers and explain one](diagrams/sequence-score.png)
