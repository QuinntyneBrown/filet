# 039 — Plot stores on the neighbourhood radar

**Status:** Completed · **Type:** Slice · **Journey:** J12 · **Effort:** 3 days · **Depends on:** #037

**Build step:** B08 Store radar and dossier drawer. **Epic:** [012 — Explore store radar](012-epic-explore-store-radar.md)

## Goal

A shopper sees all audited stores by bearing and distance, with an equivalent list that opens each dossier.

## Dependencies

- [#037 — Open a store dossier by link or click](037-store-dossier.md)

## Requirements

- [L2-019](../specs/L2.md#l2-019-neighbourhood-store-radar) — Neighbourhood store radar (all criteria)
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labelling) — Distance and travel-time labelling (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-019.1` | E2E | `frontend/e2e/specs/store-radar.spec.ts` | Load the radar. | 26 markers; Oakville and unpriced have distinct shape and name text. |
| `L2-019.2` | Unit | `frontend/src/app/domain/geo.spec.ts` | Project points north and east of the anchor. | North is above centre; east is to the right. |
| `L2-019.3` | E2E | `frontend/e2e/specs/store-radar.spec.ts` | Click, Enter and Space on a marker and a list item. | That store's dossier opens. |
| `L2-019.4` | E2E | `frontend/e2e/specs/store-radar.spec.ts` | 360px; open every store from the list; measure markers. | All 26 open; each marker is at least 24×24 px or has its list control. |
| `L2-019.5` | E2E | `frontend/e2e/specs/store-radar.spec.ts` | Record requests while using the radar. | All same-origin. |
| `L2-023.3` | E2E | `frontend/e2e/specs/distance-labels.spec.ts` | Read the radar legend. | Says straight-line. |

### Initial failure (RED)

There is no radar or store list: no 26 markers, no north-up placement and no activation that opens a dossier.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Radar` (marker by store, list item, note), `Dossier`.
- **Success:** All 26 stores plot correctly; pointer, Enter and Space open the dossier; no request leaves the origin.
- **Error:** Oakville and unpriced stores differ by shape and text; overlapping pins stay reachable through the list.
- **Recovery:** Closing a dossier returns focus to the marker or list item used.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md) and its [acceptance tests](../detailed-designs/stores/radar-dossier/acceptance-tests.md)
- Magic Patterns: [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF). Mocks `pages/radar`: [default](../mocks/pages/radar/default.html), [error](../mocks/pages/radar/error.html), [focus-rings](../mocks/pages/radar/focus-rings.html), [loading](../mocks/pages/radar/loading.html), [unit-100g](../mocks/pages/radar/unit-100g.html), [unit-lb](../mocks/pages/radar/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [store-radar](../design-system/components/store-radar.html), [list](../design-system/components/list.html), [badge](../design-system/components/badge.html)
- Patterns: [navigation](../design-system/patterns/navigation.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html), [responsive](../design-system/foundations/responsive.html)

## Blockers

- Issue blockers: #037.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Defer the radar chunk so it does not block the hero; re-run the budgets.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Result

Verified on 2026-12-26 against the production build.

- **Tests:** `store-radar.spec.ts`, `distance-labels.spec.ts` (`L2-023.3`), `domain/geo.spec.ts` (`L2-019.2`).
- **RED:** 11 browser cases failed before the radar existed. The 3 unit cases failed on their assertions against empty stubs (0 where a distance or a gap was expected).
- **GREEN:** all pass. The radar is its own deferred chunk, built when it comes near the screen; initial transfer stays within budget.
- **Scale:** rings grow with the square root of distance, as the mocks draw them. Crowded markers are pushed apart, with a line back to the true position.
- **Notes:** regional notes show in the dossier of the store they belong to; a note on no audited store (Fu Yao) is listed under "Left off the radar".
- **Also:** "See all stores" on the store-not-found view now lands on this list (`/#radar`). The accessibility fixture now builds the radar before scanning the home page.
- Steps 3–5: the MagicOS frame, mocks and design system already cover the radar and were not changed.
- **Skills:** implementing-issues, implementing-incrementally, angular-developer.
