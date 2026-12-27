# 066 — Answer everyday questions and follow-ups in Ask filet

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #062

## Goal

A shopper can ask Ask filet ordinary questions, such as “Where can I buy Coho single portion for the best price now”, and keep talking about the answer. Each reply says what it searched for and leaves a way to carry on.

## Dependencies

- [#062 — Ask filet about local salmon prices on device](062-ask-filet.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criteria 10 to 14)

## Design

- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)
- The page keeps its [approved layout](../designs.md#ask-filet--2026-12-27). The wording of a narrowed search follows the [fresh fillets mock](../mocks/pages/chat/fresh.html).

## What was wrong

Ten browser conversations against the Dec 27 catalog in basic search mode found:

| Question | Answer before |
| --- | --- |
| “Coho single portion”, then “Atlantic?” | “Portion” became a cut that stayed on, and no answer mentioned it |
| “How much for 1 kg” | Priced for one person |
| “I need 2 lbs of salmon” | The weight was ignored |
| “How far is it?”, “Is Walmart open now?”, “When does the sale end?” | Scope message, or another search |
| “Is it fresh?” | A search for a different, fresh offer |
| “Where can I buy it?” after a guide answer, “any store”, “under $10 a pound” | Scope message |
| “How do I cook salmon” | The cheapest offer |
| “What’s the difference between coho and Atlantic” | Coho alone |
| “Does Costco have salmon?” | “No current salmon price near L5A 4E6”, which is untrue of the area |
| “Hi”, “thanks” | Scope message |

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): N/A — the words change; the reply, offer and link styles in the approved frames do not
- [x] 4. HTML mocks match the design (UI): N/A — no new layout or state; the narrowed wording follows the existing mock
- [x] 5. Design system updated (UI): N/A — no component or token changed
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

### Found in Chrome with Gemini Nano

Chrome with Gemini Nano showed three faults that basic search hides. Nano called “Does Costco have salmon?” off topic, read “what about two” as a comparison, and could not answer “how much for 100 g”. The shopper’s own words now overrule the first two. The model’s schema now carries the same limits as the validator, and the third question is answered.

The first question after Chrome starts can wait for Nano to load, which took 11 to 18 seconds on this machine. Later questions took 1.4 to 2 seconds.

### Limits

- The catalog has no current coho price on Dec 27, so the single-portion coho question gets a gap, the date the last flyer ended and “Try any species”.
- Words such as “organic” or “canned” are not catalog fields. The reply says that it cannot filter by them.

### Acceptance evidence

[Browser tests](../../frontend/e2e/specs/chat.spec.ts) and [unit tests](../../frontend/src/app/chat-page/query.spec.ts), run with:

```sh
npm run build
npx playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts
npm run test:unit
```

| Criterion | RED observed before the change |
| --- | --- |
| L2-061.10 | No reply named freshness, cut or distance; with Nano, a scope reply for “Does Costco have salmon?” |
| L2-061.11 | “Single portion” hid the coho side; a limit was off topic; the pack shown was not the one described next |
| L2-061.12 | “How far is it?” gave no address |
| L2-061.13 | “Coho or Atlantic” priced coho only |
| L2-061.14 | “Hi” gave the scope message; “where can I buy it?” lost the guide’s species |

### Regression

Every part of `npm test` passed on the rebased commit, with independent suites run side by side:

| Suite | Result |
| --- | --- |
| Catalog, build scripts, logo | 29, 29 and 61 passed |
| Unit | 119 passed |
| App browser tests | 1,021 passed |
| Load timings, run alone | 9 passed |
| Issues viewer | 8 unit and 7 browser passed |
| Mocks | 6 unit and 477 browser passed |
| Budgets and secrets | Passed |

### Follow-up

A later read of 100 new conversations found questions that still get a weak or wrong answer, such as “Is Nations open today?” and “the second cheapest”. [#067](067-chat-follow-up-questions.md) covers them.
