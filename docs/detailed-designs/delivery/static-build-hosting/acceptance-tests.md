# Acceptance test design — Static build, hosting, performance and security

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`NotFoundPage.heading()`, `NotFoundPage.home()`, `HomePage.goto()` and the shared request, console and CSP violation guards.

## Test data

A clean clone, the built output, the fixture catalog, a 200-offer variant, a hostile-string variant and hostile ids.

## Scenarios

### L2-036 — Static production build

Test file: `tools/build/tests/output.test.ts`, `frontend/e2e/specs/static.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-036.1` | Script | Clean clone, install and build. | Static files; no server bundle. |
| `L2-036.2` | E2E | Full suite against the plain static server. | All journeys pass. |
| `L2-036.3` | E2E | Record requests across a session. | All `GET`, own files only. |
| `L2-036.4` | Script | Inspect output and referenced URLs. | Catalog, fonts and images present. |

### L2-037 — Custom domain and direct paths

Test file: `tools/build/tests/output.test.ts`, `frontend/e2e/specs/direct-paths.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-037.1` | Script | Inspect the output root. | `CNAME` is exactly `filet.to`; `.nojekyll` and `404.html` present. |
| `L2-037.2` | E2E | Request every route, store and offer path directly. | Each renders its view. |
| `L2-037.3` | E2E | Request an unknown path. | Status 404 with "Page not found" and a home link. |
| `L2-037.4` | Manual | Review the delivery change and commands. | No deploy step, workflow or DNS change. |

### L2-052 — Page load performance

Test file: `frontend/e2e/perf/load.perf.ts`, `tools/build/tests/budgets.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-052.1` | E2E | Throttled profile at 360px and 1280px, 5 runs. | Median hero store and `$/kg` visible within 3.0 s. |
| `L2-052.2` | E2E | Same runs with performance observers. | LCP at most 2.5 s, CLS 0.1, TBT 200 ms. |
| `L2-052.3` | Script | Sum compressed initial transfers. | JavaScript 150 KB, CSS 30 KB, catalog 40 KB, fonts 100 KB; total 500 KB and 650 KB. |
| `L2-052.4` | Script | Run the check with an exceeded fixture budget. | Exit non-zero naming it. |
| `L2-052.5` | E2E | Hold font requests. | Fallback text visible. |

### L2-053 — Interaction performance

Test file: `frontend/e2e/perf/interaction.perf.ts`, `docs/reviews/memory-profile.md` (manual)

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-053.1` | E2E | 200 offers, 4× CPU; switch unit, filter, sort, open drawer. | INP at most 200 ms. |
| `L2-053.2` | E2E | Hold deferred content while the hero renders. Open Guide and Chat before idle, then in a separate run go offline after preloading. | Hero renders. Before idle, navigation loads the requested code. Once preloaded, both routes work without another script request. |
| `L2-053.3` | Manual | Profile 10 minutes with countdown running. | Heap growth at most 5 MB; list not re-rendered per tick. |

### L2-054 — No accounts, secrets or privileged surface

Test file: `frontend/e2e/specs/no-privileged-surface.spec.ts`, `tools/build/tests/security.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-054.1` | E2E | Visit all routes. | No sign-in, server form, upload or admin route. |
| `L2-054.2` | Script | Secret scan of repository and output. | No finding. |
| `L2-054.3` | Script | Production dependency audit and lockfile check. | No high or critical finding; lockfile present. |

### L2-055 — Privacy and third parties

Test file: `frontend/e2e/specs/privacy.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-055.1` | E2E | Record a full session. | No third-party request, tracker or cookie. |
| `L2-055.2` | E2E | Collect every external link. | `rel` set; no visitor data in URL. |
| `L2-055.3` | E2E | Instrument permission APIs. | No permission requested. |

### L2-056 — Untrusted input and content security

Test file: `frontend/e2e/specs/content-security.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-056.1` | E2E | Serve catalog strings containing markup and script. | Shown as text; no dialog or execution. |
| `L2-056.2` | E2E | Hostile route ids and stored ids. | Not-found or discarded; app works. |
| `L2-056.3` | E2E | Read the built policy and collect `securitypolicyviolation` events across journeys. | Directives present; no violation. |
| `L2-056.4` | E2E | Serve a `javascript:` and an `http` source URL. | No link rendered for either. |

## Expected RED

Before postbuild exists, direct-path requests return 404 and output inspections fail. Budget tests are run first against a deliberately lowered limit to prove that they fail.

## Recovery paths

Removing the oversized asset or fixing the secret finding makes the command exit 0. "Page not found" links home.
