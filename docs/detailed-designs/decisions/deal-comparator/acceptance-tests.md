# Acceptance test design — Side-by-side deal comparator

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Leaderboard.compare(store, product)`, `ComparePage.columns()`, `ComparePage.value(attribute, store)`, `ComparePage.cheapest()`, `ComparePage.remove(store)`, `ComparePage.clear()`, `ComparePage.message()`.

## Test data

Fixture catalog; the whole dressed offer with its sourced 62% yield; a stored selection containing an unknown id.

## Scenarios

### L2-024 — Comparator selection

Test file: `frontend/e2e/specs/compare-selection.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-024.1` | E2E | Add two, then three offers from different lists. | Side-by-side columns. |
| `L2-024.2` | E2E | Add a fourth. | Refusal message; three columns unchanged. |
| `L2-024.3` | E2E | Select one. | Prompt for at least one more. |
| `L2-024.4` | E2E | Remove one, then Clear. | View updates; focus on the next remove control, then the leaderboard link. |
| `L2-024.5` | E2E | Reload, including a stored unknown id. | Selection restored; unknown id dropped with a notice. |

### L2-025 — Comparator content

Test file: `frontend/e2e/specs/compare-content.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-025.1` | E2E | Compare three offers. | Every listed attribute has a value or a stated unknown. |
| `L2-025.2` | E2E | Different and equal serving costs. | Lowest marked by text and icon; equal lowest all marked. |
| `L2-025.3` | E2E | Reveal lapsed offers (the whole salmon expired 2026-12-20) and include it. | "about 62% (estimate)" and edible cost per 170 g. |
| `L2-025.4` | E2E | Offer without yield. | "Not published"; no edible cost. |
| `L2-025.5` | E2E | Test-only variant with one expired, one stale and one upcoming offer; select the three. | Each column labelled. |
| `L2-025.6` | E2E | 360px with three offers. | Values align by attribute; `scrollWidth` not above `clientWidth`. |

## Expected RED

With `/compare` rendering a heading only, column assertions fail.

## Recovery paths

After the refusal, removing one offer lets the fourth be added. A dropped id is announced once.
