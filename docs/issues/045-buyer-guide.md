# 045 — Publish the buyer's guide

**Status:** Completed · **Type:** Slice · **Journey:** J14 · **Effort:** 2 days · **Depends on:** #039, #043, #044

**Build step:** B11 Buyer guide and verification. **Epic:** [014 — Learn to buy salmon](014-epic-learn-to-buy-salmon.md)

## Goal

`/guide` teaches species, cuts, freshness and counter questions in original copy, and every route opens directly.

## Dependencies

- [#039 — Plot stores on the neighbourhood radar](039-neighbourhood-radar.md)
- [#043 — Share a deal card](043-price-share-card.md)
- [#044 — Open the proof behind any price](044-price-provenance.md)

## Requirements

- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide (all criteria)
- [L2-037](../specs/L2.md#l2-037-custom-domain-and-direct-paths) — Custom domain and direct paths (criteria 2)
- [L2-053](../specs/L2.md#l2-053-interaction-performance) — Interaction performance (criteria 2)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-028.1` | E2E | `frontend/e2e/specs/guide.spec.ts` | Open `/guide` and follow each contents entry. | Every topic has its own heading and is reached. |
| `L2-028.2` | E2E | `frontend/e2e/specs/guide.spec.ts` | Read the Steelhead section. | States rainbow trout (*Oncorhynchus mykiss*), sold as "Steelhead Salmon". |
| `L2-028.3` | E2E | `frontend/e2e/specs/guide.spec.ts` | Inspect every safety or raw-consumption paragraph. | Link to a named source; retailer claims attributed. |
| `L2-028.4` | E2E | `frontend/e2e/specs/guide.spec.ts` | Inspect availability statements. | Each carries its verification date. |
| `L2-028.5` | E2E | `frontend/e2e/specs/guide.spec.ts` | 360px and 1280px. | At most 75 characters per rendered line and no horizontal scroll. |
| `L2-037.2` | E2E | `frontend/e2e/specs/direct-paths.spec.ts` | Request every route, store and offer path directly. | Each renders its view. |
| `L2-053.2` | E2E | `frontend/e2e/perf/interaction.perf.ts` | Hold radar, comparator and guide chunks and images. | Hero renders. |

### Initial failure (RED)

`/guide` has no headings or table of contents, and direct requests for guide, store and deal paths are not all served.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `GuidePage` (contents, section, sources), `ShellPage`.
- **Success:** All nine topics are reachable from the contents, lines stay within 75 characters and every known path renders on a server without rewrites.
- **Error:** A safety or availability statement without a named source or date fails the content check.
- **Recovery:** Adding the source or date passes it.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Detailed design: [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-verification/README.md) and its [acceptance tests](../detailed-designs/trust/guide-verification/acceptance-tests.md)
- Magic Patterns: [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm). Mocks `pages/guide`: [default](../mocks/pages/guide/default.html), [stale](../mocks/pages/guide/stale.html), [unit-100g](../mocks/pages/guide/unit-100g.html), [unit-lb](../mocks/pages/guide/unit-lb.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [cut-chart](../design-system/components/cut-chart.html), [list](../design-system/components/list.html), [link](../design-system/components/link.html), [description-list](../design-system/components/description-list.html), [breadcrumb](../design-system/components/breadcrumb.html)
- Patterns: [content](../design-system/patterns/content.html), [navigation](../design-system/patterns/navigation.html)
- Foundations: [typography](../design-system/foundations/typography.html), [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #039, #043, #044.
- Food-safety and species statements need real named sources; web access is needed to read them. Never invent one.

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

- Built: `/guide` is a lazy route with the cut chart, nine topics, "Once it is home" (sourced kitchen safety) and "How we verify" (verification and flyer expiry). Availability lines and cut prices are worked out from the catalog and dated.
- Sources read on 2026-12-26: Health Canada pages on defrosting, cooking temperatures, storage and safer food choices; NOAA Fisheries species pages for Sockeye, Chinook and Coho; Angelo's Waterfront's sushi-grade product page for its 48-hour claim. The Steelhead naming sentence is the wording `L2-028.2` requires; the CFIA Fish List entry could not be read, so it carries no source link.
- Steps 3 to 5: the guide screen already existed in the MagicOS project, mocks and design system (cut chart); no new design. Differences from the mock: statements without a source there (Coho "leaner", "deeper colour"; Steelhead "a little leaner") were dropped or replaced with cited ones, and the topic "Where it turned up" lines are computed from the catalog.
- `L2-053.2`'s "catch renders while code and images are held" check passed before the guide existed, as the hero never depended on it; the companion check that the guide is fetched only on request failed first.

- Lazy-load comparator, ticket, card and guide so none blocks the hero (`L2-053.2`).
- Extend the old-data banner spec (`L2-030.4`) to `/guide`.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
