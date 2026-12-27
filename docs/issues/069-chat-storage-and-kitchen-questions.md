# 069 — Answer storage and kitchen questions in Ask filet

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 0.5 days · **Depends on:** #068

## Goal

A shopper who asks how to store, refreeze or prepare salmon gets a direct reply, not a price.

## Dependencies

- [#068 — Move to the next offer and read more plain words in Ask filet](068-chat-next-offer-and-plain-words.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criteria 11 to 14)

## Design

- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)

## What was wrong

105 browser conversations (315 questions) on the pushed #068 build gave one wrong reply, the first row below. Asking around it found the rest:

| Question | Answer before |
| --- | --- |
| “How do I store fresh salmon?”, “What’s the best way to store salmon?”, “Should I freeze salmon portions?” | The cheapest offer |
| “How do I store frozen salmon?”, “Can I refreeze salmon?” | The cheapest offer |
| “How long can salmon stay in the freezer?”, “How long does cooked salmon last?” | Health Canada’s advice for raw fish in the fridge |
| “What sauce goes with salmon?”, “How do I remove the skin?”, “How do I prepare salmon?” | The cheapest offer |

A set of 102 conversations with looser wording, held before the push, found:

| Question | Answer before |
| --- | --- |
| “Is Metro cheaper than Loblaws?”, then “by how much” | A new search of every store |
| “when was this price checked” | The day the price ends |
| “Is coho wild?” | A price gap |
| “coho”, then “whatever is cheapest then” | The coho gap again |
| “any more” after a second offer | The first offer again |
| “Two salmon steaks”, “How many grams per person?” | The number was ignored; a price for one |
| “cheapest”, “hrs”, “kg to lb”, “is it far”, “ok bye”, “thanks a bunch” | Scope message |
| “Which salmon is the healthiest?” | The cheapest offer |

Another set of 105 conversations found:

| Question | Answer before |
| --- | --- |
| “What is the second cheapest salmon?” as a first question | The cheapest |
| “Is there a cheaper store than Metro?” | Metro’s own price |
| “When does the A1 price end?” | The price, with no end date |
| “Do you check Costco?”, then “cheapest salmon” | No price at Costco again |
| “two of them”, “how many packs”, “what is the next one” | The number was ignored; scope message |

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): N/A — the words change; the reply style in the approved frames does not
- [x] 4. HTML mocks match the design (UI): N/A — no new layout or state
- [x] 5. Design system updated (UI): N/A — no component or token changed
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

### Limits

- filet has no sourced advice on keeping frozen or smoked salmon, and no recipes. The replies say so.
- “Three portions” counts servings of any cut, so the lowest price can be a case. “Portions for three” asks for portion packs.
- “By how much” gives a difference for two offers. With three, the costs are on screen.

### Checked in Chrome with Gemini Nano

26 questions covering the rows above were answered correctly. The last two fixes, for one portion and cooked fish, came after this check and are covered by the browser tests. On a busy computer the first four took 8 seconds, the limit set in #068. Most of the rest took about 1.5 seconds.

### Acceptance evidence

[Browser tests](../../frontend/e2e/specs/chat.spec.ts), run with:

```sh
npm run build
npx playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts
npm run test:unit
```

| Criterion | RED observed before the change |
| --- | --- |
| L2-061.11 | “Two salmon steaks” gave no servings |
| L2-061.12 | “What is the second cheapest salmon?” named the cheapest |
| L2-061.13 | “By how much” started a new search |
| L2-061.14 | “How do I store fresh salmon?” gave a price |

### Regression

Every part of `npm test` passed on this code, with independent suites run side by side:

The first app run had one failure outside the chat: L2-048.7 waited 30 seconds for the phone tab bar in forced colours. The cause is not known. The same test then passed 120 times in a row under load, and the whole app suite passed when run again.

| Suite | Result |
| --- | --- |
| Catalog, build scripts, logo | 29, 29 and 61 passed |
| Unit | 119 passed |
| App browser tests | 1,055 passed |
| Load timings, run alone | 9 passed |
| Issues viewer | 8 unit and 7 browser passed |
| Mocks | 6 unit and 477 browser passed |
| Budgets and secrets | Passed |
