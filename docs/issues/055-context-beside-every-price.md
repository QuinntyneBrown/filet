# 055 — Say the condition, area and verification date wherever a price shows

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 1 day · **Depends on:** #054

## Goal

No view shows a conditional, out-of-town or lapsed price without saying so.

## Dependencies

- [#054 — Judge the countdown and stale prices by the same clock](054-one-clock-for-countdown-and-status.md)

## Requirements

- [L2-035](../specs/L2.md#l2-035-no-invented-or-unsupported-facts) — No invented or unsupported facts (criteria 4)
- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-unpriced-stores) — Leaderboard coverage and unpriced stores (criteria 4)
- [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer) — Verification provenance on every offer (criteria 1)

## Defects found

- The radar, the relaxed-filter suggestions and the lapsed catch showed a member price without its condition.
- The store filter, its chip, the suggestions, the score explanation and the comparison verdict named an Oakville store without "Outside Mississauga".
- The lapsed catch showed a price with no verification date and no proof control.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `frontend/e2e/specs/price-context.spec.ts`

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated — N/A — no requirement changed
- [x] 2. Journeys updated at start — N/A — no new journey; percentages and efforts recorded at close, not at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A — recorded spec gap, existing frames unchanged
- [x] 4. HTML mocks match the design (UI) — N/A — recorded spec gap, mocks unchanged
- [x] 5. Design system updated (UI) — N/A — only existing classes are used
- [x] 6. Detailed design written — N/A — no structure changed
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Results (2026-12-27)

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind). Specs are under
`frontend/e2e/specs/` and run with `npx playwright test --config frontend/playwright.config.ts <name>` after
`npm run build`. Regression is the full `npm test` on the pushed revision.

| Criterion | Test | RED | GREEN |
|---|---|---|---|
| `L2-035.4` | `price-context.spec.ts` | No condition on the radar, suggestions, lapsed catch, calculator example or compare suggestion | Passes |
| `L2-005.4` | same | No "Outside Mississauga" in the store filter, suggestion, score dialog, verdict or ticket stub | Passes |
| `L2-029.1` | same | No verification date or proof on the lapsed catch | Passes |
