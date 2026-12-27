# Implementation plan

The ordered implementation issues, excluding epic containers. Build steps run one after another, B01 to B12; inside a step, work top to bottom. No issue depends on a later step or a later row.

| Order | Build step | Issue path | Journey | Effort | Depends on |
|---|---|---|---|---|---|
| 1 | B01 | [docs/issues/015-static-angular-app.md](015-static-angular-app.md) | J01 | 2 days | None |
| 2 | B01 | [docs/issues/016-shell-brand-tokens.md](016-shell-brand-tokens.md) | J01 | 2 days | #015 |
| 3 | B01 | [docs/issues/017-light-dark-theme.md](017-light-dark-theme.md) | J01 | 1 day | #016 |
| 4 | B01 | [docs/issues/018-routes-guards-budgets.md](018-routes-guards-budgets.md) | J01 | 2 days | #016 |
| 5 | B02 | [docs/issues/019-catalog-schema-validator.md](019-catalog-schema-validator.md) | J03 | 2 days | #015 |
| 6 | B02 | [docs/issues/020-catalog-build-command.md](020-catalog-build-command.md) | J03 | 1 day | #019 |
| 7 | B02 | [docs/issues/021-toronto-offer-status.md](021-toronto-offer-status.md) | J04 | 1 day | #019 |
| 8 | B02 | [docs/issues/022-exact-price-conversion.md](022-exact-price-conversion.md) | J05 | 1 day | #019 |
| 9 | B02 | [docs/issues/050-load-catalog-states.md](050-load-catalog-states.md) | J02 | 1 day | #017, #018, #020 |
| 10 | B03 | [docs/issues/023-load-catalog-safely.md](023-load-catalog-safely.md) | J02 | 1 day | #050 |
| 11 | B03 | [docs/issues/024-ranked-leaderboard-rows.md](024-ranked-leaderboard-rows.md) | J02 | 3 days | #022, #023, #021 |
| 12 | B03 | [docs/issues/025-coverage-and-unpriced.md](025-coverage-and-unpriced.md) | J02 | 2 days | #024 |
| 13 | B03 | [docs/issues/026-expired-and-missing-facts.md](026-expired-and-missing-facts.md) | J04 | 1 day | #024 |
| 14 | B04 | [docs/issues/027-unit-switcher.md](027-unit-switcher.md) | J05 | 2 days | #024 |
| 15 | B04 | [docs/issues/028-truth-calculator.md](028-truth-calculator.md) | J08 | 2 days | #027 |
| 16 | B04 | [docs/issues/029-calculator-validation.md](029-calculator-validation.md) | J08 | 1 day | #028 |
| 17 | B05 | [docs/issues/030-il-taglio-domain.md](030-il-taglio-domain.md) | J09 | 2 days | #019, #021, #022 |
| 18 | B05 | [docs/issues/031-scores-and-explanation.md](031-scores-and-explanation.md) | J09 | 2 days | #024, #026, #027, #030 |
| 19 | B06 | [docs/issues/032-leaderboard-filters.md](032-leaderboard-filters.md) | J07 | 2 days | #031 |
| 20 | B06 | [docs/issues/033-sort-and-filter-sheet.md](033-sort-and-filter-sheet.md) | J07 | 1 day | #032 |
| 21 | B07 | [docs/issues/034-hero-selection.md](034-hero-selection.md) | J01 | 3 days | #027, #031 |
| 22 | B07 | [docs/issues/035-hero-content-and-saving.md](035-hero-content-and-saving.md) | J01 | 3 days | #034 |
| 23 | B07 | [docs/issues/036-countdown-and-live-recalculation.md](036-countdown-and-live-recalculation.md) | J01 | 2 days | #029, #035 |
| 24 | B08 | [docs/issues/037-store-dossier.md](037-store-dossier.md) | J06 | 3 days | #033, #035 |
| 25 | B08 | [docs/issues/038-store-directions.md](038-store-directions.md) | J06 | 2 days | #035, #037 |
| 26 | B08 | [docs/issues/039-neighbourhood-radar.md](039-neighbourhood-radar.md) | J12 | 3 days | #037 |
| 27 | B09 | [docs/issues/040-compare-selection.md](040-compare-selection.md) | J10 | 2 days | #031, #037 |
| 28 | B09 | [docs/issues/041-compare-content.md](041-compare-content.md) | J10 | 2 days | #040 |
| 29 | B10 | [docs/issues/042-la-mia-lista.md](042-la-mia-lista.md) | J11 | 3 days | #027, #037 |
| 30 | B10 | [docs/issues/043-price-share-card.md](043-price-share-card.md) | J13 | 2 days | #042 |
| 31 | B11 | [docs/issues/044-price-provenance.md](044-price-provenance.md) | J04 | 2 days | #037, #041, #043 |
| 32 | B11 | [docs/issues/045-buyer-guide.md](045-buyer-guide.md) | J14 | 2 days | #039, #043, #044 |
| 33 | B12 | [docs/issues/046-load-failure-and-offline.md](046-load-failure-and-offline.md) | J02 | 2 days | #034, #039, #044 |
| 34 | B12 | [docs/issues/047-storage-resilience.md](047-storage-resilience.md) | J02 | 2 days | #042 |
| 35 | B12 | [docs/issues/048-keyboard-and-visual-access.md](048-keyboard-and-visual-access.md) | J01 | 3 days | #045, #046, #047, #051 |
| 36 | B12 | [docs/issues/049-canonical-shots-release-gate.md](049-canonical-shots-release-gate.md) | J01 | 3 days | #048 |
| 37 | B12 | [docs/issues/051-sticker-check-while-loading.md](051-sticker-check-while-loading.md) | J02 | 1 day | #046 |

