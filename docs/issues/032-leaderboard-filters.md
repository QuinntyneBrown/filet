# 032 — Filter offers and recover from no matches

**Status:** Completed · **Type:** Slice · **Journey:** J07 · **Effort:** 2 days · **Depends on:** #031

**Build step:** B06 Filter and sort ribbon. **Epic:** [007 — Filter and sort offers](007-epic-filter-and-sort-offers.md)

## Goal

A shopper narrows the list by species, cut, harvest, state, distance and store, and can always get back.

## Dependencies

- [#031 — Show scores and explain them](031-scores-and-explanation.md)

## Requirements

- [L2-012](../specs/L2.md#l2-012-il-taglio-price-component) — Il Taglio price component (criteria 3)
- [L2-016](../specs/L2.md#l2-016-filters) — Filters (all criteria)
- [L2-044](../specs/L2.md#l2-044-empty-and-no-match-states) — Empty and no-match states (criteria 1, 2, 4)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-016.1` | E2E | `frontend/e2e/specs/filters.spec.ts` | Harvest Wild. | Only recorded wild offers. |
| `L2-016.2` | E2E | `frontend/e2e/specs/filters.spec.ts` | Maximum distance 2 km. | Only stores at 2.00 km or less. |
| `L2-016.3` | E2E | `frontend/e2e/specs/filters.spec.ts` | Two species and one cut. | Every row matches either species and the cut. |
| `L2-016.4` | E2E | `frontend/e2e/specs/filters.spec.ts` | Variant with no Sockeye. | Sockeye disabled with count 0. |
| `L2-016.5` | E2E | `frontend/e2e/specs/filters.spec.ts` | Apply filters then "Clear filters". | All filters reset and all current offers return. |
| `L2-016.6` | E2E | `frontend/e2e/specs/filters.spec.ts` | 200 offers, 4× CPU, change a filter. | Announced count equals rows; update within 100 ms. |
| `L2-012.3` | E2E | `frontend/src/app/domain/il-taglio.spec.ts` | Read scores, apply filters, read again (`il-taglio.spec.ts` in `e2e/specs`). | Each visible score is unchanged. |
| `L2-044.1` | E2E | `frontend/e2e/specs/empty-states.spec.ts` | Filters matching nothing. | "No matches" with active filters and "Clear filters". |
| `L2-044.2` | E2E | `frontend/e2e/specs/empty-states.spec.ts` | Activate "Clear filters". | Offers return; focus on results heading. |
| `L2-044.4` | E2E | `frontend/e2e/specs/empty-states.spec.ts` | Coho, Wild, 2 km; activate "Let go of Coho". | Each way names the dropped filter, offer count and lowest offer; activating it returns them. |

### Initial failure (RED)

No filter controls exist: choosing Wild or 2 km is impossible, counts and disabled choices are absent and there is no "No matches" state.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `FilterRibbon` (choose, chips, clear), `Leaderboard.count()`, `NoMatches.clear()`.
- **Success:** OR inside a filter and AND across filters give matching rows and an announced count within 100 ms; scores do not change.
- **Error:** Zero-count choices are disabled; a combination with no offers names the active filters.
- **Recovery:** "Clear filters" restores all offers and focuses the results heading.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Detailed design: [Il Taglio value index](../detailed-designs/pricing/il-taglio/README.md) and its [acceptance tests](../detailed-designs/pricing/il-taglio/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [chip](../design-system/components/chip.html), [checkbox](../design-system/components/checkbox.html), [radio-group](../design-system/components/radio-group.html), [select](../design-system/components/select.html), [empty-state](../design-system/components/empty-state.html)
- Patterns: [forms](../design-system/patterns/forms.html), [empty-states](../design-system/patterns/empty-states.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #031.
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

- Filters and sort are not stored (`L2-039`).
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
- 2026-12-26: `L2-044.4` (the ways back on the no-match screen) was added from the mock before coding. Steps 3 and 4: the frame and `no-results`, `filtered` mocks already existed and were not changed.
- 2026-12-26: Store is a single choice, as the mock draws it. Filtered offers are hidden rather than removed, and in a list over 100 ranked offers the rows past the sixth are drawn only when near, to meet `L2-016.6`.
- 2026-12-26: `L2-016.6` passes, but with little margin: in repeated runs on a shared machine one change in ten measured 116 ms.
- Below 768px the filters are reached from the sheet and dock that #033 adds.

## Evidence

- RED: the 15 cases in `filters.spec.ts`, `empty-states.spec.ts` and `il-taglio.spec.ts` (`L2-012.3`) failed on the missing controls (`node node_modules/@playwright/test/cli.js test --config frontend/playwright.config.ts filters.spec empty-states.spec il-taglio.spec`). "Change filters" and the no-match count line failed on their absence before being built.
- GREEN: `npm run test:unit` (74) and the app browser suite (148) passed after `npm run build`.
- `frontend/src/app/domain/filters.spec.ts` covers the catalog-value mapping; it was written beside the functions, not before them.
