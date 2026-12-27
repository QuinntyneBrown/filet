# 060 — Decide how retailer proof images are licensed

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 0.5 days · **Depends on:** #059

## Goal

Every image the site ships is filet's own or carries a recorded licence, and proof stays available behind a price.

## Dependencies

- [#059 — Assert the clauses no test checked](059-assert-every-criterion-clause.md)

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-editorial-craft) — Original brand and editorial craft (criteria 1)
- [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer) — Verification provenance on every offer (criteria 2)

## Waiting on the product owner

The 13 files in `frontend/public/proof/` are crops of retailer and flyer-service screenshots. They hold only printed
words (name, price, dates), with no logo or artwork, but they are not filet's own and no licence is recorded for them
([originality review](../reviews/originality.md#proof-crops-044)). `L2-050.1` asks for one or the other. Removing them
would satisfy it and take away the proof the shopper sees; keeping them needs a decision no job can make.

Choose one:

1. Record the basis on which the crops may be shown, or an exception in `L2-050.1`.
2. Remove the crops and their `proofImage` fields, so those offers read "No proof image".

The same decision settles whether crops or full screenshots are wanted for `L2-029`. The research holds captures for
further offers that read "No proof image" today; they are not cropped while this is open.

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI)
- [ ] 4. HTML mocks match the design (UI)
- [ ] 5. Design system updated (UI)
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
