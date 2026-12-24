# filet (`filet.to`) — Magic Patterns Designs

Canonical registry of the Magic Patterns **MagicOS** design file, verified ownership, initial frames, and canonical shot links for **filet** (`filet.to`, edition `filet-v1`).

- **Project Brief:** [docs/project-brief.md](project-brief.md)
- **Engineering & Styling Boundary:** [AGENTS.md](../AGENTS.md)
- **50-Round Design Hill-Climb:** [docs/design-hill-climb/README.md](design-hill-climb/README.md)

---

## Magic Patterns MagicOS Project

| Field | Value |
| --- | --- |
| **Project Name** | `filet` |
| **Surface** | Magic Patterns **MagicOS** (never deprecated legacy `/c/` editor) |
| **`osId`** | `4QKLgrmmqXcN9Q9euLSFvN` |
| **Stable Project URL** | <https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN> |
| **Workspace** | `Quinntyne's Workspace` |
| **Ownership & Access** | `owner` (verified read/write access) |
| **Workspace Environment** | `QuinntyneBrown/giddy` (`env_4e59b36e5efa920500731867`, workspace default) |
| **Project Layout Mode** | `DESIGNS` (verified via `read_project_guide`) |
| **Edition** | `filet-v1` |
| **Repository** | <https://github.com/QuinntyneBrown/filet> (default branch `main`) |

---

## Workspace Ownership, Access & Link Verification Proof

Verified on **2026-12-24** via the authenticated `magic-patterns` MagicOS MCP server and HTTP endpoint check:

1. **Workspace & Ownership (`list_projects`, `list_environments`):**
   - `list_environments` confirmed workspace `Quinntyne's Workspace` with default environment `env_4e59b36e5efa920500731867` (`QuinntyneBrown/giddy`).
   - `list_projects` confirmed exact project entry:
     `4QKLgrmmqXcN9Q9euLSFvN  filet  (owner)  [environment: QuinntyneBrown/giddy]`
   - The existing owner-verified MagicOS project named `filet` (`4QKLgrmmqXcN9Q9euLSFvN`) with scaffolded `Page 1` and `Project Brief` frames was preserved and seeded rather than creating a duplicate orphaned `filet` project.
2. **Project Guide & Conventions (`read_project_guide`):**
   - Called `read_project_guide(osId="4QKLgrmmqXcN9Q9euLSFvN")` (default guide plus `linking`, `tools`, `collaboration`, and `addressing`).
   - Confirmed `DESIGNS` layout conventions, `@os/<id>` frame addressing, and canonical URL formats (`https://www.magicpatterns.com/os/<osId>` and `https://www.magicpatterns.com/os/<osId>?file=<osFileId>`).
3. **Project Brief Frame Seed & Read-Back (`write_file`, `list_files`, `read_file`):**
   - Seeded `toZqSUsmCta1F8uxyFgk8y/index.md` (`Project Brief`, 64 lines) summarizing [docs/project-brief.md](project-brief.md): `filet` (`filet.to` / `"filetto"`), `L5A 4E6` Mississauga Cooksville salmon price leaderboard, 10x Super Bowl commercial Milanese culinary editorial quality bar, all 8 core features, canonical review shots A–F, and static/accessibility/styling boundaries.
   - Read back `toZqSUsmCta1F8uxyFgk8y/index.md` and `pmKBQFLmoNnrcFFBPE7Fjx/index.tsx` to verify exact persisted content and placement (`place('toZqSUsmCta1F8uxyFgk8y', { id: 'project-brief', x: 0, y: 0 })`).
4. **Type-Check & Build Health (`check`, `done`):**
   - `check(osId="4QKLgrmmqXcN9Q9euLSFvN")` returned: `Type-checked cleanly.`
   - `done(osId="4QKLgrmmqXcN9Q9euLSFvN")` returned canonical links:
     - Canvas: `https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN`
     - Seeded frame: `https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=toZqSUsmCta1F8uxyFgk8y`
