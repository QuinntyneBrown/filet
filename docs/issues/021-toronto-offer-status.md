# 021 — Compute offer status and staleness in Toronto time

**Status:** Open · **Type:** Slice · **Journey:** J04 · **Effort:** 1 day · **Depends on:** #019

**Build step:** B02 Price catalog, schema and validator. **Epic:** [004 — Verify a price](004-epic-verify-a-price.md)

## Goal

Every consumer can tell whether an offer is upcoming, active, ending today, expired or stale, whatever the device time zone.

## Dependencies

- [#019 — Define the catalog schema, source data and validator](019-catalog-schema-validator.md)

## Requirements

- [L2-032](../specs/L2.md#l2-032-flyer-window-status-in-toronto-time) — Flyer window status in Toronto time (criteria 1, 2, 3, 5)
- [L2-033](../specs/L2.md#l2-033-staleness-of-prices-without-a-flyer-window) — Staleness of prices without a flyer window (all criteria)
- [L2-034](../specs/L2.md#l2-034-reproducible-refresh-and-validation-script) — Reproducible refresh and validation script (criteria 4)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-032.1` | Unit | `frontend/src/app/domain/offer-status.spec.ts` | Status for `valid_to` 2026-12-24 at `04:59:59Z` and `05:00:00Z` on the 25th. | `endsToday`, then `expired`. |
| `L2-032.2` | Unit | `frontend/src/app/domain/offer-status.spec.ts` | Status for `valid_from` 2026-12-25 one second apart across `05:00:00Z`. | `upcoming`, then `active`. |
| `L2-032.3` | Unit | `frontend/src/app/domain/offer-status.spec.ts` | Expiry instant for `valid_to` 2027-03-14. | `2027-03-15T04:00:00Z`. |
| `L2-032.5` | Unit | `frontend/src/app/domain/offer-status.spec.ts` | Device instant earlier than `verifiedAt`. | The verification instant is used. |
| `L2-033.1` | Unit | `frontend/src/app/domain/offer-status.spec.ts` | Windowless offer verified 2026-12-24 at `2026-12-31T23:59:59-05:00`. | Current. |
| `L2-033.2` | E2E | `frontend/e2e/specs/staleness.spec.ts` | Fix `2027-01-01T00:00:00-05:00` and reveal lapsed offers. | Badge "Stale — verified Dec 24, 2026"; no rank or score; not in hero or median. |
| `L2-033.3` | E2E | `frontend/e2e/specs/staleness.spec.ts` | Clock 2027-01-01 noon; read the Farm Boy smoked offer, verified 2026-12-24 with a window to 2027-01-01. | Current, and its row and provenance read "Verified 8 days ago". |
| `L2-034.4` | Script | `tools/catalog/tests/commands.test.ts` | Run validate with `--date 2026-12-24`. | 50 current, 2 expired, 3 upcoming. |

### Initial failure (RED)

The status functions are stubs returning "active", so boundary instants, the 8-day staleness case and the `--date` counts all assert the wrong value.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

**Browser exemption:** Pure domain and script behaviour; the visible effects are tested by #026, #034 and #036.

- **Page and component objects:** None; unit and script tests.
- **Success:** For 2026-12-24 `validate --date` reports 50 current, 2 expired and 3 upcoming.
- **Error:** A device clock behind the verification time cannot make an offer look fresher.
- **Recovery:** Using the verification time as "now" restores the correct status.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [Flyer windows, staleness and Toronto time](../detailed-designs/catalog/offer-status/README.md) and its [acceptance tests](../detailed-designs/catalog/offer-status/acceptance-tests.md)
- No visible surface, so no frame, mock or design-system page applies.

## Blockers

- Issue blockers: #019.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI) N/A — no visible surface
- [ ] 4. HTML mocks match the design (UI) N/A — no visible surface
- [ ] 5. Design system updated (UI) N/A — no visible surface
- [ ] 6. Detailed design written (exists; update it if the build differs)
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Pure TypeScript in `frontend/src/app/domain/`, shared with the Node tools.
- Skills: `implementing-issues`, `implementing-incrementally`.
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
