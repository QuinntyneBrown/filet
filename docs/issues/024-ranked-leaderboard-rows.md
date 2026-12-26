# 024 — Show ranked leaderboard rows

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 3 days · **Depends on:** #022, #023, #021

**Build step:** B03 Live price leaderboard. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

A shopper sees every current offer as a card or table row, ranked by true $/kg, with unrankable ones kept apart and explained.

## Dependencies

- [#022 — Convert advertised prices exactly](022-exact-price-conversion.md)
- [#023 — Load the catalog safely and show a loading state](023-load-catalog-safely.md)
- [#021 — Compute offer status and staleness in Toronto time](021-toronto-offer-status.md)

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking (criteria 2, 4, 5, 6)
- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding (criteria 7)
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security (criteria 1, 4)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-006.2` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | Default sort. | Rank 1 Fresh Palace steak `$17.59/kg`; ties share a rank and the next rank skips. |
| `L2-006.4` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | Find sheet and unweighed offers. | Advertised price and "Weight varies — check counter label"; no unit price or rank. |
| `L2-006.5` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | Find Steelhead offers. | "Steelhead (trout family)", plus "Species not confirmed" where flagged. |
| `L2-006.6` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | 360px and 768px. | Cards below 768px, table from 768px, same field set. |
| `L2-009.7` | E2E | `frontend/e2e/specs/price-basis.spec.ts` | Clock 2026-12-25 noon, when the Sobeys window has opened; view the offer and its rank. | Ranked at `$38.55/kg`; `$27.53/kg` only as a labelled extra line. |
| `L2-056.1` | E2E | `frontend/e2e/specs/content-security.spec.ts` | Serve catalog strings containing markup and script. | Shown as text; no dialog or execution. |
| `L2-056.4` | E2E | `frontend/e2e/specs/content-security.spec.ts` | Serve a `javascript:` and an `http` source URL. | No link rendered for either. |

### Initial failure (RED)

The home page has no leaderboard: there is no "Offers" list, no rank 1 `$17.59/kg`, no unranked group and no card or table layout.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Leaderboard` (rows, row by store, rank, unranked group), `PriceLedgerRow`.
- **Success:** Rank 1 is the Fresh Palace steak at `$17.59/kg`; ties share a rank; cards below 768px and columns above carry the same facts.
- **Error:** The anomaly and unweighed offers are unranked with their reason; markup in catalog text shows as text and a non-https URL is not linked.
- **Recovery:** A corrected fixture record returns to the ranked list on the next load.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [offer-row](../design-system/components/offer-row.html), [price-ledger](../design-system/components/price-ledger.html), [badge](../design-system/components/badge.html), [link](../design-system/components/link.html), [list](../design-system/components/list.html), [table](../design-system/components/table.html)
- Patterns: [tables](../design-system/patterns/tables.html)
- Foundations: [typography](../design-system/foundations/typography.html), [responsive](../design-system/foundations/responsive.html)

## Blockers

- Issue blockers: #022, #023, #021.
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

- Show each row fact available at this step; the score and the final all-fields case (`L2-006.1`, `.3`) are #031.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `frontend/src/app/domain/leaderboard.ts` splits current offers into ranked and unranked and assigns competition ranks; `offer-row/` renders one ledger entry, `leaderboard/` the two lists. Ties on price order by driving distance, then id; #031 adds the score as a tie-breaker.
- Tests: `L2-006.2`–`.6` in `frontend/e2e/specs/leaderboard-rows.spec.ts`, `L2-009.7` in `price-basis.spec.ts`, `L2-056.1` and `.4` in `content-security.spec.ts`; unit `domain/leaderboard.spec.ts`.
- RED: `npm run build && npx playwright test --config frontend/playwright.config.ts leaderboard-rows price-basis content-security`: 12 new cases failed, no rows found (the existing `L2-056.3` passed).
- GREEN: `npm run test:unit` 41 of 41; the app browser suite 59 of 59.
- Scan change: `axeViolations` now makes the viewport as tall as the page while scanning. The sticky tab bar covered half of whichever "More" button sat at the bottom edge and was reported as `target-size`. Every element is still checked, and a new keyboard case proves focus is never hidden under the bar.
- Mocks `pages/leaderboard/default` compared at 360 and 1280 px (all widths and themes are checked again under #026). Absent by plan: unit switcher (#027), score chip (#031), ribbon and sort dock (#032, #033), dossier link on the store name (#037). Fixed: crowded page heading.
- Where the spec and mock differ ("Online anomaly — confirm in store" against a colon), the spec's words are used.
- `L2-006.1` and `.3` (every field including the score) stay with #031.
