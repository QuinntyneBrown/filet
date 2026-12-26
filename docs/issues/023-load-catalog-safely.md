# 023 — Load the catalog safely and show a loading state

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #050

**Build step:** B03 Live price leaderboard. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

The site fetches its own current catalog, shows honest skeletons while waiting and excludes any bad record without breaking.

## Dependencies

- [#050 — Load the catalog with loading, error and retry states](050-load-catalog-states.md)

## Requirements

- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state (criteria 2)
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records (criteria 3)

The loader, its loading and error states and the invalid-record notice were built by [#050](050-load-catalog-states.md).

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-045.3` | E2E | `frontend/e2e/specs/invalid-records.spec.ts` | Corrupt the cheapest fillet and load on 2026-12-24. | Hero, median, scores and counts equal those of a catalog without that offer. |
| `L2-043.2` | E2E | `frontend/e2e/specs/loading.spec.ts` | Release it with layout-shift and text observers. | CLS within 0.1; no placeholder price digits at any time. |

### Initial failure (RED)

No request for a catalog is made: the held-response test sees no skeleton or busy region, the altered catalogs change nothing and no exclusion notice appears.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Skeleton.region()`, `Notices.all()`, `HomePage` (open with a routed catalog).
- **Success:** The hashed catalog loads with only same-origin GETs; fonts and images come from the build.
- **Error:** An invalid offer or missing store is excluded with "1 offer could not be shown" and affects no count.
- **Recovery:** A rebuilt catalog is fetched by a returning visitor; a higher minor version still loads.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [skeleton](../design-system/components/skeleton.html), [spinner](../design-system/components/spinner.html), [banner](../design-system/components/banner.html), [inline-message](../design-system/components/inline-message.html)
- Patterns: [feedback](../design-system/patterns/feedback.html), [notifications](../design-system/patterns/notifications.html)
- Foundations: [motion](../design-system/foundations/motion.html)

## Blockers

- Issue blockers: #017, #018, #020.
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

- Failed and wrong-major-version loads are #046.
- At this step `L2-045.3` is asserted on the parsed offer set and counts; #031 and #034 extend it to scores, hero and median. #034 adds the hero skeleton to `L2-043`.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- New `Leaderboard` component (heading and count of current offers) replaces the "not on this page yet" placeholder. The home view now holds at least a screen's height, so the footer is not painted and then pushed away.
- `L2-043.2`, `frontend/e2e/specs/loading.spec.ts`; `L2-045.3`, `frontend/e2e/specs/invalid-records.spec.ts`. `L2-045.3` is asserted on counts and board text here; #024 adds rows and ranks, #031 scores, #034 hero and median.
- RED: `npm run build && npx playwright test --config frontend/playwright.config.ts loading.spec invalid-records`: both failed, no `board-count` element. With the count added, `L2-043.2` still failed on layout shift 0.25, then 0.125 (the footer moving).
- GREEN: same command; `L2-043.2` passed 8 of 8 repeats. Regression: the app browser suite 46 of 46.
- Test correction: the first digit check also matched the skeleton's "170g serving" label. It now looks for price figures (a `$` or a figure with cents).
- The initial failure described above was already covered by #050, which built the loader.
- Magic Patterns: the Leaderboard frame is in project `4QKLgrmmqXcN9Q9euLSFvN`; no design change. Mock comparison for the board is recorded under #024.