5. **Stable URL Verification (`curl -sI` + authenticated MCP lookup):**
   - `https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN` -> `HTTP/2 200` (`x-matched-path: /os/[id]`)
   - `https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=pmKBQFLmoNnrcFFBPE7Fjx` -> `HTTP/2 200` (`x-matched-path: /os/[id]`)
   - `https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=toZqSUsmCta1F8uxyFgk8y` -> `HTTP/2 200` (`x-matched-path: /os/[id]`)
   - Interactive browser rendering requires signing in to Magic Patterns; authenticated project name (`filet`), owner permission, frame tree, and brief text are verified directly against `osId` `4QKLgrmmqXcN9Q9euLSFvN` through the MagicOS MCP server.

---

## Initial Frames

| Frame Name | Kind | `osFile` ID | Parent Frame | Stable Frame Link | Purpose |
| --- | --- | --- | --- | --- | --- |
| `Page 1` | `canvas` | `pmKBQFLmoNnrcFFBPE7Fjx` | *(root canvas)* | <https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=pmKBQFLmoNnrcFFBPE7Fjx> | Primary workspace page placing the seeded `Project Brief` frame (`project-brief` at `(0, 0)`) |
| `Project Brief` | `markdown` | `toZqSUsmCta1F8uxyFgk8y` | `pmKBQFLmoNnrcFFBPE7Fjx` | <https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=toZqSUsmCta1F8uxyFgk8y> | Seeded summary of [docs/project-brief.md](project-brief.md) (`filet.to`, `L5A 4E6` Mississauga salmon prices, 10x Super Bowl commercial quality bar, 8 pillars, canonical shots A–F) |

---

## Canonical Review Shots (`filet-v1`) — Design Coverage Tracker

Downstream design exploration and the 50-round MagicOS hill-climb (see [docs/design-hill-climb/README.md](design-hill-climb/README.md)) populate frames in project `4QKLgrmmqXcN9Q9euLSFvN` covering all six canonical review shots across desktop (`1280px`) and phone (`360px`) in both light and dark themes:

| Shot | Scope | MagicOS Frame / Link | Status |
| --- | --- | --- | --- |
| **A** | Super Bowl Hero & Catch of the Week Spotlight (desktop `1280px` & phone `360px`, light & dark) | *(pending design exploration & hill-climb)* | Planned |
| **B** | Live Salmon Price Leaderboard with `$/lb` · `$/kg` · `$/100g` Switcher, Filter Ribbon & `'Il Taglio'` Value Index | *(pending design exploration & hill-climb)* | Planned |
| **C** | Interactive `L5A 4E6` Mississauga Store Radar & Store Fishmonger Dossier Drawer with Directions | *(pending design exploration & hill-climb)* | Planned |
| **D** | Price-Per-Kg Truth Calculator, Side-by-Side Deal Comparator & `'La Mia Lista'` Butcher-Ticket Shortlist | *(pending design exploration & hill-climb)* | Planned |
| **E** | Salmon Cut & Freshness Editorial Buyer's Guide + Freshness Verification & Flyer Expiry Transparency | *(pending design exploration & hill-climb)* | Planned |
| **F** | Complete Interactive States: Empty/No-Matches, Loading Skeletons, Stale-Flyer Warning, Offline/Error & Focus Rings | *(pending design exploration & hill-climb)* | Planned |

---

## MagicOS Styling & Architecture Boundary

Per [AGENTS.md](../AGENTS.md):

- **MagicOS Only:** All visual explorations, screen designs, and 50-round hill-climb iterations stay inside MagicOS project `4QKLgrmmqXcN9Q9euLSFvN` using MagicOS tools (`read_project_guide`, `ask_magicos`, `list_magicos_threads`, `create_frame`, `write_file`, `edit_file`, `check`, `preview_design`). Never use deprecated `legacy_*` editor tools.
- **Zero Utility CSS Leakage:** MagicOS canvas frames may use MagicOS's native canvas authoring stack exclusively on the Magic Patterns canvas. Never copy utility CSS classes or React JSX into `docs/mocks/`, `docs/design-system/`, or `frontend/`.
- **Canonical Translation:** Translate winning MagicOS visual decisions cleanly into semantic CSS custom property design tokens, strict BEM CSS, pure HTML mocks (`docs/mocks/`), Figma-grade design-system documentation (`docs/design-system/`), and Angular standalone + signals components (`frontend/`).
