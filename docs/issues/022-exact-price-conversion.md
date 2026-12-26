# 022 — Convert advertised prices exactly

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 1 day · **Depends on:** #019

**Build step:** B02 Price catalog, schema and validator. **Epic:** [005 — Switch price units](005-epic-switch-price-units.md)

## Goal

Every weighed price has an exact $/kg, $/lb, $/100g and serving cost that matches the research values to the cent.

## Dependencies

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding (criteria 1, 2, 3, 5)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-009.1` | Unit | `frontend/src/app/domain/conversion.spec.ts` | Table-driven over the six inputs. | Exact strings for all four outputs. |
| `L2-009.2` | Unit | `frontend/src/app/domain/conversion.spec.ts` | `$10.05/kg` per 100 g. | `$1.01`. |
| `L2-009.3` | Unit | `frontend/src/app/domain/conversion.spec.ts` | Request each unit for an unweighed offer. | `null` each time. |
| `L2-009.5` | Unit | `frontend/src/app/domain/conversion.spec.ts` | Convert every weighed fixture offer. | Equal to the recorded normalized values to the cent. |

### Initial failure (RED)

The conversion functions are stubs returning nothing, so every row of the input table and the R01 parity check fails; `$10.05/kg` does not yield `$1.01`.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** Pure domain functions; visible unit behaviour is tested by #027.

- **Page and component objects:** None; table-driven unit tests.
- **Success:** All six table inputs and all weighed fixture offers match to the cent.
- **Error:** An unweighed offer produces no number in any unit.
- **Recovery:** Adding a positive recorded weight to a pack record yields its figures.

## Design

- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- No visible surface, so no frame, mock or design-system page applies.

## Blockers

- Issue blockers: #019.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) N/A — no visible surface
- [x] 4. HTML mocks match the design (UI) N/A — no visible surface
- [x] 5. Design system updated (UI) N/A — no visible surface
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Decimal or scaled-integer arithmetic; wire the check into `catalog:validate`.
- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `unitPrices`, `pricePerKg` and `formatCad` in `frontend/src/app/domain/conversion.ts`, on `bigint` fractions. `catalog:validate` compares every recorded normalized value with them.
- RED: `npm run test:unit` against a stub returning empty strings: the nine conversion cases failed (six table rows, `L2-009.2`, `.3`, `.5`); the validator case failed because a wrong recorded value was accepted.
- GREEN: the same commands, 23 of 23 unit tests and 23 of 23 script tests.
- All 53 weighed offers match R01 to the cent; the 2 unweighed offers yield no number.
- The `L2-038.1` script test now drops the recorded conversions when it changes a price, because the validator rejects the contradiction. Its assertions are unchanged.
- Browser exemption: pure domain functions; the visible behaviour is #027.
