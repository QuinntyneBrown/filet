# Acceptance test design — App shell, theming, accessibility and responsive layout

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Shell.skipLink()`, `Shell.landmarks()`, `ThemeToggle.choose(theme)`, `ThemeToggle.name()`, `Footer.facts()`, plus helpers `axeScan()`, `noHorizontalScroll()`, `targetSizes()` and `focusRing()`.

## Test data

Fixture catalog; every canonical state from [verification](../../delivery/verification/README.md); hostile and missing storage variants.

## Scenarios

### L2-042 — Theme choice

Test file: `frontend/e2e/specs/theme.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-042.1` | E2E | Emulate dark, then switch emulation to light with no stored choice. | Theme follows both. |
| `L2-042.2` | E2E | Choose dark under light system; reload with an init script that records the theme at first paint. | Dark from the first paint. |
| `L2-042.3` | E2E | Focus the theme control. | Name states the current theme. |

### L2-047 — Keyboard and screen reader operation

Test file: `frontend/e2e/specs/keyboard.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-047.1` | E2E | Run each journey with keyboard only. | Completes in logical order; no trap outside dialogs. |
| `L2-047.2` | E2E | Focus every control in both themes and measure the indicator. | At least 2px, 3:1, not hidden by sticky content. |
| `L2-047.3` | E2E | Inspect every route. | One `h1`, ordered headings, four landmarks, "Skip to prices" first. |
| `L2-047.4` | E2E | Change results, save, copy and fail a load while recording live regions. | One polite announcement each; blocking error assertive. |
| `L2-047.5` | E2E | Read accessible names of icons, graphics and prices. | Named or hidden; prices include the unit. |
| `L2-047.6` | E2E | Change route. | Title names the view; focus on its heading. |

### L2-048 — Visual accessibility

Test file: `frontend/e2e/specs/visual-accessibility.spec.ts`, `tools/build/tests/contrast.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-048.1` | E2E | axe WCAG 2.2 A and AA on every canonical state, both themes. | Zero violations. |
| `L2-048.2` | Script | Compute contrast for each token pair in both themes. | 4.5:1 text; 3:1 large and meaningful non-text. |
| `L2-048.3` | E2E | Measure pointer targets. | 24×24 px minimum; primary actions 44×44 at 360px. |
| `L2-048.4` | E2E | 320px width and 200% text size. | Nothing clipped; no horizontal scroll. |
| `L2-048.5` | E2E | Inject WCAG text-spacing overrides. | Content and functions remain. |
| `L2-048.6` | E2E | Inspect wild, stale, cheapest, selected and error states. | Each has text or shape besides colour. |

### L2-049 — Motion, language and comfort

Test file: `frontend/e2e/specs/motion-language.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-049.1` | E2E | Emulate reduced motion and use views and drawers. | No running movement or looping animation. |
| `L2-049.2` | E2E | No preference; list animations longer than 5 s and check flash rate. | Each can be paused; none above 3 flashes a second. |
| `L2-049.3` | E2E | Inspect `lang` attributes. | Page `en-CA`; listed Italian terms marked `it`. |

### L2-050 — Original brand and editorial craft

Test file: `docs/reviews/originality.md` (manual), `tools/build/tests/brand.test.ts`, `frontend/e2e/specs/brand.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-050.1` | Manual | Review each image, illustration, icon, font and passage. | Recorded as original or licensed; no retailer logo. |
| `L2-050.2` | Script | Check iteration records 01 to 50 and champion renders for shots A to F. | Every field and render present. |
| `L2-050.3` | Script | Scan `frontend/`, mocks and design system. | No utility framework; no raw colour or spacing outside tokens; BEM class names. |
| `L2-050.4` | E2E | Read header and title. | "filet" shown; "filetto" appears. |

### L2-051 — Responsive layout

Test file: `frontend/e2e/specs/responsive.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-051.1` | E2E | All views and states at seven widths, both themes. | No horizontal scroll, clipping or overlap. |
| `L2-051.2` | E2E | Below 768px. | Single column; bottom sheets; navigation reachable. |
| `L2-051.3` | E2E | 768px to 1199px. | Lists and comparator use two columns or a table. |
| `L2-051.4` | E2E | 1200px and wider. | Multi-column hero; readable measure. |
| `L2-051.5` | E2E | Resize across 768px both ways with the dossier open, and widen with the filter sheet open. | Each stays open with content and focus. |

### L2-059 — Build and data diagnostics

Test file: `frontend/e2e/specs/diagnostics.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-059.1` | E2E | Read the footer on each route. | Edition, revision, schema version and verification date. |
| `L2-059.2` | E2E | Run every successful journey under the console guard. | No errors or warnings. |
| `L2-059.3` | E2E | Force a load failure and a storage failure. | One console message each, naming the failure, without stored content. |

## Expected RED

An unstyled shell without landmarks fails the landmark, axe and skip-link assertions.

## Recovery paths

A theme choice made after a storage failure still applies for the session. Skip link and focus return keep keyboard users oriented after route changes.
