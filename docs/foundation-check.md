# Foundation check — filet-v1

Checked **2026-12-24, about 23:15 Toronto time**, on Windows 11 with Node 22.23.2 and npm 11.19.1.

## What was proven

| Area | Result |
| --- | --- |
| Repository | `origin` is `QuinntyneBrown/filet`, branch `main`; fetch, push dry-run and real pushes succeed |
| Magic Patterns | `4QKLgrmmqXcN9Q9euLSFvN` is listed as `filet` (owner); guide and frames open; a scratch file was written, read back and deleted. Frames match [designs.md](designs.md) |
| Tests | `npm ci`, `npx playwright install chromium`, `npm test`: 8 unit and 6 Playwright tests pass after the fix below |
| Documents | `AGENTS.md`, [project brief](project-brief.md) and [designs.md](designs.md) agree. Their relative links resolve |
| Skills | 18 skills in `.agents/skills` and `.claude/skills`, each with a valid `SKILL.md`; the two trees are now identical |
| R01 data | 55 offers, 26 retailers: unique ids, retailer references, date windows, unit maths, medians and champions recomputed; 51 priced report rows match the JSON |
| R01 sources | 83 unique URLs: 60 answered 200, 22 answered 403 and 1 answered 429 (bot protection). No 404. A 200 does not prove the price is still shown |
| R01 proof | Spot-checked screenshots for Superstore, Adonis, T&T and Oceans; the other screenshots were not re-inspected |

Not checked: road distances, drive and transit times, hours and addresses were not re-verified against live sources (only straight-line distance and directions links were recomputed). R02 benchmark scores were not re-validated.

## Defects fixed

1. `npm test` failed 5 of 6 browser tests on Windows (`EPERM` creating a directory symlink). The fixture now uses a junction.
2. `docs/definition-of-done.md` was missing. It is now [written](definition-of-done.md).
3. `implementing-issues` pointed at Tutti's Magic Patterns file, library layout and Git hooks. `implementing-incrementally` pointed at a missing definition of done and two skills this repository does not have. The older `.claude` copy of `angular-developer` now matches `.agents`.
4. R01: one `$/100g` rounding error; the regular-shelf price range (`$28.64–$39.66/kg`, not `$33.05–$39.66`); "19 retailers with live prices" (17 current, 2 expired only); a "7–8 min" drive claim that the directory puts at 7–11 min.

## What later jobs must know

### Prices are expiring now — refresh R01 before showing any as current

| On date | Dated offers still in window | Expired | Upcoming |
| --- | --- | --- | --- |
| 2026-12-24 | 36 | 2 | 3 |
| 2026-12-25 | 12 | 27 | 2 |
| 2026-12-26 | 11 | 30 | 0 |
| 2026-12-31 | 3 | 38 | 0 |
| 2027-01-02 | 0 | 41 | 0 |

- The `$8.88/lb` Catch of the Week (No Frills, Loblaws, Superstore) **ends 2026-12-24**. So do its savings percentages and the active medians.
- Another 14 offers have no flyer window (online or counter prices). They never expire by date, so age them from `verified_at` and decide a staleness limit in L2.
- `flyer_window.status` and `expires_tonight` are a snapshot of 2026-12-24. The app must derive state from `valid_from` and `valid_to`, never from these fields.
- Food Basics and Metro windows end 2026-12-25, when stores are closed; their `expires_tonight` flag is deliberate.
- The Dec 25–31 flyers are only partly captured (3 upcoming offers). Ontario flyers change again on Thursday 2026-12-31.

### Missing or weak data

- 7 audited retailers have no verified price: FreshCo, Whole Foods, Costco, BTrust, Yuan Ming, Food World Plus, Montanha. Show them as unpriced.
- 36 of 55 offers have no origin. 24 have no proof screenshot.
- Two Angelo's smoked offers have no published weight, so they cannot be normalised or ranked by `$/kg`.
- The Food Basics `$5.99/lb` online price is an unconfirmed anomaly; keep it out of champions and medians.
- Oceans smoked "Steelhead": the proof reads "DOM Smoked Salmon"; confirm the species.
- Montanha's hours are not published. `hours_regular` elsewhere is not holiday hours.
- Drive ranges and transit times are estimates built on free-flow routing. Label them as estimates.
- The dataset does not list which offers form each median. The regular-shelf median (`$36.36/kg`) is the six non-organic Atlantic fillet or side offers with a `regular_price_cad`.
- `summary-l5a-salmon-market.png` still says "19 Priced Live"; do not reuse that figure.
- No `Il Taglio` scores exist in the data. R01 only suggests weights; L2 must define the formula.

### Brief versus reality

The [brief](project-brief.md) is preserved verbatim, but R01 found no open Sobeys or Fortinos in Mississauga (the nearest are in Oakville) and Highland Farms' Mississauga store closed. Follow R01.

### Not built yet

- `docs/specs/`, `docs/journeys.md`, `docs/mocks/`, `docs/design-system/`, `docs/detailed-designs/`, `frontend/`, `CNAME` and a catalog refresh or validation script do not exist. The `../specs/L2.md` link in the issue template resolves once specs are written.
- Magic Patterns holds only `Page 1` and the `Project Brief` frame; no hill-climb rounds have run.
- On the checking machine the `gh` CLI token was invalid. `git` access worked; run `gh auth login` before any job that needs `gh`.
