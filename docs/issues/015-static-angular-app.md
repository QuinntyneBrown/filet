# 015 — Scaffold the static Angular app and production build

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 2 days · **Depends on:** None

**Build step:** B01 Static app shell, tokens, themes and brand. **Epic:** [001 — Find best deal](001-epic-find-best-deal.md)

## Goal

A clean clone installs and builds a static filet page, ready for filet.to, with the test harness every later issue uses.

## Dependencies

- None

## Requirements

- [L2-036](../specs/L2.md#l2-036-static-production-build) — Static production build (criteria 1)
- [L2-037](../specs/L2.md#l2-037-custom-domain-and-direct-paths) — Custom domain and direct paths (criteria 1, 4)
- [L2-058](../specs/L2.md#l2-058-code-structure-and-atdd-traceability) — Code structure and ATDD traceability (criteria 1)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-036.1` | Script | `tools/build/tests/output.test.ts` | Clean clone, install and build. | Static files; no server bundle. |
| `L2-037.1` | Script | `tools/build/tests/output.test.ts` | Inspect the output root. | `CNAME` is exactly `filet.to`; `.nojekyll` and `404.html` present. |
| `L2-037.4` | Manual | `tools/build/tests/output.test.ts` | Review the delivery change and commands. | No deploy step, workflow or DNS change. |
| `L2-058.1` | Script | `tools/build/tests/structure.test.ts`, `tools/build/tests/traceability.test.ts` | Inspect the Angular source. | Standalone, signals, separate files; no `NgModule` or inline template or style. |

### Initial failure (RED)

There is no `frontend/`. Add only the test runner and config so the specs execute; they then fail because the build emits no `index.html`, `CNAME`, `.nojekyll` or `404.html`, and the structure check finds no components.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** `L2-036.1`, `L2-037` and `L2-058.1` are build-output and source inspections; a Playwright smoke spec still opens the served build.

- **Page and component objects:** `ShellPage` (open, heading); shared Playwright fixture with clock, console, request and axe guards.
- **Success:** The documented commands produce static files that a plain file server serves.
- **Error:** A build with a server bundle or a missing hosting file fails its check and names the file.
- **Recovery:** Restoring the file or builder option and rebuilding passes the same check.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Canonical shot verification and ATDD traceability](../detailed-designs/delivery/verification/README.md) and its [acceptance tests](../detailed-designs/delivery/verification/acceptance-tests.md)
- Magic Patterns: [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [container](../design-system/components/container.html)
- Foundations: [layout](../design-system/foundations/layout.html), [responsive](../design-system/foundations/responsive.html)

## Blockers

- Issue blockers: none.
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

- Add `npm run build`, the static test server and the Playwright project to `npm test`.
- Extend `.gitignore` for `dist/` and Angular caches.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Verification

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (Angular CLI 22.3.2, zoneless standalone defaults; its Tailwind reference not used). Steps 3–5: N/A — no screen is designed by this issue; the branded UI is #016.

| Criterion | Test | RED before the code | GREEN |
|---|---|---|---|
| L2-036.1 | `tools/build/tests/output.test.ts`, `frontend/e2e/specs/static.spec.ts` | `dist/index.html is missing`; no heading in the served page | pass |
| L2-037.1 | `tools/build/tests/output.test.ts` | `CNAME is missing`, `guide/index.html is missing` | pass |
| L2-037.4 | `tools/build/tests/output.test.ts` | `there is no build command to review` | pass |
| L2-058.1 | `tools/build/tests/structure.test.ts`, `traceability.test.ts` | `no Angular components found`, `no signals in use`, `no application tests found` | pass |

Commands: `npm run build`, `npm run test:unit`, `npm run test:scripts`, `npm run test:e2e:app`; regression: `npm test`. The RED run was made with `frontend/` absent apart from the test harness.
