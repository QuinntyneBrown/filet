# 040 — Select up to three offers to compare

**Status:** Completed · **Type:** Slice · **Journey:** J10 · **Effort:** 2 days · **Depends on:** #031, #037

**Build step:** B09 Deal comparator. **Epic:** [010 — Compare deals side-by-side](010-epic-compare-deals-side-by-side.md)

## Goal

A shopper marks two or three offers anywhere and finds them side by side at `/compare`, after reload too.

## Dependencies

- [#031 — Show scores and explain them](031-scores-and-explanation.md)
- [#037 — Open a store dossier by link or click](037-store-dossier.md)

## Requirements

- [L2-024](../specs/L2.md#l2-024-comparator-selection) — Comparator selection (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-024.1` | E2E | `frontend/e2e/specs/compare-selection.spec.ts` | Add two, then three offers from different lists. | Side-by-side columns. |
| `L2-024.2` | E2E | `frontend/e2e/specs/compare-selection.spec.ts` | Add a fourth. | Refusal message; three columns unchanged. |
| `L2-024.3` | E2E | `frontend/e2e/specs/compare-selection.spec.ts` | Select one. | Prompt for at least one more. |
| `L2-024.4` | E2E | `frontend/e2e/specs/compare-selection.spec.ts` | Remove one, then Clear. | View updates; focus on the next remove control, then the leaderboard link. |
| `L2-024.5` | E2E | `frontend/e2e/specs/compare-selection.spec.ts` | Reload, including a stored unknown id. | Selection restored; unknown id dropped with a notice. |

### Initial failure (RED)

No "Compare" control exists and `/compare` is empty of selection, messages and persistence.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `ComparePage` (selected, remove, clear), `Leaderboard.compare()`, `Toasts`.
- **Success:** Two or three offers appear side by side and are restored after reload.
- **Error:** A fourth is refused with "Compare up to 3 offers. Remove one first."; unknown stored ids are dropped with a notice.
- **Recovery:** Removing or clearing updates the view and moves focus sensibly.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Side-by-side deal comparator](../detailed-designs/decisions/deal-comparator/README.md) and its [acceptance tests](../detailed-designs/decisions/deal-comparator/acceptance-tests.md)
- Magic Patterns: [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4). Mocks `pages/compare`: [default](../mocks/pages/compare/default.html), [dropped-ids](../mocks/pages/compare/dropped-ids.html), [empty](../mocks/pages/compare/empty.html), [expired-offer](../mocks/pages/compare/expired-offer.html), [full-refused](../mocks/pages/compare/full-refused.html), [one](../mocks/pages/compare/one.html), [two](../mocks/pages/compare/two.html), [unit-100g](../mocks/pages/compare/unit-100g.html), [unit-lb](../mocks/pages/compare/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/toast`: [back-online](../mocks/notifications/toast/back-online.html), [compare-added](../mocks/notifications/toast/compare-added.html), [copied](../mocks/notifications/toast/copied.html), [danger](../mocks/notifications/toast/danger.html), [deal-lapsed](../mocks/notifications/toast/deal-lapsed.html), [info](../mocks/notifications/toast/info.html), [stacked](../mocks/notifications/toast/stacked.html), [success](../mocks/notifications/toast/success.html), [warning](../mocks/notifications/toast/warning.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [comparison-table](../design-system/components/comparison-table.html), [button](../design-system/components/button.html), [chip](../design-system/components/chip.html), [toast](../design-system/components/toast.html), [empty-state](../design-system/components/empty-state.html), [banner](../design-system/components/banner.html)
- Patterns: [empty-states](../design-system/patterns/empty-states.html), [notifications](../design-system/patterns/notifications.html)

## Blockers

- Issue blockers: #031, #037.
- No external blocker known.

## Evidence

- **RED:** `npm run build`, then `npx playwright test specs/compare-selection` in `frontend/`, before any production code: 16 of 16 failed, each on a missing Compare control, comparator message, column or alert.
- **GREEN:** the same command: 16 of 16 passed (`frontend/e2e/specs/compare-selection.spec.ts`, L2-024.1 to .5 and L2-041.3 for the comparison list).
- **Test corrected after RED:** the suggestion expected after adding Walmart was taken from the mock (Marché Adonis). The catalog's next lowest fillet price is $19.80/kg at Food Basics, so the expectation now says that.
- **Regression:** `npm test` run in parts (the whole run exceeds the tool time limit): catalog, unit, script, 260 app browser tests, issues viewer, logo and mock suites. `npm run test:perf`, `test:budgets` (JavaScript 102.3 KB of 150 KB) and `test:secrets` pass.

## Built differently from the mocks and design

- "Add an offer" suggests the nearest fresh fillet at each of the three lowest prices, from the catalog. Three stores tie at $19.58/kg, so "three cheapest" would offer no choice; the mock's three picks are sample content.
- The count beside "Compare" in the header and tab bar is the compare bar; there is no separate bar.
- A dossier holds its own toast outlet, because a modal dialog hides everything outside it.
- The "Proof" control belongs to #044.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — Compare `bP7CXDbUx3ti29dHufCKu4` and Notifications `vcSfXNnjJyiyLsxDFdsuDe` listed in the MagicOS project
- [x] 4. HTML mocks match the design (UI) — `pages/compare` and `notifications` already cover every state; unchanged
- [x] 5. Design system updated (UI) — N/A — the comparison table, toast, empty state, chip and banner are already specified there; no new component or token
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
