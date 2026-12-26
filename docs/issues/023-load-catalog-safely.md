# 023 — Load the catalog safely and show a loading state

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #017, #018, #020

**Build step:** B03 Live price leaderboard. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

The site fetches its own current catalog, shows honest skeletons while waiting and excludes any bad record without breaking.

## Dependencies

- [#017 — Switch between light and dark themes](017-light-dark-theme.md)
- [#018 — Add routes, the not-found page and release guards](018-routes-guards-budgets.md)
- [#020 — Build the catalog reproducibly](020-catalog-build-command.md)

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build (criteria 3, 4)
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning (criteria 1, 2)
- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state (all criteria)
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-038.1` | Script | `tools/catalog/tests/commands.test.ts` | Build, change one price, build again. | File name and manifest differ; the old name is not referenced. |
| `L2-038.2` | E2E | `frontend/e2e/specs/catalog-version.spec.ts` | Serve `schemaVersion` 1.9 with an extra optional field. | Offers render. |
| `L2-045.1` | E2E | `frontend/e2e/specs/invalid-records.spec.ts` | Serve the fixture with one offer missing its price. | Notice "1 offer could not be shown"; other rows present. |
| `L2-045.2` | Unit | `frontend/src/app/catalog/parse-catalog.spec.ts` | Parse an offer whose `storeId` does not exist. | Offer is in `rejected`. |
| `L2-045.3` | E2E | `frontend/e2e/specs/invalid-records.spec.ts` | Corrupt the cheapest fillet and load on 2026-12-24. | Hero, median, scores and counts equal those of a catalog without that offer. |
| `L2-043.1` | E2E | `frontend/e2e/specs/loading.spec.ts` | Hold the catalog response. | Hero and list skeletons; region busy; "Loading verified prices" announced. |
| `L2-043.2` | E2E | `frontend/e2e/specs/loading.spec.ts` | Release it with layout-shift and text observers. | CLS within 0.1; no placeholder price digits at any time. |
| `L2-043.3` | E2E | `frontend/e2e/specs/loading.spec.ts` | Reduced motion while held. | No animation running. |
| `L2-036.3` | E2E | `frontend/e2e/specs/static.spec.ts` | Record requests across a session. | All `GET`, own files only. |
| `L2-036.4` | Script | `tools/build/tests/output.test.ts` | Inspect output and referenced URLs. | Catalog, fonts and images present. |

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

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written (exists; update it if the build differs)
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Failed and wrong-major-version loads are #046.
- At this step `L2-045.3` is asserted on the parsed offer set and counts; #031 and #034 extend it to scores, hero and median. #034 adds the hero skeleton to `L2-043`.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
