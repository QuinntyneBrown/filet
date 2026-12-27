# 058 — Run every suite and count every chunk in npm test

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #057

## Goal

`npm test` runs every suite the requirements name, and the budget counts the code the home route fetches by itself.

## Dependencies

- [#057 — Announce sorting, mark Italian and attribute a retailer claim](057-announce-sort-mark-italian-attribute-claims.md)

## Requirements

- [L2-058](../specs/L2.md#l2-058-code-structure-and-atdd-traceability) — Code structure and ATDD traceability (criteria 3, 4)
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance (criteria 3, 4)

## Defects found

- `npm test` left out the performance suite, so `L2-052.1`, `.2` and `L2-053.1`, `.2` were not checked by it.
- The JavaScript budget counted only the scripts named in `index.html`, not the deferred leaderboard and calculator.
- One keyboard journey exceeded its time limit under a full run.
- #045 recorded no failing run for the guide specs.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `tools/build/tests/release-gate.test.ts`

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
