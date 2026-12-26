# Flyer windows, staleness and Toronto time

## Overview

Ontario grocery prices are valid for a short window. filet states for every offer whether its price applies now.

**flyer window** — inclusive range of Toronto calendar dates during which an advertised price applies

**windowless offer** — shelf, online or counter price published without a flyer window

**status** — one of upcoming, active, ends today, expired or stale, derived from the window, the verification date and the current instant

This feature is the single place that decides status. Lists, the hero, the median and the scores all read its answer, so no two views disagree.

## Description

### Components

- **`Clock`** — injection token with `now(): number`. Production reads `Date.now()`.
- **`torontoDate(instant)`** — calendar date of an instant in `America/Toronto`, from `Intl.DateTimeFormat`.
- **`torontoInstant(date, hour = 0)`** — UTC instant of that hour on that date, which applies the daylight saving offset in force.
- **Effective now** — `offerStatus` itself uses the later of the device instant and the offer's `verifiedAt`, so no caller can leave it out.
- **`offerStatus(offer, now)`** — pure function returning kind, expiry instant and age in days.
- **`TimeStore`** — service holding a `now` signal, updated every second and on `visibilitychange`, for countdowns only. A second signal, `asOf`, holds the instant statuses are judged at; it moves only when Toronto midnight is passed (or the clock is set back), which is the only time a status can change.
- **`OfferIndex`** — computed view that joins offers, stores, status, unit price and score. It recomputes on `asOf`, not on each tick.

### Interfaces

| Function | Result |
|---|---|
| `offerStatus(offer, now)` | `{kind: 'upcoming' \| 'active' \| 'endsToday' \| 'expired' \| 'stale'; expiresAt: number; ageDays: number}` |
| `isCurrent(status)` | true for `active` and `endsToday` |
| `TimeStore.now`, `TimeStore.asOf` | read-only signals |

For a windowless offer, `active` covers ages 0 to 7 and `expiresAt` is the start of the eighth Toronto day after verification (`L2-033`, assumption A-03).

### Data

No status is stored in the catalog or on the device. Dates are `YYYY-MM-DD` strings. `verifiedAt` is an ISO 8601 instant with offset.

### Failure handling

An offer with an unparsable date or `to` before `from` is rejected by [catalog validation](../catalog-validation/README.md) before this code runs. A device clock earlier than the catalog verification time is replaced by that time. A device clock that is later than the true time cannot be detected without a server; the page shows the verification date so a shopper can judge.

### Security

The functions take no user input and perform no request.

### Dependencies

[Catalog validation](../catalog-validation/README.md). Browser `Intl` time zone data.

### Test strategy

Unit tests run under `TZ=Asia/Tokyo`, `UTC` and `America/Vancouver` with literal instants. Browser tests fix time with `page.clock` and set `timezoneId` on the context.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-032` | `L1-010` | `valid_from` and `valid_to` are calendar dates, inclusive, in `America/Toronto` (A-04). An offer is **upcoming** before 00:00:00 on `valid_from`, **active** from then, **ends today** during `valid_to`, and **expired** from 00:00:00 on the following day. The device's time zone never affects the result, and daylight saving time is applied. The catalog's own window for each offer is used, not the parent flyer's. |
| `L2-033` | `L1-010` | `age` is the number of Toronto calendar days from the verification date. A windowless offer is current while `age ≤ 7` and stale when `age > 7` (A-03). |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Time enters through `Clock` only, which keeps every status decision testable.

![C4 component view: Flyer windows, staleness and Toronto time](diagrams/c4-component.png)

### Class structure

`OfferIndex` partitions offers into current, upcoming and lapsed lists.

![Class diagram: Flyer windows, staleness and Toronto time](diagrams/class-structure.png)

### Behaviour — an offer lapses while the page is open

The tick that passes Toronto midnight moves `asOf`, and the views recompute once.

![Sequence diagram: an offer lapses while the page is open](diagrams/sequence-boundary.png)
