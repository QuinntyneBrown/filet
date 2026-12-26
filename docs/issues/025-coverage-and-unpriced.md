# 025 — Show full coverage and unpriced stores

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #024

**Build step:** B03 Live price leaderboard. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

A shopper knows which audited stores are covered, which have no verified price and why, with counts computed from data.

## Dependencies

- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)

## Requirements

- [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-unpriced-stores) — Leaderboard coverage and unpriced stores (all criteria)
- [L2-007](../specs/L2.md#l2-007-retailer-list-integrity) — Retailer list integrity (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-005.1` | E2E | `frontend/e2e/specs/leaderboard-coverage.spec.ts` | Load on 2026-12-24 with no filters. | 50 current offers: 47 ranked and 3 unranked. |
| `L2-005.2` | E2E | `frontend/e2e/specs/leaderboard-coverage.spec.ts` | View the unpriced section. | The seven named stores, each "No verified price" with note and date and no price. |
| `L2-005.3` | E2E | `frontend/e2e/specs/leaderboard-coverage.spec.ts` | Same view. | T&T and Nations show "Last verified flyer expired <date>". |
| `L2-005.4` | E2E | `frontend/e2e/specs/leaderboard-coverage.spec.ts` | Inspect every Oakville row, list item and dossier. | Each labelled "Outside Mississauga". |
| `L2-005.5` | E2E | `frontend/e2e/specs/leaderboard-coverage.spec.ts` | Search all lists of places to buy. | Highland Farms Mississauga is absent. |
| `L2-007.1` | E2E | `frontend/e2e/specs/retailer-integrity.spec.ts` | Read the store counts. | 26 audited, 24 Mississauga, 2 Oakville. |

### Initial failure (RED)

The list has no result count or unpriced section, no "Outside Mississauga" label and no store totals.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Leaderboard.count()`, `UnpricedStores` (entries, audit note).
- **Success:** 50 current offers, 47 ranked and 3 unranked, with 26 audited stores, 24 in Mississauga and 2 in Oakville.
- **Error:** Stores without a price show "No verified price" or the expiry date, never a figure; Highland Farms is never a place to buy.
- **Recovery:** A fixture that adds a verified offer moves that store from unpriced to the list.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [price-ledger](../design-system/components/price-ledger.html), [card](../design-system/components/card.html), [description-list](../design-system/components/description-list.html), [badge](../design-system/components/badge.html)
- Patterns: [empty-states](../design-system/patterns/empty-states.html), [tables](../design-system/patterns/tables.html)
- Foundations: [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #024.
- Uses the frozen fixture catalog and `page.clock`; current-price refresh is not needed to build or test.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI) N/A — existing ledger, badge, unpriced and footer styles are used
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `unpricedStores` and `storeCounts` in `domain/leaderboard.ts`; new `unpriced-stores/` component; the board count reads "50 offers: 47 ranked, 3 unranked".
- Tests: `L2-005.1`–`.5` in `frontend/e2e/specs/leaderboard-coverage.spec.ts`, `L2-007.1` in `retailer-integrity.spec.ts`; unit cases in `domain/leaderboard.spec.ts`.
- RED: `npm run build && npx playwright test --config frontend/playwright.config.ts leaderboard-coverage retailer`: 9 of 10 failed (no unpriced list, counts or totals). The tenth, the Oakville row label, passed because #024 had already added the row badge; with the badge line removed it failed on the missing "Outside Mississauga", then passed with it restored.
- GREEN: `npm run test:unit` 43 of 43; app browser suite 69 of 69.
- Store entries show the name only, as the mock does, so no list of places to buy reads "Highland Farms". The audit note is shown for stores with no price history.
- `L2-005.4` for the store dossier is checked when #037 builds it.
