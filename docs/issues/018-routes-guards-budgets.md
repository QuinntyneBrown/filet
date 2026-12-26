# 018 — Add routes, the not-found page and release guards

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days · **Depends on:** #016

**Build step:** B01 Static app shell, tokens, themes and brand. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

Unknown addresses get a branded page, route changes move focus, and every later build is checked for third parties, policy, secrets, vulnerabilities and size.

## Dependencies

- [#016 — Build the branded shell from the design tokens](016-shell-brand-tokens.md)

## Requirements

- [L2-037](../specs/L2.md#l2-037-custom-domain-and-direct-paths) — Custom domain and direct paths (criteria 3)
- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation (criteria 6)
- [L2-052](../specs/L2.md#l2-052-page-load-performance) — Page load performance (criteria 3, 4, 5)
- [L2-054](../specs/L2.md#l2-054-no-accounts-secrets-or-privileged-surface) — No accounts, secrets or privileged surface (all criteria)
- [L2-055](../specs/L2.md#l2-055-privacy-and-third-parties) — Privacy and third parties (criteria 1, 3)
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-037.3` | E2E | `frontend/e2e/specs/direct-paths.spec.ts` | Request an unknown path. | Status 404 with "Page not found" and a home link. |
| `L2-047.6` | E2E | `frontend/e2e/specs/keyboard.spec.ts` | Change route. | Title names the view; focus on its heading. |
| `L2-056.3` | E2E | `frontend/e2e/specs/content-security.spec.ts` | Read the built policy and collect `securitypolicyviolation` events across journeys. | Directives present; no violation. |
| `L2-054.1` | E2E | `frontend/e2e/specs/no-privileged-surface.spec.ts` | Visit all routes. | No sign-in, server form, upload or admin route. |
| `L2-054.2` | Script | `tools/build/tests/security.test.ts` | Secret scan of repository and output. | No finding. |
| `L2-054.3` | Script | `tools/build/tests/security.test.ts` | Production dependency audit and lockfile check. | No high or critical finding; lockfile present. |
| `L2-055.1` | E2E | `frontend/e2e/specs/privacy.spec.ts` | Record a full session. | No third-party request, tracker or cookie. |
| `L2-055.3` | E2E | `frontend/e2e/specs/privacy.spec.ts` | Instrument permission APIs. | No permission requested. |
| `L2-052.3` | Script | `tools/build/tests/budgets.test.ts` | Sum compressed initial transfers. | JavaScript 150 KB, CSS 30 KB, catalog 40 KB, fonts 100 KB; total 500 KB and 650 KB. |
| `L2-052.4` | Script | `tools/build/tests/budgets.test.ts` | Run the check with an exceeded fixture budget. | Exit non-zero naming it. |
| `L2-052.5` | E2E | `frontend/e2e/perf/load.perf.ts` | Hold font requests. | Fallback text visible. |

### Initial failure (RED)

An unknown path is the test server's bare 404; route changes keep the old title and focus; the built HTML has no Content Security Policy; no budget, secret or audit command exists.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `NotFoundPage` (message, home link); `ShellPage.title()`, `focusedHeading()`.
- **Success:** Navigating between routes renames the document and focuses the heading; the built pages report no policy violation or foreign request.
- **Error:** An unknown path shows "Page not found"; a seeded secret or an over-budget file fails its command and names it.
- **Recovery:** The home link returns to `/`; removing the seeded secret or weight passes the command.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [App shell, theming, accessibility and responsive layout](../detailed-designs/platform/app-shell-theming/README.md) and its [acceptance tests](../detailed-designs/platform/app-shell-theming/acceptance-tests.md)
- Magic Patterns: [Not found](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa). Mocks `pages/not-found`: [default](../mocks/pages/not-found/default.html), [offer](../mocks/pages/not-found/offer.html), [store](../mocks/pages/not-found/store.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [error-page](../design-system/components/error-page.html), [link](../design-system/components/link.html)
- Patterns: [navigation](../design-system/patterns/navigation.html), [empty-states](../design-system/patterns/empty-states.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #016.
- Needs the package registry for `npm ci` and `npm audit`.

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

- Budgets are enforced from here on, so later issues cannot silently exceed them.
- Route views that do not exist yet may be titled placeholders inside the app only; they are replaced by #037, #040, #042, #043 and #045 before release.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Verification

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (router title, app initializer, `afterNextRender`; no Tailwind). Step 3: the locked Not found frame as translated in `docs/mocks/pages/not-found/`; step 4 N/A — no mock changed; step 5: fonts subset to meet the font budget, noted in the design-system README; step 6: static build design updated (`manifest-src`, as-built notes).

| Criterion | Test | RED before the code | GREEN |
|---|---|---|---|
| L2-037.3 | `frontend/e2e/specs/direct-paths.spec.ts` | no "Page not found" heading | pass |
| L2-047.6 | `frontend/e2e/specs/keyboard.spec.ts` | title was `filet`, expected `Catch of the Week · filet` | pass |
| L2-056.3 | `frontend/e2e/specs/content-security.spec.ts` | no policy element | pass |
| L2-054.1 | `frontend/e2e/specs/no-privileged-surface.spec.ts` | unknown `/admin` had no not-found view | pass |
| L2-054.2 | `tools/build/tests/security.test.ts` | `there is no secret scan` | pass; a seeded token and address fail it, removing them passes |
| L2-054.3 | `tools/build/tests/security.test.ts` | ran with the script test file: the case itself asserts lockfile and `npm audit`, which held already (0 vulnerabilities) | pass |
| L2-055.1, 055.3 | `frontend/e2e/specs/privacy.spec.ts` | the session's not-found step failed; the no-request, no-cookie and no-permission assertions are guards that had nothing to catch | pass |
| L2-052.3, 052.4 | `tools/build/tests/budgets.test.ts` | `there is no budget check` | pass: JavaScript 73.0, CSS 17.6, fonts 97.2, total 190.9 KB |
| L2-052.5 | `frontend/e2e/perf/load.perf.ts` | passed before the code, because `tokens.css` already set `font-display: swap` (#016). Strengthened to check it, and shown to fail with `block` substituted in the built CSS | pass |

Commands: `npm run build`, `npm run test:e2e:app`, `npm run test:scripts`, `npm run test:unit`, `npm run test:budgets`, `npm run test:secrets`, `npm run test:audit`; regression: `npm test`. The not-found view was compared with its mock at 360, 768 and 1280px in both themes.
