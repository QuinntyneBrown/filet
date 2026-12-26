# 035 — Show the hero facts, saving and directions fast

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 3 days · **Depends on:** #034

**Build step:** B07 Catch of the Week hero. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

On phone or desktop the shopper sees store, $/kg, saving, proof and directions immediately.

## Dependencies

- [#034 — Select the Catch of the Week](034-hero-selection.md)

## Requirements

- [L2-002](../specs/L2.md#l2-002-catch-of-the-week-content) — Catch of the Week content (all criteria)
- [L2-003](../specs/L2.md#l2-003-savings-against-the-mississauga-median) — Savings against the Mississauga median (all criteria)
- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout (criteria 4)
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance (criteria 1, 2)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-002.1` | E2E | `frontend/e2e/specs/hero-content.spec.ts` | Load on 2026-12-24. | `$19.58/kg`, `$3.33 / 170g`, "Fresh fillet", "Atlantic", "Farmed", "8–11 min drive (estimate)", "Verified on Dec 24, 2026" linking to the source. |
| `L2-002.2` | E2E | `frontend/e2e/specs/hero-content.spec.ts` | Select `$/lb`. | Main price `$8.88/lb`; `$19.58/kg` still shown. |
| `L2-002.3` | E2E | `frontend/e2e/specs/hero-content.spec.ts` | Viewports 360×640 and 1280×720. | Store, `$/kg` and "Catch of the Week" are each fully in the viewport before any scroll. |
| `L2-002.4` | E2E | `frontend/e2e/specs/hero-content.spec.ts` | Activate each directions link and capture the popup request. | New tab; origin `L5A 4E6`; destination is the store address. |
| `L2-002.5` | E2E | `frontend/e2e/specs/hero-content.spec.ts` | Hero variant without origin. | "Origin not stated". |
| `L2-003.1` | E2E | `frontend/e2e/specs/hero-saving.spec.ts` | Load on 2026-12-24. | "15.3% below the Mississauga fresh fillet median of $23.13/kg (18 offers)". |
| `L2-003.2` | E2E | `frontend/e2e/specs/hero-saving.spec.ts` | Clock 2026-12-25. | `18.3%`, `$24.23/kg`, 7 offers. |
| `L2-003.3` | E2E | `frontend/e2e/specs/hero-saving.spec.ts` | Variant with two qualifying offers. | No saving or median text. |
| `L2-003.4` | E2E | `frontend/e2e/specs/hero-saving.spec.ts` | Variant where all qualifying offers share one price. | No saving claim. |
| `L2-051.4` | E2E | `frontend/e2e/specs/responsive.spec.ts` | 1200px and wider. | Multi-column hero; readable measure. |
| `L2-052.1` | E2E | `frontend/e2e/perf/load.perf.ts` | Throttled profile at 360px and 1280px, 5 runs. | Median hero store and `$/kg` visible within 3.0 s. |
| `L2-052.2` | E2E | `frontend/e2e/perf/load.perf.ts` | Same runs with performance observers. | LCP at most 2.5 s, CLS 0.1, TBT 200 ms. |

### Initial failure (RED)

The hero shows only store and price: no serving cost, badges, drive estimate, verified date, median sentence or directions links, and no load-time budget check.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Hero` (pricePerKg, mainPrice, badge, saving, directions, sourceLink).
- **Success:** All facts and the `15.3%` / `$23.13` (18 offers) sentence are visible; store and `$/kg` paint within 3.0 s on the mid-range profile.
- **Error:** With fewer than three comparable offers or no positive saving, no claim is made; missing origin reads "Origin not stated".
- **Recovery:** When eligible offers return, the saving is recalculated.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Catch of the Week](../detailed-designs/discovery/catch-of-the-week/README.md) and its [acceptance tests](../detailed-designs/discovery/catch-of-the-week/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [hero-slab](../design-system/components/hero-slab.html), [price-ledger](../design-system/components/price-ledger.html), [badge](../design-system/components/badge.html), [button](../design-system/components/button.html), [link](../design-system/components/link.html), [verdict](../design-system/components/verdict.html)
- Foundations: [typography](../design-system/foundations/typography.html), [responsive](../design-system/foundations/responsive.html)

## Blockers

- Issue blockers: #034.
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

**Blocking time (2026-12-26).** The perf case read the measures as soon as the network went quiet, often before the list was drawn, so it reported anything from 0 to about 610 ms. It now waits for the whole page and for a first contentful paint. That failed every run at 812 ms (360px) and 641 ms (1280px). The fix:

- The first render waits up to 100 ms for the preloaded catalog, so the catch is in the first paint instead of replacing a skeleton in a second long task.
- The list is built after the web fonts (or 1.5 s), in small tasks: the offers, the controls, then two rows at a time.
- Toronto date answers are remembered, so each offer does not ask the time-zone database again.
- "Show expired and stale offers" and "Check a sticker price" wait for their target if it is not built yet.

After the fix `npm run test:perf` reported medians of 57 to 95 ms over four runs on this host.

- Performance runs are median of 5 and separate from functional specs.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
