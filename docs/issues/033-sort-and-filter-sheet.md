# 033 — Sort offers and fit the ribbon to any screen

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 1 day · **Depends on:** #032

**Build step:** B06 Filter and sort ribbon. **Epic:** [007 — Filter and sort offers](007-epic-filter-and-sort-offers.md)

## Goal

A shopper reorders offers, and filters in a bottom sheet on a phone or inline on larger screens, by keyboard or touch.

## Dependencies

- [#032 — Filter offers and recover from no matches](032-leaderboard-filters.md)

## Requirements

- [L2-017](../specs/L2.md#l2-017-sorting) — Sorting (all criteria)
- [L2-018](../specs/L2.md#l2-018-filter-ribbon-usability) — Filter ribbon usability (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-017.1` | Unit | `frontend/src/app/domain/sort.spec.ts` | Price sort on the fixture. | Unrounded `$/kg` never decreases; ties by km, score, id. |
| `L2-017.2` | E2E | `frontend/e2e/specs/sorting.spec.ts` | Closest drive. | km never decreases; equal km ordered by `$/kg`. |
| `L2-017.3` | E2E | `frontend/e2e/specs/sorting.spec.ts` | Filter, then change sort. | Same set of rows. |
| `L2-017.4` | E2E | `frontend/e2e/specs/sorting.spec.ts` | Price sort in `$/lb` and `$/100g`. | Same order as `$/kg`. |
| `L2-018.1` | E2E | `frontend/e2e/specs/filter-ribbon.spec.ts` | 360px, activate "Filters", change a choice. | Bottom sheet with live count, immediate apply and a close control. |
| `L2-018.2` | E2E | `frontend/e2e/specs/filter-ribbon.spec.ts` | 768px and 1280px. | Filters and sort visible without a sheet. |
| `L2-018.3` | E2E | `frontend/e2e/specs/filter-ribbon.spec.ts` | Apply Coho. | Chip named "Remove filter: Coho"; activating it removes the filter. |
| `L2-018.4` | E2E | `frontend/e2e/specs/filter-ribbon.spec.ts` | Keyboard only through choose, change and remove. | Focus moves to a remaining control and is never on `body`. |
| `L2-018.5` | E2E | `frontend/e2e/specs/filter-ribbon.spec.ts` | 360px, toggle a dock quick filter. | Same filter applied; "Filters (1)"; empty choices disabled. |

### Initial failure (RED)

There is no "Sort by" control, filters have no sheet below 768px and no removable chips are shown.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `FilterRibbon.sortBy()`, `FilterSheet` (open, apply, close), `FilterRibbon.removeChip()`.
- **Success:** Price, value and drive sorts order correctly in every unit without changing the filtered set.
- **Error:** Unranked offers never enter the ranked order; focus is never lost to the body.
- **Recovery:** Removing a chip or closing the sheet returns focus to a logical control.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Filter sheet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3). Mocks `dialogs/filter-sheet`: [default](../mocks/dialogs/filter-sheet/default.html), [no-matches](../mocks/dialogs/filter-sheet/no-matches.html), [selected](../mocks/dialogs/filter-sheet/selected.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [select](../design-system/components/select.html), [drawer](../design-system/components/drawer.html), [chip](../design-system/components/chip.html), [button](../design-system/components/button.html), [dock](../design-system/components/dock.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html), [forms](../design-system/patterns/forms.html)
- Foundations: [responsive](../design-system/foundations/responsive.html), [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #032.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI) — N/A: only existing components and tokens are used
- [x] 6. Detailed design written (updated to match the build)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
- 2026-12-26: #031 already has "Sort by" with "Lowest $/kg" and "Highest Il Taglio", and the dock with those two. Add "Closest drive", the `L2-017` tie order for price (km, score, id) and the filters. Remove the two-column override in `leaderboard.scss`.
- 2026-12-26: `L2-018.5` (the dock's quick filters and filter count, as the mocks draw them) was added before coding. Steps 3 and 4: the frames and mocks already existed and were not changed.
- 2026-12-26: The sheet is a native dialog, as the score explanation is; no shared drawer component exists yet.

## Evidence

- RED: 11 browser cases in `sorting.spec.ts` and `filter-ribbon.spec.ts` failed on the missing "Closest drive", dock filters and sheet, and two cases in `domain/sort.spec.ts` failed on an unsorted stub (`npm run test:unit`, 2 failed of 77).
- Passed before any #033 code, because #031 and #032 had already built the behaviour: `L2-017.4`, `L2-018.2`, `L2-018.3`, the 1280px `L2-018.4` case and the price-order case of `L2-017.1`. They are kept as regression checks.
- GREEN and regression: `npm test` on the pushed revision.
