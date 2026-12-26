# 020 — Build the catalog reproducibly

**Status:** Open · **Type:** Slice · **Journey:** J03 · **Effort:** 1 day · **Depends on:** #019

**Build step:** B02 Price catalog, schema and validator. **Epic:** [003 — Refresh verified prices](003-epic-refresh-verified-prices.md)

## Goal

One command turns the source file into a byte-identical, content-hashed catalog that `npm test` checks.

## Dependencies

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)

## Requirements

- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 1, 5, 6)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-034.1` | Script | `tools/catalog/tests/commands.test.ts` | Run build twice into two directories from one source. | Byte-identical files and identical names. |
| `L2-034.5` | Script | `tools/catalog/tests/commands.test.ts` | Assert the `test` script chain names `catalog:validate`; run that command alone against a temporary broken copy (never `npm test` from inside itself). | Chain includes validation; the command exits 1. |
| `L2-034.6` | Script | `tools/catalog/tests/commands.test.ts` | Run build and validate with network access blocked by a test preload that throws on any socket. | Both exit 0; link-check output never states a price was verified. |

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

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) N/A — no visible surface
- [ ] 4. HTML mocks match the design (UI) N/A — no visible surface
- [ ] 5. Design system updated (UI) N/A — no visible surface
- [ ] 6. Detailed design written (exists; update it if the build differs)
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
