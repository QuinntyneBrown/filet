# Ask filet

## Overview

Ask filet is the conversation page in price discovery. A shopper near L5A 4E6 can ask where to buy coho for four people, read the price and ask for a closer store. A verified offer is a priced product with a store, source and verification date. Only offers that qualify for the current price leaderboard can appear as recommendations. A serving here weighs 170 g as bought, including any skin or bones.

Gemini Nano is Chrome’s on-device language model. Chrome exposes it through the [Prompt API](https://developer.chrome.com/docs/ai/prompt-api). [WebMCP](https://developer.chrome.com/docs/ai/webmcp/imperative-api) lets the page publish named actions. The chat uses the [two read actions](../webmcp/README.md) already available to other assistants. The static site has no chat server.

## Description

The static build supplies `/chat/index.html`. The router loads the standalone `ChatPage` on demand. The shell keeps its theme, price unit, notices and navigation. The [opening composer](../../../mocks/pages/chat/empty.html) becomes a [follow-up field](../../../mocks/pages/chat/default.html) in the same form. The page owns the draft, completed turns, pending operation and local model availability. One labelled log announces additions in order. After a send the view keeps the latest exchange within reach. New chat and route destruction cancel outstanding work and release the model.

**Local interpretation.** `LocalModel` checks English text availability on the chat page. A download requires the shopper’s explicit choice. It reports progress and accepts cancellation. Basic search uses a small local vocabulary when Nano is absent or waiting for download. No cloud service takes over. A short-lived Prompt API session interprets a question with the last accepted filters. A [structured response](https://developer.chrome.com/docs/ai/structured-output-for-prompt-api) supplies the operation, shopping constraints or guide topic. The app validates the shape, choices and numbers, retains unchanged filters, and honours explicit changes such as “any species”. An explicit species or distance takes precedence over a contradictory model choice. A suggested cut, state or harvest needs support in the shopper’s own words. A guide topic can carry into a question about buying that species. Starting Nano can take far longer than a reply, so after 8 seconds the app releases the session and reads the question without it. The next question tries Nano again. A cancelled or failed turn never updates context. Unsupported requests receive a short explanation of scope.

**Read actions.** `SalmonReader` chooses the action in code. It calls `document.modelContext.getTools()` and passes the original same-origin, same-window read-only descriptor to `executeTool`. It recognises the [browser’s source window fields](https://developer.chrome.com/docs/ai/webmcp/updates). Browsers without the consumer interface run the same handlers in the Angular injection context. A failed invocation or an unexpected descriptor fails closed. The model has no tool handles, URLs, write action or arbitrary argument field.

Each price question calls `search_salmon_offers`. Its optional species, cut, freshness, harvest, store ID and driving distance constraints apply before pagination. The order is price from the lowest, price from the highest, or driving distance. A named species requires confirmation. Current results come from `CatalogRepository` with the Toronto clock. Price order follows the leaderboard. A closest request orders by driving distance. Comparison passes the two leading current IDs to `compare_salmon_offers` and accounts for ties. The reader checks the returned IDs, order, match count and freshness against the current catalog. The comparator verifies the winning IDs, including ties. Text, prices and links in tool or model output never become page content.

**Answers.** The page uses `offerView` to present each confirmed ID in the selected unit, including the store, badges, conditions, package information, caveats and linked verification date. The estimate multiplies the exact `pricePerKg` fraction by total grams divided by 1,000 and calls `formatCad` once. In the Dec 24 fixture, four portions cost about $13.45 for 680 g at Walmart Supercentre. This estimates the weight as bought. A whole package can cost more.

The page checks `TimeStore.asOf` when rendering saved turns. An answer that has expired loses its recommendation and offers another check. A stale catalog gives a warning. A search with no current coho returns a gap and an explicit choice to widen the search. The guide uses the existing `TOPICS` and links back to its section.

**Everyday language.** `query.ts` turns words into constraints and `talk.ts` recognises the turns that need no search. Prices and weights are read and removed before counting people, so “1 kg” is a weight and “under $10 a pound” is a limit. “Single portion” first searches portion packs. If none are current, the reader repeats the search without the cut and the answer prices one 170 g serving. A complete new question about salmon drops the previous product and store, while a fragment such as “and frozen?” keeps them.

A `detail` turn reuses the offer IDs of the last answer, or a store the shopper names. It reads address, distance, published hours, end date and fish facts from the catalog. Expiry is still checked when it renders. Two or three named species or stores become `sides`. The reader searches each side once and compares the winners. Small talk, cooking advice and foods outside the catalog use fixed replies, with safety advice taken from the guide’s sourced statements. These turns carry the constraints forward.

`answer.ts` names the constraints in each lead. For a gap it tries lifting each constraint against the current board and offers the first that finds a price. An affirmative such as “yes” accepts that offer. Requests the catalog cannot meet, such as “organic”, delivery or a distance from somewhere other than L5A 4E6, are named at the start of the reply.

Nano’s suggested operation yields to the words. It cannot put a salmon question out of scope. A comparison, the closest store or a guide answer needs words that ask for one, and named groups such as “2 adults and 3 kids” are added up here rather than by the model.

Some follow-ups need to know what came before. `limit` carries like any other constraint. `near` keeps the closest store as the subject. `rival` holds the store or species priced just before, so “which is cheaper?” compares the two. `margin` asks for the difference between two offers side by side. A question that names its own subject, such as “What’s the best deal at Loblaws?”, starts a new search and keeps only the amount; anything shorter, or with a word that points back, builds on the last answer. `follow-ups.ts` holds one table that rewrites a short follow-up as the wording the parser already reads, so “others” and “keep going” are both “next”. “Where else” and “not Metro” set `away`: the reader pages through the same search until it meets a store not yet shown, and returns that place in the list as `moved`, or `alone` when there is none. It applies only after a first question, and only when the whole message matches. `fact` adds a detail, such as the end date, to a named store’s price. `skip` pages through the ranked offers for “the next one”. It is kept through facts and small talk, and it only starts once an offer is on screen, so “any other salmon?” after a gap lifts the species instead. `Shown.portion` tells the parser that a portion pack was on screen. The reader looks in frozen packs for a fillet or portion that no counter has, because those packs are filed by pack rather than cut. The top two stay side by side for “for 5 people” and “which is closer?”. A `budget` limit picks the lowest offer the shopper can pay for in full, so a pack that costs more than the budget is passed over. An amount above one pack shows the number of whole packs and their total. An amount within 5% of a pack’s weight still counts as enough.

`price-order.ts` reads which end of the list a question asks for. “Most expensive”, “priciest” and “highest price” set `highest`, which carries like any other constraint, so “next” moves down from the top. “Cheapest”, “too expensive” or a question about the closest store clears it. “Highest quality” is not about price. “Which is more expensive?” sets `higher` for that turn, so the comparison names the side that costs more. “Cheapest and most expensive” makes the two orders the sides of a comparison. With a limit, the reply takes the highest price within it, or the lowest price when none is; “next” then starts from the offer on screen. “Highest to lowest” sets `listed`, and the reply names the matching sort on the price list.

**Recovery and privacy.** A request has one abort signal. Stop restores the draft and discards late work. Retry starts a new request. The catalog can reload independently. Loaded data and a locally available model or basic search work offline. The draft is limited to 500 characters, has no form name and is excluded from URLs, telemetry, logs and device storage. The template interpolates plain text. The model session ends on completion, failure, Stop or navigation, even if a prompt never settles. Leaving the page also clears the conversation.

## Requirements

| L2 ID | Refines (L1) | Requirement |
| --- | --- | --- |
| `L2-061` | `L1-019` | The chat shall answer local salmon questions on this device using Gemini Nano through the Prompt API and the read-only filet WebMCP tools. |

The [scenarios](acceptance-tests.md) cover the requirement. Direct paths also exercise L2-037.2 and the two tools exercise L2-060.

## Diagrams

The shopper asks the site a question. Chrome supplies the optional local capabilities.

![Context of Ask filet](diagrams/context.png)

Static hosting delivers code and data. The conversation stays in the browser.

![Static files and on-device runtime](diagrams/containers.png)

The agent separates interpretation, tool selection and presentation. Only the reader calls the tools.

![Components of the chat page](diagrams/components.png)

Each successful turn records its question, constraints and result. The model session lasts for a single turn.

![Types and ownership of a turn](diagrams/classes.png)

Opening the page checks availability. The shopper controls any download.

![Initial state and download](diagrams/setup.png)

A price request reads current offers. A guide or unrelated question takes a shorter path.

![Sending a question](diagrams/ask.png)

A follow-up starts from the last successful query and checks current IDs again.

![Comparing current offers](diagrams/compare.png)

An expired offer, a stopped question and an unsuccessful lookup each leave a way forward.

![Expiry, cancellation and retry](diagrams/recover.png)
