# 055 — Say the condition, area and verification date wherever a price shows

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 1 day · **Depends on:** #054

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

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
