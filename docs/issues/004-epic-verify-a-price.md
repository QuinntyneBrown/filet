# 004 — Verify a price

**Status:** In Progress · **Type:** Epic · **Journey:** J04 · **Effort:** 5.5 days

## Goal

A shopper checks where a price came from, when it was verified, and whether it has lapsed.

Value rank 4 of 14 in [journeys](../journeys.md).

## Issues

- [x] [#021 — Compute offer status and staleness in Toronto time](021-toronto-offer-status.md) (B02, 1 day)
- [x] [#026 — Label expired offers and unknown facts honestly](026-expired-and-missing-facts.md) (B03, 1 day)
- [x] [#044 — Open the proof behind any price](044-price-provenance.md) (B11, 2 days)
- [x] [#055 — Say the condition, area and verification date wherever a price shows](055-context-beside-every-price.md) (1 day)
- [ ] [#060 — Decide how retailer proof images are licensed](060-proof-crop-licence-decision.md) (0.5 days)

## Requirements

[L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding), [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer), [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings), [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time), [L2-033](../specs/L2.md#l2-033-staleness-of-prices-without-a-flyer-window), [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script), [L2-035](../specs/L2.md#l2-035-no-invented-or-unsupported-facts), [L2-059](../specs/L2.md#l2-059-build-and-data-diagnostics)

## Also needs

Its slices depend directly on these issues from other epics:

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)
- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)
- [#037 — Open a store dossier by link or click](037-store-dossier.md)
- [#041 — Compare offers on true cost and quality](041-compare-content.md)
- [#043 — Share a deal card](043-price-share-card.md)
