# Ask filet acceptance scenarios

The browser suite uses the static Angular build with the recorded Dec 24 catalog. Dates refer to Toronto. It controls the clock and the optional browser model at their boundaries. Native WebMCP registration and the catalog handlers run in the page.

| Criterion | Given | When | Visible result |
| --- | --- | --- | --- |
| L2-061.1 | A desktop header, mobile tab bar or direct path | Open Chat or reload /chat | One Ask filet heading, title, three starters, labelled field and local mode. Navigation focuses the heading. |
| L2-061.2 | Available, downloadable, missing and failed model environments | Ask locally, opt in, stop and retry a download, or search with either optional API absent | The mode is clear. Progress and Stop appear only during a download. A basic search can still return a verified answer. |
| L2-061.3 | Dec 24, 2026 | Ask where to buy coho for four and switch price units | Walmart Supercentre (Square One), $19.78/kg, 4.94 km, 680 g and $13.45. The store and dated source open from the offer. Conditions appear where applicable. |
| L2-061.4 | A prior query | Change people, cut, distance or species, ask for closest or a comparison, then ask about a guide topic and an unrelated subject | Remaining constraints hold. Both current offers, the guide link or a scope message appear as appropriate. |
| L2-061.5 | Dec 27, a stale catalog, or the Dec 24 conversation crossing midnight | Ask for coho, broaden explicitly or check again | A clear gap or expiry replaces an invalid recommendation. A broader search keeps the group size. |
| L2-061.6 | A blank, multiline or pending question | Use Enter, Shift+Enter, Stop and New chat | No duplicate or late answer appears. Stop restores the draft. Reset empties the conversation and focuses the field. |
| L2-061.7 | Slow, offline or failed load, model failure or tool error | Wait for data, retry or switch to basic search | Loading and errors are announced. The question survives recovery. Loaded prices remain usable offline. |
| L2-061.8 | Hostile question, invalid model output or unexpected tool | Submit, recover, navigate away and return | Plain text, verified links only, no save, no persistent conversation and an empty returning page. Browser guards also check requests, logs, storage and session release. |
| L2-061.9 | Both themes at 360, 768, 1280 and 1440px | Use keyboard and touch to ask and follow up | Visible focus, readable offers, an announced log and reachable controls without horizontal overflow. |
| L2-061.10 | Dec 24 and Dec 27 | Narrow by freshness, cut, store and distance, or ask for coho after its flyers end | The reply names each constraint. The gap gives Dec 24 as the last end date and offers a constraint to lift. |
| L2-061.11 | Dec 24 and Dec 27 | Ask for a single portion, 1 kg, 2 lbs, or a price under a limit | Portion packs or one serving, the cost of the weight, and whether the lowest price is within the limit |
| L2-061.12 | A shown offer or a named store | Ask how far, whether it is open, when it ends, whether it is fresh and how it was checked | Catalog facts for the same offer with no new search |
| L2-061.13 | Dec 24 and Dec 27 | Ask whether coho or Atlantic is cheaper, compare two stores, or ask the difference | One offer for each side, a named gap, or both guide topics |
| L2-061.14 | A conversation about coho | Say hello or thanks, ask about cooking, tuna or an unchecked store, then ask for the closest | A short reply, a sourced statement, and coho still in effect |
| L2-061.8 | Dec 27, Nano returning a wrong operation or group size | Ask for 2 adults and 3 kids, chum salmon, or “what about Metro” | The words decide: five servings, a stated limit of the filter, and Metro’s own price |
| L2-061.11 | Dec 27 | Ask for dinner for 8, a quarter pound, or say “I have $25” | The right amount, and only offers that the budget covers in full |
| L2-061.12 | Dec 27 | Ask whether a named store is open, for the second cheapest, or what the closest store would cost | Its published hours, the next offer, and the same store |
| L2-061.14 | Dec 27 | Ask about pregnancy, portion size, privacy or whether frozen salmon is good | Health Canada’s advice with its source, or a short direct reply |
| L2-061.11 | Dec 27 | Say “there will be 4 of us”, “in pounds please”, “a brunch of 6” or “anything within 5 km?” | The group, unit and distance shape the reply |
| L2-061.12 | Dec 27 | Say “next” until the offers run out, or “any other salmon” after a gap | Each next offer in turn, then the end of the list; after a gap, the lowest price for any species |
| L2-061.14 | Dec 27 | Ask what sockeye is like, what sashimi-grade means or which stores are included | A guide answer or a short direct reply |
| L2-061.7 | Nano never answers | Ask for a single coho portion and wait 8 seconds | An answer from the words alone; Nano reads the next question |
| L2-061.11 | Dec 27 | Ask for 3 kg from a store that sells 5 lb cases, or for smoked salmon for 2 at most $15 | Two whole packs and their total; nothing current within $15 |
| L2-061.12 | Dec 27 | Ask what the closest smoked salmon costs for 5, or which of the top two is closer | The same store and fish, and the same pair |
| L2-061.11 | Dec 27 | Ask for a single portion, then “for two people”; ask for wild fillets | Portion packs for two; the frozen pack, named as frozen |
| L2-061.12 | Dec 27 | Ask “where are they”, “who has that” or “how long is that good for” about an offer | Its address, or the day its price ends |
| L2-061.14 | Dec 27 | Ask about frozen salmon, then “cheapest”; ask how fresh differs from frozen, then “which is cheaper” | The lowest frozen price; the two compared |
| L2-061.14 | Dec 27 | Ask how long smoked salmon lasts | No raw fish advice; a pointer to the pack |
| L2-061.13 | Dec 27 | Compare two stores, then “for smoked salmon” | The same two stores, for smoked salmon |
| L2-061.14 | Dec 27 | Ask how to store fresh salmon, store frozen salmon, or which sauce to use | Health Canada’s advice for raw fish; no sourced advice for frozen; no recipes |
| L2-061.13 | Dec 27 | Compare two stores, then “by how much” | The difference between the two costs shown |
| L2-061.12 | Dec 27 | Ask for coho, then “whatever is cheapest then”; ask when a price was checked | The lowest price for any species; the date it was verified |
| L2-061.11 | Dec 27 | Ask for “two salmon steaks” or “kg to lb” | Two servings; the price per pound |
| L2-061.12 | Dec 27 | Open with “the second cheapest salmon”, or ask for a cheaper store than Metro | The second offer; the lowest price anywhere |
| L2-061.12 | Dec 27 | Ask when A1’s price ends | Its price and its end date |
| L2-061.12 | Dec 27 | After an offer, say “others”, “not Metro”, “is it close”, “valid until” or “is that the cheapest” | The next offer; the next offer; the drive; the end date; that nothing is cheaper |
| L2-061.11 | Dec 27 | After an offer for 2, say “x4”, then “double it”; say “for a family” | Four servings, then eight; a question about how many |
| L2-061.14 | Dec 27 | With a smoked pack on screen, ask “how do I freeze it” | No raw fish advice; a pointer to the pack |
| L2-061.15 | Dec 27 | Ask where the most expensive salmon is, then “next”, “for 2 people” and “cheapest” | The highest price; the next one down; the same order for two; the lowest price |
| L2-061.15 | Dec 27 | Ask for the most expensive under $30/kg, for the cheapest and most expensive, or to sort from highest to lowest | The highest price within the limit; both ends of the range; the highest price and the sort to choose on the price list |
| L2-061.13, L2-061.15 | Dec 27 | Ask whether Metro is more expensive than Loblaws for fresh salmon | The store that costs more |
