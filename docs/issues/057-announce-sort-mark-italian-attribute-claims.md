# 057 — Announce sorting, mark Italian and attribute a retailer claim

**Status:** Completed · **Type:** Slice · **Journey:** J14 · **Effort:** 0.5 days · **Depends on:** #056

## Goal

Screen reader users hear a new sort order, Italian words are marked, and a raw-fish claim is shown as the retailer's.

## Dependencies

- [#056 — Compare from La Mia Lista and explain compared scores](056-compare-from-the-list-and-explain-scores.md)

## Requirements

- [L2-047](../specs/L2.md#l2-047-keyboard-and-screen-reader-operation) — Keyboard and screen reader operation (criteria 4)
- [L2-049](../specs/L2.md#l2-049-motion-language-and-comfort) — Motion, language and comfort (criteria 3)
- [L2-028](../specs/L2.md#l2-028-buyers-guide) — Buyer's guide (criteria 3)

## Defects found

- A change of sort order announced nothing.
- "Il Taglio" was unmarked in the comparison row label and the leading row's line.
- A store note saying a fillet is "usable raw" was printed as filet's own note, with no attribution or source beside it.

## Design

- No new screen or component. The changes reuse existing design-system classes; the locked frames do not show these
  words, so they are recorded as spec gaps in [designs.md](../designs.md).
- Acceptance tests: `frontend/e2e/specs/said-and-attributed.spec.ts`

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated — N/A — no requirement changed
- [x] 2. Journeys updated at start — N/A — no new journey; percentages and efforts recorded at close, not at start
- [x] 3. Magic Patterns design confirmed (UI) — N/A — recorded spec gap, existing frames unchanged
- [x] 4. HTML mocks match the design (UI) — N/A — recorded spec gap, mocks unchanged
- [x] 5. Design system updated (UI) — N/A — only existing classes are used
- [x] 6. Detailed design written — N/A — no structure changed
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Results (2026-12-27)

Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind). Specs are under
`frontend/e2e/specs/` and run with `npx playwright test --config frontend/playwright.config.ts <name>` after
`npm run build`. Regression is the full `npm test` on the pushed revision.

| Criterion | Test | RED | GREEN |
|---|---|---|---|
| `L2-047.4` | `said-and-attributed.spec.ts` | Nothing said on a new sort | Passes |
| `L2-049.3` | same | No `lang="it"` element in the comparison label | Passes |
| `L2-028.3` | same | The claim read as filet's note | Passes |
