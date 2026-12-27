# Issues — filet (`filet.to`)

File-based issue tracking for **filet** (`filet.to`). Every epic and vertical-slice issue lives as a numbered Markdown file in `docs/issues/` rather than in GitHub Issues.

## Local Launch Command

Start the zero-dependency Issues Viewer from the repository root:

```sh
npm run issues
```

Then open **<http://127.0.0.1:4321/>** in your browser.

- Override the port with `PORT=5000 npm run issues` (or `PORT=5000 node tools/issues-viewer/server.mjs`).
- Live reload updates the viewer automatically when files under `docs/` change.
- **Disk fallback (no server):** Open `tools/issues-viewer/index.html` directly from disk and choose the repository folder (or its `docs/` folder) to browse issues locally.

## Conventions

- **File naming:** `NNN-short-kebab-slug.md`, numbered sequentially from `001` without gaps. Never reuse an issue number. `TEMPLATE.md` is excluded from the issue list; `README.md` appears as the Overview index.
- **Template:** Copy [TEMPLATE.md](TEMPLATE.md) when creating a new issue or epic.
- **Title:** First `# ` heading formatted as `# NNN — Short Title`.
- **Meta line:** First line containing `**Status:**`, with fields separated by ` · `:
  ```markdown
  **Status:** Open · **Type:** Slice · **Journey:** J01 · **Effort:** 1 day · **Depends on:** #001
  ```
  - **Status:** `Open`, `In Progress`, or `Completed` (`Done` and `Closed` also count as completed).
  - **Type:** `Slice` or `Epic` (epics are tracked separately and excluded from slice completion metrics).
  - **Journey:** Journey code from `docs/journeys.md` (or `n/a`).
  - **Effort:** Estimated effort in days (e.g., `1 day`, `2 days`, `0.5 days`).
  - **Depends on:** Comma-separated issue numbers (e.g., `#001, #002`) or `None`. Dependencies may also be listed in a `## Dependencies` section as Markdown links to numbered issues (e.g., `- [#001 — Title](001-slug.md)`).
- **Checklists:** Standard `- [ ]` / `- [x]` items are counted per issue and aggregated across slices.
- **Linked docs:** Relative links to `.md` files anywhere under `docs/` (such as `../project-brief.md`, `../specs/L2.md`, or sibling issues) open directly inside the viewer.

## Issue Index

Epics 001–014 follow the value order of [journeys](../journeys.md). Slices follow the build order in the [implementation plan](implementation-plan.md).

