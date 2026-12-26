# filet mocks: shots A and B

Static HTML mocks of the shared shell, shot A (hero) and shot B (leaderboard, unit switcher, filters,
Il Taglio). They translate the locked Magic Patterns designs in project `4QKLgrmmqXcN9Q9euLSFvN`
(see [designs.md](../designs.md)) into BEM markup and the tokens in [assets/tokens.css](assets/tokens.css).

## How to open

Open [index.html](index.html) in a browser; no server is needed. Append `?theme=dark` or `?theme=light`
for a theme and `?chrome=0` to hide the mock bar. Links between states work from the files.

## Screens

| Screen | Where it is | What it shows |
|---|---|---|
| Home (`home`) | `/` | "Catch of the Week": deal, store, distance, saving, countdown, Directions |
| Leaderboard (`leaderboard`) | section of `/` | Ranked and unranked offers, unit switch, filters, sorting, row details |
| Filters (`filter-sheet`) | sheet over the leaderboard | Every filter with its live count |
| How this is scored (`score`) | dialog from a score | The Il Taglio breakdown, or why an offer is not rated |

No notification is listed. The locked designs put every toast and banner in the Notifications frame,
which [designs.md](../designs.md) assigns to shot F, including `deal-lapsed` (L2-004.4) and
`stale-banner` (L2-030.4). The stale-data banner does appear inside the `empty` states here.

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
| `sort-value`, `sort-drive` | Leaderboard frame sorted by "Highest Il Taglio" or "Closest drive"; order taken from the frame's own `board()` |
| `invalid`, `success` (home) | The sticker sum on the Home `load-error` frame, with `8,88` rejected and `$8.88` per lb worked out |

`loading` and `error` exist for both pages because the mock convention requires them.

## Inapplicable states

| Screen | State | Reason |
|---|---|---|
| `home` | no-results | The hero has no search or filter of its own; the no-match state is on the leaderboard. |
| `home` | partial | The page reads one price catalogue, so it loads or fails as a whole. |
| `home` | submitting | The sticker sum is worked out as you type; there is nothing to submit or wait for. |
| `home` | offline | The Home frame's offline states are shot F mocks, not part of shots A and B. |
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

## Coverage

<!-- coverage:start -->

Legend: ✅ mock exists · ➖ not applicable (reason in manifest) · ❌ missing

### Pages

| Screen | default | loading | empty | error | unit-lb | unit-100g | christmas-day | boxing-day | last-hour | counter-price | lapsed-shown | invalid | success | no-results | partial | submitting | offline | forbidden | long | edge | selected | read-only | sort-value | sort-drive | filtered | row-open | expired-shown | focus-rings | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home: Catch of the Week (`home`) | [✅](pages/home/default.html) | [✅](pages/home/loading.html) | [✅](pages/home/empty.html) | [✅](pages/home/error.html) | [✅](pages/home/unit-lb.html) | [✅](pages/home/unit-100g.html) | [✅](pages/home/christmas-day.html) | [✅](pages/home/boxing-day.html) | [✅](pages/home/last-hour.html) | [✅](pages/home/counter-price.html) | [✅](pages/home/lapsed-shown.html) | [✅](pages/home/invalid.html) | [✅](pages/home/success.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ |  |  |  |  |  |  | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-008`, `L2-009`, `L2-010`, `L2-011`, `L2-030`, `L2-043`, `L2-046`, `L2-047` |
| Salmon price leaderboard (`leaderboard`) | [✅](pages/leaderboard/default.html) | [✅](pages/leaderboard/loading.html) | [✅](pages/leaderboard/empty.html) | [✅](pages/leaderboard/error.html) | [✅](pages/leaderboard/unit-lb.html) | [✅](pages/leaderboard/unit-100g.html) |  |  |  |  |  | ➖ | ➖ | [✅](pages/leaderboard/no-results.html) | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | ➖ | [✅](pages/leaderboard/sort-value.html) | [✅](pages/leaderboard/sort-drive.html) | [✅](pages/leaderboard/filtered.html) | [✅](pages/leaderboard/row-open.html) | [✅](pages/leaderboard/expired-shown.html) | [✅](pages/leaderboard/focus-rings.html) | `L2-005`, `L2-006`, `L2-008`, `L2-009`, `L2-012`, `L2-014`, `L2-015`, `L2-016`, `L2-017`, `L2-018`, `L2-030`, `L2-043`, `L2-044`, `L2-046`, `L2-047` |

### Dialogs

| Screen | default | busy | invalid | selected | no-matches | not-rated | Requirements |
|---|---|---|---|---|---|---|---|
| Filters (`filter-sheet`) | [✅](dialogs/filter-sheet/default.html) | ➖ | ➖ | [✅](dialogs/filter-sheet/selected.html) | [✅](dialogs/filter-sheet/no-matches.html) |  | `L2-016`, `L2-018`, `L2-044` |
| How this is scored (`score`) | [✅](dialogs/score/default.html) | ➖ | ➖ |  |  | [✅](dialogs/score/not-rated.html) | `L2-012`, `L2-013`, `L2-014`, `L2-015` |

<!-- coverage:end -->

## Assumptions and limits

- **Left to the other shots.** The radar and calculator sections under the home page, and the trust,
  storage, offline and share states, are not mocked here. That includes the Home frame states
  `offline-at-load`, `offline-after-load`, `catalog-version-error`, `invalid-record`,
  `storage-unavailable`, `storage-reset` and `focus-rings`.
- **What works on the static files:** the sort select and phone sort dock on the default, `sort-value`
  and `sort-drive` boards; the unit switch; theme; Filters; scores; the first row's "More";
  "Clear filters" and the removable chip; "Show expired"; Retry; and the sticker sum for `8.88` per lb
  (press Enter). The filter chips, the "Let go of" offers and the sort controls on other states do not
  recalculate.
- A score opened from a sorted board closes back to the default order.
- **Not drawn by the locked designs:** `last-hour` and `counter-price` apply the L2 wording to the
  locked hero layout and need a design decision if the product should look different. `counter-price`
  has fewer than three comparable offers in its group, so it shows no saving and no median (L2-003.3).
- **Controls that show but do nothing:** Compare, La Mia Lista and Guide navigation, Add to La Mia Lista,
  Compare, Deal card, Proof, store dossier and store names. Their screens belong to other shots.
- A static file cannot recalculate. The unit switch opens the matching unit mock of the default data,
  and every rated score opens the same worked example (the Loblaws salmon offer).
- **One deliberate difference from the designs:** "Prices" stays marked as the current section on the
  leaderboard mocks.
- The footer's "Build design-baseline" is the design's placeholder for the build identifier.
- Fonts (Archivo, Bodoni Moda) are self-hosted under the SIL Open Font License; the licence texts are
  in [assets/fonts](assets/fonts/).
- The sticky dock and tab bar cover part of a row until the page is scrolled at 360 and 768 px. axe
  reports this as `target-size` "partially obscured", the open item already recorded in designs.md.
- The mock pages were generated by one-off scripts that are not in the repository.
  Edit the HTML and CSS here directly from now on.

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

Keyboard, focus, dialog, sorting, sticker, countdown and failure-recovery behaviour is covered by the browser tests
in [tools/mocks](../../tools/mocks/).

## Re-check and re-screenshot

```sh
python .claude/skills/writing-html-mocks/scripts/check_mocks.py docs/mocks --write
python .claude/skills/writing-html-mocks/scripts/screenshot_mocks.py docs/mocks   # writes .cache/, not committed
npm run test:mocks
```
