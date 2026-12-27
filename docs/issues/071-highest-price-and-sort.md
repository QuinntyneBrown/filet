# 071 — Show the highest price and sort from highest to lowest

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 1 day · **Depends on:** #070

## Goal

A shopper can sort the price list from highest to lowest, and Ask filet answers “Where do I get the most expensive salmon?” with the highest current price.

## Dependencies

- [#070 — Understand short follow-ups in Ask filet](070-chat-short-follow-ups.md)

## Requirements

- [L2-017](../specs/L2.md#l2-017-sorting) — Sorting (criterion 5)
- [L2-018](../specs/L2.md#l2-018-filter-ribbon-usability) — Filter ribbon usability (criterion 5)
- [L2-060](../specs/L2.md#l2-060-webmcp-salmon-tools) — WebMCP salmon tools (criterion 7)
- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet (criterion 15)

## Design

- [Magic Patterns: Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=highest-first`
- [Leaderboard, filters and sorting](../detailed-designs/discovery/leaderboard-filters/README.md), [Ask filet](../detailed-designs/discovery/ask-filet/README.md) and [WebMCP](../detailed-designs/discovery/webmcp/README.md)

## What was wrong

- “Where do I get the most expensive Salmon?” named the lowest price. The chat read “expensive” only as a question about price, and its search could only run from the lowest price or the closest store.
- The price list had no way to put the highest price first.

## Definition of done

See [the definition of done](../definition-of-done.md). Mark steps that don't apply as N/A, with the reason.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- The user's words: “I would like to know the highest price and get a highest to lowest sort as well.”
- Lowest `$/kg` stays the default sort (assumption A-09).
- Four sort buttons do not fit beside “Filters” at 360px, so on phones “Filters” now starts the row of quick filters and the sorts take the row below it. The dock is no taller.
- At 360px a three-digit price such as $100.00 touched the store name. This sort puts that price first, so the price column now grows to fit it.
- **Acceptance tests:** titles starting “L2-017.5” in `sorting.spec.ts` and `sort.spec.ts`, “L2-018.4 at 360px” in `filter-ribbon.spec.ts`, “L2-060.7” in `webmcp.spec.ts` and “L2-061.15” in `chat.spec.ts`, and one mocks test for the ribbon and the dock.
- **RED:** `npx playwright test --config frontend/playwright.config.ts -g "017.5|060.7|061.15"`. Before the code, the chat named the lowest price, the search refused the order and neither control had the choice. The unit test failed to compile, since the order did not exist. Three expected prices in the first chat tests were wrong and were corrected. The keyboard test in the mocks found a quick filter left partly out of view on focus; an app test for it failed at 37% in view before the fix.
- **GREEN:** every part of `npm test` passed on the final code: app 1,079, mocks 481 + 6, unit 120, catalog 29, scripts 29, logo 61, viewer 8 + 7, performance 9, budgets and secrets.
- **Conversations:** the 14 earlier sets were held again. One reply changed, as intended: “Is smoked more expensive than fresh?” now names the side that costs more. In Chrome with Gemini Nano, all 7 questions asked got the right reply.
