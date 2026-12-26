# 019 — Define the catalog schema, source data and validator

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 2 days · **Depends on:** #015

**Build step:** B02 Price catalog, schema and validator. **Epic:** [003 — Refresh verified prices](003-epic-refresh-verified-prices.md)

## Goal

The maintainer has a versioned schema, the R01 facts transcribed as a source file, and a validator that names every bad record.

## Dependencies

- [#015 — Scaffold the static Angular app and production build](015-static-angular-app.md)

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding (criteria 4)
- [L2-013](../specs/L2.md#l2-013-il-taglio-quality-component) — Il Taglio quality component (criteria 5)
- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema (all criteria)
- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-031.1` | Script | `tools/catalog/tests/schema.test.ts` | Validate the published catalog against the schema. | Zero errors. |
| `L2-031.2` | Script | `tools/catalog/tests/schema.test.ts` | Table-driven: missing field, unknown enum, `http` URL, `valid_to` before `valid_from`, extra field. | Exit 1; output names record id and field for each. |
| `L2-031.3` | Script | `tools/catalog/tests/schema.test.ts` | Count the fixture and resolve every `storeId`. | 26 stores, 55 offers, unique ids, no dangling reference. |
| `L2-031.4` | Script | `tools/catalog/tests/schema.test.ts` | Remove coordinates, driving km, each estimate range and source URLs in turn. | Each removal fails validation naming the store. |
| `L2-031.5` | Script | `tools/catalog/tests/schema.test.ts` | Walk the schema property names. | No `status` or `expires_tonight` property. |
| `L2-034.3` | Script | `tools/catalog/tests/commands.test.ts` | Introduce two bad records and run validate. | Exit 1; both record ids appear. |
| `L2-009.4` | Script | `frontend/src/app/domain/conversion.spec.ts` | Validate zero price, negative price, pack without positive grams. | Each record rejected. |
| `L2-013.5` | Script | `frontend/src/app/domain/il-taglio.spec.ts` | Validate an unknown species and an unknown format. | Validation fails naming the record. |

### Initial failure (RED)

No `data/` or validate command exists: each script test fails because `catalog:validate` does not exist or accepts the invalid fixture with exit 0.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** Command-line tooling with no browser surface; covered by script tests.

- **Page and component objects:** None; script tests run the real commands on temporary copies.
- **Success:** The fixture validates: 26 stores, 55 offers, unique ids and every reference resolved, offline.
- **Error:** Missing fields, unknown enums, non-https URLs, bad windows, unknown species, zero prices and weightless packs exit non-zero naming record and field.
- **Recovery:** Correcting the record makes the same command exit 0.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [Il Taglio value index](../detailed-designs/pricing/il-taglio/README.md) and its [acceptance tests](../detailed-designs/pricing/il-taglio/acceptance-tests.md)
- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- No visible surface, so no frame, mock or design-system page applies.

## Blockers

- Issue blockers: #015.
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

- Transcribe from `docs/research/filet-v1/r01-l5a-salmon-market/verified-prices.json`; never fill an unknown value.
- Drop `flyer_window.status` and `expires_tonight`.
- The validator's conversion and score checks are completed by #022 and #030.
- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- Source: `data/catalog.source.json` transcribes R01 (26 stores, 55 offers, 4 regional notes); unknown values are `null` or absent. Schema: `data/catalog.schema.json` 1.0.
- The store field `status` (open, or outside Mississauga) does not depend on the date; offers have no status field.
- Node 22 strips TypeScript types itself, so `tsx` was not added. `npm run catalog:validate` was wired into `npm test` here.
- RED: `node --test tools/catalog/tests/*.test.ts` against a stub that exits 0: 15 of 15 failed (exit 0 where 1 was expected, no "schema: ok"). `npm run test:unit` against stubs: `L2-009.4` and `L2-013.5` failed on the missing rejection.
- GREEN: the same commands, 15 of 15 and all unit tests pass.
- Regression: full `npm test` on the pushed revision.
- Browser exemption: command-line tooling with no browser surface.
