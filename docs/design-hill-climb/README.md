# filet (`filet.to`) — 50-Round Magic Patterns Design Hill-Climb

This directory tracks the 50-round aggressive visual design hill-climb for edition `filet-v1` conducted in Magic Patterns MagicOS (see [AGENTS.md](../../AGENTS.md) and [docs/project-brief.md](../project-brief.md)).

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
