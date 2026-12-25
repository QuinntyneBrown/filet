# Acceptance test design — Flyer windows, staleness and Toronto time

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Hero.countdown()`, `Hero.store()`, `Leaderboard.rows()`, `Leaderboard.startingSoon()` and `Leaderboard.showLapsed()`.

## Test data

Fixture catalog. Instants are literals from the criteria. A variant moves one offer window to 2027-03-14 for the daylight saving case.

## Scenarios

### L2-032 — Flyer window status in Toronto time

Test file: `frontend/src/app/domain/offer-status.spec.ts`, `frontend/e2e/specs/flyer-time.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-032.1` | Unit | Status for `valid_to` 2026-12-24 at `04:59:59Z` and `05:00:00Z` on the 25th. | `endsToday`, then `expired`. |
| `L2-032.2` | Unit | Status for `valid_from` 2026-12-25 one second apart across `05:00:00Z`. | `upcoming`, then `active`. |
| `L2-032.3` | Unit | Expiry instant for `valid_to` 2027-03-14. | `2027-03-15T04:00:00Z`. |
| `L2-032.4` | E2E | Fix one instant and load in three `timezoneId` contexts. | Identical hero store, countdown, median text and row statuses. |
| `L2-032.5` | Unit | Device instant earlier than `verifiedAt`. | The verification instant is used. |
| `L2-032.6` | E2E | Load on 2026-12-24 and view an upcoming offer. | Listed only under "Starting soon" with its start date; no rank; absent from hero and median. |

### L2-033 — Staleness of prices without a flyer window

Test file: `frontend/src/app/domain/offer-status.spec.ts`, `frontend/e2e/specs/staleness.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-033.1` | Unit | Windowless offer verified 2026-12-24 at `2026-12-31T23:59:59-05:00`. | Current. |
| `L2-033.2` | E2E | Fix `2027-01-01T00:00:00-05:00` and reveal lapsed offers. | Badge "Stale — verified Dec 24, 2026"; no rank or score; not in hero or median. |
| `L2-033.3` | E2E | Clock 2027-01-01 noon; read the Farm Boy smoked offer, verified 2026-12-24 with a window to 2027-01-01. | Current, and its row and provenance read "Verified 8 days ago". |

## Expected RED

With `offerStatus` stubbed to return `active`, each boundary assertion fails on the wrong kind.

## Recovery paths

A catalog refresh with a later window returns a lapsed offer to the current list on the next load; no stored state blocks it.
