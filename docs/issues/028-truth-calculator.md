# 028 — Turn a flyer price into true cost

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 2 days · **Depends on:** #027

**Build step:** B04 Unit switcher and Truth Calculator. **Epic:** [008 — Check flyer math](008-epic-check-flyer-math.md)

## Goal

A shopper enters any flyer price and sees $/kg, $/lb, $/100g and serving cost at once.

## Dependencies

- [#027 — Switch every price between lb, kg and 100 g](027-unit-switcher.md)

## Requirements

- [L2-010](../specs/L2.md#l2-010-truth-calculator-conversions) — Truth Calculator conversions (criteria 1, 2, 3, 5, 6)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-010.1` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | 4.99 per pack of 113 g. | `$44.16/kg`, `$20.03/lb`, `$4.42/100g`, `$7.51` per serving. |
| `L2-010.2` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | 12.00 for 2 fillets of 170 g. | `$35.29/kg`, `$6.00` per serving. |
| `L2-010.3` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | 4.79 per lb with yield 62. | `$10.56/kg` as bought, `$17.03/kg` edible. |
| `L2-010.5` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | Select a catalog preset. | Inputs fill; source link and verification date shown. |
| `L2-010.6` | E2E | `frontend/e2e/specs/truth-calculator.spec.ts` | Edit a field after a result, pressing no button. | Result changes within 100 ms. |

### Initial failure (RED)

The home page has no calculator: the price and basis fields do not exist, so no `$44.16/kg` result appears.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Calculator` (price, basis, pack, fillets, yield, preset, results).
- **Success:** Per pack, per fillets and yield examples give the specified figures as the shopper types.
- **Error:** With fields incomplete no result is shown.
- **Recovery:** Completing or changing the inputs, or picking a preset, updates the result with its source named.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Magic Patterns: [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH). Mocks `pages/calculator`: [default](../mocks/pages/calculator/default.html), [focus-rings](../mocks/pages/calculator/focus-rings.html), [invalid](../mocks/pages/calculator/invalid.html), [no-current-deal](../mocks/pages/calculator/no-current-deal.html), [result-fillets](../mocks/pages/calculator/result-fillets.html), [result-pack](../mocks/pages/calculator/result-pack.html), [result-yield](../mocks/pages/calculator/result-yield.html), [unit-100g](../mocks/pages/calculator/unit-100g.html), [unit-lb](../mocks/pages/calculator/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [truth-calculator](../design-system/components/truth-calculator.html), [text-field](../design-system/components/text-field.html), [select](../design-system/components/select.html), [form-field](../design-system/components/form-field.html), [button-group](../design-system/components/button-group.html), [verdict](../design-system/components/verdict.html)
- Patterns: [forms](../design-system/patterns/forms.html)
- Foundations: [typography](../design-system/foundations/typography.html)

## Blockers

- Issue blockers: #027.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): "Truth Calculator" screen in project `4QKLgrmmqXcN9Q9euLSFvN`
- [x] 4. HTML mocks match the design (UI): existing `pages/calculator` mocks
- [x] 5. Design system updated (UI) N/A — existing calculator, field, chip and empty-state styles are used
- [x] 6. Detailed design written (updated where the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- The comparison with the hero (`L2-010.4`) is #036.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `truth-calculator/` is the `#calculator` section of the home page, an Angular signal form; `domain/calculator.ts` does the exact arithmetic with the same conversion as the board; `calculator-presets.ts` builds the examples from the catalog.
- Tests: `L2-010.1`, `.2`, `.3`, `.5`, `.6` in `frontend/e2e/specs/truth-calculator.spec.ts`. Page object `Calculator`.
- RED: `npm run build && npx playwright test --config frontend/playwright.config.ts truth-calculator` with the calculator left off the home page: 15 of 15 (this file and #029's) failed, no "Truth Calculator" region.
- GREEN: `... truth-calculator unit-switcher`: 23 of 23.
- The whole-salmon example leaves yield empty: the catalog records no sourced yield for that offer, so none is filled in. The mock shows 62, which the shopper can type (`L2-010.3`).
- The result always heads with $/kg and writes out $/lb, $/100g and the serving (`L2-010`); the header unit does not change it.
- Compared with mocks `pages/calculator` (`default`, `result-pack`, `invalid`) at 360, 768 and 1280 px in both themes. Absent by plan: the comparison with the Catch of the Week (`L2-010.4`, #036).