## Build steps

| Step | Scope | Issues | Effort |
|---|---|---|---|
| B01 | Static app shell, tokens, themes and brand | #015, #016, #017, #018 | 7 days |
| B02 | Price catalog, schema and validator | #019, #020, #021, #022, #050 | 6 days |
| B03 | Live price leaderboard | #023, #024, #025, #026 | 7 days |
| B04 | Unit switcher and Truth Calculator | #027, #028, #029 | 5 days |
| B05 | Il Taglio value index | #030, #031 | 4 days |
| B06 | Filter and sort ribbon | #032, #033 | 3 days |
| B07 | Catch of the Week hero | #034, #035, #036 | 8 days |
| B08 | Store radar and dossier drawer | #037, #038, #039 | 8 days |
| B09 | Deal comparator | #040, #041 | 4 days |
| B10 | La Mia Lista | #042, #043 | 5 days |
| B11 | Buyer guide and verification | #044, #045 | 4 days |
| B12 | Offline, error and focus states | #046, #047, #048, #049, #051 | 11 days |

## Working rules

- Each step is one job of about 90 minutes of work. Effort days are the repository's estimating unit (see [estimates](../estimates/README.md)), not job time. Whether every step fits 90 minutes is a judgement that no build has tested; B07, B08 and B12 are the heaviest.
- Push each finished issue before starting the next, so a repair job can continue from GitHub.
- Run long browser suites once, at the end of the step, in the foreground.
- A criterion belongs to one issue. When a later view must also meet it, that view's issue extends the same spec.
- Price data: tests use the frozen 2026-12-24 fixture. Never present an R01 price as current without re-verifying it.

## Coverage

- Requirements: 59 of 59 L2 and 264 of 264 acceptance criteria are each assigned to exactly one issue.
- Journeys: all 14 rows of [journeys](../journeys.md) have an epic, and each epic's slice effort equals the row's effort (72 days in total).
- Order: 37 slices; every dependency points to an earlier row, so the graph has no cycle.

| Journey | Epic | Slices |
|---|---|---|
| Find best deal | [001](001-epic-find-best-deal.md) | #015, #016, #017, #018, #034, #035, #036, #048, #049 |
| Compare local prices | [002](002-epic-compare-local-prices.md) | #050, #023, #024, #025, #046, #047 |
| Refresh verified prices | [003](003-epic-refresh-verified-prices.md) | #019, #020 |
| Verify a price | [004](004-epic-verify-a-price.md) | #021, #026, #044 |
| Switch price units | [005](005-epic-switch-price-units.md) | #022, #027 |
| Get to the store | [006](006-epic-get-to-the-store.md) | #037, #038 |
| Filter and sort offers | [007](007-epic-filter-and-sort-offers.md) | #032, #033 |
| Check flyer math | [008](008-epic-check-flyer-math.md) | #028, #029 |
| Judge overall value | [009](009-epic-judge-overall-value.md) | #030, #031 |
| Compare deals side-by-side | [010](010-epic-compare-deals-side-by-side.md) | #040, #041 |
| Keep a shopping list | [011](011-epic-keep-a-shopping-list.md) | #042 |
| Explore store radar | [012](012-epic-explore-store-radar.md) | #039 |
| Share a deal | [013](013-epic-share-a-deal.md) | #043 |
| Learn to buy salmon | [014](014-epic-learn-to-buy-salmon.md) | #045 |
