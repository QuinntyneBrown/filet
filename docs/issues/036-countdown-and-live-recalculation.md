# 036 — Count down and recalculate when a flyer lapses

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days · **Depends on:** #029, #035

**Build step:** B07 Catch of the Week hero. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

The hero counts down, the page updates itself at expiry, and the calculator compares against the current hero.

## Dependencies

- [#029 — Validate calculator input and recover](029-calculator-validation.md)
- [#035 — Show the hero facts, saving and directions fast](035-hero-content-and-saving.md)

## Requirements

- [L2-004](../specs/L2.md#l2-004-flyer-countdown) — Flyer countdown (all criteria)
- [L2-010](../specs/L2.md#l2-010-truth-calculator-conversions) — Truth Calculator conversions (criteria 4)
- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time (criteria 4)
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-004.1` | E2E | `frontend/e2e/specs/hero-countdown.spec.ts` | Clock 2026-12-24 noon. | "Ends tonight · 12 h 0 min left". |
| `L2-004.2` | E2E | `frontend/e2e/specs/hero-countdown.spec.ts` | Hero ending on a later date. | Days, hours and end date. |
| `L2-004.3` | E2E | `frontend/e2e/specs/hero-countdown.spec.ts` | Clock 23:30 on the end date. | "30 min left". |
| `L2-004.4` | E2E | `frontend/e2e/specs/hero-countdown.spec.ts` | `page.clock.install`, then `runFor` past midnight with the page open. | Within 60 s of expiry the hero, rows and median change; the lapsed offer is not current. |
| `L2-004.5` | E2E | `frontend/e2e/specs/hero-countdown.spec.ts` | Windowless hero variant. | "Counter price · verified <date>"; no countdown. |
| `L2-010.4` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | Enter prices above, below and equal to the hero. | "higher", "lower" and "the same" with difference and percent. |
| `L2-032.4` | E2E | `frontend/e2e/specs/flyer-time.spec.ts` | Fix one instant and load in three `timezoneId` contexts. | Identical hero store, countdown, median text and row statuses. |
| `L2-053.3` | Manual | `docs/reviews/memory-profile.md` | Profile 10 minutes with countdown running. | Heap growth at most 5 MB; list not re-rendered per tick. |

### Initial failure (RED)

No countdown text exists; advancing the clock past midnight changes nothing; the calculator result has no "higher", "lower" or "the same" line.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Hero.countdown()`, `Calculator.versusHero()`, `Toasts`.
- **Success:** "Ends tonight · 12 h 0 min left" at noon Dec 24; calculator states the difference against the hero.
- **Error:** A windowless hero shows "Counter price · verified <date>"; a lapsed offer is never still shown as current.
- **Recovery:** Within 60 s of expiry the hero, list and median recalculate without reload.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md) and its [acceptance tests](../detailed-designs/catalog/offer-status/acceptance-tests.md)
- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Catch of the Week](../detailed-designs/discovery/catch-of-the-week/README.md) and its [acceptance tests](../detailed-designs/discovery/catch-of-the-week/acceptance-tests.md)
- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Magic Patterns: [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH). Mocks `pages/calculator`: [default](../mocks/pages/calculator/default.html), [focus-rings](../mocks/pages/calculator/focus-rings.html), [invalid](../mocks/pages/calculator/invalid.html), [no-current-deal](../mocks/pages/calculator/no-current-deal.html), [result-fillets](../mocks/pages/calculator/result-fillets.html), [result-pack](../mocks/pages/calculator/result-pack.html), [result-yield](../mocks/pages/calculator/result-yield.html), [unit-100g](../mocks/pages/calculator/unit-100g.html), [unit-lb](../mocks/pages/calculator/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/toast`: [back-online](../mocks/notifications/toast/back-online.html), [compare-added](../mocks/notifications/toast/compare-added.html), [copied](../mocks/notifications/toast/copied.html), [danger](../mocks/notifications/toast/danger.html), [deal-lapsed](../mocks/notifications/toast/deal-lapsed.html), [info](../mocks/notifications/toast/info.html), [stacked](../mocks/notifications/toast/stacked.html), [success](../mocks/notifications/toast/success.html), [warning](../mocks/notifications/toast/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [hero-slab](../design-system/components/hero-slab.html), [progress-bar](../design-system/components/progress-bar.html), [toast](../design-system/components/toast.html), [verdict](../design-system/components/verdict.html)
- Patterns: [feedback](../design-system/patterns/feedback.html), [notifications](../design-system/patterns/notifications.html)

## Blockers

- Issue blockers: #029, #035.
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

**Built (2026-12-26).**

- Countdown, midnight recalculation, the calculator's comparison and the time-zone check are covered by `hero-countdown.spec.ts`, `flyer-time.spec.ts` and `truth-calculator.spec.ts`. Before the code, 11 cases failed because the countdown and comparison line did not exist; "no hero, no comparison" passed from the start.
- `L2-053.3`: [memory profile](../reviews/memory-profile.md), scripted over the running build rather than driven by hand.
- Steps 3 to 5 needed no change: the countdown and verdict were already in Magic Patterns, the mocks and the design system.
- No toast announces a lapse. No criterion in scope asks for one; the `deal-lapsed` mock is unbuilt.

- `L2-053.3` is a recorded manual memory profile.
- Use `page.clock`; never sleep.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
