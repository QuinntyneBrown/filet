# 062 — Ask filet about local salmon prices on device

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 3 days · **Depends on:** #061

## Goal

A shopper can ask where to buy coho for four, check the source and ask a follow-up without sending the conversation off the device. The answer says when no verified current price matches.

## Dependencies

- [#061 — Expose salmon offers through WebMCP](061-webmcp-salmon-tools.md)

## Requirements

- [L2-061](../specs/L2.md#l2-061-ask-filet) — Ask filet
- [L2-037.2](../specs/L2.md#l2-037-custom-domain-and-direct-paths) — Static chat route
- [L2-060](../specs/L2.md#l2-060-webmcp-salmon-tools) — Read-only search and comparison

## Design

- [MagicOS · Ask filet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=mLNcEANoHwoy98sYsCrkhb) and [state inventory](../designs.md#ask-filet--2026-12-27)
- [Opening question](../mocks/pages/chat/empty.html) and [price answer](../mocks/pages/chat/default.html)
- [Chat component](../design-system/components/chat-page.html)
- [Detailed design](../detailed-designs/discovery/ask-filet/README.md) and [acceptance scenarios](../detailed-designs/discovery/ask-filet/acceptance-tests.md)

## Definition of done

See [the definition of done](../definition-of-done.md). All eight steps apply to this page.

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written
- [x] 7. Acceptance tests failed on missing behaviour, then passed along with `npm test`
- [x] 8. Requirement statuses, journey and issue updated and the change pushed to `main`

## Notes

J02 moved from 14 of 17 days complete (82%) to 17 of 17 (100%).

The shopper asks, “I have a family of 4, I love coho, where can I go to get the best price right now?” The static site answers from verified data. It uses Gemini Nano through the Prompt API to interpret questions and can call the site’s WebMCP tools for the data.

### Acceptance evidence

[Chat browser tests](../../frontend/e2e/specs/chat.spec.ts) run against the built Angular site. [The page object](../../frontend/e2e/pages/chat.page.ts) owns controls and actions. The [model fixture](../../frontend/e2e/fixtures/prompt-api.ts) supplies repeatable local API outcomes. Chromium runs the registered WebMCP tools against the Dec 24 catalog with the Toronto clock set per scenario. No criterion needed a browser exemption.

| Criterion | RED observed before the change | GREEN in the focused browser run |
| --- | --- | --- |
| L2-061.1, L2-037.2 | Two missing Chat links and no `chat/index.html` in the static build | 2 chat journeys, direct reload and all 6 [output checks](../../tools/build/tests/output.test.ts) |
| L2-061.2 | Four failures for indistinguishable browser states and missing download controls | 4 mode and download journeys |
| L2-061.3, L2-060.2 | Five failures for missing search, price and species filter. Real Nano added unrequested filters. “Hey filet” looked like a cut. | 7 checks including [native search](../../frontend/e2e/specs/webmcp.spec.ts), family total, source, units, cut and fallback |
| L2-061.4, L2-060.3 | Four failures for follow-ups, guide, store and comparison. Six additional cases caught distance in words, topic drift, a short price question, buying from a guide topic, dropping a filter and mixed group size. | 10 conversation journeys |
| L2-061.5 | Three failures for gap, expiry and stale recommendations | 3 journeys, including crossing midnight with the page open |
| L2-061.6 | Four failures for keyboard, cancellation or reset | 4 journeys with late responses and multiline text |
| L2-061.7 | Six failures for loading, retry, model and read errors | 6 offline and recovery journeys |
| L2-061.8 | The page accepted the wrong species and winner and held a stalled session on navigation. Three existing protections passed. | 6 privacy, cancellation and tool checks |
| L2-061.9 | Nine initial checks passed. Keyboard focus then failed on Send and Download changing to Stop. A short phone covered the final starter, a reply and the Stop control. | 12 touch, keyboard and accessibility journeys in both themes |

### Reproduction

Run from the repository root. Each production change was rebuilt before the browser rerun. The narrow runs used the following commands at the corresponding step. The final run includes all 53 chat tests and 12 WebMCP tests.

```sh
npm run build
node --test tools/build/tests/output.test.ts
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/direct-paths.spec.ts -g 'L2-061.1|built route copies'
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.2
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts -g L2-061.3
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g 'unasked restrictions'
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g 'site name'
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.4
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g 'spoken radius|guide follow-ups|a short question|last starter|download action keeps'
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g 'buy the guide species|relaxing a harvest|mixed group'
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.5
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.6
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.7
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.8
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g L2-061.9
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts -g 'hands keyboard focus'
npm run test --workspace frontend -- --watch=false --include='src/app/chat-page/*.spec.ts'
npm run build && node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/chat.spec.ts specs/webmcp.spec.ts
```

The [three unit tests](../../frontend/src/app/chat-page/query.spec.ts) complement the browser journeys for L2-061.3, .4 and .8. The greeting test initially found an unwanted cut. All three now pass, including invalid output and unchanged context.

### Browser verification

Chrome 159 with Gemini Nano on this device answered the family question, comparison, closest store, revised group size, guide and out-of-scope question. With experimental WebMCP enabled, the browser invoked `search_salmon_offers` and `compare_salmon_offers`. The Dec 24 fixture returned Walmart Supercentre (Square One), $19.78/kg and $13.45 for 680 g. The production catalog on Dec 27 had no current coho. The answer retained 680 g and offered “Try any species”. With Chrome’s default WebMCP settings, the same local handlers worked without the consumer API. The model download remains optional.

With the page loaded and Chrome offline, Nano answered four turns through the local tools and guide. The page made zero requests while answering. The questions did not appear in the URL, local storage or session storage.

### Wider coverage

The opening and comparison also run in the site-wide [view fixtures](../../frontend/e2e/fixtures/views.ts) under shots B and D. L2-047.5 initially reported three totals without a serving label. L2-048.3 found verification links only 21 px high. The answers now state the serving count next to the price and give these links a 32 px target. All 39 checks passed on the rebuilt site.

```sh
node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/ -g 'chat opening|chat comparison|/chat |the skip link moves|the footer on every view|with reduced motion no view|the page is Canadian English|a catalog more than seven days|no current offer raises|every state in the shots'
```

### Loading on demand and offline

The [interaction performance tests](../../frontend/e2e/perf/interaction.perf.ts) cover L2-053.2 and L2-046.4 for Chat and Guide. An exact-build run exposed a race. The guide was already fetched by the time the test clicked its link, so an assertion expecting a new script response failed. The same failure mode reproduced with Chat.

The [connection object](../../frontend/e2e/components/connection.component.ts) queues browser idle tasks for the first scenario. The script must be absent before navigation and arrive on demand. The test then releases the queue and requires offline preparation to finish. A second scenario lets the browser preload normally, disconnects and opens both pages. It checks both scripts are cached, both views work and no code is requested. Only the guide’s two uncached illustrations may try to load offline. All three tests passed ten consecutive runs.

```sh
node_modules/.bin/playwright test --config frontend/playwright.config.ts perf/interaction.perf.ts --workers=1 -g 'before idle|after idle'
node_modules/.bin/playwright test --config frontend/playwright.config.ts perf/interaction.perf.ts --workers=1 -g 'before idle|after idle' --repeat-each=10
npm run test:perf
```

### Regression results

The final `npm test` suite includes 1,678 tests. The production build contains the static chat route, 56 offers and 26 stores.

| Suite | Passed |
| --- | ---: |
| Catalog | 29 |
| Angular units | 116 |
| Build and delivery | 27 |
| App browser journeys | 938 |
| Performance | 9 |
| Issues Viewer units and browser journeys | 8 and 7 |
| Brand | 61 |
| Mock units and browser journeys | 6 and 477 |

The 23 added chat states brought the mock set to 135. Checks found no layout failures across 60 app views, 186 mock layouts and 312 design-system layouts. Both themes passed all 158 contrast checks. The chat module loads separately, with an estimated 9.12 kB transfer. The home page remained within the script, style, font and overall transfer limits.

```sh
python3 .agents/skills/writing-software-design-documents/scripts/render_puml.py docs/detailed-designs/discovery/ask-filet
python3 .agents/skills/writing-html-mocks/scripts/check_mocks.py docs/mocks
python3 .agents/skills/extracting-design-systems/scripts/check_design_system.py docs/design-system
python3 .agents/skills/extracting-design-systems/scripts/check_contrast.py docs/design-system/tokens/tokens.css
node_modules/.bin/tsc --noEmit -p frontend/tsconfig.app.json
npm run test:budgets
npm run test:secrets
npm test
```
