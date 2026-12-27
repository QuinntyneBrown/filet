# 056 — Compare from La Mia Lista and explain compared scores

**Status:** Completed · **Type:** Slice · **Journey:** J10 · **Effort:** 1 day · **Depends on:** #055

## Goal

A shopper can compare offers from the ticket, ask how a compared score was made, and read the ticket in the chosen unit.

## Dependencies

- [#055 — Say the condition, area and verification date wherever a price shows](055-context-beside-every-price.md)

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparator-selection) — Comparator selection (criteria 1, 2)
- [L2-015](../specs/L2.md#l2-015-il-taglio-explanation-and-tie-breaks) — Il Taglio explanation and tie-breaks (criteria 3)
- [L2-008](../specs/L2.md#l2-008-instant-unit-switcher) — Instant unit switcher (criteria 2)

## Defects found

- La Mia Lista had no Compare control, though `L2-024.1` says offers in any list.
- The comparator showed scores with no "How this is scored".
- The ticket's worked serving cost stayed per kg whatever unit was chosen.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `frontend/e2e/specs/list-compare.spec.ts`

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
| `L2-024.1`, `.2` | `list-compare.spec.ts` | No Compare control on the ticket (click timed out) | Passes |
| `L2-015.3` | same | No control on a compared score (click timed out) | Passes |
| `L2-008.2` | same | The sum stayed per kg | Passes |
