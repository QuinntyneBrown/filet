# 058 — Run every suite and count every chunk in npm test

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #057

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

- [x] 1. L1/L2 requirements added or updated — N/A — no requirement changed
- [x] 2. Journeys updated at start — N/A — no new journey; percentages and efforts recorded at close, not at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A — no screen changed
- [x] 4. HTML mocks match the design (UI) — N/A — no screen changed
- [x] 5. Design system updated (UI) — N/A — no component changed
- [x] 6. Detailed design written — N/A — no structure changed
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Results (2026-12-27)

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind). Specs are under
`frontend/e2e/specs/` and run with `npx playwright test --config frontend/playwright.config.ts <name>` after
`npm run build`. Regression is the full `npm test` on the pushed revision.

| Criterion | Test | RED | GREEN |
|---|---|---|---|
| `L2-058.3` | `release-gate.test.ts` | `perf` not run by `npm test` | Passes |
| `L2-052.3` | `budgets.test.ts` | A 4 KB allowance over the named scripts still passed | Passes: 144.0 KB of 150 KB, where about 108 KB was counted before |
| `L2-058.4` | [slice reports](../reviews/slice-reports.md) | #045's guide specs, on the revision before it: 14 failed | Recorded |
| `L2-047.1` | `keyboard.spec.ts` | Two walks exceeded 90 s under a loaded run; they passed alone | Limit raised to 180 s; no assertion changed |
