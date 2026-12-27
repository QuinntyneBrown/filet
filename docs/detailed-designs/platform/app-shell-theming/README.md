# App shell, theming, accessibility and responsive layout

## Overview

The **app shell** is the frame around every view: header, navigation, main area and footer. It owns theme, focus, announcements, layout breakpoints and the build and data facts in the footer.

**theme** — light or dark set of semantic colour tokens

**design token** — named CSS custom property that carries a colour, size or duration

**live region** — element whose changes assistive technology announces

These rules apply to every other feature, so each feature builds on the shell instead of repeating them.

## Description

### Components

- **`AppShellComponent`** — skip link "Skip to prices", header with brand, "filetto" wordplay, navigation, unit switcher and theme toggle; `main`; footer.
- **`theme-init.js`** — small same-origin script loaded synchronously in `head`; sets `data-theme` before first paint.
- **`ThemeStore`** and **`ThemeToggleComponent`** — follow the system until the shopper chooses.
- **`Announcer`** — one polite and one assertive live region.
- **`RouteFocusService`** — on navigation sets the title and focuses the view's `h1`. Navigation to or from the drawer route `/store/:id` sets the title only: `DrawerComponent` focuses the dossier heading on open and returns focus to the opener on close.
- **`DrawerComponent`** — shared modal, designed in [radar and dossier](../../stores/radar-dossier/README.md).
- **`BuildFooterComponent`** — edition, build revision, schema version and catalog verification date.
- **`tokens.css`** — the only place for colour, spacing, type and motion values; taken from `docs/design-system/`.

### Interfaces

| Interface | Contract |
|---|---|
| `ThemeStore.theme`, `choose('light' \| 'dark')` | stored under `filet.v1.theme` |
| `Announcer.polite(text)`, `assertive(text)` | one announcement per change |
| `build-info.ts` | generated `{edition; revision}` |
| Breakpoints | XS below 576px, SM 576px, MD 768px, LG 992px, XL 1200px |

### Data

`filet.v1.theme` holds the chosen theme only; absence means "follow the system". Build information is generated at build time from the Git commit.

### Failure handling

If storage cannot be read, `theme-init.js` catches the error and follows `prefers-color-scheme`. If the catalog is not loaded, the footer shows the build facts and states that catalog facts are unavailable. The revision is "unknown" when the build has no Git metadata.

### Security

No inline script exists, which keeps the Content Security Policy strict. Console messages for handled failures name the failure and no stored content.

### Dependencies

Design tokens and mocks, not yet present. [Resilience and states](../resilience-states/README.md) for storage.

### Test strategy

Playwright with `@axe-core/playwright` for axe scans, emulated colour scheme and reduced motion, keyboard journeys and measurement helpers. A script checks token contrast pairs. Two criteria are recorded manual reviews.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-042` | `L1-012` | Theme choice. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-047` | `L1-014` | Keyboard and screen reader operation. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-048` | `L1-014` | Visual accessibility. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-049` | `L1-014` | Motion, language and comfort. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-050` | `L1-015` | Original brand and editorial craft. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-051` | `L1-015` | Responsive layout. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-059` | `L1-018` | With no telemetry (A-14), diagnosis relies on what the page shows. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

The shell composes cross-cutting services that features call.

![C4 component view: App shell, theming, accessibility and responsive layout](diagrams/c4-component.png)

### Class structure

The services are independent of one another apart from announcements.

![Class diagram: App shell, theming, accessibility and responsive layout](diagrams/class-structure.png)

### Behaviour — apply and change the theme

The first paint already carries the stored or system theme.

![Sequence diagram: apply and change the theme](diagrams/sequence-theme.png)

### Behaviour — change route

Each navigation names the view and moves focus to its heading.

![Sequence diagram: change route](diagrams/sequence-navigate.png)

## Forced colours and short windows

Traces to L2-048.7 and L2-048.8. Both are stylesheet rules in `docs/design-system/assets/components.css`, with no component change. Under `forced-colors: active` the chosen control takes `Highlight` and `HighlightText` with `forced-color-adjust: none`, because the browser drops the fill and shadow that mark it otherwise. The logo follows `prefers-color-scheme` there, since the ground is the system's whatever theme is stored. At `height <= 500px` the header is no longer sticky; the tab bar keeps navigation in reach. The filter dock stays sticky because its place in the document is after the whole list.
