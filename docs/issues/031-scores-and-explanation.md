# 031 — Show scores and explain them

**Status:** Completed · **Type:** Slice · **Journey:** J09 · **Effort:** 2 days · **Depends on:** #024, #026, #027, #030

**Build step:** B05 Il Taglio value index. **Epic:** [009 — Judge overall value](009-epic-judge-overall-value.md)

## Goal

Each row shows its Il Taglio score, and a dialog shows the weights and that offer's components.

## Dependencies

- [#024 — Show ranked leaderboard rows](024-ranked-leaderboard-rows.md)
- [#026 — Label expired offers and unknown facts honestly](026-expired-and-missing-facts.md)
- [#027 — Switch every price between lb, kg and 100 g](027-unit-switcher.md)
- [#030 — Compute the Il Taglio score](030-il-taglio-domain.md)

## Requirements

- [L2-006](../specs/L2.md#l2-006-leaderboard-rows-and-ranking) — Leaderboard rows and ranking (criteria 1, 3)
- [L2-014](../specs/L2.md#l2-014-il-taglio-score) — Il Taglio score (criteria 4)
- [L2-015](../specs/L2.md#l2-015-il-taglio-explanation-and-tie-breaks) — Il Taglio explanation and tie-breaks (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-014.4` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Test-only variant on 2026-12-24 holding one expired, stale (old `verifiedAt`, no window), upcoming, unweighed and anomaly offer; reveal them. | Each reads "Not rated" with its reason. |
| `L2-015.1` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Sort by value. | Loblaws precedes No Frills. |
| `L2-015.2` | Unit | `frontend/src/app/domain/il-taglio.spec.ts` | Two offers equal except id, in both input orders. | Lower id first. |
| `L2-015.3` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Activate "How this is scored" on a row. | Dialog shows 45, 25, 15, 15 and the four component values; Escape closes and restores focus. |
| `L2-015.4` | E2E | `frontend/e2e/specs/il-taglio.spec.ts` | Switch units. | Scores unchanged. |
| `L2-006.1` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | Read a ranked row with unknown origin and harvest. | All listed fields; "Not stated" and "Unspecified". |
| `L2-006.3` | E2E | `frontend/e2e/specs/leaderboard-rows.spec.ts` | Find the Food Basics `$5.99/lb` offer. | Under the unranked heading with "Online anomaly — confirm in store"; no score. |

### Initial failure (RED)

Rows carry no score, "Not rated" never appears and there is no "How this is scored" dialog.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Leaderboard.score()`, `ScoreDialog` (weights, components, close).
- **Success:** Every ranked row has all fields including its score; the dialog shows four weights and four values; units leave scores unchanged.
- **Error:** Unranked, expired, stale or upcoming offers read "Not rated" with the reason.
- **Recovery:** Closing the dialog by Escape returns focus to the score that opened it.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Salmon price leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md) and its [acceptance tests](../detailed-designs/discovery/leaderboard-filters/acceptance-tests.md)
- Detailed design: [Il Taglio value index](../detailed-designs/pricing/il-taglio/README.md) and its [acceptance tests](../detailed-designs/pricing/il-taglio/acceptance-tests.md)
- Magic Patterns: [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien). Mocks `pages/leaderboard`: [default](../mocks/pages/leaderboard/default.html), [empty](../mocks/pages/leaderboard/empty.html), [error](../mocks/pages/leaderboard/error.html), [expired-shown](../mocks/pages/leaderboard/expired-shown.html), [filtered](../mocks/pages/leaderboard/filtered.html), [focus-rings](../mocks/pages/leaderboard/focus-rings.html), [loading](../mocks/pages/leaderboard/loading.html), [no-results](../mocks/pages/leaderboard/no-results.html), [row-open](../mocks/pages/leaderboard/row-open.html), [sort-drive](../mocks/pages/leaderboard/sort-drive.html), [sort-value](../mocks/pages/leaderboard/sort-value.html), [unit-100g](../mocks/pages/leaderboard/unit-100g.html), [unit-lb](../mocks/pages/leaderboard/unit-lb.html)
- Magic Patterns: [How this is scored](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=oF4bZHU89vxBwnDeWGwaLk). Mocks `dialogs/score`: [default](../mocks/dialogs/score/default.html), [not-rated](../mocks/dialogs/score/not-rated.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [score-chip](../design-system/components/score-chip.html), [dialog](../design-system/components/dialog.html), [price-ledger](../design-system/components/price-ledger.html), [progress-bar](../design-system/components/progress-bar.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html), [tables](../design-system/patterns/tables.html)
- Foundations: [accessibility](../design-system/foundations/accessibility.html)

## Blockers

- Issue blockers: #024, #026, #027, #030.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
- 2026-12-26: `L2-015.1` needs a sort by value, so this slice adds "Sort by" with "Lowest $/kg" and "Highest Il Taglio" (a two-choice dock below 768px). #033 adds "Closest drive" and owns `L2-017` and `L2-018`.
- 2026-12-26: `L2-014.4` needs an upcoming offer to be visible, so the board lists flyers that have not started under "Starting soon", closed by default (`L2-033.6`). The Magic Patterns leaderboard, mocks and score chip page show this and the "Not rated" chip.
- 2026-12-26 evidence: `npx playwright test --config frontend/playwright.config.ts il-taglio leaderboard-rows` failed 11 tests on the missing score, reason, sort and dialog before the code, and the 360px dock test failed before the dock; all 12 `il-taglio.spec.ts` tests of that time passed afterwards, and the dock test with them.
