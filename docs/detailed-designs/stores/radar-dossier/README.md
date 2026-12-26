# Store radar and store dossier

## Overview

A price matters only if the store is reachable. The **radar** is a drawn map of audited stores around `L5A 4E6`, and the **dossier** is one store's detail panel.

**anchor** — reference point `43.571173, -79.602794` at `L5A 4E6`

**straight-line distance** — great-circle distance from the anchor, used only to place radar markers

**driving distance** — catalog road distance, used for lists, filtering and sorting

The radar uses no map service. A list with the same stores and actions is its accessible equivalent.

## Description

### Components

- **`project(anchor, point)`** — returns bearing and straight-line km (haversine).
- **`RadarComponent`** — inline SVG with labelled rings and one focusable marker per store. Shape and text label, not colour alone, distinguish Oakville and unpriced stores.
- **`StoreListComponent`** — the equivalent list, with the regional notes.
- **`DossierComponent`** — content of one store, bound to the `:id` route parameter.
- The drawer is `DossierComponent`'s own native `dialog`, styled by the design system: side drawer from 768px, bottom sheet below, focus trap and focus return. No separate drawer component exists yet.
- **`DossierOfferComponent`** — one offer in a dossier group.
- **`dossierFor(catalog, listed, id)`** — groups one store's offers and picks its notes; null for an unknown id.
- **`directionsUrl(provider, address)`** and **`DirectionsComponent`** — build the two map links.

### Interfaces

| Interface | Contract |
|---|---|
| Route `/store/:id` | Child of the home route, so the page stays behind the drawer |
| Google | `https://www.google.com/maps/dir/?api=1&origin=L5A+4E6,+Mississauga,+ON&destination=<encoded address>` |
| Apple | `https://maps.apple.com/?saddr=L5A+4E6,+Mississauga,+ON&daddr=<encoded address>` |

On open, focus goes to the dossier heading; [route focus handling](../../platform/app-shell-theming/README.md) does not override it, or the return to the opener. Closing calls `Location.back()` when the drawer was opened inside the app, and navigates to `/` when the URL was opened directly.

### Data

Fields come from `Store`. The dossier groups that store's offers into current, "Starting soon" and "Expired or stale". Scale: the outer ring covers the farthest audited store; a ring or marker sits at a radius proportional to the square root of its straight-line km, which gives the crowded middle room; markers closer than one marker width are pushed apart and keep a line back to their true position.

### Failure handling

| Condition | Behaviour |
|---|---|
| Unknown id | "Store not found" and a link to all stores. |
| No verified price | Audit note and "No verified price". |
| Null hours | "Not published — call the store". |
| No weekly flyer | The catalog cycle text; no Thursday window. |
| Overlapping markers | The list remains the guaranteed control for each store. |

### Security

The route parameter is only compared with known ids and is never rendered as markup. Links carry `rel="noopener noreferrer"` and only the fixed origin and public store address. No geolocation call exists.

### Dependencies

[Leaderboard](../../discovery/leaderboard-filters/README.md) row components, [offer status](../../catalog/offer-status/README.md), static route copies from [static build](../../delivery/static-build-hosting/README.md).

### Test strategy

Unit tests cover projection and URL building. Playwright covers dialog behaviour, deep links, Back, resize and a request guard for third-party traffic.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-019` | `L1-006` | The radar plots stores by bearing and straight-line distance from `43.571173, -79.602794`, with labelled distance rings. It is drawn from catalog data with no third-party map service. A list with the same stores and actions is its accessible equivalent. |
| `L2-020` | `L1-006` | A side drawer from 768px and a bottom sheet below it. Each dossier has its own URL, `/store/<store id>`. |
| `L2-021` | `L1-006` | Dossier content. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-022` | `L1-006` | Directions. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-023` | `L1-006` | Distance and travel-time labelling. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Both the radar and the list open a dossier by navigating to its route.

![C4 component view: Store radar and store dossier](diagrams/c4-component.png)

### Class structure

`DossierComponent.view` is `null` for an unknown id.

![Class diagram: Store radar and store dossier](diagrams/class-structure.png)

### Behaviour — open and close a dossier

The route drives the drawer, so deep links and Back behave the same as a click.

![Sequence diagram: open and close a dossier](diagrams/sequence-dossier.png)
