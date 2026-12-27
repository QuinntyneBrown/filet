# 046 — Recover from load failures and going offline

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #034, #039, #044

**Build step:** B12 Offline, error and focus states. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

When prices cannot load the shopper sees why and can retry; loaded prices stay usable offline.

## Dependencies

- [#034 — Select the Catch of the Week](034-hero-selection.md)
- [#039 — Plot stores on the neighbourhood radar](039-neighbourhood-radar.md)
- [#044 — Open the proof behind any price](044-price-provenance.md)

## Requirements

- [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry) — Load failure, offline and retry (criteria 3, 4, 5; #050 built the error view and Retry)
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-046.3` | E2E | `frontend/e2e/specs/load-failure.spec.ts` | Fail the catalog while offline, then go online. | Says offline; exactly one automatic retry. |
| `L2-046.4` | E2E | `frontend/e2e/specs/load-failure.spec.ts` | Load, wait for the preloaded chunks, go offline, then open the comparator, list, guide, deal card and radar. | Each view works; offline indicator shown; an unopened proof image reads "Proof image unavailable offline". |
| `L2-046.5` | E2E | `frontend/e2e/specs/load-failure.spec.ts` | Fault one section in the `e2e` build. | That section shows a recoverable message; others work. |
| `L2-059.3` | E2E | `frontend/e2e/specs/diagnostics.spec.ts` | Force a load failure and a storage failure. | One console message each, naming the failure, without stored content. |

### Initial failure (RED)

A failed, invalid or slow catalog leaves skeletons for ever: no error text, "Retry", offline indicator or section fallback, and nothing is logged once.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `LoadError` (message, retry), `OfflineIndicator`, `SectionError`, `Toasts`.
- **Success:** Loaded content keeps working offline with an indicator.
- **Error:** 404, 500, abort, bad JSON, 10 s timeout and a wrong major version show the error and no price; one section failure leaves the rest working.
- **Recovery:** "Retry" or returning connectivity loads content without a page reload.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF). Mocks `pages/radar`: [default](../mocks/pages/radar/default.html), [error](../mocks/pages/radar/error.html), [focus-rings](../mocks/pages/radar/focus-rings.html), [loading](../mocks/pages/radar/loading.html), [unit-100g](../mocks/pages/radar/unit-100g.html), [unit-lb](../mocks/pages/radar/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/toast`: [back-online](../mocks/notifications/toast/back-online.html), [compare-added](../mocks/notifications/toast/compare-added.html), [copied](../mocks/notifications/toast/copied.html), [danger](../mocks/notifications/toast/danger.html), [deal-lapsed](../mocks/notifications/toast/deal-lapsed.html), [info](../mocks/notifications/toast/info.html), [stacked](../mocks/notifications/toast/stacked.html), [success](../mocks/notifications/toast/success.html), [warning](../mocks/notifications/toast/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [error-page](../design-system/components/error-page.html), [inline-message](../design-system/components/inline-message.html), [banner](../design-system/components/banner.html), [button](../design-system/components/button.html), [sticker-sum](../design-system/components/sticker-sum.html), [toast](../design-system/components/toast.html)
- Patterns: [feedback](../design-system/patterns/feedback.html), [notifications](../design-system/patterns/notifications.html)
- Foundations: [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #034, #039, #044.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated — added L2-046.6 (the sticker sum on the error view, drawn in the mocks)
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — existing mocks and frames cover the states; no new design needed
- [x] 4. HTML mocks match the design (UI) — N/A: mocks already exist
- [x] 5. Design system updated (UI) — N/A: no new component style or token
- [x] 6. Detailed design written (exists; update it if the build differs) — resilience design updated
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Result (2026-12-26)

- Added criterion `L2-046.6`: with no catalog, a typed price per lb or 100 g is turned into $/kg (`frontend/e2e/specs/load-failure.spec.ts`).
- RED before production code: the six cases for `L2-046.3` to `.6` and `L2-059.3` failed on the missing offline text, readiness mark, section fallback, sticker field and log lines.
- GREEN: `npx playwright test --config frontend/playwright.config.ts specs/load-failure specs/diagnostics`.
- `L2-046.5` faults the production build itself (an init script breaks `Intl.ListFormat`, which only the catch uses), so no `e2e` build flag was added.
- Sections use Angular `@boundary`; the catch, list, radar and calculator each have their own.

## Follow-up (2026-12-27)

Comparing with the mocks showed the offline-at-load view without its drawing: the image was requested only after the signal had gone. `L2-046.3` (`frontend/e2e/specs/load-failure.spec.ts`) now measures it in both themes: RED, width 0; GREEN after the two drawings were built into the error view from the same files in `public/art/`.
