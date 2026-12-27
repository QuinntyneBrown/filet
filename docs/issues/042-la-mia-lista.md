# 042 — Keep a shopping ticket in La Mia Lista

**Status:** Completed · **Type:** Slice · **Journey:** J11 · **Effort:** 3 days · **Depends on:** #027, #037

**Build step:** B10 La Mia Lista. **Epic:** [011 — Keep a shopping list](011-epic-keep-a-shopping-list.md)

## Goal

A shopper saves up to 30 offers on a butcher ticket that stays on the device and syncs between tabs.

## Dependencies

- [#027 — Switch every price between lb, kg and 100 g](027-unit-switcher.md)
- [#037 — Open a store dossier by link or click](037-store-dossier.md)

## Requirements

- [L2-026](../specs/L2.md#l2-026-la-mia-lista-shortlist) — La Mia Lista shortlist (all criteria)
- [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device) — What is stored on the device (criteria 2)
- [L2-041](../specs/L2.md#l2-041-corrupted-or-outdated-stored-state) — Corrupted or outdated stored state (criteria 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-026.1` | E2E | `frontend/e2e/specs/lista.spec.ts` | Add an offer and activate again. | Appears once; control shows saved; change announced. |
| `L2-026.2` | E2E | `frontend/e2e/specs/lista.spec.ts` | Remove, then Undo. | Leaves and returns in place. |
| `L2-026.3` | E2E | `frontend/e2e/specs/lista.spec.ts` | Add three and reload. | Same order. |
| `L2-026.4` | E2E | `frontend/e2e/specs/lista.spec.ts` | Seed an offer and set a clock after its window. | "Expired <date>". |
| `L2-026.5` | E2E | `frontend/e2e/specs/lista.spec.ts` | Seed an unknown id and remove it. | "No longer listed" line, then gone. |
| `L2-026.6` | E2E | `frontend/e2e/specs/lista.spec.ts` | Seed 30 and add one. | Refusal message; 30 remain. |
| `L2-026.7` | E2E | `frontend/e2e/specs/lista.spec.ts` | Open an empty list. | Explanation and a working link to the leaderboard. |
| `L2-039.2` | E2E | `frontend/e2e/specs/device-storage.spec.ts` | Two pages in one context; change the list in one. | The other updates without reload. |
| `L2-041.3` | Unit | `frontend/src/app/core/codecs.spec.ts` | Lists with invalid and duplicate entries over the limits. | Valid kept, unique, capped at 3 and 30. |

### Initial failure (RED)

There is no "Add to La Mia Lista" control, `/lista` has no ticket and a second tab never changes.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `ListaPage` (lines, remove, undo), `SaveButton`, `Toasts`.
- **Success:** Saved offers appear once, in order, after reload and in other tabs.
- **Error:** The 31st is refused; expired lines are labelled; removed ids read "No longer listed"; invalid stored entries are dropped.
- **Recovery:** Undo restores a removal; the empty ticket links back to the leaderboard.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [La Mia Lista and shareable deal card](../detailed-designs/decisions/shortlist-deal-card/README.md) and its [acceptance tests](../detailed-designs/decisions/shortlist-deal-card/acceptance-tests.md)
- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Magic Patterns: [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn). Mocks `pages/lista`: [default](../mocks/pages/lista/default.html), [empty](../mocks/pages/lista/empty.html), [expired-and-unlisted](../mocks/pages/lista/expired-and-unlisted.html), [full](../mocks/pages/lista/full.html), [removed-undo](../mocks/pages/lista/removed-undo.html), [storage-unavailable](../mocks/pages/lista/storage-unavailable.html), [unit-100g](../mocks/pages/lista/unit-100g.html), [unit-lb](../mocks/pages/lista/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/toast`: [back-online](../mocks/notifications/toast/back-online.html), [compare-added](../mocks/notifications/toast/compare-added.html), [copied](../mocks/notifications/toast/copied.html), [danger](../mocks/notifications/toast/danger.html), [deal-lapsed](../mocks/notifications/toast/deal-lapsed.html), [info](../mocks/notifications/toast/info.html), [stacked](../mocks/notifications/toast/stacked.html), [success](../mocks/notifications/toast/success.html), [warning](../mocks/notifications/toast/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [butcher-ticket](../design-system/components/butcher-ticket.html), [button](../design-system/components/button.html), [toast](../design-system/components/toast.html), [empty-state](../design-system/components/empty-state.html), [badge](../design-system/components/badge.html)
- Patterns: [empty-states](../design-system/patterns/empty-states.html), [notifications](../design-system/patterns/notifications.html)

## Blockers

- Issue blockers: #027, #037.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated (every criterion in scope already had an issue; statuses updated)
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): La Mia Lista and Notifications screens in the MagicOS project
- [x] 4. HTML mocks match the design (UI): N/A — existing mocks used unchanged
- [x] 5. Design system updated (UI): saved state of the save button recorded on the butcher-ticket page
- [x] 6. Detailed design written (updated: the save button does not toggle)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Extends the `L2-008.2` unit spec to the ticket.
- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Evidence

- RED (2026-12-26): `npx playwright test --config frontend/playwright.config.ts specs/lista.spec.ts specs/device-storage.spec.ts` — 16 of 16 failed on the missing control, ticket and tab sync. `npm run test --workspace frontend -- --watch=false` — 3 of 4 new codec cases failed; the fourth covers rejection of a non-list, which already worked.
- GREEN: the same commands — 16 of 16 and 111 of 111 passed.
- "Proof" on a ticket line belongs to #044 and is not built. "Deal card" comes with #043.
