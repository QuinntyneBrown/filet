# 065 — Keep chosen controls and the page visible in forced colours and at 200% zoom

**Status:** Completed · **Type:** Slice · **Journey:** J01 · **Effort:** 0.5 days · **Depends on:** #064

## Goal

A shopper using a high-contrast system, or a zoomed window, can tell what is chosen and can read the page.

## Dependencies

- [#064 — Ask for the application script before the theme script](064-preload-app-script.md)

## Requirements

- [L2-048](../specs/L2.md#l2-048-visual-accessibility) — Visual accessibility (criteria 4, 7 and 8)

## Design

- [App shell and theming](../detailed-designs/platform/app-shell-theming/README.md)

## What was wrong

Found by the [production audit](../verification/audit.md) of `6d93e47`:

- In forced colours the chosen price unit, the current page (header and tab bar), the chosen order and the pressed
  filters looked the same as the rest: fills, shadows and transparent edges are dropped.
- A stored light theme under a dark high-contrast system drew the dark-ink logo on black.
- At 640×400 (1280×800 at 200% zoom) the header, filter dock and tab bar covered about 61% of the window.

## Acceptance tests

`frontend/e2e/specs/audit.spec.ts`, against the production build:

| Criterion | Test | Red before the change |
|---|---|---|
| `L2-048.7` | chosen unit, page and filter; current tab and chosen order (light and dark) | both controls painted identically |
| `L2-048.7` | logo under a dark high-contrast system | `logo-light.svg` shown |
| `L2-048.8` | sticky bars leave half the window | less than 0.5 uncovered |

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated: `L2-048` criteria 7 and 8
- [x] 2. Journeys updated at start: N/A — `J01` keeps its effort and 100%, since the change closes within this commit
- [x] 3. Magic Patterns design confirmed (UI): N/A — the designed themes look as before; forced colours use the system palette
- [x] 4. HTML mocks match the design (UI): the mocks load the changed design-system stylesheet, so they follow it
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
