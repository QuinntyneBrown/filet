# 067 — Answer groups, budgets and store follow-ups in Ask filet

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #066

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

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): N/A — the words change; the reply, offer and link styles in the approved frames do not
- [x] 4. HTML mocks match the design (UI): N/A — no new layout or state
- [x] 5. Design system updated (UI): N/A — no component or token changed
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

### Found while fixing

- Three more sets of new questions, 300 conversations in all, found further gaps, such as a price limit dropped after “fresh” and “whole pack” read as a whole fish.
- “Can I eat smoked salmon while pregnant?” had no answer, although the guide holds Health Canada’s advice. It now gives that advice with its source.
- In Chrome with Gemini Nano, “2 adults and 3 kids” became six people, “keta salmon” got a sockeye tasting note and “within 10 km” became the closest store. The shopper’s own words now decide.
- A budget reply could name a pack that costs more than the budget, or call an offer the lowest when a cheaper pack was passed over. Both are fixed.

### Behaviour that changed on purpose

A price limit now stays until the shopper changes it, says “any price” or starts a new question. #066 dropped it after one question, and its unit test expected that. The test now states the new rule.

### Limits

- Basic search matches words, so unusual phrasing can still get the short scope reply with an example.
- The guide has no page for pink salmon, and filet has no sourced advice on keeping cooked fish. The replies say so.

### Acceptance evidence

[Browser tests](../../frontend/e2e/specs/chat.spec.ts) and [unit tests](../../frontend/src/app/chat-page/query.spec.ts), run with:

```sh
npm run build
npx playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts
npm run test:unit
```

| Criterion | RED observed before the change |
| --- | --- |
| L2-061.8 | With Nano suggesting six, “2 adults and 3 kids” priced 1,020 g, not 850 g |
| L2-061.11 | “Dinner for 8” gave the scope reply; “I have $6 for 4 people” named a store whose one pack is too small |
| L2-061.12 | “Is Nations open today?” gave a price gap |
| L2-061.14 | “how far” with nothing shown gave the scope reply |

### Regression

Every part of `npm test` passed on this code, with independent suites run side by side:

| Suite | Result |
| --- | --- |
| Catalog, build scripts, logo | 29, 29 and 61 passed |
| Unit | 119 passed |
| App browser tests | 1,025 passed |
| Load timings, run alone | 9 passed |
| Issues viewer | 8 unit and 7 browser passed |
| Mocks | 6 unit and 477 browser passed |
| Budgets and secrets | Passed |
