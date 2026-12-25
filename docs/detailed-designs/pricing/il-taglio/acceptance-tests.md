# Acceptance test design — Il Taglio value index

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Leaderboard.scoreOf(store)`, `Leaderboard.explainScore(store)`, `ScoreDialog.weights()`, `ScoreDialog.components()`, `ScoreDialog.close()`.

## Test data

Fixture catalog on 2026-12-24 and 2026-12-25, plus small hand-built cohorts in unit tests with invented ids that never reach the published catalog.

## Scenarios

### L2-012 — Il Taglio price component

Test file: `frontend/src/app/domain/il-taglio.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-012.1` | Unit | Price component for the `$19.58/kg` fillets in the fixture. | `n` 21, `h` 18, `e` 2, `P` 95. |
| `L2-012.2` | Unit | Cohort of one. | `P` 50. |
| `L2-012.3` | E2E | Read scores, apply filters, read again (`il-taglio.spec.ts` in `e2e/specs`). | Each visible score is unchanged. |
| `L2-012.4` | Unit | Score on a date after one cohort member expires. | Scores equal those of a cohort without it. |

### L2-013 — Il Taglio quality component

Test file: `frontend/src/app/domain/il-taglio.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-013.1` | Unit | Farmed Atlantic skin-on. | `Q` 72.5. |
| `L2-013.2` | Unit | Farmed Atlantic sashimi-grade. | `Q` 82.5. |
| `L2-013.3` | Unit | Previously frozen farmed Coho fillet. | `Q` 70. |
| `L2-013.4` | Unit | Every row of both tables. | Points match. |
| `L2-013.5` | Script | Validate an unknown species and an unknown format. | Validation fails naming the record. |

### L2-014 — Il Taglio score

Test file: `frontend/src/app/domain/il-taglio.spec.ts`, `frontend/e2e/specs/il-taglio.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-014.1` | E2E | Fixture on 2026-12-24. | Loblaws 88, No Frills 88, Superstore 87, Adonis 69, Angelo's sushi-grade 47. |
| `L2-014.2` | E2E | Fixture on 2026-12-25. | Food Basics `$8.98/lb` fillet shows 90. |
| `L2-014.3` | Unit | Store at 20 km and offer aged 7 days. | `D` 0 and `F` 0. |
| `L2-014.4` | E2E | Test-only variant on 2026-12-24 holding one expired, stale (old `verifiedAt`, no window), upcoming, unweighed and anomaly offer; reveal them. | Each reads "Not rated" with its reason. |
| `L2-014.5` | Unit | Score shuffled records under three `TZ` values. | Identical maps. |

### L2-015 — Il Taglio explanation and tie-breaks

Test file: `frontend/e2e/specs/il-taglio.spec.ts`, `frontend/src/app/domain/il-taglio.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-015.1` | E2E | Sort by value. | Loblaws precedes No Frills. |
| `L2-015.2` | Unit | Two offers equal except id, in both input orders. | Lower id first. |
| `L2-015.3` | E2E | Activate "How this is scored" on a row. | Dialog shows 45, 25, 15, 15 and the four component values; Escape closes and restores focus. |
| `L2-015.4` | E2E | Switch units. | Scores unchanged. |

## Expected RED

With `scoreAll` returning an empty map, each score assertion fails on "Not rated".

## Recovery paths

Closing the explanation returns focus to the control that opened it. An offer that becomes current again after a refresh is scored again.
