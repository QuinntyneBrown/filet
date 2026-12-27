# filet mocks: shots A to F

Static HTML mocks of the shared shell, shot A (hero), shot B (leaderboard, unit switcher, filters,
Il Taglio), shot C (store radar and dossier), shot D (Truth Calculator, comparator, La Mia Lista and
the deal card), shot E (buyer's guide and price proof) and shot F (empty, loading, stale, offline, error
and focus states, notifications and the 404 page). They translate the locked Magic Patterns designs in project `4QKLgrmmqXcN9Q9euLSFvN`
(see [designs.md](../designs.md)) into BEM markup. Tokens, components and fonts come from the
[design system](../design-system/README.md): every mock links its `tokens/tokens.css` and
`assets/components.css`; `assets/tokens.css` only imports the former for the generated index.

## How to open

Open [index.html](index.html) in a browser; no server is needed. Append `?theme=dark` or `?theme=light`
for a theme and `?chrome=0` to hide the mock bar. Links between states work from the files.

## Ask filet · Issue 062

Open [the composer](pages/chat/empty.html) or select Chat in the shared shell. The mock runtime adds
that destination to the older screens. Try a starter, send, then compare. The controls lead to fixed
examples without including the draft in the link. As with the other screens, a store link illustrates
the dossier layout. The app opens the selected store. The price example uses the Dec 24 fixture on
its verification day. [No coho](pages/chat/no-results.html) shows Dec 27, and
[stale](pages/chat/stale.html) shows Jan 1. Use the state bar for the complete set of 23 examples.
These states passed at 360, 768 and 1280px in both themes. The composer expands to show a long
question on phones. Small screens stack the speaker mark above the answer.

## Screens

| Screen | Where it is | What it shows |
|---|---|---|
| Home (`home`) | `/` | "Catch of the Week": deal, store, distance, saving, countdown, Directions |
| Leaderboard (`leaderboard`) | section of `/` | Ranked and unranked offers, unit switch, filters, sorting, row details |
| Filters (`filter-sheet`) | sheet over the leaderboard | Every filter with its live count |
| How this is scored (`score`) | dialog from a score | The Il Taglio breakdown, or why an offer is not rated |
| Store radar (`radar`) | section of `/` | Lowest fillet, 26 store pins, the equivalent list, directions |
| Store dossier (`dossier`) | `/store/<id>`, drawer or sheet over the radar | Offers, address, travel, hours, counter, flyer cycle, maps |
| Truth Calculator (`calculator`) | section of `/` | A flyer price turned into true $/kg, with the sum written out |
| Compare (`compare`) | `/compare` | Up to three offers head to head with a verdict |
| La Mia Lista (`lista`) | `/lista` | The saved offers as a butcher ticket |
| Deal card (`deal`) | `/deal/<offer id>` | One offer to share |
| Copy this deal (`manual-copy`) | dialog over the deal card | The text to copy when sharing and the clipboard fail |

| [Ask filet](pages/chat/empty.html) (`chat`) | `/chat` | Local questions, price and guide answers, model setup, recovery and follow-ups |
| Buyer's guide (`guide`) | `/guide` | Know your cut with current prices, species notes and what to ask |
| Price proof (`price-source`) | dialog over the leaderboard | Where a price came from, its proof image and its caveats |
| Not found (`not-found`) | any unknown address, store or offer | What is missing and one way back |
| Toasts (`toast`) | over the home page | Short confirmations, refusals and notices |
| Banners (`banner`) | under the header of the home page | Stale, offline, storage and data problems |

The notifications are the ones drawn in the locked Notifications frame. The toasts and banners that the
shot D frames draw inside their pages stay states of those pages.

## Data

Every price, store, distance, date and score is copied from the locked designs, which use release R01
with "today" fixed at Thursday 2026-12-24, noon (Toronto). `christmas-day` and `boxing-day` move that
date. Refresh the values with each data release; do not edit a single mock by hand.

`counter-price` moves the date to 2026-12-31, when no flyer window in R01 is current. The designs draw
no frame for that day, so its values come from R01
([verified-prices.json](../research/filet-v1/r01-l5a-salmon-market/verified-prices.json)) ranked with
the designs' own rules.

