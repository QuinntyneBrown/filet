# Catch of the Week

## Overview

The first thing a shopper needs is the best fresh salmon deal nearby. **Catch of the Week** is the hero panel at the top of the home page that names that deal.

**fresh fillet set** — rankable offers from open Mississauga stores whose format is a fresh fillet, fresh side or sashimi-grade fillet

**saving** — percentage by which the hero's `$/kg` is below the median `$/kg` of the fresh fillet set

The hero shows the store, price, saving, cut and species, drive estimate, time left, provenance and directions. It meets success criterion SC1 together with the performance budgets.

## Description

### Components

- **`selectHero(views)`** — pure function returning the hero, the other offers at the same cent price, the median, the saving and the set size, or `null`.
- **`HeroComponent`** — reads the selection from `HeroStore` and renders either the deal or the no-deal panel.
- **`HeroStore`** — computed signals over `OfferIndex`; recalculates on `boundaryKey`.
- **`CountdownComponent`** — reads `TimeStore.now` and formats the time left. It is the only hero element that updates on each tick.
- **`ProvenanceComponent`**, **`DirectionsComponent`** — shared, described in [guide and provenance](../../trust/guide-verification/README.md) and [radar and dossier](../../stores/radar-dossier/README.md).

### Interfaces

| Interface | Contract |
|---|---|
| `selectHero(views: OfferView[])` | `{hero; alsoAt: OfferView[]; median: Rational \| null; savingPct: string \| null; count} \| null` |
| `formatCountdown(expiresAt, now, endDate)` | "Ends tonight · H h M min left", "D d H h left · ends <date>" or "M min left" |

Ordering is cent-rounded `$/kg`, driving km, store id, offer id. The median uses unrounded values. A median and saving are shown only when `count` is at least 3 and the rounded saving is above 0.0.

### Data

The panel reads `OfferView`, which joins an offer, its store, its status, its `$/kg` and its score. It stores nothing.

### Failure handling

| Condition | Behaviour |
|---|---|
| Empty fresh fillet set | "No verified current fresh fillet deal", the catalog verification date and a control that reveals expired and stale offers. No price is shown as current. |
| Missing origin | "Origin not stated". |
| Windowless hero | "Counter price · verified <date>", no countdown. |
| Exception while rendering | The section shows a recoverable message; see [resilience and states](../../platform/resilience-states/README.md). |

### Security

External links come from validated `https` catalog URLs and carry `rel="noopener noreferrer"`. No location permission is requested.

### Dependencies

[Offer status](../../catalog/offer-status/README.md), [units](../../pricing/units-calculator/README.md) and the catalog. The reveal control sets a flag in `LeaderboardStore`.

### Test strategy

Unit tests cover selection and median edges. Playwright covers each clock date in the criteria against the running build. The 3-second visibility target is measured by the performance suite in [static build](../../delivery/static-build-hosting/README.md).

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-001` | `L1-001` | The hero offer is the member of the fresh fillet set with the lowest `$/kg` rounded to cents. Ties break by shortest driving km, then store id, then offer id, both ascending by code point (A-01). |
| `L2-002` | `L1-001` | The hero shows: store name, product name, `$/kg`, the price in the selected unit, cost per 170g serving, cut and species badge, drive-time estimate, flyer countdown, `Verified on <date>` with source link, and Google Maps and Apple Maps directions. |
| `L2-003` | `L1-001` | The saving is `(median − hero) ÷ median × 100`, where the median is taken over the unrounded `$/kg` of the fresh fillet set (mean of the two middle values when the count is even). It is rounded half-up to one decimal only for display (A-02). |
| `L2-004` | `L1-001` | The countdown runs to the offer's expiry instant under L2-032 and refreshes at least every 60 seconds without reloading. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Selection is separate from rendering, and the countdown is separate from selection.

![C4 component view: Catch of the Week](diagrams/c4-component.png)

### Class structure

`HeroSelection` is `null` when no offer qualifies.

![Class diagram: Catch of the Week](diagrams/class-structure.png)

### Behaviour — show the hero and recover from no deal

The store selects from current offers; with none, the panel offers to reveal lapsed offers.

![Sequence diagram: show the hero and recover from no deal](diagrams/sequence-select.png)
