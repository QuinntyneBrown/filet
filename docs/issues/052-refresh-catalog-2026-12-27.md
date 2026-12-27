# 052 — Refresh the salmon prices on 2026-12-27

**Status:** Completed · **Type:** Slice · **Journey:** n/a · **Effort:** 0.5 days · **Depends on:** #049

Refresh the catalog with what can be verified on Dec 27 within each source's terms. Record:
[R03 report](../research/filet-v1/r03-l5a-refresh-2026-12-27/report.md). Requirements: L2-001, L2-003, L2-014,
L2-030, L2-032, L2-033, L2-034, L2-035 ([L2](../specs/L2.md)).

## Definition of done

- [x] Requirements: N/A — no behaviour changes beyond L2-006.5 applying to the hero.
- [x] Journeys: N/A — no journey changes.
- [x] Magic Patterns: N/A — data refresh; the added badge reuses the existing badge.
- [x] HTML mocks: N/A — same.
- [x] Design system: N/A — same.
- [x] Detailed design: N/A — tests now hold a frozen catalog and check the published one separately.
- [x] Acceptance tests failed first, then passed (`frontend/e2e/specs/live-catalog.spec.ts`); `npm test` green.
- [x] Pushed to `main`.