## State names

| Mock state | Locked frame state or argument |
|---|---|
| `empty` | Home `no-current-deal`; leaderboard `no-current-offers` |
| `error` | Home `load-error`; leaderboard `section-error` |
| `no-results` | Leaderboard `no-matches` |
| `unit-lb`, `unit-100g` | The unit argument |
| `last-hour` | Home `default` with the clock at 23:18 on 2026-12-24 (L2-004.3); no frame of its own |
| `counter-price` | Home on 2026-12-31, hero with no flyer window (L2-004.5); no frame of its own |
| `lapsed-shown` | Home with the lapsed offers revealed |
| `row-open`, `expired-shown`, `filtered`, `focus-rings` | The same-named interaction of the leaderboard frame |
| `sort-high`, `sort-value`, `sort-drive` | Leaderboard frame sorted by "Highest $/kg", "Highest Il Taglio" or "Closest drive"; order taken from the frame's own `board()` |
| `invalid`, `success` (home) | The sticker sum on the Home `load-error` frame, with `8,88` rejected and `$8.88` per lb worked out |

`loading` and `error` exist for both pages because the mock convention requires them.

Shots C and D use the same names as their locked frames, except:

| Mock state | Locked frame state or argument |
|---|---|
| Radar `error` | Radar `section-error` |
| Calculator `default` | Calculator `empty`, which is what a shopper sees on arrival |
| Compare `default` | Compare `three`, the frame's own default |
| `manual-copy` `default` | Deal card `manual-copy` |
| `unit-lb`, `unit-100g` | The unit argument |

Shots E and F use the names of their locked frames, except:

| Mock state | Locked frame state or argument |
|---|---|
| Toast `info`, `success`, `warning`, `danger` | Notifications `list-removed`, `list-added`, `compare-full`, `list-full` |
| Banner `info`, `warning` | Notifications `reset-banner`, `offline-banner` |
| Other banners | Notifications `<state>-banner` |
| Price proof `default` and other states | The Price source (`provenance`) frame's states |
| Not found `default` | Not found `page` |

The full inventory was checked against [designs.md](../designs.md): the 4 radar, 8 dossier, 7 calculator,
7 compare, 6 La Mia Lista and 5 deal card frames each have a mock.

## Inapplicable states

| Screen | State | Reason |
|---|---|---|
| `home` | no-results | The hero has no search or filter of its own; the no-match state is on the leaderboard. |
| `home` | partial | The page reads one price catalogue, so it loads or fails as a whole. |
| `home` | submitting | The sticker sum is worked out as you type; there is nothing to submit or wait for. |
| `home` | forbidden | There are no accounts or permissions. |
| `home` | long | The hero shows one deal; the long list is the leaderboard default. |
| `home` | edge | The longest real store names are shown by the christmas-day and boxing-day heroes. |
| `home` | selected | The hero has nothing to select. |
| `home` | read-only | Nothing on the page is editable catalogue content. |
| `leaderboard` | partial | The list reads one price catalogue; a failed section is the error state. |
| `leaderboard` | invalid | Every control is a fixed list of choices, so nothing invalid can be entered. |
| `leaderboard` | submitting | Sorting and filtering apply at once to data already in the page. |
| `leaderboard` | success | There is no completing flow; a change shows in the list and its count. |
| `leaderboard` | offline | Loaded prices stay usable offline; the offline indicator is a shot F notification. |
| `leaderboard` | forbidden | There are no accounts or permissions. |
| `leaderboard` | long | The default state already lists all 50 current offers. |
| `leaderboard` | edge | The default state holds the longest real product and store names. |
| `leaderboard` | selected | Comparison selection belongs to shot D. |
| `leaderboard` | read-only | Nothing on the page is editable catalogue content. |
| `filter-sheet` | busy | Filters apply as they change, on data already in the page; no action waits on a server. |
| `filter-sheet` | invalid | Every control is a fixed list of choices, and empty choices are disabled, so nothing invalid can be entered. |
| `score` | busy | The explanation is read-only and calculated from data already in the page. |
| `score` | invalid | The dialog has no inputs. |

The reasons for the shot C to F screens are the `not_applicable` entries in
[manifest.json](manifest.json), one per screen and state.

