# 063 — Refresh the salmon prices on 2026-12-27

**Status:** Completed · **Type:** Slice · **Journey:** n/a · **Effort:** 0.5 days · **Depends on:** #062

## Goal

The offers read again on Dec 27 carry the time they were last read, with their evidence on record. No price changed.
Record: [R04 report](../research/filet-v1/r04-l5a-refresh-2026-12-27/report.md).

## Dependencies

- [#052 — Refresh the salmon prices on 2026-12-27](052-refresh-catalog-2026-12-27.md)

## Requirements

- [L2-001](../specs/L2.md), [L2-003](../specs/L2.md), [L2-030](../specs/L2.md), [L2-060](../specs/L2.md)

## Definition of done

- [x] 1. L1/L2 requirements: N/A — no behaviour changes.
- [x] 2. Journeys: N/A — no journey changes.
- [x] 3. Magic Patterns design: N/A — data refresh.
- [x] 4. HTML mocks: N/A — data refresh.
- [x] 5. Design system: N/A — data refresh.
- [x] 6. Detailed design: N/A — data refresh.
- [x] 7. Acceptance test failed first, then passed (`frontend/e2e/specs/live-catalog.spec.ts`); `npm test` green.
- [x] 8. Pushed to `main`.
