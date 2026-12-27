# WebMCP acceptance scenarios

1. Given a compatible browser, when Filet opens, then the assistant discovers two read tools and one save tool. Missing or rejected registration leaves normal browsing usable.
2. Given a loaded catalog, when searching by cut and optional maximum distance, then results follow leaderboard price order, include comparable CAD prices, verification, source, conditions and expiry, and report no matches honestly.
3. Given two or three distinct ranked IDs, when comparing, then the result identifies the cheapest 170 g serving including ties without changing the shopping list.
4. Given malformed arguments or an unavailable offer, when a tool runs, then it returns a clear failure without changing the list. A later valid call succeeds.
5. Given a loading or failed catalog, when queried, then tools report its state and recover after a successful retry.
6. Given a ranked offer, when saving, then only explicit approval of the named offer can add it to La Mia Lista. Cancellation, expiry during approval, duplicates and a full list never add an item.