| # | Title | Type | Status | Journey | Effort | Depends on |
| --- | --- | --- | --- | --- | --- | --- |
| [001](001-epic-find-best-deal.md) | Find best deal | Epic | Completed | J01 | 23 days | — |
| [002](002-epic-compare-local-prices.md) | Compare local prices | Epic | Completed | J02 | 22 days | — |
| [003](003-epic-refresh-verified-prices.md) | Refresh verified prices | Epic | Completed | J03 | 3 days | — |
| [004](004-epic-verify-a-price.md) | Verify a price | Epic | Completed | J04 | 5.5 days | — |
| [005](005-epic-switch-price-units.md) | Switch price units | Epic | Completed | J05 | 3 days | — |
| [006](006-epic-get-to-the-store.md) | Get to the store | Epic | Completed | J06 | 5 days | — |
| [007](007-epic-filter-and-sort-offers.md) | Filter and sort offers | Epic | Completed | J07 | 3 days | — |
| [008](008-epic-check-flyer-math.md) | Check flyer math | Epic | Completed | J08 | 3 days | — |
| [009](009-epic-judge-overall-value.md) | Judge overall value | Epic | Completed | J09 | 4 days | — |
| [010](010-epic-compare-deals-side-by-side.md) | Compare deals side-by-side | Epic | Completed | J10 | 5 days | — |
| [011](011-epic-keep-a-shopping-list.md) | Keep a shopping list | Epic | Completed | J11 | 3 days | — |
| [012](012-epic-explore-store-radar.md) | Explore store radar | Epic | Completed | J12 | 3 days | — |
| [013](013-epic-share-a-deal.md) | Share a deal | Epic | Completed | J13 | 2 days | — |
| [014](014-epic-learn-to-buy-salmon.md) | Learn to buy salmon | Epic | Completed | J14 | 2.5 days | — |
| [015](015-static-angular-app.md) | Scaffold the static Angular app and production build | Slice | Completed | J01 | 2 days | None |
| [016](016-shell-brand-tokens.md) | Build the branded shell from the design tokens | Slice | Completed | J01 | 2 days | #015 |
| [017](017-light-dark-theme.md) | Switch between light and dark themes | Slice | Completed | J01 | 1 day | #016 |
| [018](018-routes-guards-budgets.md) | Add routes, the not-found page and release guards | Slice | Completed | J01 | 2 days | #016 |
| [019](019-catalog-schema-validator.md) | Define the catalog schema, source data and validator | Slice | Completed | J03 | 2 days | #015 |
| [020](020-catalog-build-command.md) | Build the catalog reproducibly | Slice | Completed | J03 | 1 day | #019 |
| [021](021-toronto-offer-status.md) | Compute offer status and staleness in Toronto time | Slice | Completed | J04 | 1 day | #019 |
| [022](022-exact-price-conversion.md) | Convert advertised prices exactly | Slice | Completed | J05 | 1 day | #019 |
| [023](023-load-catalog-safely.md) | Load the catalog safely and show a loading state | Slice | Completed | J02 | 1 day | #050 |
| [024](024-ranked-leaderboard-rows.md) | Show ranked leaderboard rows | Slice | Completed | J02 | 3 days | #022, #023, #021 |
| [025](025-coverage-and-unpriced.md) | Show full coverage and unpriced stores | Slice | Completed | J02 | 2 days | #024 |
| [026](026-expired-and-missing-facts.md) | Label expired offers and unknown facts honestly | Slice | Completed | J04 | 1 day | #024 |
| [027](027-unit-switcher.md) | Switch every price between lb, kg and 100 g | Slice | Completed | J05 | 2 days | #024 |
| [028](028-truth-calculator.md) | Turn a flyer price into true cost | Slice | Completed | J08 | 2 days | #027 |
| [029](029-calculator-validation.md) | Validate calculator input and recover | Slice | Completed | J08 | 1 day | #028 |
| [030](030-il-taglio-domain.md) | Compute the Il Taglio score | Slice | Completed | J09 | 2 days | #019, #021, #022 |
| [031](031-scores-and-explanation.md) | Show scores and explain them | Slice | Completed | J09 | 2 days | #024, #026, #027, #030 |
| [032](032-leaderboard-filters.md) | Filter offers and recover from no matches | Slice | Completed | J07 | 2 days | #031 |
| [033](033-sort-and-filter-sheet.md) | Sort offers and fit the ribbon to any screen | Slice | Completed | J07 | 1 day | #032 |
| [034](034-hero-selection.md) | Select the Catch of the Week | Slice | Completed | J01 | 3 days | #027, #031 |
| [035](035-hero-content-and-saving.md) | Show the hero facts, saving and directions fast | Slice | Completed | J01 | 3 days | #034 |
| [036](036-countdown-and-live-recalculation.md) | Count down and recalculate when a flyer lapses | Slice | Completed | J01 | 2 days | #029, #035 |
| [037](037-store-dossier.md) | Open a store dossier by link or click | Slice | Completed | J06 | 3 days | #033, #035 |
| [038](038-store-directions.md) | Label travel times and link directions | Slice | Completed | J06 | 2 days | #035, #037 |
| [039](039-neighbourhood-radar.md) | Plot stores on the neighbourhood radar | Slice | Completed | J12 | 3 days | #037 |
| [040](040-compare-selection.md) | Select up to three offers to compare | Slice | Completed | J10 | 2 days | #031, #037 |
| [041](041-compare-content.md) | Compare offers on true cost and quality | Slice | Completed | J10 | 2 days | #040 |
| [042](042-la-mia-lista.md) | Keep a shopping ticket in La Mia Lista | Slice | Completed | J11 | 3 days | #027, #037 |
| [043](043-price-share-card.md) | Share a deal card | Slice | Completed | J13 | 2 days | #042 |
| [044](044-price-provenance.md) | Open the proof behind any price | Slice | Completed | J04 | 2 days | #037, #041, #043 |
| [045](045-buyer-guide.md) | Publish the buyer's guide | Slice | Completed | J14 | 2 days | #039, #043, #044 |
| [046](046-load-failure-and-offline.md) | Recover from load failures and going offline | Slice | Completed | J02 | 2 days | #034, #039, #044 |
| [047](047-storage-resilience.md) | Work when device storage is blocked or full | Slice | Completed | J02 | 2 days | #042 |
| [048](048-keyboard-and-visual-access.md) | Pass the keyboard, contrast and layout sweep | Slice | Completed | J01 | 3 days | #045, #046, #047 |
| [049](049-canonical-shots-release-gate.md) | Verify shots A to F and the release gate | Slice | Completed | J01 | 3 days | #048 |
| [050](050-load-catalog-states.md) | Load the catalog with loading, error and retry states | Slice | Completed | J02 | 1 day | #017, #018, #020 |
| [051](051-sticker-check-while-loading.md) | Check a sticker price while the list loads | Slice | Completed | J02 | 1 day | #046 |
| [052](052-refresh-catalog-2026-12-27.md) | Refresh the salmon prices on 2026-12-27 | Slice | Completed | n/a | 0.5 days | #049 |
| [053](053-champion-parity.md) | Compare the real app with the champions | Slice | Completed | J01 | 0.5 days | #049 |
| [054](054-one-clock-for-countdown-and-status.md) | Judge the countdown and stale prices by the same clock | Slice | Completed | J01 | 0.5 days | #053 |
| [055](055-context-beside-every-price.md) | Say the condition, area and verification date wherever a price shows | Slice | Completed | J04 | 1 day | #054 |
| [056](056-compare-from-the-list-and-explain-scores.md) | Compare from La Mia Lista and explain compared scores | Slice | Completed | J10 | 1 day | #055 |
| [057](057-announce-sort-mark-italian-attribute-claims.md) | Announce sorting, mark Italian and attribute a retailer claim | Slice | Completed | J14 | 0.5 days | #056 |
| [058](058-release-gate-runs-every-suite.md) | Run every suite and count every chunk in npm test | Slice | Completed | J01 | 0.5 days | #057 |
| [059](059-assert-every-criterion-clause.md) | Assert the clauses no test checked | Slice | Completed | J01 | 1 day | #058 |
| [060](060-proof-crop-licence-decision.md) | Decide how retailer proof images are licensed | Slice | Completed | J04 | 0.5 days | #059 |
| [061](061-webmcp-salmon-tools.md) | Expose salmon offers through WebMCP | Slice | Completed | J02 | 2 days | #059 |
| [062](062-ask-filet.md) | Ask filet about local salmon prices on device | Slice | Completed | J02 | 3 days | #061 |
| [063](063-refresh-catalog-2026-12-27-second-read.md) | Refresh the salmon prices on 2026-12-27 | Slice | Completed | n/a | 0.5 days | #062 |
| [064](064-preload-app-script.md) | Ask for the application script before the theme script | Slice | Completed | J01 | 0.5 days | #063 |
| [065](065-production-audit-display-modes.md) | Keep chosen controls and the page visible in forced colours and at 200% zoom | Slice | Completed | J01 | 0.5 days | #064 |
| [066](066-everyday-chat-questions.md) | Answer everyday questions and follow-ups in Ask filet | Slice | Completed | J02 | 1 day | #062 |
| [067](067-chat-follow-up-questions.md) | Answer groups, budgets and store follow-ups in Ask filet | Slice | Completed | J02 | 1 day | #066 |
| [068](068-chat-next-offer-and-plain-words.md) | Move to the next offer and read more plain words in Ask filet | Slice | Completed | J02 | 1 day | #067 |
| [069](069-chat-storage-and-kitchen-questions.md) | Answer storage and kitchen questions in Ask filet | Slice | Completed | J02 | 0.5 days | #068 |
| [070](070-chat-short-follow-ups.md) | Understand short follow-ups in Ask filet | Slice | Completed | J02 | 0.5 days | #069 |
| [071](071-highest-price-and-sort.md) | Show the highest price and sort from highest to lowest | Slice | Completed | J02 | 1 day | #070 |
