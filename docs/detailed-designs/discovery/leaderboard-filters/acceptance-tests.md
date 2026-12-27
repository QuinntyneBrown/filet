# Acceptance test design — Salmon price leaderboard, filters and sorting

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Leaderboard.rows()`, `Leaderboard.row(store, product)`, `Leaderboard.unranked()`, `Leaderboard.unpriced()`, `Leaderboard.resultCount()`, `FilterRibbon.choose(group, option)`, `FilterRibbon.sortBy(key)`, `FilterRibbon.removeChip(label)`, `FilterRibbon.clear()`, `FilterSheet.open()`, `FilterSheet.close()`.

## Test data

Fixture catalog on 2026-12-24 and a 200-offer timing variant.

## Scenarios

### L2-005 — Leaderboard coverage and unpriced stores

Test file: `frontend/e2e/specs/leaderboard-coverage.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-005.1` | E2E | Load on 2026-12-24 with no filters. | 50 current offers: 47 ranked and 3 unranked. |
| `L2-005.2` | E2E | View the unpriced section. | The seven named stores, each "No verified price" with note and date and no price. |
| `L2-005.3` | E2E | Same view. | T&T and Nations show "Last verified flyer expired <date>". |
| `L2-005.4` | E2E | Inspect every Oakville row, list item and dossier. | Each labelled "Outside Mississauga". |
| `L2-005.5` | E2E | Search all lists of places to buy. | Highland Farms Mississauga is absent. |

### L2-006 — Leaderboard rows and ranking

Test file: `frontend/e2e/specs/leaderboard-rows.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-006.1` | E2E | Read a ranked row with unknown origin and harvest. | All listed fields; "Not stated" and "Unspecified". |
| `L2-006.2` | E2E | Default sort. | Rank 1 Fresh Palace steak `$17.59/kg`; ties share a rank and the next rank skips. |
| `L2-006.3` | E2E | Find the Food Basics `$5.99/lb` offer. | Under the unranked heading with "Online anomaly — confirm in store"; no score. |
| `L2-006.4` | E2E | Find sheet and unweighed offers. | Advertised price and "Weight varies — check counter label"; no unit price or rank. |
| `L2-006.5` | E2E | Find Steelhead offers. | "Steelhead (trout family)", plus "Species not confirmed" where flagged. |
| `L2-006.6` | E2E | 360px and 768px. | Cards below 768px, table from 768px, same field set. |

### L2-007 — Retailer list integrity

Test file: `frontend/e2e/specs/retailer-integrity.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-007.1` | E2E | Read the store counts. | 26 audited, 24 Mississauga, 2 Oakville. |
| `L2-007.2` | E2E | Open the radar notes and relevant dossiers. | Highland Farms, Sobeys, Fortinos and Fu Yao notes show catalog text. |

### L2-016 — Filters

Test file: `frontend/e2e/specs/filters.spec.ts`, `frontend/src/app/domain/filters.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-016.1` | E2E | Harvest Wild. | Only recorded wild offers. |
| `L2-016.2` | E2E | Maximum distance 2 km. | Only stores at 2.00 km or less. |
| `L2-016.3` | E2E | Two species and one cut. | Every row matches either species and the cut. |
| `L2-016.4` | E2E | Variant with no Sockeye. | Sockeye disabled with count 0. |
| `L2-016.5` | E2E | Apply filters then "Clear filters". | All filters reset and all current offers return. |
| `L2-016.6` | E2E | 200 offers, 4× CPU, change a filter. | Announced count equals rows; update within 100 ms. |

### L2-017 — Sorting

Test file: `frontend/e2e/specs/sorting.spec.ts`, `frontend/src/app/domain/sort.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-017.1` | Unit | Price sort on the fixture. | Unrounded `$/kg` never decreases; ties by km, score, id. |
| `L2-017.2` | E2E | Closest drive. | km never decreases; equal km ordered by `$/kg`. |
| `L2-017.3` | E2E | Filter, then change sort. | Same set of rows. |
| `L2-017.4` | E2E | Price sort in `$/lb` and `$/100g`. | Same order as `$/kg`. |
| `L2-017.5` | Unit, E2E | Highest `$/kg`, from the ribbon and from the dock at 360px. | `$/kg` never increases; ties share a rank, closer store first; the first row says “Highest per kg”; all four sorts show in full and a three-digit price stays clear of the store name. |

### L2-018 — Filter ribbon usability

Test file: `frontend/e2e/specs/filter-ribbon.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-018.1` | E2E | 360px, activate "Filters", change a choice. | Bottom sheet with live count, immediate apply and a close control. |
| `L2-018.2` | E2E | 768px and 1280px. | Filters and sort visible without a sheet. |
| `L2-018.3` | E2E | Apply Coho. | Chip named "Remove filter: Coho"; activating it removes the filter. |
| `L2-018.4` | E2E | Keyboard only through choose, change and remove. | Focus moves to a remaining control and is never on `body`. |

## Expected RED

With the leaderboard rendering an empty list, count and row assertions fail.

## Recovery paths

No matches, then "Clear filters"; a removed chip restores its offers; a closed sheet returns focus to "Filters".
