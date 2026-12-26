# 020 — Build the catalog reproducibly

**Status:** Completed · **Type:** Slice · **Journey:** J03 · **Effort:** 1 day · **Depends on:** #019

**Build step:** B02 Price catalog, schema and validator. **Epic:** [003 — Refresh verified prices](003-epic-refresh-verified-prices.md)

## Goal

One command turns the source file into a byte-identical, content-hashed catalog that `npm test` checks.

## Dependencies

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 1, 5, 6)
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-034.1` | Script | `tools/catalog/tests/commands.test.ts` | Run build twice into two directories from one source. | Byte-identical files and identical names. |
| `L2-034.5` | Script | `tools/catalog/tests/commands.test.ts` | Assert the `test` script chain names `catalog:validate`; run that command alone against a temporary broken copy (never `npm test` from inside itself). | Chain includes validation; the command exits 1. |
| `L2-034.6` | Script | `tools/catalog/tests/commands.test.ts` | Run build and validate with network access blocked by a test preload that throws on any socket. | Both exit 0; link-check output never states a price was verified. |
| `L2-038.1` | Script | `tools/catalog/tests/commands.test.ts` | Build, change one price, build again. | File name and manifest differ; the old name is not referenced. |

### Initial failure (RED)

There is no `catalog:build`; the double-build comparison has no output, and `npm test` passes with a deliberately invalid source file; the network-blocked run of build and validate fails because `catalog:build` does not exist.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** Command-line tooling with no browser surface.

- **Page and component objects:** None; script tests.
- **Success:** Two builds of one source give identical bytes and a hashed file name plus manifest.
- **Error:** An invalid source stops the build and fails `npm test`.
- **Recovery:** After correction both pass with the same hash for the same content.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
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

- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `npm run catalog:build` writes `frontend/public/data/catalog.<sha8>.json` and `frontend/src/app/catalog/catalog-manifest.ts`. Both are ignored by Git; `npm run build` and `npm run test:unit` run it first.
- `npm run catalog:links` is the optional link check. The size-budget check now measures the hashed catalog (15.0 KB of 40 KB).
- RED: `node --test tools/catalog/tests/commands.test.ts` against stub `build.ts` and `check-links.ts`: `L2-034.1` (both cases), `L2-034.6` and `L2-038.1` failed on missing output.
- Passed before the build existed: `L2-034.2` and `L2-034.3` (#019's validator already met them) and `L2-034.5`'s wiring (added in #019). `L2-034.5` first failed only because of a recursion bug in the test's own script expansion, which was fixed.
- GREEN: `node --test tools/catalog/tests/*.test.ts`, 21 of 21.
- Also delivers `L2-038.1` (moved here from #023: it is build behaviour).
- Browser exemption: command-line tooling with no browser surface.
