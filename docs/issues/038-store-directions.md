# 038 — Label travel times and link directions

**Status:** Completed · **Type:** Slice · **Journey:** J06 · **Effort:** 2 days · **Depends on:** #035, #037

**Build step:** B08 Store radar and dossier drawer. **Epic:** [006 — Get to the store](006-epic-get-to-the-store.md)

## Goal

Every store offers Google and Apple Maps directions from L5A 4E6, with distances and estimates labelled truthfully.

## Dependencies

- [#035 — Show the hero facts, saving and directions fast](035-hero-content-and-saving.md)
- [#037 — Open a store dossier by link or click](037-store-dossier.md)

## Requirements

- [L2-022](../specs/L2.md#l2-022-directions) — Directions (all criteria)
- [L2-023](../specs/L2.md#l2-023-distance-and-travel-time-labelling) — Distance and travel-time labelling (criteria 1, 2)
- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties (criteria 2)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-022.1` | E2E | `frontend/e2e/specs/directions.spec.ts` | Every dossier Google link. | Google URL with the origin and encoded address. |
| `L2-022.2` | E2E | `frontend/e2e/specs/directions.spec.ts` | Every dossier Apple link. | Apple URL with the same origin and destination. |
| `L2-022.3` | E2E | `frontend/e2e/specs/directions.spec.ts` | Activate a link and capture the popup. | New tab, `rel` set, name includes store and provider. |
| `L2-022.4` | E2E | `frontend/e2e/specs/directions.spec.ts` | Instrument `navigator.geolocation` and `permissions` before load. | Never called. |
| `L2-023.1` | E2E | `frontend/e2e/specs/distance-labels.spec.ts` | Read drive and transit times in all views. | Catalog range followed by "(estimate)". |
| `L2-023.2` | E2E | `frontend/e2e/specs/distance-labels.spec.ts` | Read distances in rows and filters. | Driving km to two decimals, not labelled straight-line. |
| `L2-055.2` | E2E | `frontend/e2e/specs/privacy.spec.ts` | Collect every external link. | `rel` set; no visitor data in URL. |

### Initial failure (RED)

Outside the hero no store has map links; times are not consistently suffixed "(estimate)" and the external-link audit has no store links to pass.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Directions` component (link by provider), `Leaderboard.distance()`.
- **Success:** Each link opens a new tab with the right origin, encoded destination, accessible name and `rel="noopener noreferrer"`.
- **Error:** No location permission is ever requested and no visitor data is in a URL.
- **Recovery:** A blocked popup leaves a normal link that can be opened again.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Store radar and store dossier](../detailed-designs/stores/radar-dossier/README.md) and its [acceptance tests](../detailed-designs/stores/radar-dossier/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Magic Patterns: [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG). Mocks `dialogs/dossier`: [closure-note](../mocks/dialogs/dossier/closure-note.html), [default](../mocks/dialogs/dossier/default.html), [expired](../mocks/dialogs/dossier/expired.html), [hours-not-published](../mocks/dialogs/dossier/hours-not-published.html), [loading](../mocks/dialogs/dossier/loading.html), [no-price](../mocks/dialogs/dossier/no-price.html), [no-weekly-flyer](../mocks/dialogs/dossier/no-weekly-flyer.html), [starting-soon](../mocks/dialogs/dossier/starting-soon.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [button](../design-system/components/button.html), [link](../design-system/components/link.html), [button-group](../design-system/components/button-group.html), [drawer](../design-system/components/drawer.html)
- Foundations: [content](../design-system/foundations/content.html), [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #035, #037.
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

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Result

Verified on 2026-12-26 against the production build.

- **Tests:** `directions.spec.ts`, `distance-labels.spec.ts` (`L2-023.1`, `.2`), `privacy.spec.ts` (`L2-055.2`).
- **RED:** 6 failed and 3 passed before the code. `L2-023.1` already passed, because #035 and #037 added the "(estimate)" wording; `L2-055.1` and `.3` are earlier behaviour.
- **GREEN:** all pass.
- **Distances:** rows, the no-match suggestions and dossiers now show two decimals, as `L2-023.2` requires. Three existing expectations were updated to match. The HTML mocks still print one decimal in leaderboard rows; the specification decides.
- Steps 3–5: the MagicOS frame, mocks and design system already cover the links and were not changed.
- **Skills:** implementing-issues, implementing-incrementally, angular-developer.
