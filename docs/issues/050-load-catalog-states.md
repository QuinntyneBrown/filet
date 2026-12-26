# 050 — Load the catalog with loading, error and retry states

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #017, #018, #020

**Build step:** B02 Price catalog, schema and validator. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

The site fetches its own catalog, says it is loading, says so when it cannot, and recovers on "Retry", before any price view exists.

## Dependencies

- [#017 — Switch between light and dark themes](017-light-dark-theme.md)
- [#018 — Add routes, the not-found page and release guards](018-routes-guards-budgets.md)
- [#020 — Build the catalog reproducibly](020-catalog-build-command.md)

## Requirements

Split out of #023 and #046 because the B02 job asks for loading, error and retry states. Each criterion stays in one issue.

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build (criteria 3, 4)
- [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning) — Catalog delivery and versioning (criteria 2, 3)
- [L2-043](../specs/L2.md#l2-043-loading-state) — Loading state (criteria 1, 3)
- [L2-045](../specs/L2.md#l2-045-invalid-records) — Invalid records (criteria 1, 2)
- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry (criteria 1, 2)

## ATDD cases

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-043.1` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | Hold the catalog response. | Hero and list skeletons; region busy; "Loading verified prices" announced; no price. |
| `L2-043.3` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | Reduced motion while held. | No animation running. |
| `L2-045.1` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | Serve the catalog with one offer missing its price. | Notice "1 offer could not be shown"; the other 49 current offers are counted. #023 and #024 extend this to rows. |
| `L2-045.2` | Unit | `frontend/src/app/catalog/parse-catalog.spec.ts` | Missing store and other bad records. | Each is in `rejected`. |
| `L2-046.1` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | 404, 500, abort, invalid JSON and over 10 s. | Error text, "Retry", no price. |
| `L2-046.2` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | Serve the catalog and Retry by keyboard, with a window mark set. | Content appears; the mark survives, so no reload; focus on the heading. |
| `L2-038.2` | E2E, unit | `frontend/e2e/specs/catalog-load.spec.ts` | Serve `schemaVersion` 1.9 with an extra field. | It loads. |
| `L2-038.3` | E2E, unit | `frontend/e2e/specs/catalog-load.spec.ts` | Serve `schemaVersion` 2.0, then restore and ask again. | Load-error view and no offer; then it loads. |
| `L2-036.3` | E2E | `frontend/e2e/specs/catalog-load.spec.ts` | Record requests. | All `GET`, own files only, the catalog among them. |
| `L2-036.4` | Script | `tools/build/tests/output.test.ts` | Inspect the output. | The named catalog, fonts and art are present. |

### Initial failure (RED)

No catalog is requested, so there is no skeleton, error, Retry or count.

## Page objects and scenarios

- **Page and component objects:** `HomePage` (`frontend/e2e/pages/home.page.ts`).
- **Success:** The hashed catalog loads with only same-origin GETs, and the page states how many offers are current on the clock's date.
- **Error:** 404, 500, abort, bad JSON, 10 s of silence or another major version show an error and no price.
- **Recovery:** "Retry" loads the content without reloading the page.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks: [loading](../mocks/pages/home/loading.html), [error](../mocks/pages/home/error.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [invalid-record](../mocks/pages/home/invalid-record.html)

## Blockers

- Issue blockers: none open.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI) N/A — existing skeleton, banner, button and closed-shop styles are used
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Delivery (2026-12-26)

- `CatalogRepository` and `parseCatalog` in `frontend/src/app/catalog/`; `LoadingSkeleton` and `LoadError` components; the home view reads the injected `CLOCK` to count current, upcoming and lapsed offers.
- RED: `npm run test:unit` against a `parseCatalog` stub: 15 cases failed. `npx playwright test --config frontend/playwright.config.ts catalog-load` before the loader: all 13 cases failed on the missing skeleton, error and counts. `L2-036.4` failed with no catalog named.
- GREEN: unit 39 of 39; `npm run test:e2e:app` 44 of 44.
- One test correction: the first `L2-043.1` case held the response while running accessibility scans, outlasting the app's own 10 s limit. The scans are now two short tests; no assertion was removed.
- `app.spec.ts` now stubs `fetch` so it reads the loading view; its assertion is unchanged.
- Magic Patterns: the Home frame is in project `4QKLgrmmqXcN9Q9euLSFvN`; no design change.
- Mocks compared at 360, 768 and 1280 px in both themes. Loading and error match, apart from parts later issues own: the header unit switcher (#027), the "sticker price" button and form (#028, #046) and the filter ribbon (#032). Fixed during the comparison: the missing leaderboard heading.
- The ready view is a stated placeholder with counts and no price; the hero (#034) and the list (#024) replace it.
