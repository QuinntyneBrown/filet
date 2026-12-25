# filet (`filet.to`) — 50-Round Magic Patterns Design Hill-Climb

This directory tracks the 50-round aggressive visual design hill-climb for edition `filet-v1` conducted in Magic Patterns MagicOS (see [AGENTS.md](../../AGENTS.md) and [docs/project-brief.md](../project-brief.md)).

## How the scores moved

All 50 rounds were run: **30 kept, 20 reverted**. The champion is round 49 (round 50 was reverted), [locked in docs/designs.md](../designs.md#locked-champion-designs) on 2026-12-25 with a few accessibility and spec fixes that were not scored rounds.

Scores are out of 60 (six dimensions of 10). **They do not form one running scale:** each round had its own judge, scoring the champion and the candidate side by side, often on a different shot or state. Only the difference within a round compares like with like, which is why a champion can score lower than the candidate that became it one round earlier. The judges were model subagents, independent in context but not in model, so differences of a point or less are near judge noise.

| Phase | Rounds | Kept | Reverted | Champion score, first → last round | Mean gain of kept rounds |
| --- | --- | ---: | ---: | --- | ---: |
| A · hero | 01–05 | 2 | 3 | 34.5 → 40.5 | +6.0 |
| B · leaderboard | 06–10 | 3 | 2 | 29.5 → 40.5 | +4.8 |
| C · radar and dossier | 11–15 | 5 | 0 | 31.0 → 45.0 | +5.6 |
| D · calculator, comparator, list, card | 16–20 | 4 | 1 | 35.0 → 45.0 | +10.5 |
| E · guide and provenance | 21–25 | 2 | 3 | 33.0 → 42.0 | +8.0 |
| F · states and focus | 26–30 | 4 | 1 | 22.0 → 41.5 | +14.6 |
| Second pass, A to F | 31–45 | 9 | 6 | 41.5 → 49.5 | +3.4 |
| Cohesion, phone, dark theme | 46–50 | 1 | 4 | 44.5 → 47.0 | +2.0 |

- Kept rounds gained 6.8 points on average. The largest gains were on states that had barely been designed: round 29 (loading, 21.0 → 42.0) and round 26 (no matches, 22.0 → 42.0).
- Champion scores at the start of a phase were 22 to 41.5. In the last phase, judged on several screens at once, they were 42.0 to 47.0.
- From round 31 the returns shrank: most candidates moved the total by two points or less, and rounds 45 to 50 kept only the sturdier price figures (round 49).

### Reverted rounds

A candidate was kept only for a clear net gain with no regression, so some reverted candidates scored higher than the champion.

| Round | Shot | Candidate | Champion → candidate | Change | Why reverted |
| --- | --- | --- | --- | ---: | --- |
| [03](iterations/round-03.md) | A | A paper price tag names the product | 38.5 → 40.0 | +1.5 | tag covered the fillet; phone density fell |
| [04](iterations/round-04.md) | A | Claim and product name beside the price | 40.0 → 38.5 | -1.5 | claim read like a link and crowded the price |
| [05](iterations/round-05.md) | A | The saving box leads with "Lowest fillet price" | 40.5 → 41.0 | +0.5 | half a point; the box grew and lost "fresh" |
| [09](iterations/round-09.md) | B | The unit switch joins the thumb dock | 39.5 → 39.0 | -0.5 | sort choices hidden in a select |
| [10](iterations/round-10.md) | B | Heavy grotesque price column | 40.5 → 40.5 | +0.0 | a tie; the fishmonger voice fell |
| [20](iterations/round-20.md) | D | Solid price figures with a heavy raised "$" | 45.0 → 46.5 | +1.5 | narrow gain, two dimensions down |
| [22](iterations/round-22.md) | E | Species become illustrated cards with a price tag each | 36.0 → 36.5 | +0.5 | half a point, two dimensions down |
| [23](iterations/round-23.md) | E | A flyer expiry board for all 55 prices | 37.0 → 38.0 | +1.0 | phone density down a point |
| [24](iterations/round-24.md) | E | A compact expiry strip above the cut chart | 37.0 → 37.5 | +0.5 | half a point, two dimensions down |
| [30](iterations/round-30.md) | F | A two-tone focus ring and a marked ledger row | 41.5 → 43.0 | +1.5 | surface craft down |
| [32](iterations/round-32.md) | B | The winning price, poster size, on the ice | 42.0 → 41.0 | -1.0 | broke the price column |
| [35](iterations/round-35.md) | A | The saving drawn as two bars to scale | 46.0 → 45.0 | -1.0 | the bars lost words that mattered |
| [36](iterations/round-36.md) | C | Name the fish counter on the radar and dossier | 44.0 → 45.0 | +1.0 | phone ergonomics down a point |
| [39](iterations/round-39.md) | C | Counter, distance and hours in the drawer head | 42.5 → 43.5 | +1.0 | second offer cut on a phone |
| [40](iterations/round-40.md) | D | La Mia Lista opens with what it adds up to | 44.5 → 42.5 | -2.0 | big figure competed with per-kg prices |
| [45](iterations/round-45.md) | F | An edge bar and price plate mark the focused offer | 49.5 → 48.0 | -1.5 | price clarity fell 1.5 |
| [46](iterations/round-46.md) | All | One title style with a salmon rule under it | 44.5 → 45.0 | +0.5 | half a point; phone density fell |
| [47](iterations/round-47.md) | All | One title style with a salmon bar beside it | 43.5 → 42.0 | -1.5 | scored lower |
| [48](iterations/round-48.md) | B | Phone dock folded into one row | 42.0 → 42.5 | +0.5 | cost one-tap filtering |
| [50](iterations/round-50.md) | All | Dimmer paper and ice in the dark theme | 47.0 → 48.0 | +1.0 | states fell half a point |

The full per-round table is in [docs/designs.md](../designs.md#hill-climb-tracker).

## Audit (2026-12-25)

- `iterations/round-01.md` to `round-50.md` all exist, and each has a frame link, a total score and a Keep or Revert verdict. No round was missing, so none was re-run.
- Champion renders exist for shots A to F (15 views) at 1280 and 360px in light and dark: 60 files, all matching the locked build.

## Structure

- `iterations/` — Numbered round logs (`round-01.md` through `round-50.md`) capturing baseline critique, mutation hypothesis, MagicOS references, rubric scores, and keep/revert verdicts.
- `renders/` — Promoted champion renders across desktop (`1280px`) and phone (`360px`), light and dark themes.
- [`logo/`](logo/README.md) — Separate hill climb for the logo: rubric, hard gates, champion, rounds and scoreboard.

## Canonical Review Shots (`filet-v1`)

- **A.** Super Bowl Hero & Catch of the Week Spotlight (desktop 1280px & phone 360px, light & dark).
- **B.** Live Salmon Price Leaderboard with $/lb · $/kg · $/100g Switcher, Filter Ribbon & Il Taglio Value Index.
- **C.** Interactive L5A 4E6 Mississauga Store Radar & Store Fishmonger Dossier Drawer with Directions.
- **D.** Price-Per-Kg Truth Calculator, Side-by-Side Deal Comparator & 'La Mia Lista' Butcher-Ticket Shortlist.
- **E.** Salmon Cut & Freshness Editorial Buyer's Guide + Freshness Verification & Flyer Expiry Transparency.
- **F.** Complete Interactive States: Empty/No-Matches, Loading Skeletons, Stale-Flyer Warning, Offline/Error & Focus Rings.

## Boundary Reminder

MagicOS visual exploration stays inside Magic Patterns. Winning visual decisions must be translated into semantic CSS custom property design tokens and strict BEM CSS — zero utility CSS frameworks may enter `docs/mocks/`, `docs/design-system/`, or `frontend/`. Temporary scratch captures must stay untracked (ignored by `.gitignore`).
