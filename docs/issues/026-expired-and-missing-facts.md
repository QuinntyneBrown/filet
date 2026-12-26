# 026 — Label expired offers and unknown facts honestly

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 1 day · **Depends on:** #024

**Build step:** B03 Live price leaderboard. **Epic:** [004 — Verify a price](004-epic-verify-a-price.md)

## Goal

Lapsed offers stay hidden until asked for, show clear labels, and nothing unknown is presented as fact.

## Dependencies

- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)

## Requirements

- [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer) — Verification provenance on every offer (criteria 3)
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings (criteria 1, 2, 3)
- [L2-033](../specs/L2.md#l2-033-staleness-of-prices-without-a-flyer-window) — Staleness of prices without a flyer window (the browser part of criteria 2 and 3; #021 covers the status)
- [L2-035](../specs/L2.md#l2-035-no-invented-or-unsupported-facts) — No invented or unsupported facts (criteria 1, 4)
- [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics) — Build and data diagnostics (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-030.1` | E2E | `frontend/e2e/specs/stale-warnings.spec.ts` | Load on 2026-12-24. | Lapsed excluded; control states the count. |
| `L2-030.2` | E2E | `frontend/e2e/specs/stale-warnings.spec.ts` | Turn the control on, then off. | Badges with text and icon; no rank or score; hidden again when off. |
| `L2-030.3` | E2E | `frontend/e2e/specs/stale-warnings.spec.ts` | Show the T&T steak on 2026-12-24. | Reads expired. |
| `L2-033.2` | E2E | `frontend/e2e/specs/staleness.spec.ts` | Fix `2027-01-01T00:00:00-05:00` and reveal lapsed offers. | Badge "Stale — verified Dec 24, 2026"; no rank or score; not in hero or median. |
| `L2-033.3` | E2E | `frontend/e2e/specs/staleness.spec.ts` | Clock 2027-01-01 noon; read the Farm Boy smoked offer. | Current, and its row and provenance read "Verified 8 days ago". |
| `L2-029.3` | E2E | `frontend/e2e/specs/provenance.spec.ts` | Activate a source link. | New tab with `rel="noopener noreferrer"`. |
| `L2-035.1` | E2E | `frontend/e2e/specs/unsupported-facts.spec.ts` | Open a dossier and rows with unknown origin, harvest and hours. | Text reads "Not stated", "Unspecified" or "Not published"; no zero or guess. |
| `L2-035.4` | E2E | `frontend/e2e/specs/unsupported-facts.spec.ts` | Clock 2026-12-25 noon; view the Sobeys loyalty offer. | The loyalty condition is stated beside the price. |
| `L2-059.1` | E2E | `frontend/e2e/specs/diagnostics.spec.ts` | Read the footer on each route. | Edition, revision, schema version and verification date. |

### Initial failure (RED)

No control states how many offers lapsed; revealing is impossible, so no "Expired Dec 21" or "Stale — verified" badge exists; the footer lacks schema version and verification date.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Leaderboard.showLapsed()`, `Leaderboard.hideLapsed()`, `Footer.buildLine()`.
- **Success:** The control reveals expired and stale offers with an icon and text badge and no rank or score; the footer names edition, revision, schema and date.
- **Error:** The T&T steak reads expired although its parent flyer still runs; unknown values read "Not stated" or "Unspecified".
- **Recovery:** Hiding lapsed offers restores the current list.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Detailed design: [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-verification/README.md) and its [acceptance tests](../detailed-designs/trust/guide-verification/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [lapsed-card](../design-system/components/lapsed-card.html), [badge](../design-system/components/badge.html), [link](../design-system/components/link.html), [footer](../design-system/components/footer.html)
- Patterns: [content](../design-system/patterns/content.html), [feedback](../design-system/patterns/feedback.html)
- Foundations: [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #024.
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

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
