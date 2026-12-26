# 037 — Open a store dossier by link or click

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 3 days · **Depends on:** #033, #035

**Build step:** B08 Store radar and dossier drawer. **Epic:** [006 — Get to the store](006-epic-get-to-the-store.md)

## Goal

A drawer or bottom sheet at `/store/<id>` gives hours, tips, cycle dates and all offers at that store.

## Dependencies

- [#033 — Sort offers and fit the ribbon to any screen](033-sort-and-filter-sheet.md)
- [#035 — Show the hero facts, saving and directions fast](035-hero-content-and-saving.md)

## Requirements

- [L2-007](../specs/L2.md#l2-007-retailer-list-integrity) — Retailer list integrity (criteria 2)
- [L2-020](../specs/L2.md#l2-020-store-dossier-drawer) — Store dossier drawer (all criteria)
- [L2-021](../specs/L2.md#l2-021-dossier-content) — Dossier content (all criteria)
- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time (criteria 6)
- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout (criteria 2, 5)
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-020.1` | E2E | `frontend/e2e/specs/dossier-dialog.spec.ts` | Open a store and Tab repeatedly, then wheel. | Modal named for the store; focus stays inside; page behind does not scroll. |
| `L2-020.2` | E2E | `frontend/e2e/specs/dossier-dialog.spec.ts` | Close by Escape, button and backdrop in turn. | Closed; focus on the opener. |
| `L2-020.3` | E2E | `frontend/e2e/specs/dossier-dialog.spec.ts` | Goto `/store/angelos-waterfront`. | Dossier open. |
| `L2-020.4` | E2E | `frontend/e2e/specs/dossier-dialog.spec.ts` | Open then browser Back. | Dossier closed; previous view intact. |
| `L2-020.5` | E2E | `frontend/e2e/specs/dossier-dialog.spec.ts` | Goto `/store/unknown`. | "Store not found" and a link to all stores. |
| `L2-021.1` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Open every store in a loop. | Address, phone, hours, holiday note, counter, tips, drive, transit and route, cycle, date and sources. |
| `L2-021.2` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Test-only variant giving one store a current, an upcoming, an expired and a stale offer. | Each in its group with price, validity, date and source. |
| `L2-021.3` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Open FreshCo. | Audit note and "No verified price"; no price. |
| `L2-021.4` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Open Montanha. | "Not published — call the store". |
| `L2-021.5` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Open Angelo's. | Catalog cycle text; no Thursday window. |
| `L2-021.6` | E2E | `frontend/e2e/specs/dossier-content.spec.ts` | Inspect hours. | "Regular hours" with date; no "Open now". |
| `L2-032.6` | E2E | `frontend/e2e/specs/flyer-time.spec.ts` | Load on 2026-12-24 and view an upcoming offer. | Listed only under "Starting soon" with its start date; no rank; absent from hero and median. |
| `L2-007.2` | E2E | `frontend/e2e/specs/retailer-integrity.spec.ts` | Open the radar notes and relevant dossiers. | Highland Farms, Sobeys, Fortinos and Fu Yao notes show catalog text. |
| `L2-051.2` | E2E | `frontend/e2e/specs/responsive.spec.ts` | Below 768px. | Single column; bottom sheets; navigation reachable. |
| `L2-051.5` | E2E | `frontend/e2e/specs/responsive.spec.ts` | Resize across 768px both ways with the dossier open, and widen with the filter sheet open. | Each stays open with content and focus. |
| `L2-053.1` | E2E | `frontend/e2e/perf/interaction.perf.ts` | 200 offers, 4× CPU; switch unit, filter, sort, open drawer. | INP at most 200 ms. |

### Initial failure (RED)

Store names open nothing and `/store/angelos-waterfront` shows no dialog, address, hours or "Starting soon" group.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Dossier` (open by row, close, sections, offers), `NotFoundPage`.
- **Success:** The modal traps focus, shows every catalog fact with its date, survives rotation and responds within 200 ms at 4× CPU.
- **Error:** `/store/unknown` shows "Store not found"; unpublished hours and unpriced stores read so, with no placeholder price or "Open now".
- **Recovery:** Escape, Back, backdrop or close return focus and the previous view; the not-found link lists all stores.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md) and its [acceptance tests](../detailed-designs/catalog/offer-status/acceptance-tests.md)
- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Detailed design: [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md) and its [acceptance tests](../detailed-designs/stores/radar-dossier/acceptance-tests.md)
- Magic Patterns: [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG). Mocks `dialogs/dossier`: [closure-note](../mocks/dialogs/dossier/closure-note.html), [default](../mocks/dialogs/dossier/default.html), [expired](../mocks/dialogs/dossier/expired.html), [hours-not-published](../mocks/dialogs/dossier/hours-not-published.html), [loading](../mocks/dialogs/dossier/loading.html), [no-price](../mocks/dialogs/dossier/no-price.html), [no-weekly-flyer](../mocks/dialogs/dossier/no-weekly-flyer.html), [starting-soon](../mocks/dialogs/dossier/starting-soon.html)
- Magic Patterns: [Not found](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa). Mocks `pages/not-found`: [default](../mocks/pages/not-found/default.html), [offer](../mocks/pages/not-found/offer.html), [store](../mocks/pages/not-found/store.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [drawer](../design-system/components/drawer.html), [dialog](../design-system/components/dialog.html), [description-list](../design-system/components/description-list.html), [badge](../design-system/components/badge.html), [price-ledger](../design-system/components/price-ledger.html), [skeleton](../design-system/components/skeleton.html), [error-page](../design-system/components/error-page.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html)
- Foundations: [responsive](../design-system/foundations/responsive.html), [accessibility](../design-system/foundations/accessibility.html), [elevation](../design-system/foundations/elevation.html)

## Blockers

- Issue blockers: #033, #035.
- Uses the frozen fixture catalog and `page.clock`; current-price refresh is not needed to build or test.
- Hours and travel times are R01 values, not re-verified; show the verification date.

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

- #038 adds the store directions links to the dossier.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
- From B03: label an Oakville dossier "Outside Mississauga" (`L2-005.4`), show "Not published" for unknown hours (`L2-035.1`), and make the leaderboard's store names open the dossier.

## Result

Verified on 2026-12-26 against the production build.

- **Tests:** `dossier-dialog.spec.ts`, `dossier-content.spec.ts`, `flyer-time.spec.ts` (`L2-032.6`), `retailer-integrity.spec.ts` (`L2-007.2`), `responsive.spec.ts` (`L2-051.2`, `.5`), `perf/interaction.perf.ts` (`L2-053.1`).
- **RED:** 22 failed and 7 passed before the code; the passes were existing behaviour, including `L2-051.5` for the filter sheet, which #033 already met. `L2-053.1` timed out looking for a dossier control on the previous build. The `L2-005.4` case was added after its notice was built.
- **GREEN:** all pass. INP at 4× CPU with 200 offers: unit 88 ms, sort under 16 ms, filter 64 ms, drawer 128 ms.
- **Catalog:** Montanha's `hours` is now `null`, as `L2-021.4` records it; the old value was a remark, not hours.
- **Loading:** a store address opened before the catalog arrives shows the page skeleton, then the dossier. The mock's in-drawer skeleton needs the store's name, which only the catalog has.
- Steps 3–5: the MagicOS frame, mocks and design system already cover the dossier and were not changed.
- **Skills:** implementing-issues, implementing-incrementally, angular-developer.
