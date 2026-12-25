# Canonical shot verification and ATDD traceability

## Overview

filet proves its behaviour with automated tests that trace to requirements. This feature defines the suite that verifies the six review shots and the checks on code structure and traceability.

**canonical shot** — one of the screen groups A to F named in the project brief

**traceability** — link from a requirement to the test that proves it

**Page Object Model** — test structure in which page objects own locators and actions, and specs hold assertions

## Description

### Components

- **`e2e/fixtures/test.ts`** — extends Playwright `test` with the fixture catalog, fixed clock, theme, and console and request guards.
- **`e2e/pages/`, `e2e/components/`** — page and component objects.
- **`e2e/specs/shots/shot-<a..f>.spec.ts`** — each state at 360px and 1280px in both themes, plus 768px layout.
- **`assertShot(page)`** — axe scan and horizontal-scroll check.
- **`tools/build/traceability.ts`** — reads `L2.md` statuses and criteria, then scans tests for `// Traces to:` comments and criterion ids.
- **`tools/build/structure.ts`** — rejects `NgModule`, inline template or style, raw selectors in specs, `waitForTimeout`, `skip` and `fixme`.

### Interfaces

| Command | Result |
|---|---|
| `npm test` | catalog, unit, script, budget, traceability, structure and Playwright suites |
| `npm run test:e2e` | builds, serves and runs Playwright |
| `npm run test:trace` | fails listing each unmapped criterion of an Implemented L2 |

### Data

Manual checks are listed in `docs/reviews/`, each with its criterion id and reason. The traceability script treats that record as the mapping for a manual criterion.

### Failure handling

A missing mapping, a structure violation or a failing shot exits non-zero. Playwright keeps a trace for a failed test; traces stay out of Git. A test that passes before its production code exists is investigated before work continues.

### Security

Tests use frozen local data and make no external request. Traces and reports are ignored by Git.

### Dependencies

Every feature design. Playwright, `@axe-core/playwright` and the existing repository `npm test` suites, which stay in place.

### Test strategy

The structure and traceability scripts have their own tests with passing and failing sample trees.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-057` | `L1-018` | Each shot is verified on the production build at 360px and 1280px, in light and dark, by Playwright POM specs, plus a 768px layout check. (The accompanying table is in `L2.md`.) |
| `L2-058` | `L1-018` | Code structure and ATDD traceability. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Specs reach the application only through page and component objects.

![C4 component view: Canonical shot verification and ATDD traceability](diagrams/c4-component.png)

### Class structure

Component objects are reused by every page that shows the component.

![Class diagram: Canonical shot verification and ATDD traceability](diagrams/class-structure.png)

### Behaviour — verify a shot

Each state is reached through page objects and then asserted, scanned and measured.

![Sequence diagram: verify a shot](diagrams/sequence-shot.png)
