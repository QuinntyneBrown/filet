# Salmon price leaderboard, filters and sorting

## Overview

The **leaderboard** lists every current salmon offer in the catalog, ranked, so a shopper can look past the hero.

**unpriced store** — audited open store with no current verified price

**unranked offer** — current offer without a comparable price, either unweighed or anomaly-flagged

**filter ribbon** — controls that narrow the list by species, cut, harvest, state, distance and store, and reorder it

The list shows honest gaps: unpriced stores appear with their audit note, and closed stores are never offered as places to buy.

## Description

### Components

- **`LeaderboardComponent`** holds the `filters`, `sort` and `showLapsed` signals and derives the lists; there is no separate store.
- **`applyFilters`**, **`matches`**, **`activeFilters`**, **`optionCounts`** (`domain/filters.ts`) and **`board`**, **`place`** (`domain/leaderboard.ts`) — pure functions. The board is sorted once; `place` hides the offers a filter leaves out and closes up the ranks. Hidden rows stay in the DOM and the rank is handed into each row, so a filter change redraws no row (`L2-016.6`). In a list over 100 ranked offers, rows past the sixth use `content-visibility: auto`.
- **`LeaderboardComponent`** — renders the design system's price ledger: one ordered list of ranked offers, then the unranked list. Below 768px each entry is a single-column card; from 768px the advertised price and serving cost move into their own column (`L2-006.6`). No table is used, so there is one DOM for every width.
- **`board`**, **`listOffers`** (`domain/leaderboard.ts`) — pure functions that split current offers into ranked and unranked and assign competition ranks.
- **`OfferRowComponent`** — one offer; `offerView` builds its text from the catalog. A "More" button discloses product, origin, caveat and dated provenance. The row shows the Il Taglio score or "Not rated" with its reason; flyers that have not started are listed only under "Starting soon", and "Sort by" offers price or score. The store dossier control (#037) and the "Compare" (#040) and "Add to La Mia Lista" (#042) actions are added by their issues.
- **`FilterRibbonComponent`** — toggle chips for species and cut, selects for harvest, state, distance and store, with counts. **`ActiveFiltersComponent`** shows the removable chips and "Clear filters"; **`NoMatchesComponent`** names the filters and offers each one whose removal alone returns offers (`L2-044.4`).
- **`FilterDockComponent`** — below 768px: "Filters (n)" at the start of the row of quick filters, with the four sorts in a full-width row below (`L2-018.5`).
- **`FilterSheetComponent`** — a native dialog opened from the dock, hosting the same ribbon. A sheet that is already open stays mounted when the width crosses 768px, with its content and focus, until it is closed (`L2-051`).
- **`UnpricedStoresComponent`** — lists stores without a current price and the reason.

### Interfaces

| Interface | Contract |
|---|---|
| `Filters` | `{species: Set; cut: Set; harvest; state; maxKm: 2\|5\|8\|10\|15\|null; store: string\|null}` — one store at a time, as the mock's select draws it |
| `applyFilters(views, filters)` | OR within a filter, AND across filters |
| `sortRanked(ranked, sort, scores)` | `'price'` (default), `'price-high'`, `'value'`, `'drive'`; orders the ranked list, which the unranked list follows (`domain/sort.ts`) |
| `place(ordered, keep, tiedUnder(sort, scores))` | competition ranking: equal cent `$/kg` share a rank under both price sorts |
| `highestFirst(cheapestFirst)` | the same offers from the highest `$/kg` down; a stable sort, so equal prices keep the closer store first |
| `optionCounts(views)` | count per choice; zero means disabled |

Under value and drive sort, the rank column shows the position in the active order; equal positions are shared only when every sort key before offer id is equal.

### Data

| Filter choice | Catalog values |
|---|---|
| Species: Atlantic, Coho, Chinook/King, Sockeye, Steelhead | `atlantic`, `coho`, `chinook`, `sockeye`, `steelhead` |
| Species: Pink and Pacific | `pink`, `pinkPacific`, `pacificUnnamed` |
| Cut: Fillet or side | `fresh_fillet_skin_on`, `fresh_fillet_skinless`, `fresh_fillet_unspecified`, `fresh_side`, `sashimi_grade_fillet` |
| Cut: Steak or tail | `fresh_steak`, `fresh_tail` |
| Cut: Portion; Whole | `fresh_portion`; `whole_dressed` |
| Cut: Smoked | `smoked_cold`, `smoked_chunks` |
| Cut: Frozen pack or prepared | `frozen_value_pack`, `frozen_marinated_or_tataki` |
| State: Fresh | freshness `fresh` |
| State: Sashimi-grade | format `sashimi_grade_fillet` |
| State: Frozen | freshness `frozen`, `frozen_or_previously_frozen` |
| State: Smoked | freshness `smoked_frozen`, `smoked_chilled` |

A sashimi-grade fillet with freshness `fresh` matches both Fresh and Sashimi-grade. `smoked_frozen` counts as Smoked only; the specification does not settle this, so it is a design decision. A unit test maps every catalog enum value to its groups.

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
| `L2-017` | `L1-005` | Sort choices: **Lowest $/kg** (default; then driving km, score descending, offer id), **Highest $/kg** (highest first, with the same tie order), **Highest Il Taglio** (L2-015), **Closest drive** (driving km, then `$/kg`, offer id). Unranked offers stay after ranked ones in every sort. |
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
