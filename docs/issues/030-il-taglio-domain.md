# 030 — Compute the Il Taglio score

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 2 days · **Depends on:** #019, #021, #022

**Build step:** B05 Il Taglio value index. **Epic:** [009 — Judge overall value](009-epic-judge-overall-value.md)

## Goal

Every rankable offer has a deterministic 0–100 score from price, quality, distance and freshness.

## Dependencies

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)
- [#021 — Compute offer status and staleness in Toronto time](021-toronto-offer-status.md)
- [#022 — Convert advertised prices exactly](022-exact-price-conversion.md)

## Requirements

- [L2-012](../specs/L2.md#l2-012-il-taglio-price-component) — Il Taglio price component (criteria 1, 2, 4)
- [L2-013](../specs/L2.md#l2-013-il-taglio-quality-component) — Il Taglio quality component (criteria 1, 2, 3, 4)
- [L2-014](../specs/L2.md#l2-014-il-taglio-score) — Il Taglio score (criteria 1, 2, 3, 5)
- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 2)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-012.1` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Price component for the `$19.58/kg` fillets in the fixture. | `n` 21, `h` 18, `e` 2, `P` 95. |
| `L2-012.2` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Cohort of one. | `P` 50. |
| `L2-012.4` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Score on a date after one cohort member expires. | Scores equal those of a cohort without it. |
| `L2-013.1` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Farmed Atlantic skin-on. | `Q` 72.5. |
| `L2-013.2` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Farmed Atlantic sashimi-grade. | `Q` 82.5. |
| `L2-013.3` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Previously frozen farmed Coho fillet. | `Q` 70. |
| `L2-013.4` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Every row of both tables. | Points match. |
| `L2-014.1` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Fixture on 2026-12-24. | Loblaws 88, No Frills 88, Superstore 87, Adonis 69, Angelo's sushi-grade 47. |
| `L2-014.2` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Fixture on 2026-12-25. | Food Basics `$8.98/lb` fillet shows 90. |
| `L2-014.3` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Store at 20 km and offer aged 7 days. | `D` 0 and `F` 0. |
| `L2-014.5` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Score shuffled records under three `TZ` values. | Identical maps. |
| `L2-034.2` | Script | `tools/catalog/tests/commands.test.ts` | Run validate on the valid fixture with a date. | Exit 0; each listed check reports as run. |

### Initial failure (RED)

The score functions are stubs returning 0, so P=95, the Q table, the fixture scores 88/88/87/69/47 and the next-day 90 all fail; `catalog:validate` does not report a score check.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** Pure domain functions; visible scores are tested by #031.

- **Page and component objects:** None; table-driven unit tests.
- **Success:** The fixture scores match exactly in any record order or time zone.
- **Error:** Offers 20 km away or verified 7 days ago get zero for that component; expired offers leave the cohort.
- **Recovery:** A refreshed verification date restores the freshness component.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [Il Taglio value index](../detailed-designs/pricing/il-taglio/README.md) and its [acceptance tests](../detailed-designs/pricing/il-taglio/acceptance-tests.md)
- No visible surface, so no frame, mock or design-system page applies.

## Blockers

- Issue blockers: #019, #021, #022.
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

- Wire the score check into `catalog:validate`, which completes `L2-034.2`.
- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
- 2026-12-26: `L2-014.1` and `L2-014.2` are verified here as unit tests in `il-taglio.spec.ts`, because this issue has no visible surface; #031 runs them in the browser. `L2-012.3` belongs to #032.
- 2026-12-26 evidence: `npm run test:unit` failed 16 score tests against zero-returning stubs, then `L2-014.1`/`.2` failed with the total zeroed, then 70 of 70 passed. `node --test tools/catalog/tests/commands.test.ts` failed on the missing "Il Taglio results" line, then `npm run test:catalog` passed 24 of 24.
