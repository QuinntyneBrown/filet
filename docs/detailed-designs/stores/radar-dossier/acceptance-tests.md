# Acceptance test design — Store radar and store dossier

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Radar.marker(name)`, `Radar.rings()`, `StoreList.open(name)`, `Dossier.heading()`, `Dossier.field(label)`, `Dossier.offers(group)`, `Dossier.directions(provider)`, `Dossier.close()`, `Dossier.clickBackdrop()`, `Dossier.notFound()`.

## Test data

Fixture catalog. Montanha, Angelo's, a priced store, an unpriced store, `/store/unknown` and a hostile id.

## Scenarios

### L2-019 — Neighbourhood store radar

Test file: `frontend/e2e/specs/store-radar.spec.ts`, `frontend/src/app/domain/geo.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-019.1` | E2E | Load the radar. | 26 markers; Oakville and unpriced have distinct shape and name text. |
| `L2-019.2` | Unit | Project points north and east of the anchor. | North is above centre; east is to the right. |
| `L2-019.3` | E2E | Click, Enter and Space on a marker and a list item. | That store's dossier opens. |
| `L2-019.4` | E2E | 360px; open every store from the list; measure markers. | All 26 open; each marker is at least 24×24 px or has its list control. |
| `L2-019.5` | E2E | Record requests while using the radar. | All same-origin. |

### L2-020 — Store dossier drawer

Test file: `frontend/e2e/specs/dossier-dialog.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-020.1` | E2E | Open a store and Tab repeatedly, then wheel. | Modal named for the store; focus stays inside; page behind does not scroll. |
| `L2-020.2` | E2E | Close by Escape, button and backdrop in turn. | Closed; focus on the opener. |
| `L2-020.3` | E2E | Goto `/store/angelos-waterfront`. | Dossier open. |
| `L2-020.4` | E2E | Open then browser Back. | Dossier closed; previous view intact. |
| `L2-020.5` | E2E | Goto `/store/unknown`. | "Store not found" and a link to all stores. |

### L2-021 — Dossier content

Test file: `frontend/e2e/specs/dossier-content.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-021.1` | E2E | Open every store in a loop. | Address, phone, hours, holiday note, counter, tips, drive, transit and route, cycle, date and sources. |
| `L2-021.2` | E2E | Test-only variant giving one store a current, an upcoming, an expired and a stale offer. | Each in its group with price, validity, date and source. |
| `L2-021.3` | E2E | Open FreshCo. | Audit note and "No verified price"; no price. |
| `L2-021.4` | E2E | Open Montanha. | "Not published — call the store". |
| `L2-021.5` | E2E | Open Angelo's. | Catalog cycle text; no Thursday window. |
| `L2-021.6` | E2E | Inspect hours. | "Regular hours" with date; no "Open now". |

### L2-022 — Directions

Test file: `frontend/e2e/specs/directions.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-022.1` | E2E | Every dossier Google link. | Google URL with the origin and encoded address. |
| `L2-022.2` | E2E | Every dossier Apple link. | Apple URL with the same origin and destination. |
| `L2-022.3` | E2E | Activate a link and capture the popup. | New tab, `rel` set, name includes store and provider. |
| `L2-022.4` | E2E | Instrument `navigator.geolocation` and `permissions` before load. | Never called. |

### L2-023 — Distance and travel-time labelling

Test file: `frontend/e2e/specs/distance-labels.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-023.1` | E2E | Read drive and transit times in all views. | Catalog range followed by "(estimate)". |
| `L2-023.2` | E2E | Read distances in rows and filters. | Driving km to two decimals, not labelled straight-line. |
| `L2-023.3` | E2E | Read the radar legend. | Says straight-line. |

## Expected RED

With an empty route component for `/store/:id`, dialog and content assertions fail.

## Recovery paths

An unknown store offers a link to all stores. Closing returns focus, and reopening works.
