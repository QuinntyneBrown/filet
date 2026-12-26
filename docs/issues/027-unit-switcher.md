# 027 — Switch every price between lb, kg and 100 g

**Status:** Completed · **Type:** Slice · **Journey:** J05 · **Effort:** 2 days · **Depends on:** #024

**Build step:** B04 Unit switcher and Truth Calculator. **Epic:** [005 — Switch price units](005-epic-switch-price-units.md)

## Goal

One control changes every price on the site, is remembered, and repairs a bad stored choice with a notice.

## Dependencies

- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)

## Requirements

- [L2-008](../specs/L2.md#l2-008-instant-unit-switcher) — Instant unit switcher (all criteria)
- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state (criteria 1, 2, 4)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-008.1` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | Select each unit and read the `$8.88/lb` offer. | `$8.88/lb`, `$19.58/kg`, `$1.96/100g`. |
| `L2-008.2` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | Select `$/lb`; visit hero, leaderboard, dossier, comparator, shortlist and deal card. | Every unit price is named `/lb`; the hero also keeps `$/kg`. |
| `L2-008.3` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | 200-offer variant, 4× CPU; switch unit while recording requests. | Visible prices change within 100 ms, measured in-page from input event to next frame; no request. |
| `L2-008.4` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | Choose `$/100g` and reload. | `$/100g` is selected. |
| `L2-008.5` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | Collect computed styles of price, weight, score, distance and countdown elements. | Each includes `tabular-nums`. |
| `L2-008.6` | E2E | `frontend/e2e/specs/unit-switcher.spec.ts` | Focus the group and press arrow keys. | Selection moves, prices follow, and the live region names the unit. |
| `L2-041.1` | E2E | `frontend/e2e/specs/storage-repair.spec.ts` | Seed valid values and reload. | All restored. |
| `L2-041.2` | E2E | `frontend/e2e/specs/storage-repair.spec.ts` | Seed each corrupt case in one key. | Only that key resets; rewritten; notice names it. |
| `L2-041.4` | E2E | `frontend/e2e/specs/storage-repair.spec.ts` | Reload after repair. | No notice. |

### Initial failure (RED)

There is no "Price unit" control: prices stay in `$/kg`, arrow keys do nothing, nothing is stored and a corrupted value gives no notice.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `UnitSwitcher` (select, current, announcement), `Leaderboard.price()`, `Notices`.
- **Success:** An `$8.88/lb` offer reads `$8.88/lb`, `$19.58/kg` and `$1.96/100g`, within 100 ms for 200 offers at 4× CPU, with tabular numerals.
- **Error:** Unparsable, unknown or old-version stored values reset to default with a notice naming them.
- **Recovery:** After repair a reload shows no notice and the next choice persists.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [button-group](../design-system/components/button-group.html), [top-bar](../design-system/components/top-bar.html), [banner](../design-system/components/banner.html)
- Patterns: [forms](../design-system/patterns/forms.html)
- Foundations: [typography](../design-system/foundations/typography.html), [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #024.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): "Leaderboard" and "Notifications" screens in project `4QKLgrmmqXcN9Q9euLSFvN`
- [x] 4. HTML mocks match the design (UI): existing `unit-lb`, `unit-100g` and `storage-reset` mocks
- [x] 5. Design system updated (UI) N/A — existing segmented control and banner styles are used
- [x] 6. Detailed design written (updated where the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Introduces the `DeviceStorage` service. Each later price view (#034, #037, #041, #042, #043) extends the `L2-008.2` spec.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `unit-switcher/` is the header radio group; `units/unit-store.ts` holds the unit; `core/device-storage.ts` and `core/codecs.ts` are the only code that touches `localStorage`; `notice-area/` names what was reset. The theme is now stored in the same `{v: 1, value}` envelope, and `theme-init.js` reads it.
- Tests: `L2-008.1`–`.6` in `frontend/e2e/specs/unit-switcher.spec.ts`; `L2-041.1`, `.2`, `.4` in `storage-repair.spec.ts`. Page objects `UnitSwitcher`, `Notices`, `Leaderboard`.
- RED: `npm run build && npx playwright test --config frontend/playwright.config.ts unit-switcher storage-repair`: 14 of 14 failed, with no "Price unit" group and no storage notice.
- GREEN: the same command, 24 of 24 after the corrupt cases were split into one test each (one test per key passed the 30 s limit). The `L2-008.2` case first matched the "Cheapest per kg" ranking label, which the mock keeps in every unit; it now looks only at prices and at "/kg".
- Two earlier assertions changed with the stored format: `L2-042.1` (E2E) and the `ThemeStore` unit test now expect the envelope.
- `L2-008.2` covers the views that exist: the leaderboard. The hero, dossier, comparator, shortlist and deal card extend the same spec (#034, #037, #041, #042, #043).
- Compared with mocks `pages/leaderboard/unit-lb` at 360, 768 and 1280 px in both themes. Absent by plan: scores, filter ribbon and sort dock.
