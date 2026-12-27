# Acceptance test design — Device state, loading, empty and failure states

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Notices.all()`, `Notices.dismiss()`, `LoadError.message()`, `LoadError.retry()`, `Skeleton.region()`, `NoMatches.clear()`, `NoCurrent.showLapsed()`, `OfflineIndicator.text()`.

## Test data

Seeded storage values: valid, unparsable, wrong type, unknown enum, unknown version and over-limit lists. Catalog routes: held, 404, 500, aborted, invalid JSON and delayed past 10 s with `page.clock`.

## Scenarios

### L2-039 — What is stored on the device

Test file: `frontend/e2e/specs/device-storage.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-039.1` | E2E | Use every feature, then dump storage and cookies. | Only the four keys with ids, enums and timestamps; no cookie. |
| `L2-039.2` | E2E | Two pages in one context; change the list in one. | The other updates without reload. |

### L2-040 — Storage unavailable or full

Test file: `frontend/e2e/specs/storage-unavailable.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-040.1` | E2E | Make every storage call throw and use all features. | All work; one dismissible notice. |
| `L2-040.2` | E2E | Throw quota on write and save an offer. | Offer stays; notice; no unhandled error. |
| `L2-040.3` | E2E | Restore writes, change again and reload. | The change is saved. |

### L2-041 — Corrupted or outdated stored state

Test file: `frontend/e2e/specs/storage-repair.spec.ts`, `frontend/src/app/core/codecs.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-041.1` | E2E | Seed valid values and reload. | All restored. |
| `L2-041.2` | E2E | Seed each corrupt case in one key. | Only that key resets; rewritten; notice names it. |
| `L2-041.3` | Unit | Lists with invalid and duplicate entries over the limits. | Valid kept, unique, capped at 3 and 30. |
| `L2-041.4` | E2E | Reload after repair. | No notice. |

### L2-043 — Loading state

Test file: `frontend/e2e/specs/loading.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-043.1` | E2E | Hold the catalog response. | Hero and list skeletons; region busy; "Loading verified prices" announced. |
| `L2-043.2` | E2E | Release it with layout-shift and text observers. | CLS within 0.1; no placeholder price digits at any time. |
| `L2-043.3` | E2E | Reduced motion while held. | No animation running. |

### L2-044 — Empty and no-match states

Test file: `frontend/e2e/specs/empty-states.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-044.1` | E2E | Filters matching nothing. | "No matches" with active filters and "Clear filters". |
| `L2-044.2` | E2E | Activate "Clear filters". | Offers return; focus on results heading. |
| `L2-044.3` | E2E | Catalog with no current offers. | Distinct state with date and reveal control. |

### L2-046 — Load failure, offline and retry

Test file: `frontend/e2e/specs/load-failure.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-046.1` | E2E | 404, 500, abort, invalid JSON and over 10 s. | Error text, "Retry", no price. |
| `L2-046.2` | E2E | Then serve the catalog and Retry, with a window marker set. | Content appears; marker survives, so no reload. |
| `L2-046.3` | E2E | Fail the catalog while offline, then go online. | Says offline; exactly one automatic retry. |
| `L2-046.4` | E2E | Load, wait for the preloaded chunks, go offline, then open the comparator, list, guide, deal card and radar. | Each view works; offline indicator shown; an unopened proof image reads "Proof image unavailable offline". |
| `L2-046.6` | E2E | Fail the catalog, type a sticker price per lb, per 100 g and a bad one. | $/kg shown; bad entry named. |
| `L2-046.5` | E2E | Break an API one section uses, in the production build. | That section shows a recoverable message; others work. |

## Expected RED

Without guards, the throwing-storage test fails on a page error; without state views, message assertions fail.

## Recovery paths

Retry after failure, automatic retry on reconnect, saving once storage works again, and "Clear filters" from the no-match state.
