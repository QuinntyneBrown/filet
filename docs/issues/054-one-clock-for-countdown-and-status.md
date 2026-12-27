# 054 — Judge the countdown and stale prices by the same clock

**Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #053

## Goal

A device clock set behind the price check cannot lengthen a countdown, and the stale boundary is proven on the catch and median.

## Dependencies

- [#053 — Compare the real app with the champions](053-champion-parity.md)

## Requirements

- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time (criteria 5)
- [L2-033](../specs/L2.md#l2-033-staleness-of-prices-without-a-flyer-window) — Staleness of prices without a flyer window (criteria 2)
- [L2-001](../specs/L2.md#l2-001-catch-of-the-week-selection) — Catch of the Week selection (criteria 6)

## Defects found

- The countdown measured from the raw device clock: a clock four days behind read "108 h left" on a price that ends the day it was checked (`L2-032.5`).
- `L2-033.2` had no test for the hero and median exclusion, and was still marked Partial. `L2-001.6` had no test for stale offers.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `frontend/e2e/specs/same-clock.spec.ts`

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
