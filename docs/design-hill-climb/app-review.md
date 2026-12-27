# The real app against the locked champions (2026-12-27)

The production build, served as a static host would serve it, compared with the [locked champions](../designs.md#locked-champion-designs) and their [HTML mocks](../mocks/README.md) on shots A to F. Issue [053](../issues/053-champion-parity.md).

## Captures

- **Renders:** [`renders/app/`](renders/app/), one JPEG per view at 360, 768, 1280 and 1440px in light and dark, named like the champion renders (`a-360-dark.jpg`).
- **Data:** the frozen 2026-12-24 catalog with the clock at Dec 24 noon, the same day the champions were built from. `f-stale` sets every price to have run out on Dec 24 and the clock to Dec 25, which is what its mock shows. The two `first-screen-published-*` renders use the published catalog on Dec 27.
- **Retake:** `npm run build`, then `npx playwright test --config frontend/playwright.capture.config.ts`. The mock renders go to `test-results/review/mocks/` and are not committed.

## Scores

A fresh subagent judged the mock and the app side by side, labelled X and Y in random order per shot, with the hill-climb rubric (six dimensions of 10, total 60). It saw 360 and 1280px in both themes. It runs on a related model, so it is independent in context only, and a point or so is judge noise.

The judging was done **after** all three repair passes. There is no blind score of the build before the repairs.

| Shot | Hero and salmon art | Type and price clarity | Fishmonger voice | 360px | Light and dark | States and trust | App total | Mock total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A · hero | 8.5 | 9 | 8 | 7.5 | 8.5 | 7.5 | **49** | 49 |
| B · leaderboard | 8 | 8 | 7.5 | 6 | 8 | 8 | **45.5** | 46.5 |
| C · radar and dossier | 7 | 8.5 | 7.5 | 7.5 | 8 | 6.5 | **45** | 46 |
| D · calculator, compare, card, list | 7.5 | 8.5 | 8.5 | 8 | 8.5 | 7.5 | **48.5** | 48.5 |
| E · guide and proof | 8 | 8 | 8.5 | 7.5 | 8 | 8 | **48** | 49 |
| F · states and focus | 7.5 | 8 | 8.5 | 6.5 | 8 | 8.5 | **47** | 46.5 |

The app and the mocks are within one point on every shot.

768 and 1440px were compared by eye on a selection of views (not every view in both themes) and not scored. No new difference showed there. Automated checks cover sideways scroll at 768px and axe at 360 and 1280px in both themes.

## Repairs, in order of impact

| Pass | Shot | Defect | Repair |
| --- | --- | --- | --- |
| 1 | B | On a phone a coverage note sat above the list and pushed the second offer off the first screen | The note follows the ranked list |
| 1 | A | The catch had lost its "Store dossier" button | Added; closing the drawer returns focus to it |
| 1 | B, F | Stores with no price were bold text, not visibly pressable | Outlined buttons, as in the mocks |
| 1 | A, C | Compare, Deal card and the verified line had lost their icons | Restored |
| 2 | A, C | The verified shield touched its text; dossier offers had none | Spacing and shield |
| 3 | F | "Ask at the counter" had no directions arrow | Added |

Each repair has a test in `frontend/e2e/specs/champion-parity.spec.ts`; the red and green record is in the [issue](../issues/053-champion-parity.md#results-2026-12-27). Each was kept after retaking the shots and seeing no other view change for the worse.

## First screen on a throttled phone

Profile: 360 × 740, 1.6 Mbps down, 150 ms round trip, processor slowed four times, empty cache.

| Catalog | Store and $/kg shown | On screen after | Check |
| --- | --- | ---: | --- |
| Published, Dec 27 | Fresh Palace Supermarket, $22.02 per kg | 2.71 s | `e2e/perf/first-screen.perf.ts`, one run; both wholly inside the first screen |
| Frozen, Dec 24 | Loblaws, $19.58 per kg | 2.45 s median of five | `e2e/perf/load.perf.ts`; LCP 2.42 s, CLS 0.004 |

Both are within three seconds. The published run has under 0.3 s to spare on this machine.

## Remaining differences

Left after three passes, most important first.

1. **B, phone rows are taller.** Each row carries a "Proof" link that the mock's rows do not, and at 360px it wraps to a line of its own. Rows also state distance to two decimals (required by L2-023) and "Unspecified harvest" (L2-006), where the mock rounds or omits them.
2. **C, dossier focus.** Opening a dossier by its address rings the store name; the mock rings the close button. The tests require focus on the heading. The box sits tight against the branch name.
3. **E, price source.** The app shows the proof crop inside the ticket. The mock has a "Proof screenshot" button and a catalog note ("SAVE UP TO 43%") that the app does not show. The judge preferred the inline crop.
4. **A, verified line.** The app makes "Verified on … · Source" one link; the mock links only "Source".
5. **Loading.** The mock keeps the filter controls while loading; the app shows them once prices arrive. Measured layout shift is within budget.
6. **E, guide.** The intro and "Know your cut" note wrap onto two lines at 1280px, and several sentences differ: the app states counts from the catalog.
7. **Small.** The dossier's "Ends tonight" chip has no clock; drive times use an en dash; the load-error page at 1280px leaves the footer below the first screen; one radar marker cluster is placed slightly differently.

Seen by the judge in both the mock and the app, so not app defects: the filter dock and tab bar take much of a phone screen, the score sits in a wide empty bar on the deal card, and radar markers crowd.
