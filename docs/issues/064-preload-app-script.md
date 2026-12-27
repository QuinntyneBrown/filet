# 064 — Ask for the application script before the theme script

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #063

## Goal

The catch paints within the load budget with room to spare.

## Dependencies

- [#063 — Refresh the salmon prices on 2026-12-27](063-refresh-catalog-2026-12-27-second-read.md)

## Requirements

- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance (criteria 2)

## Design

- [Static build and hosting](../detailed-designs/delivery/static-build-hosting/README.md)

## What was wrong

`L2-052` was marked Implemented, but its load test failed on 2026-12-27 with the processor about 9% busy before the run:
Largest Contentful Paint 2528 ms at 1280px against 2500 ms. `index.html` named the stylesheet and catalog ahead of the
blocking `theme-init.js`, but not the application script, which was therefore asked for a round trip late.

## Acceptance tests

| Criterion | Level | Test | Red before the change |
|---|---|---|---|
| `L2-052.2` | Build | `tools/build/tests/output.test.ts` (`npm run test:scripts`) | the application script was not preloaded |
| `L2-052.2` | Performance | `frontend/e2e/perf/load.perf.ts` (`npm run test:perf`) | LCP 2528 ms at 1280px |

The budget check counts the script once, though `index.html` now names it twice.

The load timings still depend on what else the machine is doing. After the change, runs on a busy machine gave 2184 to
2636 ms; see [the clean-run record](../reviews/clean-run.md) for the run of the pushed revision.

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated: criteria and status unchanged
- [x] 2. Journeys updated at start: N/A — `J01` keeps its effort and 100%, since the change closes within this commit
- [x] 3. Magic Patterns design confirmed (UI): N/A — nothing visible changes
- [x] 4. HTML mocks match the design (UI): N/A — nothing visible changes
- [x] 5. Design system updated (UI): N/A — no component or token changed
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
