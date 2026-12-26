# 017 — Switch between light and dark themes

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** #016

**Build step:** B01 Static app shell, tokens, themes and brand. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

The site follows the system theme, remembers a chosen one and never flashes the other on load.

## Dependencies

- [#016 — Build the branded shell from the design tokens](016-shell-brand-tokens.md)

## Requirements

- [L2-042](../specs/L2.md#l2-042-theme-choice) — Theme choice (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-042.1` | E2E | `frontend/e2e/specs/theme.spec.ts` | Emulate dark, then switch emulation to light with no stored choice. | Theme follows both. |
| `L2-042.2` | E2E | `frontend/e2e/specs/theme.spec.ts` | Choose dark under light system; reload with an init script that records the theme at first paint. | Dark from the first paint. |
| `L2-042.3` | E2E | `frontend/e2e/specs/theme.spec.ts` | Focus the theme control. | Name states the current theme. |

### Initial failure (RED)

No theme control exists: the colour-scheme emulation changes nothing, a stored choice is ignored and there is no control whose name states the theme.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Header.themeToggle()` and `Header.themeName()`.
- **Success:** With no choice the theme tracks `prefers-color-scheme`; a picked theme applies from first paint after reload.
- **Error:** A garbage `filet.v1.theme` value falls back to the system theme without a console error.
- **Recovery:** Choosing a theme again writes a valid value that survives reload.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [top-bar](../design-system/components/top-bar.html), [button](../design-system/components/button.html), [switch](../design-system/components/switch.html)
- Foundations: [theming](../design-system/foundations/theming.html), [color](../design-system/foundations/color.html)

## Blockers

- Issue blockers: #016.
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

- The repair notice for bad stored values (`L2-041`) arrives in #027.
- Uses `theme-init.js` so the policy in #018 needs no inline script.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Verification

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (signals; no Tailwind). Step 3: the header theme control of the locked design, as translated in `docs/mocks/`; steps 4–5 N/A — no mock or design-system change.

| Criterion | Test | RED before the code | GREEN |
|---|---|---|---|
| L2-042.1 | `frontend/e2e/specs/theme.spec.ts` (follows system; damaged value and repair) | no theme control found | pass |
| L2-042.2 | `theme.spec.ts` (first paint; blocked storage), `theme-store.spec.ts` | no control to click | pass |
| L2-042.3 | `theme.spec.ts` | no control to focus | pass |

Commands: `npm run build`, `npm run test:e2e:app`, `npm run test:unit`; regression: `npm test`. Screens compared with `docs/mocks/pages/not-found/default.html` at 360, 768 and 1280px in both themes: header, footer and tab bar match, apart from the unit switcher (#027).
