# 009 — Judge overall value

**Status:** In Progress · **Type:** Epic · **Journey:** J09 · **Effort:** 4 days

## Goal

A shopper ranks offers by Il Taglio score and sees why each scored as it did.

Value rank 9 of 14 in [journeys](../journeys.md).

## Issues

- [x] [#030 — Compute the Il Taglio score](030-il-taglio-domain.md) (B05, 2 days)
- [ ] [#031 — Show scores and explain them](031-scores-and-explanation.md) (B05, 2 days)

## Requirements

[L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking), [L2-012](../specs/L2.md#l2-012-il-taglio-price-component), [L2-013](../specs/L2.md#l2-013-il-taglio-quality-component), [L2-014](../specs/L2.md#l2-014-il-taglio-score), [L2-015](../specs/L2.md#l2-015-il-taglio-explanation-and-tie-breaks), [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script)

## Also needs

Its slices depend directly on these issues from other epics:

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)
- [#021 — Compute offer status and staleness in Toronto time](021-toronto-offer-status.md)
- [#022 — Convert advertised prices exactly](022-exact-price-conversion.md)
- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)
- [#026 — Label expired offers and unknown facts honestly](026-expired-and-missing-facts.md)
- [#027 — Switch every price between lb, kg and 100 g](027-unit-switcher.md)
