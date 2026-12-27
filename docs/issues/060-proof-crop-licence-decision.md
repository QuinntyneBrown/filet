# 060 — Decide how retailer proof images are licensed

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 0.5 days · **Depends on:** #059

## Goal

Every image the site ships is filet's own or carries a recorded licence, and proof stays available behind a price.

## Dependencies

- [#059 — Assert the clauses no test checked](059-assert-every-criterion-clause.md)

## Requirements

- [L2-050](../specs/L2.md#l2-050-original-brand-and-editorial-craft) — Original brand and editorial craft (criteria 1)
- [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer) — Verification provenance on every offer (criteria 2)

## Decision (2026-12-27)

Option 2 of the two this issue offered was taken: the 13 crops in `frontend/public/proof/` and their `proofImage` fields
are removed, so those offers read "No proof image". It meets `L2-050.1` as written and needs no licence nobody holds.
The other option, an exception or a recorded basis, would change what the owner requires, so it was not written.

**The product owner can reverse this.** To show crops again, record the basis or the exception in
[the originality review](../reviews/originality.md) and `L2-050.1`, then restore the files and fields from the commit
before this one. The research screenshots are unchanged in `docs/research/`.

Each offer keeps its source link, the printed wording the catalog records and its verification date.

## Acceptance tests

| Criterion | Level | Test | Red before the change |
|---|---|---|---|
| `L2-050.1` | Build | `tools/build/tests/originality.test.ts` (`npm run test:scripts`) | 13 crops (and two cut drawings listed outside a table) not recorded as original or licensed |
| `L2-050.1` | E2E | `frontend/e2e/specs/provenance.spec.ts` | The Loblaws proof showed a crop instead of "No proof image" |

The journeys about a shown, unreachable or offline proof image (`L2-029.2`, `L2-046.4`) now name filet's own icon as a
stand-in, since the catalog holds none. `L2-036.4` now requires `dist/proof/` to hold exactly the images the catalog
names. The rest of `L2-050.1`, copy and artwork, stays a recorded manual review.

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated: criteria unchanged; `L2-029` and `L2-050` statuses updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): N/A — no new screen or state; the existing `no-proof-image` state is what shows
- [x] 4. HTML mocks match the design (UI): N/A — `dialogs/price-source/no-proof-image` already exists
- [x] 5. Design system updated (UI): N/A — no component or token changed
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`
