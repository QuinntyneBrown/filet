# 002 — Compare local prices

**Status:** Completed · **Type:** Epic · **Journey:** J02 · **Effort:** 22 days

## Goal

A shopper scans every current salmon offer across nearby stores, ranked, with unpriced stores stated honestly, even when data fails to load.

Value rank 2 of 14 in [journeys](../journeys.md).

## Issues

- [x] [#050 — Load the catalog with loading, error and retry states](050-load-catalog-states.md) (B02, 1 day)
- [x] [#023 — Load the catalog safely and show a loading state](023-load-catalog-safely.md) (B03, 1 day)
- [x] [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md) (B03, 3 days)
- [x] [#025 — Show full coverage and unpriced stores](025-coverage-and-unpriced.md) (B03, 2 days)
- [x] [#046 — Recover from load failures and going offline](046-load-failure-and-offline.md) (B12, 2 days)
- [x] [#047 — Work when device storage is blocked or full](047-storage-resilience.md) (B12, 2 days)
- [x] [#051 — Check a sticker price while the list loads](051-sticker-check-while-loading.md) (B12, 1 day)
- [x] [#061 — Expose salmon offers through WebMCP](061-webmcp-salmon-tools.md) (2 days)
- [x] [#062 — Ask filet about local salmon prices on device](062-ask-filet.md) (3 days)
- [x] [#066 — Answer everyday questions and follow-ups in Ask filet](066-everyday-chat-questions.md) (1 day)
- [x] [#067 — Answer groups, budgets and store follow-ups in Ask filet](067-chat-follow-up-questions.md) (1 day)
- [x] [#068 — Move to the next offer and read more plain words in Ask filet](068-chat-next-offer-and-plain-words.md) (1 day)
- [x] [#069 — Answer storage and kitchen questions in Ask filet](069-chat-storage-and-kitchen-questions.md) (0.5 days)
- [x] [#070 — Understand short follow-ups in Ask filet](070-chat-short-follow-ups.md) (0.5 days)
- [x] [#071 — Show the highest price and sort from highest to lowest](071-highest-price-and-sort.md) (1 day)

## Requirements

[L2-061](../specs/L2.md#l2-061-ask-filet), [L2-060](../specs/L2.md#l2-060-webmcp-salmon-tools), [L2-005](../specs/L2.md#l2-005-leaderboard-coverage-and-unpriced-stores), [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking), [L2-007](../specs/L2.md#l2-007-retailer-list-integrity), [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding), [L2-036](../specs/L2.md#l2-036-static-production-build), [L2-038](../specs/L2.md#l2-038-catalog-delivery-and-versioning), [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device), [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full), [L2-043](../specs/L2.md#l2-043-loading-state), [L2-045](../specs/L2.md#l2-045-invalid-records), [L2-046](../specs/L2.md#l2-046-load-failure-offline-and-retry), [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security), [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics)

## Also needs

Its slices depend directly on these issues from other epics:

- [#017 — Switch between light and dark themes](017-light-dark-theme.md)
- [#018 — Add routes, the not-found page and release guards](018-routes-guards-budgets.md)
- [#020 — Build the catalog reproducibly](020-catalog-build-command.md)
- [#021 — Compute offer status and staleness in Toronto time](021-toronto-offer-status.md)
- [#022 — Convert advertised prices exactly](022-exact-price-conversion.md)
- [#034 — Select the Catch of the Week](034-hero-selection.md)
- [#039 — Plot stores on the neighbourhood radar](039-neighbourhood-radar.md)
- [#042 — Keep a shopping ticket in La Mia Lista](042-la-mia-lista.md)
- [#044 — Open the proof behind any price](044-price-provenance.md)
