# 053 — Compare the real app with the champions

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #049

## Goal

The production build is compared with the locked champion designs and mocks on shots A to F, and the differences that matter are repaired.

## Dependencies

- [#049 — Verify shots A to F and the release gate](049-canonical-shots-release-gate.md)

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-unpriced-stores) — Leaderboard coverage and unpriced stores (criteria 1, 2)
- [L2-020](../specs/L2.md#l2-020-store-dossier-drawer) — Store dossier drawer (criteria 1, 2)
- [L2-050](../specs/L2.md#l2-050-original-brand-and-editorial-craft) — Original brand and editorial craft (criteria 1)
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance (criteria 1)

## Design

- Locked champions and mocks in [docs/designs.md](../designs.md#locked-champion-designs); findings in [app-review.md](../design-hill-climb/app-review.md).

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated — N/A — the app is brought to the locked design; no requirement changed
- [x] 2. Journeys updated at start — N/A — no journey, effort or completion changes
- [x] 3. Magic Patterns design confirmed (UI) — N/A — the locked frames are unchanged
- [x] 4. HTML mocks match the design (UI) — N/A — the mocks are unchanged
- [x] 5. Design system updated (UI) — N/A — only existing button and icon classes are used
- [x] 6. Detailed design written — N/A — no structure changed
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Results (2026-12-27)

Tests are in `frontend/e2e/specs/champion-parity.spec.ts`, run with `npx playwright test --config frontend/playwright.config.ts champion-parity` after `npm run build`.

| Pass | Criterion | Change | RED | GREEN |
|---|---|---|---|---|
| 1 | `L2-020.1`, `L2-020.2` | "Store dossier" button on the catch | No such button (timeout on click) | Opens Loblaws and returns focus |
| 1 | `L2-050` | Icons on Compare, Deal card and the catch's verified line | 0 pictures, 1 expected | 1 each |
| 1 | `L2-005` | Unpriced stores are outlined buttons | Not outlined | Outlined, opens the dossier |
| 1 | `L2-005` | The coverage note follows the ranked list | Note came before the list | After it |
| 2 | `L2-050` | Verified picture on dossier offers, with a gap after it | Gap 0 px; 0 pictures | Gap and picture |
| 3 | `L2-050` | Arrow on "Ask at the counter" | 0 pictures. The first version of the test failed on its own dates, both before and after the change; it was corrected and RED re-run with the arrow taken out | 1 |

`frontend/e2e/perf/first-screen.perf.ts` (`L2-052.1`) is a check of existing behaviour on the published prices, so it passed on its first run.
