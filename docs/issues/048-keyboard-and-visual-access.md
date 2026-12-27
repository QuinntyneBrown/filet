# 048 — Pass the keyboard, contrast and layout sweep

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 3 days · **Depends on:** #045, #046, #047

**Build step:** B12 Offline, error and focus states. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

Every journey completes by keyboard, and every view and state meets WCAG 2.2 AA at all widths in both themes.

## Dependencies

- [#045 — Publish the buyer's guide](045-buyer-guide.md)
- [#046 — Recover from load failures and going offline](046-load-failure-and-offline.md)
- [#047 — Work when device storage is blocked or full](047-storage-resilience.md)

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation (criteria 1, 2, 4, 5)
- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility (all criteria)
- [L2-049](../specs/L2.md#l2-049-motion-language-and-comfort) — Motion, language and comfort (criteria 2)
- [L2-051](../specs/L2.md#l2-051-responsive-layout) — Responsive layout (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-047.1` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Run each journey with keyboard only. | Completes in logical order; no trap outside dialogs. |
| `L2-047.2` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Focus every control in both themes and measure the indicator. | At least 2px, 3:1, not hidden by sticky content. |
| `L2-047.4` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Change results, save, copy and fail a load while recording live regions. | One polite announcement each; blocking error assertive. |
| `L2-047.5` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Read accessible names of icons, graphics and prices. | Named or hidden; prices include the unit. |
| `L2-048.1` | E2E | `frontend/e2e/specs/visual-accessibility.spec.ts` | axe WCAG 2.2 A and AA on every canonical state, both themes. | Zero violations. |
| `L2-048.2` | Script | `tools/build/tests/contrast.test.ts` | Compute contrast for each token pair in both themes. | 4.5:1 text; 3:1 large and meaningful non-text. |
| `L2-048.3` | E2E | `frontend/e2e/specs/visual-accessibility.spec.ts` | Measure pointer targets. | 24×24 px minimum; primary actions 44×44 at 360px. |
| `L2-048.4` | E2E | `frontend/e2e/specs/visual-accessibility.spec.ts` | 320px width and 200% text size. | Nothing clipped; no horizontal scroll. |
| `L2-048.5` | E2E | `frontend/e2e/specs/visual-accessibility.spec.ts` | Inject WCAG text-spacing overrides. | Content and functions remain. |
| `L2-048.6` | E2E | `frontend/e2e/specs/visual-accessibility.spec.ts` | Inspect wild, stale, cheapest, selected and error states. | Each has text or shape besides colour. |
| `L2-049.2` | E2E | `frontend/e2e/specs/motion-language.spec.ts` | No preference; list animations longer than 5 s and check flash rate. | Each can be paused; none above 3 flashes a second. |
| `L2-051.1` | E2E | `frontend/e2e/specs/responsive.spec.ts` | All views and states at seven widths, both themes. | No horizontal scroll, clipping or overlap. |

### Initial failure (RED)

The sweep specs are new: run them first and record each real violation (focus order, obscured focus, target size, clipping at 320px or 200% text). A case with no violation is recorded as an unexpected pass and proven by a seeded fault that the spec catches.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** All existing page and component objects; `FocusWalk` helper.
- **Success:** Keyboard journeys complete, live regions announce once, and axe reports zero violations.
- **Error:** Seeded faults (hidden focus, small target, colour-only status, missing name) are caught.
- **Recovery:** Fixing the defect turns the case green with no assertion changed.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG). Mocks `dialogs/dossier`: [closure-note](../mocks/dialogs/dossier/closure-note.html), [default](../mocks/dialogs/dossier/default.html), [expired](../mocks/dialogs/dossier/expired.html), [hours-not-published](../mocks/dialogs/dossier/hours-not-published.html), [loading](../mocks/dialogs/dossier/loading.html), [no-price](../mocks/dialogs/dossier/no-price.html), [no-weekly-flyer](../mocks/dialogs/dossier/no-weekly-flyer.html), [starting-soon](../mocks/dialogs/dossier/starting-soon.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [skip-link](../design-system/components/skip-link.html), [button](../design-system/components/button.html), [drawer](../design-system/components/drawer.html), [dialog](../design-system/components/dialog.html), [toast](../design-system/components/toast.html), [dock](../design-system/components/dock.html), [tab-bar](../design-system/components/tab-bar.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html), [navigation](../design-system/patterns/navigation.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html), [responsive](../design-system/foundations/responsive.html), [motion](../design-system/foundations/motion.html), [color](../design-system/foundations/color.html)

## Blockers

- Issue blockers: #045, #046, #047.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated — N/A — no requirement changed; statuses updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A — no new screen or state; fixes keep the designed look
- [x] 4. HTML mocks match the design (UI) — dossier mocks carry the new link classes
- [x] 5. Design system updated (UI) — `components.css` and the motion foundation
- [x] 6. Detailed design written (exists; update it if the build differs) — N/A — the build matches the design
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Known from the mocks: sticky bars partly cover a row at 360 and 768px; fix it here if still present.
- Earlier issues already check their own views, so this is a sweep, not first-time work.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Results (2026-12-26)

Command for every row: `npx playwright test --config frontend/playwright.config.ts <spec>` against the production build (`npm run build`), then `npm test`.

| Criterion | Test | RED | GREEN |
|---|---|---|---|
| `L2-047.1` | `keyboard.spec.ts` | Passed first time; `sweep-faults.spec.ts` shows an unreachable control is caught. | Every journey completes. |
| `L2-047.2` | `keyboard.spec.ts` | Passed first time; a removed ring and a covering bar are caught. | 13 views in both themes. |
| `L2-047.4` | `keyboard.spec.ts` | The failed-load case failed on the test's own route order (the load never failed); fixed. | One announcement each. |
| `L2-047.5` | `keyboard.spec.ts` | The saved ticket read a price with its unit two lines later. | The unit is read with the price. |
| `L2-048.1` | `visual-accessibility.spec.ts` | Passed first time (earlier slices scan their own views). | No violation. |
| `L2-048.2` | `tools/build/tests/contrast.test.ts` | A seeded low-contrast token failed it. | Passes. |
| `L2-048.3` | `visual-accessibility.spec.ts` | Dossier phone and source links were 17px and 20px tall. | 24px or more. |
| `L2-048.4` | `visual-accessibility.spec.ts` | Calculator result scrolled 116px sideways at 200% text. | The unit wraps. |
| `L2-048.5` | `visual-accessibility.spec.ts` | The catch price ran past the edge under text spacing. | It breaks before the cents only then. |
| `L2-048.6` | `visual-accessibility.spec.ts` | Failed on a detector fault (underline and fill not counted); a seeded colour-only state is caught. | No state by colour alone. |
| `L2-049.2` | `motion-language.spec.ts` | The skeleton pulse and scale dial looped for ever. | Both rest within 5 seconds. |
| `L2-051.1` | `responsive-sweep.spec.ts` | Passed first time; content past the edge is caught. | Seven widths, both themes. |

Quoted catalog text (a member-price condition, a dated store note) is read as published; the price audit accepts its own wording for what a figure buys.

Why the earlier run stopped: the ring walk pressed Tab 450 times on every page, so single cases took minutes and timed out. It now ends after one lap (26 cases in about a minute).
