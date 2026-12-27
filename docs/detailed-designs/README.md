# filet detailed designs

Detailed software design for **filet** (`filet.to`, edition `filet-v1`), written against the [L2 requirements](../specs/L2.md) and [L1 requirements](../specs/L1.md). The build order by issue is in the [implementation plan](../issues/implementation-plan.md). [AGENTS.md](../../AGENTS.md) wins where a design disagrees with an engineering rule.

## Coverage

61 of 61 L2 requirements and 277 of 277 acceptance criteria are designed.

## Feature designs

| Feature | L2 requirements | Acceptance tests |
|---|---|---|
| [Ask filet](discovery/ask-filet/README.md) | L2-061 | [9 scenarios](discovery/ask-filet/acceptance-tests.md) |
| [WebMCP salmon tools](discovery/webmcp/README.md) | L2-060 | [6 scenarios](discovery/webmcp/acceptance-tests.md) |
| [Catalog schema, validation and delivery](catalog/catalog-validation/README.md) | L2-031, L2-034, L2-035, L2-038, L2-045 | [21 scenarios](catalog/catalog-validation/acceptance-tests.md) |
| [Flyer windows, staleness and Toronto time](catalog/offer-status/README.md) | L2-032, L2-033 | [9 scenarios](catalog/offer-status/acceptance-tests.md) |
| [Side-by-side deal comparator](decisions/deal-comparator/README.md) | L2-024, L2-025 | [11 scenarios](decisions/deal-comparator/acceptance-tests.md) |
| [La Mia Lista and shareable deal card](decisions/shortlist-deal-card/README.md) | L2-026, L2-027 | [13 scenarios](decisions/shortlist-deal-card/acceptance-tests.md) |
| [Static build, hosting, performance and security](delivery/static-build-hosting/README.md) | L2-036, L2-037, L2-052, L2-053, L2-054, L2-055, L2-056 | [26 scenarios](delivery/static-build-hosting/acceptance-tests.md) |
| [Canonical shot verification and ATDD traceability](delivery/verification/README.md) | L2-057, L2-058 | [7 scenarios](delivery/verification/acceptance-tests.md) |
| [Catch of the Week](discovery/catch-of-the-week/README.md) | L2-001, L2-002, L2-003, L2-004 | [20 scenarios](discovery/catch-of-the-week/acceptance-tests.md) |
| [Salmon price leaderboard, filters and sorting](discovery/leaderboard-filters/README.md) | L2-005, L2-006, L2-007, L2-016, L2-017, L2-018 | [27 scenarios](discovery/leaderboard-filters/acceptance-tests.md) |
| [App shell, theming, accessibility and responsive layout](platform/app-shell-theming/README.md) | L2-042, L2-047, L2-048, L2-049, L2-050, L2-051, L2-059 | [30 scenarios](platform/app-shell-theming/acceptance-tests.md) |
| [Device state, loading, empty and failure states](platform/resilience-states/README.md) | L2-039, L2-040, L2-041, L2-043, L2-044, L2-046 | [20 scenarios](platform/resilience-states/acceptance-tests.md) |
| [Il Taglio value index](pricing/il-taglio/README.md) | L2-012, L2-013, L2-014, L2-015 | [18 scenarios](pricing/il-taglio/acceptance-tests.md) |
| [Unit prices and Truth Calculator](pricing/units-calculator/README.md) | L2-008, L2-009, L2-010, L2-011 | [24 scenarios](pricing/units-calculator/acceptance-tests.md) |
| [Store radar and store dossier](stores/radar-dossier/README.md) | L2-019, L2-020, L2-021, L2-022, L2-023 | [23 scenarios](stores/radar-dossier/acceptance-tests.md) |
| [Buyer's guide, provenance and stale warnings](trust/guide-verification/README.md) | L2-028, L2-029, L2-030 | [13 scenarios](trust/guide-verification/acceptance-tests.md) |

## Architecture

filet is a static Angular single-page application with no backend. The only runtime request beyond the application files is one catalog JSON file from the same origin. Retailer sources and map providers open only when a shopper follows a link.

![C4 system context for filet](diagrams/c4-context.png)

The build machine turns a human-verified source file into the hashed catalog and the static output. The browser holds the device-only choices.

![C4 container view for filet](diagrams/c4-container.png)

### Layers

| Layer | Location | Rule |
|---|---|---|
| Domain | `frontend/src/app/domain/` | Pure TypeScript: conversions, time status, scores, selection, sorting. No Angular or DOM imports, so the Node catalog tools share it. |
| Services | `frontend/src/app/core/` | Catalog, time, device state, notices. Signals expose state. |
| Features | `frontend/src/app/features/<feature>/` | Standalone components, one folder each, separate `.ts`, `.html` and `.scss`. |
| Shared UI | `frontend/src/app/ui/` | Price, badge, drawer, button and provenance components. |
| Tools | `tools/catalog/`, `tools/build/` | Catalog build and validation, static route copies, budget and secret checks. |
| Data | `data/` | Source catalog and JSON Schema. |

### Routes

| Path | View |
|---|---|
| `/` | Hero, leaderboard, calculator and radar |
| `/store/:id` | Home view with the store dossier open |
| `/lista` | La Mia Lista |
| `/compare` | Comparator |
| `/chat` | Ask filet |
| `/guide` | Buyer's guide |
| `/deal/:id` | Deal card |
| any other | Page not found |

### State ownership

| State | Owner | Persisted |
|---|---|---|
| Catalog | `CatalogRepository` | no |
| Current instant | `TimeStore` | no |
| Joined offers, status, score | `OfferIndex` | no |
| Unit, theme, comparison, shortlist | one store each, over `DeviceStorage` | `localStorage`, `filet.v1.*` |
| Conversation, model session, draft | `ChatPage` | no |
| Filters and sort | `LeaderboardStore` | no |

## Dependencies

An arrow points from a feature to what it needs for delivery. Two calls run the other way in code and are resolved by layering: the catalog validator imports the domain functions for units, status and scores, and the calculator reads the current hero through `HeroStore`.

![Dependency graph of the feature designs](diagrams/dependencies.png)

### Build order

1. Catalog validation, offer status and static build skeleton.
2. Units, app shell, device state and states.
3. Il Taglio, Catch of the Week and leaderboard.
4. Radar and dossier, comparator, shortlist and deal card, guide and provenance.
5. Canonical-shot verification.

The validator's conversion and score checks are completed in steps 2 and 3, when those domain functions exist.

### External dependencies and open items

| Item | State on 2026-12-24 | Effect |
|---|---|---|
| Magic Patterns champion frames | Locked on 2026-12-25, per [designs.md](../designs.md) | Visual layout, type and artwork come from the locked frames. |
| [`docs/mocks/`](../mocks/README.md) and [`docs/design-system/`](../design-system/README.md) | Present | BEM block names and token values come from the design system, and override any proposed name in a feature design. |
| Angular, Vitest, Playwright and axe versions | `<TO SUPPLY>` at scaffold, pinned in the lockfile | None on design. |
| Self-hosted fonts and licences | In [design-system/assets/fonts](../design-system/assets/fonts/) | Counts against the 100 KB font budget. |
| Price data refresh | Most dated offers end on 2026-12-24 or 2026-12-25 | No current fresh fillet from 2027-01-01 without it. |
| Proof images against `L2-029` and `L2-050` | None shipped (#060); an image needs a recorded licence first | Proof rests on the source link, printed wording and date. |
| Source for the 62% whole-salmon yield | Research estimate only; no external URL states it | Shown as "about 62% (estimate)". |

The [foundation check](../foundation-check.md) lists the data gaps the designs display rather than fill.

## Security

The site has no accounts, secrets or server. Catalog text, route parameters, calculator input and stored values are untrusted. A Content Security Policy in the built page limits scripts, connections and fonts to the same origin. Details are in the [static build design](delivery/static-build-hosting/README.md).

## Test strategy

Every acceptance criterion has one scenario in its feature's `acceptance-tests.md`.

| Level | Tool | Scope |
|---|---|---|
| Unit | Vitest | Domain functions and services |
| Script | Vitest running the real commands | Catalog and build tooling |
| E2E | Playwright with the Page Object Model against the served production build | Browser journeys |
| Manual | Recorded review | Only where the requirement says so |

### ATDD order

1. Write the test with `// Traces to: L2-xxx` and the criterion id in its title.
2. Add the smallest scaffold that lets it run, such as an empty route or a stub function.
3. Run it and record a failure on the missing behaviour. A setup, import or build error is not RED.
4. Make the smallest change that passes, rerun, refactor, then run `npm test`.
5. Report criterion, test path, commands, RED, GREEN and regression output.

### Playwright structure

```
frontend/e2e/
  fixtures/   catalog.fixture.json, test.ts (clock, catalog routing, console and request guards)
  pages/      HomePage, ComparePage, ListaPage, GuidePage, DealPage, NotFoundPage
  components/ Hero, Leaderboard, FilterRibbon, UnitSwitcher, Calculator, Radar, Dossier, Ticket, ...
  specs/      visible assertions only
```

- Page and component objects own all locators, by role, label and text. Specs contain no CSS or XPath selector.
- The shared fixture serves the frozen catalog, sets `page.clock` to `2026-12-24T12:00:00-05:00` unless a test overrides it, and fails a test on a console error or a request to another origin. A test of a handled failure declares the one message it expects.
- Waiting uses web-first assertions. No fixed sleep, skipped test or weakened assertion is allowed.
- Specs run in Chromium. Coverage of other engines is `<TO SUPPLY>`.

### Commands (to be created by implementation)

`npm test` runs catalog validation, unit, script, budget and Playwright suites in addition to the existing tooling tests.

## Traceability

| L2 | L1 | Criteria | Feature design |
|---|---|---|---|
| `L2-001` Catch of the Week selection | `L1-001` | 6 | [discovery/catch-of-the-week](discovery/catch-of-the-week/README.md) |
| `L2-002` Catch of the Week content | `L1-001` | 5 | [discovery/catch-of-the-week](discovery/catch-of-the-week/README.md) |
| `L2-003` Savings against the Mississauga median | `L1-001` | 4 | [discovery/catch-of-the-week](discovery/catch-of-the-week/README.md) |
| `L2-004` Flyer countdown | `L1-001` | 5 | [discovery/catch-of-the-week](discovery/catch-of-the-week/README.md) |
| `L2-005` Leaderboard coverage and unpriced stores | `L1-002` | 5 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-006` Leaderboard rows and ranking | `L1-002` | 6 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-007` Retailer list integrity | `L1-002` | 2 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-008` Instant unit switcher | `L1-003` | 6 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-009` Exact conversion and rounding | `L1-003` | 7 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-010` Truth Calculator conversions | `L1-003` | 6 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-011` Truth Calculator validation and recovery | `L1-003` | 5 | [pricing/units-calculator](pricing/units-calculator/README.md) |
| `L2-012` Il Taglio price component | `L1-004` | 4 | [pricing/il-taglio](pricing/il-taglio/README.md) |
| `L2-013` Il Taglio quality component | `L1-004` | 5 | [pricing/il-taglio](pricing/il-taglio/README.md) |
| `L2-014` Il Taglio score | `L1-004` | 5 | [pricing/il-taglio](pricing/il-taglio/README.md) |
| `L2-015` Il Taglio explanation and tie-breaks | `L1-004` | 4 | [pricing/il-taglio](pricing/il-taglio/README.md) |
| `L2-016` Filters | `L1-005` | 6 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-017` Sorting | `L1-005` | 4 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-018` Filter ribbon usability | `L1-005` | 4 | [discovery/leaderboard-filters](discovery/leaderboard-filters/README.md) |
| `L2-019` Neighbourhood store radar | `L1-006` | 5 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-020` Store dossier drawer | `L1-006` | 5 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-021` Dossier content | `L1-006` | 6 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-022` Directions | `L1-006` | 4 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-023` Distance and travel-time labelling | `L1-006` | 3 | [stores/radar-dossier](stores/radar-dossier/README.md) |
| `L2-024` Comparator selection | `L1-007` | 5 | [decisions/deal-comparator](decisions/deal-comparator/README.md) |
| `L2-025` Comparator content | `L1-007` | 6 | [decisions/deal-comparator](decisions/deal-comparator/README.md) |
| `L2-026` La Mia Lista shortlist | `L1-007` | 7 | [decisions/shortlist-deal-card](decisions/shortlist-deal-card/README.md) |
| `L2-027` Shareable deal card | `L1-007` | 6 | [decisions/shortlist-deal-card](decisions/shortlist-deal-card/README.md) |
| `L2-028` Buyer's guide | `L1-008` | 5 | [trust/guide-verification](trust/guide-verification/README.md) |
| `L2-029` Verification provenance on every offer | `L1-008` | 4 | [trust/guide-verification](trust/guide-verification/README.md) |
| `L2-030` Stale and expired warnings | `L1-008` | 4 | [trust/guide-verification](trust/guide-verification/README.md) |
| `L2-031` Catalog schema | `L1-009` | 5 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-032` Flyer window status in Toronto time | `L1-010` | 6 | [catalog/offer-status](catalog/offer-status/README.md) |
| `L2-033` Staleness of prices without a flyer window | `L1-010` | 3 | [catalog/offer-status](catalog/offer-status/README.md) |
| `L2-034` Reproducible refresh and validation script | `L1-009` | 6 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-035` No invented or unsupported facts | `L1-009` | 4 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-036` Static production build | `L1-011` | 4 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-037` Custom domain and direct paths | `L1-011` | 4 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-038` Catalog delivery and versioning | `L1-011` | 3 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-039` What is stored on the device | `L1-012` | 2 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-040` Storage unavailable or full | `L1-012` | 3 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-041` Corrupted or outdated stored state | `L1-012` | 4 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-042` Theme choice | `L1-012` | 3 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-043` Loading state | `L1-013` | 3 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-044` Empty and no-match states | `L1-013` | 3 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-045` Invalid records | `L1-013` | 3 | [catalog/catalog-validation](catalog/catalog-validation/README.md) |
| `L2-046` Load failure, offline and retry | `L1-013` | 5 | [platform/resilience-states](platform/resilience-states/README.md) |
| `L2-047` Keyboard and screen reader operation | `L1-014` | 6 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-048` Visual accessibility | `L1-014` | 6 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-049` Motion, language and comfort | `L1-014` | 3 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-050` Original brand and editorial craft | `L1-015` | 4 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-051` Responsive layout | `L1-015` | 5 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-052` Page load performance | `L1-016` | 5 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-053` Interaction performance | `L1-016` | 3 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-054` No accounts, secrets or privileged surface | `L1-017` | 3 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-055` Privacy and third parties | `L1-017` | 3 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-056` Untrusted input and content security | `L1-017` | 4 | [delivery/static-build-hosting](delivery/static-build-hosting/README.md) |
| `L2-057` Canonical shots verification | `L1-018` | 3 | [delivery/verification](delivery/verification/README.md) |
| `L2-058` Code structure and ATDD traceability | `L1-018` | 4 | [delivery/verification](delivery/verification/README.md) |
| `L2-059` Build and data diagnostics | `L1-018` | 3 | [platform/app-shell-theming](platform/app-shell-theming/README.md) |
| `L2-060` WebMCP salmon tools | `L1-002` | 6 | [discovery/webmcp](discovery/webmcp/README.md) |
| `L2-061` Ask filet | `L1-019` | 9 | [discovery/ask-filet](discovery/ask-filet/README.md) |