## Coverage

<!-- coverage:start -->

Legend: ✅ mock exists · ➖ not applicable (reason in manifest) · ❌ missing

### Pages

| Screen | default | loading | empty | error | unit-lb | unit-100g | christmas-day | boxing-day | last-hour | counter-price | lapsed-shown | invalid | success | offline-at-load | offline-after-load | catalog-version-error | invalid-record | storage-unavailable | storage-reset | focus-rings | no-results | partial | submitting | forbidden | long | edge | selected | read-only | sort-high | sort-value | sort-drive | filtered | row-open | expired-shown | offline | result-pack | result-yield | result-fillets | no-current-deal | two | one | full-refused | dropped-ids | expired-offer | removed-undo | expired-and-unlisted | full | copied | expired | stale | checking | download | downloading | download-error | basic | focus | thinking | fresh | compare | guide | scope | catalog-error | store | offer | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home: Catch of the Week (`home`) | [✅](pages/home/default.html) | [✅](pages/home/loading.html) | [✅](pages/home/empty.html) | [✅](pages/home/error.html) | [✅](pages/home/unit-lb.html) | [✅](pages/home/unit-100g.html) | [✅](pages/home/christmas-day.html) | [✅](pages/home/boxing-day.html) | [✅](pages/home/last-hour.html) | [✅](pages/home/counter-price.html) | [✅](pages/home/lapsed-shown.html) | [✅](pages/home/invalid.html) | [✅](pages/home/success.html) | [✅](pages/home/offline-at-load.html) | [✅](pages/home/offline-after-load.html) | [✅](pages/home/catalog-version-error.html) | [✅](pages/home/invalid-record.html) | [✅](pages/home/storage-unavailable.html) | [✅](pages/home/storage-reset.html) | [✅](pages/home/focus-rings.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-007`, `L2-008`, `L2-009`, `L2-010`, `L2-011`, `L2-019`, `L2-022`, `L2-023`, `L2-029`, `L2-030`, `L2-032`, `L2-033`, `L2-038`, `L2-040`, `L2-041`, `L2-042`, `L2-043`, `L2-045`, `L2-046`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Salmon price leaderboard (`leaderboard`) | [✅](pages/leaderboard/default.html) | [✅](pages/leaderboard/loading.html) | [✅](pages/leaderboard/empty.html) | [✅](pages/leaderboard/error.html) | [✅](pages/leaderboard/unit-lb.html) | [✅](pages/leaderboard/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  | [✅](pages/leaderboard/focus-rings.html) | [✅](pages/leaderboard/no-results.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | [✅](pages/leaderboard/sort-high.html) | [✅](pages/leaderboard/sort-value.html) | [✅](pages/leaderboard/sort-drive.html) | [✅](pages/leaderboard/filtered.html) | [✅](pages/leaderboard/row-open.html) | [✅](pages/leaderboard/expired-shown.html) | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-005`, `L2-006`, `L2-008`, `L2-009`, `L2-012`, `L2-014`, `L2-015`, `L2-016`, `L2-017`, `L2-018`, `L2-029`, `L2-030`, `L2-032`, `L2-033`, `L2-042`, `L2-043`, `L2-044`, `L2-046`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Store radar (`radar`) | [✅](pages/radar/default.html) | [✅](pages/radar/loading.html) | ➖ | [✅](pages/radar/error.html) | [✅](pages/radar/unit-lb.html) | [✅](pages/radar/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  | [✅](pages/radar/focus-rings.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-007`, `L2-009`, `L2-019`, `L2-022`, `L2-023`, `L2-042`, `L2-043`, `L2-046`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Truth Calculator (`calculator`) | [✅](pages/calculator/default.html) | ➖ | ➖ | ➖ | [✅](pages/calculator/unit-lb.html) | [✅](pages/calculator/unit-100g.html) |  |  |  |  |  | [✅](pages/calculator/invalid.html) | ➖ |  |  |  |  |  |  | [✅](pages/calculator/focus-rings.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ | [✅](pages/calculator/result-pack.html) | [✅](pages/calculator/result-yield.html) | [✅](pages/calculator/result-fillets.html) | [✅](pages/calculator/no-current-deal.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-008`, `L2-009`, `L2-010`, `L2-011`, `L2-042`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Compare deals (`compare`) | [✅](pages/compare/default.html) | ➖ | [✅](pages/compare/empty.html) | ➖ | [✅](pages/compare/unit-lb.html) | [✅](pages/compare/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  |  | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ |  |  |  |  | [✅](pages/compare/two.html) | [✅](pages/compare/one.html) | [✅](pages/compare/full-refused.html) | [✅](pages/compare/dropped-ids.html) | [✅](pages/compare/expired-offer.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-009`, `L2-024`, `L2-025`, `L2-029`, `L2-041`, `L2-042`, `L2-043`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| La Mia Lista (`lista`) | [✅](pages/lista/default.html) | ➖ | [✅](pages/lista/empty.html) | ➖ | [✅](pages/lista/unit-lb.html) | [✅](pages/lista/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  | [✅](pages/lista/storage-unavailable.html) |  |  | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  | [✅](pages/lista/removed-undo.html) | [✅](pages/lista/expired-and-unlisted.html) | [✅](pages/lista/full.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-009`, `L2-026`, `L2-029`, `L2-030`, `L2-039`, `L2-040`, `L2-041`, `L2-042`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Deal card (`deal`) | [✅](pages/deal/default.html) | [✅](pages/deal/loading.html) | ➖ | ➖ | [✅](pages/deal/unit-lb.html) | [✅](pages/deal/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  |  | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/deal/copied.html) | [✅](pages/deal/expired.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-009`, `L2-027`, `L2-029`, `L2-030`, `L2-042`, `L2-043`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |
| Buyer's guide (`guide`) | [✅](pages/guide/default.html) | ➖ | ➖ | ➖ | [✅](pages/guide/unit-lb.html) | [✅](pages/guide/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  |  | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/guide/stale.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-008`, `L2-009`, `L2-028`, `L2-030`, `L2-042`, `L2-047`, `L2-048`, `L2-049`, `L2-050`, `L2-051`, `L2-059` |
| Ask filet (`chat`) | [✅](pages/chat/default.html) | [✅](pages/chat/loading.html) | [✅](pages/chat/empty.html) | [✅](pages/chat/error.html) | [✅](pages/chat/unit-lb.html) | [✅](pages/chat/unit-100g.html) |  |  |  |  |  | ➖ | ➖ |  |  |  |  |  |  |  | [✅](pages/chat/no-results.html) | ➖ | ➖ | ➖ | [✅](pages/chat/long.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  | [✅](pages/chat/offline.html) |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/chat/expired.html) | [✅](pages/chat/stale.html) | [✅](pages/chat/checking.html) | [✅](pages/chat/download.html) | [✅](pages/chat/downloading.html) | [✅](pages/chat/download-error.html) | [✅](pages/chat/basic.html) | [✅](pages/chat/focus.html) | [✅](pages/chat/thinking.html) | [✅](pages/chat/fresh.html) | [✅](pages/chat/compare.html) | [✅](pages/chat/guide.html) | [✅](pages/chat/scope.html) | [✅](pages/chat/catalog-error.html) |  |  | `L2-008`, `L2-009`, `L2-028`, `L2-029`, `L2-030`, `L2-037`, `L2-042`, `L2-046`, `L2-047`, `L2-048`, `L2-049`, `L2-050`, `L2-051`, `L2-061` |
| Not found (`not-found`) | [✅](pages/not-found/default.html) | ➖ | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  |  | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | [✅](pages/not-found/store.html) | [✅](pages/not-found/offer.html) | `L2-020`, `L2-027`, `L2-037`, `L2-042`, `L2-047`, `L2-048`, `L2-050`, `L2-051`, `L2-059` |

### Dialogs

| Screen | default | busy | invalid | selected | no-matches | not-rated | starting-soon | no-price | expired | hours-not-published | closure-note | no-weekly-flyer | loading | error | empty | not-found | no-proof-image | member-price | anomaly | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Filters (`filter-sheet`) | [✅](dialogs/filter-sheet/default.html) | ➖ | ➖ | [✅](dialogs/filter-sheet/selected.html) | [✅](dialogs/filter-sheet/no-matches.html) |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-016`, `L2-018`, `L2-044` |
| How this is scored (`score`) | [✅](dialogs/score/default.html) | ➖ | ➖ |  |  | [✅](dialogs/score/not-rated.html) |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-012`, `L2-013`, `L2-014`, `L2-015` |
| Store dossier (`dossier`) | [✅](dialogs/dossier/default.html) | ➖ | ➖ |  |  |  | [✅](dialogs/dossier/starting-soon.html) | [✅](dialogs/dossier/no-price.html) | [✅](dialogs/dossier/expired.html) | [✅](dialogs/dossier/hours-not-published.html) | [✅](dialogs/dossier/closure-note.html) | [✅](dialogs/dossier/no-weekly-flyer.html) | [✅](dialogs/dossier/loading.html) | ➖ | ➖ | ➖ |  |  |  | `L2-007`, `L2-020`, `L2-021`, `L2-022`, `L2-023`, `L2-029`, `L2-030`, `L2-032`, `L2-043` |
| Copy this deal (`manual-copy`) | [✅](dialogs/manual-copy/default.html) | ➖ | ➖ |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | `L2-027`, `L2-047` |
| Where this price came from (`price-source`) | [✅](dialogs/price-source/default.html) | ➖ | ➖ |  |  |  |  |  | [✅](dialogs/price-source/expired.html) |  |  |  |  |  |  |  | [✅](dialogs/price-source/no-proof-image.html) | [✅](dialogs/price-source/member-price.html) | [✅](dialogs/price-source/anomaly.html) | `L2-006`, `L2-029`, `L2-030`, `L2-035`, `L2-047` |

### Notifications

| Screen | info | success | warning | danger | compare-added | copied | back-online | deal-lapsed | stacked | stale | storage | invalid-record | dropped-ids | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Toasts (`toast`) | [✅](notifications/toast/info.html) | [✅](notifications/toast/success.html) | [✅](notifications/toast/warning.html) | [✅](notifications/toast/danger.html) | [✅](notifications/toast/compare-added.html) | [✅](notifications/toast/copied.html) | [✅](notifications/toast/back-online.html) | [✅](notifications/toast/deal-lapsed.html) | [✅](notifications/toast/stacked.html) |  |  |  |  | `L2-004`, `L2-024`, `L2-026`, `L2-027`, `L2-046`, `L2-047` |
| Banners (`banner`) | [✅](notifications/banner/info.html) | ➖ | [✅](notifications/banner/warning.html) | ➖ |  |  |  |  |  | [✅](notifications/banner/stale.html) | [✅](notifications/banner/storage.html) | [✅](notifications/banner/invalid-record.html) | [✅](notifications/banner/dropped-ids.html) | `L2-024`, `L2-030`, `L2-040`, `L2-041`, `L2-045`, `L2-046`, `L2-047` |

<!-- coverage:end -->

## Assumptions and limits

- **The static files do not recalculate.** A control the app would answer in place opens the state file
  that shows that kind of answer (`answer()` in [assets/mock.js](assets/mock.js)). That file is a
  representative example: its figures are not those of the row, chip or offer that opened it. The same
  is true of the score, price proof and dossier dialogs; a store without its own dossier frame opens the
  Loblaws one, or the FreshCo one when it has no price. Dialogs close back to the page that opened them.
- **Not drawn by the locked designs:** `last-hour` and `counter-price` apply the L2 wording to the
  locked hero layout and need a design decision if the product should look different. `counter-price`
  has fewer than three comparable offers in its group, so it shows no saving and no median (L2-003.3).
- **L2 decides wording where the designs differ:** the christmas-day hero reads "Ends tonight · 12 h 0 min
  left" (the design: "0 days 12 h left"), boxing-day reads "4 days 12 h left" (the design: 5), lapsed badges
  carry an icon and stale ones read "Stale — verified <date>" (L2-004, L2-030).
- **Requirements with no mock** are listed with their reasons under `no_mock` in
  [manifest.json](manifest.json); `npm test` fails if a requirement is in neither place.
- **Another difference from the designs:** "Prices" stays marked as the current section on the
  home, leaderboard, radar and calculator mocks.
- The footer's "Build design-baseline" is the design's placeholder for the build identifier.
- Fonts (Archivo, Bodoni Moda) are self-hosted under the SIL Open Font License; the licence texts are
  in [design-system/assets/fonts](../design-system/assets/fonts/).
- The sticky dock and tab bar cover part of a row until the page is scrolled at 360 and 768 px. axe
  reports this as `target-size` "partially obscured", the open item already recorded in designs.md.
- The mock pages were generated by one-off scripts that are not in the repository.
  Edit the HTML and CSS here directly from now on.

### Shots C and D

- **No notification is listed**, as for shots A and B. The toasts and banners drawn inside the shot D
  frames (`full-refused`, `full`, `copied`, `dropped-ids`, `storage-unavailable`, `removed-undo`) are
  states of those pages; the Notifications frame belongs to shot F.
- **What works on the static files:** radar list rows and pins open the seven stores that have a dossier
  frame, and focus returns on close by Escape, the close control or the backdrop; the calculator's two
  example chips, its basis select, Reset, and Enter on the pack, yield, fillet and invalid examples;
  compare's add, remove and clear along Loblaws, Walmart, Adonis; removing Angelo's from the ticket and
  Undo; removing the unlisted line; the Deal card links for Loblaws and T&T; dismiss on toasts and
  banners; and Share, which calls the browser's share sheet, then the clipboard, then the copy dialog.
- Links out to Directions and Source are real.
- **Unit switch:** it opens the unit mock of the default data. The calculator shows every unit at once,
  so its unit states differ only in the switch.
- **Differences from the designs:** "Prices" stays marked on the radar and calculator, as on the
  leaderboard; section titles are each page's `h1`; a dialog focuses its Close control rather than the
  dialog box; the calculator's error icon keeps its size at 360px; from 768 to 991px toasts sit above the tab
  bar, where the frames let them cover La Mia Lista and Guide.
### Shots E and F

- **What works on the static files:** the navigation on the new pages; the guide's species links and unit
  switch; the leaderboard's first "Proof" button in `row-open`, which opens the price proof; closing that
  dialog by Escape, the close control or the backdrop, with focus kept inside; dismiss and Escape on
  toasts and banners; the sticker sum on the offline and catalog-version pages for any price (Enter).
- Retry on the offline page, and the toasts' View, Compare and Undo, open the matching page mock without
  changing any data. Source links are real.
- **Notification behaviour:** the mocks do not time toasts out or queue them. `stacked` shows three.
  While toasts are up the page reserves scroll room below the focused control, and a focused phone sort
  dock comes in front of the toasts, so focus is never hidden (L2-047). Neither is drawn by the frame.
- **Differences from the designs:** "Prices" stays marked on the home states and notifications; the
  price proof sits over the default leaderboard.

## Where the requirements and the locked designs differ

The mocks follow the requirement for behaviour and wording and the design for look.

| Requirement | What the mocks do |
|---|---|
| L2-005.2 audit note on unpriced stores | Added as a folded "Audit note" with the catalog's text; the design shows none in the list. |
| L2-007.1 store counts | The radar note adds "24 in Mississauga"; the design names only Oakville. |
| L2-009.6 "Printed on flyer" | The price proof labels the printed per-kg figure so. The Metro $2.21/100g example has no frame of its own. |
| L2-030.4 stale banner | `counter-price` is day 7, so it shows no banner; the design render ties one to that date. |
| L2-010.4 "the same" | No frame or state has an offer equal to the hero; "higher" and "lower" are drawn. Left to the build's tests. |
| L2-009, L2-006 punctuation and detail | "Online anomaly: confirm in store" and "Weight varies: check counter label" keep the design's colon; some row fields sit under "More". |

## Open questions

- Should the built product mark "Prices" as current on the leaderboard, as these mocks do?
- Should each score open its own breakdown in the product (assumed yes; L2-012 to L2-015)?

## Review

The skill's checklist, applied to every screen here on 2026-12-25. Each state was rendered in both themes
at 360, 768 and 1280 px and compared with its locked frame or design render. `last-hour` and
`counter-price` have none, so they were checked against the hero layout and L2-004.

| Item | Result |
|---|---|
| One primary action, title then numbers then action | Yes, as locked. Retry, Get directions / Google Maps, or the dialog's confirm button. |
| Real, consistent copy and data | Yes: release R01 as drawn. No placeholders apart from the build identifier noted above. |
| Every applicable state has a file | Yes: the coverage matrix below; reasons for the rest above. |
| Loading skeletons and a recoverable error | Yes. |
| Empty and no-match states explain and offer a next step | Yes. |
| Forms | The sticker sum is the only one. It has a label and an inline message tied with `aria-describedby` and `aria-invalid`. It has one field to correct, so no error summary; it never submits, so no busy state. |
| Dialogs | `role="dialog"`, `aria-modal`, labelled, page behind inert, Escape and close button, bottom sheet on phones. |
| Toasts | None on shots A and B. |
| No horizontal scroll at 360, 768, 1280 | Yes, checked by the layout tests. |
| Light and dark, tokens only | Yes. Cream sticker card and coral slabs stay bright in dark, as locked. |
| Keyboard | The automated Tab walk of every state at all three widths finds a visible focus ring on every stop, none covered by the sticky bars when focused, and none leaving an open dialog. |
| Target sizes, hover-free touch, reduced motion | As locked; see the `target-size` note above. Motion is off under reduced motion. |

For shots C and D (2026-12-26) every state was rendered in both themes at 360, 768 and 1280 px and
compared pixel by pixel with its locked frame. The only difference above 0.5% of pixels is the invalid
calculator at 360 px, from the two differences listed above. The same checklist holds, with these notes:
toasts sit in a polite live region and clear with Escape; the calculator has two inline messages tied to
their fields and no submit step; the dossier and copy dialog trap focus and return it.

For shots E and F (2026-12-26) every new state was rendered in both themes at 360, 768 and 1280 px and
compared by eye, side by side, with its design render or locked frame. The one mismatch found, success
toasts drawn without the good colours, was fixed; the differences that remain are listed above. The same
checklist holds: the price proof is a labelled modal that traps and returns focus; toasts sit in a polite
live region; the not-found and load-error pages each offer a way on.

Keyboard, focus, dialog, sorting, sticker, countdown, calculator, sharing and failure-recovery behaviour is
covered by the browser tests in [tools/mocks](../../tools/mocks/).

### Cross-screen review (2026-12-26)

All 112 state files were checked again, against [designs.md](../designs.md) and the UI requirements in
[L2.md](../specs/L2.md). The inventory matched: every design state has a mock.

Fixed: the home states lacked the store radar and Truth Calculator that the Home frame draws; the
notifications drew the whole home page where the frame draws only the hero; many buttons did nothing;
a dialog opened from the home page closed to another page; small spacing, heading-size and link-target
differences; and the three requirement wordings in the table above.

| Check | Method and result |
|---|---|
| Manifest and files | `check_mocks.py`: 16 screens, 112 mocks, 0 errors, 0 warnings. |
| Screenshots | `screenshot_mocks.py` on the final mock pages: 672 images (every state, light and dark, at 360, 768 and 1280 px). |
| Design comparison | 672 mock and design pairs (786 images) compared pixel by pixel, with the three requirement wordings below taken out of the mock: 714 images differ in under 0.5% of pixels. Above that: `counter-price` (the stale banner), the toasts and toast-like notes at 768 px (above the tab bar), the invalid calculator at 360 px, and the manual-copy focus at 768 px. With the wordings in, the content below them on home, leaderboard, radar and price proof shifts down. |
| Keyboard, dialogs, overflow | The Playwright suite in [tools/mocks](../../tools/mocks/), including a check that no visible button is unanswered. |
| Contrast | Computed for 69,688 text elements in both themes at 360 and 1280 px, before the audit notes were added (those use the `--color-muted` token). No failure on a flat colour. The lead-row label over artwork, which cannot be computed, measured 8:1 or better against the pixels behind it; the radar pin digits sit on filled circles. |

## Re-check and re-screenshot

```sh
python .claude/skills/writing-html-mocks/scripts/check_mocks.py docs/mocks --write
python .claude/skills/writing-html-mocks/scripts/screenshot_mocks.py docs/mocks   # writes .cache/, not committed
npm run test:mocks
```
