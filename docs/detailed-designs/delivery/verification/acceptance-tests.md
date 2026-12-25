# Acceptance test design — Canonical shot verification and ATDD traceability

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

All page and component objects named by the feature designs. `BasePage` provides navigation, theme and viewport helpers.

## Test data

Fixture catalog plus the named variants of each feature. No variant is published.

## Scenarios

### L2-057 — Canonical shots verification

Test file: `frontend/e2e/specs/shots/`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-057.1` | E2E | Every shot and state at both widths and themes, plus 768px layout. | Visible outcomes, axe and no horizontal scroll. |
| `L2-057.2` | E2E | Per shot, run success, failure and recovery journeys: A no-deal reveal; B no-match clear; C unknown store; D input correction; E lapsed toggle; F retry. | Each outcome visible. |
| `L2-057.3` | Script | Structure check on specs. | No fixed sleep, skip or raw selector; time set with the test clock. |

### L2-058 — Code structure and ATDD traceability

Test file: `tools/build/tests/structure.test.ts`, `tools/build/tests/traceability.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-058.1` | Script | Inspect the Angular source. | Standalone, signals, separate files; no `NgModule` or inline template or style. |
| `L2-058.2` | Script | Map criteria of every Implemented L2. | Each has a tagged test or a recorded manual reason. |
| `L2-058.3` | Manual | Separate step outside the test suites, to avoid recursion: clean clone, install, `npm test`; record the run. | Unit, catalog, budget and Playwright suites all run and pass. |
| `L2-058.4` | Manual | Read each slice report. | Failing run before code, passing and regression runs after. |

## Expected RED

Each shot spec is written when its feature slice starts and fails on the missing state. Traceability is RED on a sample tree with an unmapped criterion.

## Recovery paths

Shot specs include the recovery path of each shot: reveal lapsed offers, clear filters, correct input, retry a load and return focus.
