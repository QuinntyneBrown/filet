# 070 — Understand short follow-ups in Ask filet

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 0.5 days · **Depends on:** #069

## Goal

A shopper who answers an offer with a few plain words, such as “others”, “is it close” or “not Metro”, gets the reply they meant.

## Dependencies

- [#069 — Answer storage and kitchen questions in Ask filet](069-chat-storage-and-kitchen-questions.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criteria 11, 12 and 14)

## Design

- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)

## What was wrong

105 browser conversations (315 questions) on the pushed #069 build gave three poor replies. To find the rest at once, 145 different follow-ups were tried after “Cheapest smoked salmon”. About 60 got a poor reply:

| Follow-up | Answer before |
| --- | --- |
| “what else is there” | “That’s every current price”, though only Metro was searched |
| “not Metro” | Metro |
| “is it close”, “how close is it” | Opening hours |
| “how do I freeze it”, with a smoked pack on screen | Health Canada’s advice for raw fish |
| “others”, “other stores”, “show more”, “where else”, “keep going”, “a different store”, “skip that one” | Scope message, or the same offer again |
| “is that the cheapest”, “can you do better”, “lower” | Scope message, or the same offer again |
| “how many km”, “map”, “what street”, “store name”, “what’s their number” | Scope message, or the same offer again |
| “when do they shut”, “is it open tomorrow”, “valid until”, “expiry” | Scope message, or a reply about prices |
| “x4”, “double it”, “for a family” | Scope message |
| “can I reserve it”, “do they take credit cards”, “is there parking” | Scope message |
| “lovely”, “that’s wrong”, “what”, “start over” | Scope message |
| “I have $25”, then “fresh salmon” | The budget was dropped |

The same follow-ups after a price gap and after a comparison, and a new set of 115 conversations, found more:

| Follow-up | Answer before |
| --- | --- |
| “is that the cheapest”, after comparing Metro and Loblaws | “Nothing cheaper”, then a third store that is cheaper |
| “per lb”, “total” or “say that again”, after a comparison | The comparison was dropped |
| “a different store”, when one store has the two lowest prices | The same store again |
| “who else has it”, after “Does Loblaws have portions?” | “That’s every current price” at Loblaws |
| “is there a cheaper one”, after a price at Loblaws | “Nothing cheaper”, though Superstore was |
| “for 2 people”, after “skip that one” | The skipped offer |
| “Compare wild and farmed salmon” | No comparison |

One long chat in Chrome with Gemini Nano found two more:

| Question | Answer before |
| --- | --- |
| “Cheapest smoked salmon”, some turns after “Cheapest wild salmon” | No price for smoked wild salmon |
| “how do I freeze it”, after no price for smoked salmon | Health Canada’s advice for raw fish |

The first is one case of a wider fault. Chaining 237 conversations into 20 long chats showed that 67 opening questions, such as “What’s the best deal at Loblaws?”, got a different answer than in a fresh chat. Most had kept a store, cut, species or freshness from an earlier topic, and several then found no price. A complete question now starts a new search and keeps only the amount.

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

- **Acceptance tests:** `frontend/e2e/specs/chat.spec.ts`, titles starting “L2-061.11” and “L2-061.12”, from “short follow-ups give the next offer” to “a complete question leaves an earlier store, cut and freshness behind”.
- **RED:** `npx playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g "<title>"`. Every new test failed on the reply itself before its fix, such as “Nothing cheaper” after a comparison. A first run of ten tests failed on a wrong page object method and one on the wrong catalog data; both tests were corrected and seen to fail properly before any fix.
- **GREEN:** chat and WebMCP browser tests 125 passed, unit tests 119 passed. The 14 earlier conversation sets were held again after each change and only the intended replies changed.
- **In Chrome with Gemini Nano:** one chat of 21 questions, all answered correctly.
- **Regression:** every part of `npm test` passed on the final code: app 1,071, mocks 477 + 6, unit 119, catalog 29, scripts 29, logo 61, viewer 8 + 7, performance 9, budgets and secrets. With all parts side by side on a computer busy with other work, two mocks tests timed out in one run, and four mocks and one app keyboard test in the next. None gave a wrong result, and both suites passed in full when run one after the other.
