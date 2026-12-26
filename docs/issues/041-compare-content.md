# 041 — Compare offers on true cost and quality

**Status:** Open · **Type:** Slice · **Journey:** J10 · **Effort:** 2 days · **Depends on:** #040

**Build step:** B09 Deal comparator. **Epic:** [010 — Compare deals side-by-side](010-epic-compare-deals-side-by-side.md)

## Goal

The comparator shows each attribute, marks the cheapest serving and states yield honestly.

## Dependencies

- [#040 — Select up to three offers to compare](040-compare-selection.md)

## Requirements

- [L2-025](../specs/L2.md#l2-025-comparator-content) — Comparator content (all criteria)
- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-025.1` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | Compare three offers. | Every listed attribute has a value or a stated unknown. |
| `L2-025.2` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | Different and equal serving costs. | Lowest marked by text and icon; equal lowest all marked. |
| `L2-025.3` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | Reveal lapsed offers (the whole salmon expired 2026-12-20) and include it. | "about 62% (estimate)" and edible cost per 170 g. |
| `L2-025.4` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | Offer without yield. | "Not published"; no edible cost. |
| `L2-025.5` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | Test-only variant with one expired, one stale and one upcoming offer; select the three. | Each column labelled. |
| `L2-025.6` | E2E | `frontend/e2e/specs/compare-content.spec.ts` | 360px with three offers. | Values align by attribute; `scrollWidth` not above `clientWidth`. |
| `L2-051.3` | E2E | `frontend/e2e/specs/responsive.spec.ts` | 768px to 1199px. | Lists and comparator use two columns or a table. |

### Initial failure (RED)

Selected offers show only names: no attribute rows, cheapest mark, yield text or lapsed label.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `ComparePage` (cell by offer and attribute, cheapest, columnLabel).
- **Success:** All attributes show; the lowest serving cost is marked by text and icon; from 768px the added width is used.
- **Error:** No sourced yield reads "Not published" with no edible cost; expired columns are labelled.
- **Recovery:** Replacing an expired offer with a current one removes the label and recomputes the mark.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Side-by-side deal comparator](../detailed-designs/decisions/deal-comparator/README.md) and its [acceptance tests](../detailed-designs/decisions/deal-comparator/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4). Mocks `pages/compare`: [default](../mocks/pages/compare/default.html), [dropped-ids](../mocks/pages/compare/dropped-ids.html), [empty](../mocks/pages/compare/empty.html), [expired-offer](../mocks/pages/compare/expired-offer.html), [full-refused](../mocks/pages/compare/full-refused.html), [one](../mocks/pages/compare/one.html), [two](../mocks/pages/compare/two.html), [unit-100g](../mocks/pages/compare/unit-100g.html), [unit-lb](../mocks/pages/compare/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [comparison-table](../design-system/components/comparison-table.html), [verdict](../design-system/components/verdict.html), [badge](../design-system/components/badge.html), [table](../design-system/components/table.html), [card](../design-system/components/card.html)
- Patterns: [tables](../design-system/patterns/tables.html)
- Foundations: [responsive](../design-system/foundations/responsive.html), [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #040.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written (exists; update it if the build differs)
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
