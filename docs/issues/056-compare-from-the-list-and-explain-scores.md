# 056 — Compare from La Mia Lista and explain compared scores

**Status:** Open · **Type:** Slice · **Journey:** J10 · **Effort:** 1 day · **Depends on:** #055

## Goal

A shopper can compare offers from the ticket, ask how a compared score was made, and read the ticket in the chosen unit.

## Dependencies

- [#055 — Say the condition, area and verification date wherever a price shows](055-context-beside-every-price.md)

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparator-selection) — Comparator selection (criteria 1, 2)
- [L2-015](../specs/L2.md#l2-015-il-taglio-explanation-and-tie-breaks) — Il Taglio explanation and tie-breaks (criteria 3)
- [L2-008](../specs/L2.md#l2-008-instant-unit-switcher) — Instant unit switcher (criteria 2)

## Defects found

- La Mia Lista had no Compare control, though `L2-024.1` says offers in any list.
- The comparator showed scores with no "How this is scored".
- The ticket's worked serving cost stayed per kg whatever unit was chosen.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `frontend/e2e/specs/list-compare.spec.ts`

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
