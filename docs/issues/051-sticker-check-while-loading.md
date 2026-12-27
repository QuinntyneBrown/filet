# 051 — Check a sticker price while the list loads

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #046

**Build step:** B12 Offline, error and focus states. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

A shopper on a slow signal can turn a counter sticker into a price per kg before the list arrives, as the loading mock shows.

## Dependencies

- [#046 — Recover from load failures and going offline](046-load-failure-and-offline.md)

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state (criteria 4)

## Design

- Mock: [home loading](../mocks/pages/home/loading.html); component: [skeleton](../design-system/components/skeleton.html)

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — the loading mock already shows it
- [x] 4. HTML mocks match the design (UI) — N/A — the mock already has it
- [x] 5. Design system updated (UI) — N/A — the skeleton component already has it
- [x] 6. Detailed design written — N/A — reuses the sticker sum of #046
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Results (2026-12-27)

`L2-043.4`, `frontend/e2e/specs/loading.spec.ts`: RED before the code, no "Check a sticker price now" button. GREEN with axe and no sideways scroll at 360 and 1280px in both themes. `npx playwright test --config frontend/playwright.config.ts loading.spec`, then `npm test`. The typed sum gives way to the list when it arrives.

## Follow-up (2026-12-27)

Comparing with the mocks showed the marble rule running into the list heading while loading, and the label "One 170g serving" where the mock and the loaded view say "One serving". `L2-043.1` (`frontend/e2e/specs/loading.spec.ts`, "labelled and spaced") failed on both (label text; no room under the rule against 16px at 360px and 48px wider) and passes at 360, 768 and 1280px.
