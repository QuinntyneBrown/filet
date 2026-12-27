# 059 — Assert the clauses no test checked

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** #058

## Goal

Every clause of every acceptance criterion is checked by a test, not only named by one.

## Dependencies

- [#058 — Run every suite and count every chunk in npm test](058-release-gate-runs-every-suite.md)

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking (criteria 6)
- [L2-018](../specs/L2.md#l2-018-filter-ribbon-usability) — Filter ribbon usability (criteria 1, 5)
- [L2-022](../specs/L2.md#l2-022-directions) — Directions (criteria 1, 3)
- [L2-031](../specs/L2.md#l2-031-catalog-schema) — Catalog schema (criteria 4)
- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 2)
- [L2-044](../specs/L2.md#l2-044-empty-and-no-match-states) — Empty and no-match states (criteria 3, 4)
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation (criteria 3, 6)
- [L2-049](../specs/L2.md#l2-049-motion-language-and-comfort) — Motion, language and comfort (criteria 1)
- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout (criteria 1, 2)
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security (criteria 2, 4)
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics (criteria 3)

## Defects found

A criterion-by-criterion read of the tests found clauses that no test asserted. The behaviour was present where checked.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: added to the specs of each requirement

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
