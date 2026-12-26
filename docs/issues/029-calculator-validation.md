# 029 — Validate calculator input and recover

**Status:** Completed · **Type:** Slice · **Journey:** J08 · **Effort:** 1 day · **Depends on:** #028

**Build step:** B04 Unit switcher and Truth Calculator. **Epic:** [008 — Check flyer math](008-epic-check-flyer-math.md)

## Goal

Bad input is explained next to its field and never produces a number.

## Dependencies

- [#028 — Turn a flyer price into true cost](028-truth-calculator.md)

## Requirements

- [L2-011](../specs/L2.md#l2-011-truth-calculator-validation-and-recovery) — Truth Calculator validation and recovery (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-011.1` | E2E | `frontend/e2e/specs/truth-calculator-validation.spec.ts` | Enter empty, 0, -1, `abc`, `4,99`, 10000.01 and 1.999. | Message names field and range; field invalid and described by it; no result. |
| `L2-011.2` | E2E | `frontend/e2e/specs/truth-calculator-validation.spec.ts` | Correct the invalid field. | Message gone, result shown. |
| `L2-011.3` | Unit | `frontend/src/app/domain/calculator-input.spec.ts` | Each limit and the value just beyond it for price, weight, count and yield. | First accepted, second rejected; `$` and spaces ignored. |
| `L2-011.4` | E2E | `frontend/e2e/specs/truth-calculator-validation.spec.ts` | Leave yield empty. | No edible line and no error. |
| `L2-011.5` | E2E | `frontend/e2e/specs/truth-calculator-validation.spec.ts` | Type `<img src=x onerror=...>` while watching dialogs and console. | Invalid message; nothing executes; no console error. |

### Initial failure (RED)

Invalid values leave no inline message or invalid state, and limit-plus-one values are accepted.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Calculator.error(field)`, `Calculator.isInvalid(field)`.
- **Success:** Each limit value is accepted and an empty yield raises no error.
- **Error:** Empty, negative, comma-decimal, over-precise, over-limit and markup inputs show a message naming the range and no result; nothing executes.
- **Recovery:** Correcting the field clears the message and shows the result.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Magic Patterns: [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH). Mocks `pages/calculator`: [default](../mocks/pages/calculator/default.html), [focus-rings](../mocks/pages/calculator/focus-rings.html), [invalid](../mocks/pages/calculator/invalid.html), [no-current-deal](../mocks/pages/calculator/no-current-deal.html), [result-fillets](../mocks/pages/calculator/result-fillets.html), [result-pack](../mocks/pages/calculator/result-pack.html), [result-yield](../mocks/pages/calculator/result-yield.html), [unit-100g](../mocks/pages/calculator/unit-100g.html), [unit-lb](../mocks/pages/calculator/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [truth-calculator](../design-system/components/truth-calculator.html), [form-field](../design-system/components/form-field.html), [text-field](../design-system/components/text-field.html), [inline-message](../design-system/components/inline-message.html)
- Patterns: [forms](../design-system/patterns/forms.html), [feedback](../design-system/patterns/feedback.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html), [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #028.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): "Truth Calculator" screen in project `4QKLgrmmqXcN9Q9euLSFvN`
- [x] 4. HTML mocks match the design (UI): existing `pages/calculator/invalid` mock
- [x] 5. Design system updated (UI) N/A — existing calculator, field, chip and empty-state styles are used
- [x] 6. Detailed design written (updated where the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Delivery (2026-12-26)

- `domain/calculator-input.ts` matches typed text against a strict pattern and each range; nothing is evaluated or rendered as markup. Errors show once a field has been typed in or left.
- Tests: `L2-011.3` in `frontend/src/app/domain/calculator-input.spec.ts`; `L2-011.1`, `.2`, `.4`, `.5` in `frontend/e2e/specs/truth-calculator-validation.spec.ts`.
- RED: `npm run test:unit` with the parser stubbed to refuse everything: 9 of the 10 new cases failed (the refusal-of-non-numbers case cannot fail against such a stub). The browser cases failed with the calculator absent (see #028).
- GREEN: `npm run test:unit` 53 of 53; the browser command in #028, 23 of 23.
- Each control is labelled beside its message rather than around it, unlike the mock markup, so the message is its description and not part of its name.
- The full run exposed a race in an older mock check (`tools/mocks/e2e/specs/tools.spec.mjs`, "each worked example"): it typed before the page behind "Reset calculator" had loaded, and failed 1 time in 60. It now asserts the empty state first; 150 of 150 repeats passed.
