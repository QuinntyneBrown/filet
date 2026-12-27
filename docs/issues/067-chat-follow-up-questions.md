# 067 — Answer groups, budgets and store follow-ups in Ask filet

**Status:** Open · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #066

## Goal

A shopper can ask for “dinner for 8”, spend “$25”, ask whether a named store is open or ask for “the second cheapest”, and each follow-up stays with the store or comparison on screen.

## Dependencies

- [#066 — Answer everyday questions and follow-ups in Ask filet](066-everyday-chat-questions.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criteria 10 to 14)

## Design

- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)

## What was wrong

100 browser conversations (300 questions) on the #066 build, in basic search mode, found:

| Question | Answer before |
| --- | --- |
| “Is Nations open today?” | A price gap, not its hours |
| “and the second cheapest” | The cheapest again |
| “Closest store with fresh salmon”, then “how much” | A different, cheaper store |
| “Metro vs Farm Boy”, then “for two people” | A search of every store |
| “Wild or farmed?”, then “which is cheaper” | “Nothing cheaper”, with no comparison |
| “chum salmon” | Another salmon, without saying so |
| “Dinner for 8”, “2 adults and 3 kids”, “I have $25” | Scope message |
| “Can you deliver?”, “What ends soonest?”, “how far” with nothing shown | Scope message |
| “How do I know if salmon is fresh?” | The cheapest fresh offer |

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [ ] 1. L1/L2 requirements added or updated
- [ ] 2. Journeys updated at start
- [ ] 3. Magic Patterns design confirmed (UI): N/A — the words change; the reply, offer and link styles in the approved frames do not
- [ ] 4. HTML mocks match the design (UI): N/A — no new layout or state
- [ ] 5. Design system updated (UI): N/A — no component or token changed
- [ ] 6. Detailed design written
- [ ] 7. Acceptance tests written and failing, then passing; `npm test` green
- [ ] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes
