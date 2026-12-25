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

No notification belongs to shots A or B, so none is listed here.

## Data

Every price, store, distance, date and score is copied from the locked designs, which use release R01
with "today" fixed at Thursday 2026-12-24, noon (Toronto). `christmas-day` and `boxing-day` move that
date. Refresh the values with each data release; do not edit a single mock by hand.

## State names

| Mock state | Locked frame state or argument |
|---|---|
| `empty` | Home `no-current-deal`; leaderboard `no-current-offers` |
| `error` | Home `load-error`; leaderboard `section-error` |
| `no-results` | Leaderboard `no-matches` |
| `unit-lb`, `unit-100g` | The unit argument |
| `lapsed-shown` | Home with the lapsed offers revealed |
| `row-open`, `expired-shown`, `filtered`, `focus-rings` | The same-named interaction of the leaderboard frame |

`loading` and `error` exist for both pages because the mock convention requires them.

## Inapplicable states

| Screen | State | Reason |
|---|---|---|
| `filter-sheet` | busy | Filters apply as they change, on data already in the page; no action waits on a server. |
| `filter-sheet` | invalid | Every control is a fixed list and empty choices are disabled, so nothing invalid can be entered. |
| `score` | busy | The explanation is read-only and calculated from data already in the page. |
| `score` | invalid | The dialog has no inputs. |

## Coverage

<!-- coverage:start -->

Legend: ✅ mock exists · ➖ not applicable (reason in manifest) · ❌ missing

### Pages

| Screen | default | loading | empty | error | unit-lb | unit-100g | christmas-day | boxing-day | lapsed-shown | filtered | row-open | expired-shown | focus-rings | no-results | Requirements |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home: Catch of the Week (`home`) | [✅](pages/home/default.html) | [✅](pages/home/loading.html) | [✅](pages/home/empty.html) | [✅](pages/home/error.html) | [✅](pages/home/unit-lb.html) | [✅](pages/home/unit-100g.html) | [✅](pages/home/christmas-day.html) | [✅](pages/home/boxing-day.html) | [✅](pages/home/lapsed-shown.html) |  |  |  |  |  | `L2-001`, `L2-002`, `L2-003`, `L2-004`, `L2-008`, `L2-030`, `L2-043`, `L2-046`, `L2-047` |
| Salmon price leaderboard (`leaderboard`) | [✅](pages/leaderboard/default.html) | [✅](pages/leaderboard/loading.html) | [✅](pages/leaderboard/empty.html) | [✅](pages/leaderboard/error.html) | [✅](pages/leaderboard/unit-lb.html) | [✅](pages/leaderboard/unit-100g.html) |  |  |  | [✅](pages/leaderboard/filtered.html) | [✅](pages/leaderboard/row-open.html) | [✅](pages/leaderboard/expired-shown.html) | [✅](pages/leaderboard/focus-rings.html) | [✅](pages/leaderboard/no-results.html) | `L2-005`, `L2-006`, `L2-008`, `L2-009`, `L2-016`, `L2-017`, `L2-018`, `L2-030`, `L2-043`, `L2-044`, `L2-046`, `L2-047` |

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
- The mock pages were generated from the design DOM by a one-off script that is not in the repository.
  Edit the HTML and CSS here directly from now on.

## Open questions

- Should the built product mark "Prices" as current on the leaderboard, as these mocks do?
- Should each score open its own breakdown in the product (assumed yes; L2-012 to L2-015)?

## Review

The skill's review checklist was applied to these mocks. Forms with validation and toasts do not apply:
shots A and B have neither. Keyboard, focus, dialog and failure-recovery behaviour is covered by the
browser tests in [tools/mocks](../../tools/mocks/).

## Re-check and re-screenshot

```sh
python .claude/skills/writing-html-mocks/scripts/check_mocks.py docs/mocks --write
python .claude/skills/writing-html-mocks/scripts/screenshot_mocks.py docs/mocks   # writes .cache/, not committed
npm run test:mocks
```
