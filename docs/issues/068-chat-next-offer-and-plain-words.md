# 068 — Move to the next offer and read more plain words in Ask filet

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #067

## Goal

A shopper can say “next”, “there will be 4 of us”, “in pounds please” or “anything within 5 km?” and get the answer they meant.

## Dependencies

- [#067 — Answer groups, budgets and store follow-ups in Ask filet](067-chat-follow-up-questions.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criteria 7, 11, 12 and 14)

## Design

- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)

## What was wrong

101 browser conversations (303 questions) on the pushed #067 build, in basic search mode, found:

| Question | Answer before |
| --- | --- |
| “there will be 4 of us”, “in pounds please”, “at which store” | Scope message |
| “a brunch of 6”, “two salmon portions” | The number was ignored |
| “What are Superstore’s hours?” | “Which store?” |
| “Anything within 5 km?” | Scope message, and the distance was lost |
| “next” and “anything else” after an offer | Scope message |
| “any other salmon then” after a gap | The second offer, though no first offer had been shown |
| “where is the second one” after a comparison | A new search |
| “Where can I get it?” after an offer | The same offer, with no address |
| “What is sockeye like?”, “What does sashimi-grade mean?” | A price or a price gap |
| “Is wild salmon better?”, “How do you find these prices?”, “Which stores are included?” | Scope message |
| “What kinds of salmon can I buy?” | The cheapest offer |

A second set of 101 conversations, held before the push, found:

| Question | Answer before |
| --- | --- |
| “Closest smoked salmon”, then “what does it cost for 5” | Another store’s frozen salmon |
| “Smoked salmon under $50 per kg”, then “next” | The first offer again |
| “Compare the two cheapest”, then “which is closer” | A search of every store |
| “Farm Boy smoked salmon”, then “is Metro cheaper” | Metro’s price, with no comparison |
| “How much for 3 kg of salmon?” | $52.88, though it takes two $39.98 cases |
| “Smoked salmon for 2, max $15” | “Yes”, though it takes two $12.99 packs |
| “2 adults and 2 kids”, “Describe sockeye”, “ok thx”, “adress” | Scope message or a price gap |

A third set of 104 conversations found:

| Question | Answer before |
| --- | --- |
| “Atlantic single portion”, then “for two people” | A 5 lb case |
| “Tell me about frozen salmon”, then “cheapest” | Any salmon |
| “Cheapest wild fillets” | A price gap, though frozen wild fillets were on sale |
| “What can $25 buy?”, “who has that”, “How accurate are your prices?”, “thnx” | Scope message |
| “where are they”, “show me the next one” | The same offer again |
| “What is the difference between fresh and frozen?” | Scope message |
| “Does Real Canadian Superstore have portions?” | “I can’t filter by ‘Canadian’” |

A fourth set of 103 conversations found:

| Question | Answer before |
| --- | --- |
| “How long does smoked salmon last?” | Health Canada’s advice for raw fish |
| “I’m cooking for 5” | A cooking temperature |
| “Cheapest salmon at Superstore”, then “is there anything cheaper elsewhere” | “Nothing cheaper”, still at Superstore |
| “Compare Metro and Superstore”, then “for fresh salmon” | A search of every store |

A fifth set of 106 conversations found:

| Question | Answer before |
| --- | --- |
| “Closest store with smoked salmon”, then “is there anything cheaper” | “Nothing cheaper”, though Metro costs less than Farm Boy |
| “Closest coho”, then “any species” | The cheapest, not the closest |
| “How much for 2 single portions?” | One portion |

In Chrome with Gemini Nano, the first question had no reply after 25 seconds while the model started on a busy computer. The page had no time limit.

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

### Behaviour that changed on purpose

- If Gemini Nano has not answered in 8 seconds, the reply comes from the shopper’s own words.
- A price limit is checked against the cost of the whole packs, not the weight asked for.

### Limits

- Basic search matches words, so unusual phrasing can still get the short scope reply with an example.
- filet has no sourced advice on keeping smoked salmon. The reply says so and points to the pack.
- In Chrome with Gemini Nano on a busy computer, the first replies took 8 to 9 seconds and later ones mostly 1.5 to 4 seconds.

### Acceptance evidence

[Browser tests](../../frontend/e2e/specs/chat.spec.ts), run with:

```sh
npm run build
npx playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts
npm run test:unit
```

| Criterion | RED observed before the change |
| --- | --- |
| L2-061.7 | With a model that never answers, no reply appeared |
| L2-061.11 | “2 adults and 2 kids” gave the scope reply; two single portions gave a 5 lb case |
| L2-061.12 | “Is there anything cheaper” said “Nothing cheaper” beside a dearer store |
| L2-061.14 | “How long does smoked salmon last?” gave advice for raw fish |

### Regression

Every part of `npm test` passed on this code, with independent suites run side by side:

| Suite | Result |
| --- | --- |
| Catalog, build scripts, logo | 29, 29 and 61 passed |
| Unit | 119 passed |
| App browser tests | 1,037 passed |
| Load timings, run alone | 9 passed |
| Issues viewer | 8 unit and 7 browser passed |
| Mocks | 6 unit and 477 browser passed |
| Budgets and secrets | Passed |
