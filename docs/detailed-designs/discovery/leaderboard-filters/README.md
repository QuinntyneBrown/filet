# Salmon price leaderboard, filters and sorting

## Overview

The **leaderboard** lists every current salmon offer in the catalog, ranked, so a shopper can look past the hero.

**unpriced store** — audited open store with no current verified price

**unranked offer** — current offer without a comparable price, either unweighed or anomaly-flagged

**filter ribbon** — controls that narrow the list by species, cut, harvest, state, distance and store, and reorder it

The list shows honest gaps: unpriced stores appear with their audit note, and closed stores are never offered as places to buy.

## Description

### Components

- **`LeaderboardStore`** — holds `filters`, `sort` and `showLapsed` signals, and derives ranked, unranked, upcoming, lapsed and unpriced lists.
- **`applyFilters`**, **`sortOffers`**, **`assignRanks`** — pure functions.
- **`LeaderboardComponent`** — renders one semantic table from 768px and one card list below it, from the same row view model.
- **`OfferRowComponent`** — one offer with every field of `L2-006`, plus "Compare" and "Add to La Mia Lista" actions.
- **`FilterRibbonComponent`** — checkboxes, radio groups and selects, with counts and removable chips.
- **`FilterSheetComponent`** — below 768px, hosts the same ribbon inside the shared `DrawerComponent`.
- **`UnpricedStoresComponent`** — lists stores without a current price and the reason.

### Interfaces

| Interface | Contract |
|---|---|
| `Filters` | `{species: Set; cut: Set; harvest; state; maxKm: 2\|5\|8\|10\|15\|null; stores: Set}` |
| `applyFilters(views, filters)` | OR within a filter, AND across filters |
| `sortOffers(views, sort)` | `'price'` (default), `'value'`, `'drive'`; unranked after ranked |
| `assignRanks(sorted)` | competition ranking: equal cent `$/kg` share a rank under price sort |
| `optionCounts(views)` | count per choice; zero means disabled |

Under value and drive sort, the rank column shows the position in the active order; equal positions are shared only when every sort key before offer id is equal.

### Data

Filter and sort state lives in memory only (`L2-039`). Counts are computed from the current offers, never written into templates.

### Failure handling

Filters that match nothing show the "No matches" state from [resilience and states](../../platform/resilience-states/README.md). A catalog with no current offers shows the distinct state of `L2-044`.

### Security

No free-text input. Catalog strings are interpolated only.

### Dependencies

[Offer status](../../catalog/offer-status/README.md), [Il Taglio](../../pricing/il-taglio/README.md), [units](../../pricing/units-calculator/README.md).

### Test strategy

Unit tests cover filtering, sorting and ranking. Playwright covers coverage, row content, filtering with recovery, the mobile sheet and keyboard operation. Timing uses a 200-offer variant under 4× CPU throttling.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-005` | `L1-002` | The leaderboard covers every current offer in the catalog, from all stores. Audited open stores without a current price are listed separately with the reason. Closed stores are never listed as places to buy. |
| `L2-006` | `L1-002` | Each row shows rank, store, product, species, cut, wild/farmed/unspecified, fresh state, origin, price in the selected unit, advertised price and unit, cost per 170g, Il Taglio score, driving km, validity, `Verified on <date>` and source link. Unranked offers (unweighed or anomaly-flagged) follow all ranked ones under a labelled heading. |
| `L2-007` | `L1-002` | The store set is the catalog's audited retailers, not the brief's example list. Regional and closure notes are published (A-07). |
| `L2-016` | `L1-005` | Choices within one filter combine with OR; different filters combine with AND. (The accompanying table is in `L2.md`.) |
| `L2-017` | `L1-005` | Sort choices: **Lowest $/kg** (default; then driving km, score descending, offer id), **Highest Il Taglio** (L2-015), **Closest drive** (driving km, then `$/kg`, offer id). Unranked offers stay after ranked ones in every sort. |
| `L2-018` | `L1-005` | Filter ribbon usability. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

One store feeds the ribbon, the list and the unpriced section.

![C4 component view: Salmon price leaderboard, filters and sorting](diagrams/c4-component.png)

### Class structure

Unranked rows carry a `null` rank.

![Class diagram: Salmon price leaderboard, filters and sorting](diagrams/class-structure.png)

### Behaviour — filter to no matches and recover

A change recalculates the derived lists; clearing restores every current offer and moves focus to the results heading.

![Sequence diagram: filter to no matches and recover](diagrams/sequence-filter.png)
