# 034 — Select the Catch of the Week

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 3 days · **Depends on:** #027, #031

**Build step:** B07 Catch of the Week hero. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

The top of the page names the cheapest eligible fresh fillet right now, or says plainly there is none.

## Dependencies

- [#027 — Switch every price between lb, kg and 100 g](027-unit-switcher.md)
- [#031 — Show scores and explain them](031-scores-and-explanation.md)

## Requirements

- [L2-001](../specs/L2.md#l2-001-catch-of-the-week-selection) — Catch of the Week selection (all criteria)
- [L2-044](../specs/L2.md#l2-044-empty-and-no-match-states) — Empty and no-match states (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-001.1` | E2E | `frontend/e2e/specs/hero-selection.spec.ts` | Load on 2026-12-24. | Loblaws (Port Credit) `$19.58/kg`; No Frills and Superstore under "also at this price". |
| `L2-001.2` | E2E | `frontend/e2e/specs/hero-selection.spec.ts` | Clock 2026-12-25. | Food Basics `$19.80/kg`. |
| `L2-001.3` | E2E | `frontend/e2e/specs/hero-selection.spec.ts` | Clock 2026-12-26. | Marché Adonis `$22.02/kg`. |
| `L2-001.4` | Unit | `frontend/src/app/domain/hero.spec.ts` | Add one cheaper offer of each ineligible kind, table-driven. | Selection is unchanged in every case. |
| `L2-001.5` | Unit | `frontend/src/app/domain/hero.spec.ts` | Equal price and km pair in two input orders. | Same offer both times. |
| `L2-001.6` | E2E | `frontend/e2e/specs/hero-selection.spec.ts` | Clock 2027-01-01, then activate the reveal control. | No-deal text and verification date; lapsed offers appear labelled; no current price anywhere. |
| `L2-044.3` | E2E | `frontend/e2e/specs/empty-states.spec.ts` | Catalog with no current offers. | Distinct state with date and reveal control. |

### Initial failure (RED)

No "Catch of the Week" region exists, so no store or `$19.58/kg` is shown on any test date and no no-deal message appears.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Hero` (store, price, alsoAt, noDealMessage, showLapsed), `NoCurrent`.
- **Success:** Loblaws on Dec 24, Food Basics on Dec 25 and Adonis on Dec 26, identical in every browser time zone.
- **Error:** Ineligible cheaper offers are never chosen; on 2027-01-01 no price is presented as current.
- **Recovery:** The reveal control shows lapsed offers labelled; a fresh catalog restores the deal.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Catch of the Week](../detailed-designs/discovery/catch-of-the-week/README.md) and its [acceptance tests](../detailed-designs/discovery/catch-of-the-week/acceptance-tests.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [hero-slab](../design-system/components/hero-slab.html), [lapsed-card](../design-system/components/lapsed-card.html), [banner](../design-system/components/banner.html), [button](../design-system/components/button.html), [badge](../design-system/components/badge.html)
- Patterns: [empty-states](../design-system/patterns/empty-states.html)
- Foundations: [layout](../design-system/foundations/layout.html), [responsive](../design-system/foundations/responsive.html)

## Blockers

- Issue blockers: #027, #031.
- Uses the frozen fixture catalog and `page.clock`; current-price refresh is not needed to build or test.
- Publishing real current prices needs a verified data refresh: no fixture fresh fillet is current from 2027-01-01.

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

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
