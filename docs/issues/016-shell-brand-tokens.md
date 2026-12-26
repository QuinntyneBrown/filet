# 016 — Build the branded shell from the design tokens

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days · **Depends on:** #015

**Build step:** B01 Static app shell, tokens, themes and brand. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

Every view has the filet header, navigation, footer and landmarks, drawn from the design system at phone, tablet and desktop widths.

## Dependencies

- [#015 — Scaffold the static Angular app and production build](015-static-angular-app.md)

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation (criteria 3)
- [L2-049](../specs/L2.md#l2-049-motion-language-and-comfort) — Motion, language and comfort (criteria 1, 3)
- [L2-050](../specs/L2.md#l2-050-original-brand-and-editorial-craft) — Original brand and editorial craft (criteria 1, 3, 4)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-050.1` | Manual | `docs/reviews/originality.md`, `tools/build/tests/brand.test.ts` | Review each image, illustration, icon, font and passage. | Recorded as original or licensed; no retailer logo. |
| `L2-050.3` | Script | `docs/reviews/originality.md`, `tools/build/tests/brand.test.ts` | Scan `frontend/`, mocks and design system. | No utility framework; no raw colour or spacing outside tokens; BEM class names. |
| `L2-050.4` | E2E | `frontend/e2e/specs/brand.spec.ts` | Read header and title. | "filet" shown; "filetto" appears. |
| `L2-049.1` | E2E | `frontend/e2e/specs/motion-language.spec.ts` | Emulate reduced motion and use views and drawers. | No running movement or looping animation. |
| `L2-049.3` | E2E | `frontend/e2e/specs/motion-language.spec.ts` | Inspect `lang` attributes. | Page `en-CA`; listed Italian terms marked `it`. |
| `L2-047.3` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Inspect every route. | One `h1`, ordered headings, four landmarks, "Skip to prices" first. |

### Initial failure (RED)

The served page is blank: no banner, navigation, main or footer landmark, no "Skip to prices" link as first focus, no "filetto" copy, `lang` not `en-CA`, and the token scan has no application styles to check.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `ShellPage` with `Header`, `Footer`, `MobileTabBar`, `SkipLink` components.
- **Success:** At 360, 768 and 1280px the branded shell renders with one `h1` and the landmarks, and keyboard focus reaches the skip link first.
- **Error:** A raw colour or length, a utility class or an unlicensed asset fails the styling scan and names the file.
- **Recovery:** Replacing it with a token or a BEM class passes the scan.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV)
- Magic Patterns: [Brand](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=jR7bEWkFEs59HEi3KL1ups)
- Magic Patterns: [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6). Mocks `pages/home`: [boxing-day](../mocks/pages/home/boxing-day.html), [catalog-version-error](../mocks/pages/home/catalog-version-error.html), [christmas-day](../mocks/pages/home/christmas-day.html), [counter-price](../mocks/pages/home/counter-price.html), [default](../mocks/pages/home/default.html), [empty](../mocks/pages/home/empty.html), [error](../mocks/pages/home/error.html), [focus-rings](../mocks/pages/home/focus-rings.html), [invalid](../mocks/pages/home/invalid.html), [invalid-record](../mocks/pages/home/invalid-record.html), [lapsed-shown](../mocks/pages/home/lapsed-shown.html), [last-hour](../mocks/pages/home/last-hour.html), [loading](../mocks/pages/home/loading.html), [offline-after-load](../mocks/pages/home/offline-after-load.html), [offline-at-load](../mocks/pages/home/offline-at-load.html), [storage-reset](../mocks/pages/home/storage-reset.html), [storage-unavailable](../mocks/pages/home/storage-unavailable.html), [success](../mocks/pages/home/success.html), [unit-100g](../mocks/pages/home/unit-100g.html), [unit-lb](../mocks/pages/home/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [top-bar](../design-system/components/top-bar.html), [tab-bar](../design-system/components/tab-bar.html), [dock](../design-system/components/dock.html), [footer](../design-system/components/footer.html), [skip-link](../design-system/components/skip-link.html), [link](../design-system/components/link.html), [container](../design-system/components/container.html), [button](../design-system/components/button.html), [divider](../design-system/components/divider.html)
- Patterns: [navigation](../design-system/patterns/navigation.html), [content](../design-system/patterns/content.html)
- Foundations: [color](../design-system/foundations/color.html), [typography](../design-system/foundations/typography.html), [spacing](../design-system/foundations/spacing.html), [layout](../design-system/foundations/layout.html), [elevation](../design-system/foundations/elevation.html), [shape](../design-system/foundations/shape.html), [motion](../design-system/foundations/motion.html), [iconography](../design-system/foundations/iconography.html), [responsive](../design-system/foundations/responsive.html), [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #015.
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

- Copy `tokens.css`, the component CSS and fonts from `docs/design-system/`; do not restyle.
- `L2-050.1` includes a recorded manual originality review.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Verification

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind). Step 3: the locked `filet` design (`4QKLgrmmqXcN9Q9euLSFvN`) is used as already translated into `docs/mocks/`; steps 4–5 N/A — no mock or design-system component changed. Step 6: the design holds; unit switcher and catalog footer facts arrive with #027 and the L2-059 footer work.

| Criterion | Test | RED before the code | GREEN |
|---|---|---|---|
| L2-047.3 | `frontend/e2e/specs/keyboard.spec.ts`, `shell.spec.ts` | no banner, navigation, main or footer; no skip link | pass |
| L2-049.1, 049.3 | `frontend/e2e/specs/motion-language.spec.ts` | shell elements not found | pass |
| L2-050.1 | `tools/build/tests/brand.test.ts`, `docs/reviews/originality.md` (manual) | `originality.md is missing`, `no brand assets are shipped` | pass |
| L2-050.3 | `tools/build/tests/brand.test.ts` | `tokens.css is not applied`, `no styled templates found` | pass; the raw colour and length scan passed with no styles to scan and now scans the app |
| L2-050.4 | `frontend/e2e/specs/brand.spec.ts` | logo and "filetto" not found | pass |

Commands: `npm run build`, `npm run test:e2e:app`, `npm run test:scripts`, `npm run test:unit`; regression: `npm test`.
