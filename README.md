<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/logo-dark.svg">
    <img alt="filet (filet.to) — L5A 4E6 Mississauga Salmon Index" src="docs/assets/logo-light.svg" width="320">
  </picture>
</p>

<p align="center">
  <strong>A 100% static web guide to the best verified salmon prices near <code>L5A 4E6</code> (Mississauga, ON) — served with Milanese editorial craft and Italian-Canadian fishmonger charm.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <a href="docs/project-brief.md"><img alt="Project Brief: filet-v1" src="https://img.shields.io/badge/brief-filet--v1-c83e2b"></a>
  <a href="docs/design-hill-climb/README.md"><img alt="Design Hill-Climb: 50 Rounds" src="https://img.shields.io/badge/hill--climb-50%20rounds-13232c"></a>
  <a href=".agents/skills/"><img alt="Agent Skills: 18" src="https://img.shields.io/badge/agent--skills-18-187759"></a>
  <a href="AGENTS.md"><img alt="Shared Instructions: AGENTS.md" src="https://img.shields.io/badge/instructions-AGENTS.md-37496b"></a>
</p>

## Overview

**filet** (`filet.to` — playfully read as *"filetto"*) is a pure static web application dedicated to one obsession: helping salmon lovers near **`L5A 4E6`** (Mississauga, Ontario — Cooksville, the Hurontario & Dundas corridor, and surrounding GTA west) find the best verified salmon price right now and know exactly where to buy it.

Built from the `QuinntyneBrown/bozza` agent-ready repository template, `filet` combines:

- **100% Real, Verified Local Data Only** — Every store address, drive/transit time from `L5A 4E6`, price, cut, species, origin, Ontario Thursday flyer cycle window, and source link must be verified from real sources and never invented. Every offer surfaces a transparent `Verified on <date>` badge and honest stale-flyer warnings when a promo window expires.
- **100% Pure Static Website (`filet.to`)** — Zero runtime backend server, zero database, and zero server-side secrets. All catalog data ships as versioned static JSON with deterministic client-side normalization (`$/lb`, `$/kg`, `$/100g`) and `localStorage` persistence for the shopper's shortlist and preferences.
- **Editorial Craft & Accessibility** — Light and dark themes, responsive layouts across `360px` grocery-aisle mobile, `768px` tablet, and `1280px+` / `1440px+` desktop, `tabular-nums` alignment for every price, and WCAG 2.2 AA compliance.

> **Current Project Stage (Bootstrap / Pre-Frontend Implementation):** This repository currently contains the resolved project brief, engineering charter (`AGENTS.md`), registered Magic Patterns MagicOS design workspace (`docs/designs.md`), 50-round hill-climb scaffolding, file-based issue tracking and local Issues Viewer (`docs/issues/`, `tools/issues-viewer/`), clean light/dark placeholder brand logos, and 18 bundled agent skills from `QuinntyneBrown/bozza`. The `filet.to` Angular static application (`frontend/`), verified local catalog dataset, L1/L2 specs, HTML mocks, design system, and `CNAME` deployment files are **planned** and not yet implemented. See [Working Today vs. Planned (`filet-v1`)](#working-today-vs-planned-filet-v1) below.

## Table of Contents

- [Overview](#overview)
- [Working Today vs. Planned (`filet-v1`)](#working-today-vs-planned-filet-v1)
- [Pure Static Architecture and Deployment for `filet.to`](#pure-static-architecture-and-deployment-for-filetto)
- [50-Round Magic Patterns Design Hill-Climb](#50-round-magic-patterns-design-hill-climb)
- [Prerequisites](#prerequisites)
- [Setup and Quick Start](#setup-and-quick-start)
- [Local Development](#local-development)
- [Testing and Verification](#testing-and-verification)
- [Brand Placeholder Logos (`docs/assets/`)](#brand-placeholder-logos-docsassets)
- [Repository Layout](#repository-layout)
- [Documentation and Bundled Skills](#documentation-and-bundled-skills)
- [Contribution Workflow](#contribution-workflow)
- [Security](#security)
- [License](#license)

## Working Today vs. Planned (`filet-v1`)

### Working Today (Present in This Repository)

- **Resolved Project Brief:** [docs/project-brief.md](docs/project-brief.md) preserves the canonical `filet-v1` brief, target users, scope boundaries, 8 core journeys, canonical review shots A–F, and success criteria.
- **Shared Engineering & Agent Charter:** [AGENTS.md](AGENTS.md) (imported by [CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md)) establishes the pure-static Angular standalone + signals architecture, strict BEM + CSS custom property token rules, zero-utility-CSS policy, Magic Patterns styling boundary, ATDD workflow, and Playwright Page Object Model (POM) standards.
- **Magic Patterns MagicOS Registry:** [docs/designs.md](docs/designs.md) registers the owner-verified `filet` MagicOS design project (`osId`: `4QKLgrmmqXcN9Q9euLSFvN`), initial frames, and canonical shot coverage tracker.
- **50-Round Design Hill-Climb Scaffolding:** [docs/design-hill-climb/README.md](docs/design-hill-climb/README.md), [docs/design-hill-climb/iterations/](docs/design-hill-climb/iterations/), and [docs/design-hill-climb/renders/](docs/design-hill-climb/renders/) define the directory contract and rubric for visual iteration.
- **File-Based Issue Tracking & Local Issues Viewer:** [docs/issues/README.md](docs/issues/README.md), [docs/issues/TEMPLATE.md](docs/issues/TEMPLATE.md), and [tools/issues-viewer/](tools/issues-viewer/) provide a zero-dependency local web viewer (`npm run issues` → `http://127.0.0.1:4321/`) with unit and Playwright Page Object Model (POM) E2E tests (`npm test`).
- **Local Research Workspace:** [docs/research/filet-v1/](docs/research/filet-v1/) is provisioned for verified Mississauga (`L5A 4E6`) grocer/fishmonger and salmon pricing research.
- **Light & Dark Brand Placeholder Logos:** [docs/assets/logo-light.svg](docs/assets/logo-light.svg) and [docs/assets/logo-dark.svg](docs/assets/logo-dark.svg) provide original `filet` (`filet.to`) vector marks for light and dark themes.
- **Bundled Agent Skills & Verification Scripts:** 18 skill directories present in both [.agents/skills/](.agents/skills/) and [.claude/skills/](.claude/skills/) (originating from `QuinntyneBrown/bozza` / Tutti), including Python verification scripts for upcoming mocks, design system checks, contrast validation, and PlantUML rendering.
- **Repository Hygiene & Licensing:** [.gitignore](.gitignore) excludes build outputs, caches, test reports, temporary captures, and local secrets; [LICENSE](LICENSE) provides MIT licensing.

### Planned Features (`filet-v1` — Not Yet Implemented)

None of the following product features or `frontend/` source code exist yet; they will be delivered sequentially through research, the 50-round design hill-climb, L1/L2 specs, HTML mocks, design system extraction, detailed designs, and ATDD vertical slices:

1. **Catch of the Week Hero Spotlight** — Today's #1 verified best salmon steal near `L5A 4E6` with normalized unit price, savings vs. the Mississauga median, cut & species badge, verified drive time, Ontario flyer expiry countdown, and one-tap directions.
2. **Live Salmon Price Leaderboard** — Verified offers across local grocers and fishmongers near `L5A 4E6` (including No Frills, FreshCo, Food Basics, T&T Supermarket, Oceans Fresh Food Market, Highland Farms, Costco, Adonis, Fortinos, Loblaws, Farm Boy, Metro, Sobeys, Whole Foods Square One, Starsky, BTrust, Yuan Ming, and local Mississauga fishmongers).
3. **Normalized Unit-Price Switcher & Price-Per-Kg Truth Calculator** — Global `$/lb` · `$/kg` · `$/100g` switching with aligned `tabular-nums`, plus an interactive Truth Calculator that converts per-lb, per-100g, and per-pack flyer pricing into true `$/kg`, `$/lb`, and cost per 170g serving.
4. **`'Il Taglio'` (Filet Value Index)** — Composite score combining true `$/kg`, cut & species quality tier (Wild Pacific Sockeye, Chinook/King, Coho, Fresh Atlantic Fillet skin-on/skinless, Sashimi/Sushi-Grade, Whole Dressed, Smoked/Lox, Frozen Value Packs), freshness verification date, and proximity to `L5A 4E6`.
5. **Instant Filter & Sort Ribbon** — Client-side filtering by species/cut, wild vs. farmed, fresh vs. frozen vs. sashimi, maximum distance from `L5A 4E6`, and store; instant sorting by lowest `$/kg`, highest `'Il Taglio'` score, or closest drive.
6. **Interactive `L5A 4E6` Neighborhood Store Radar & Store Fishmonger Dossier Drawer** — Neighborhood radar anchored at `L5A 4E6` paired with a slide-over / bottom-sheet dossier showing verified address, drive and transit minutes, hours, seafood counter tips, Ontario Thursday flyer cycle dates, all current offers at that store, and one-tap Google Maps / Apple Maps directions.
7. **Side-by-Side Deal Comparator & `'La Mia Lista'` Shortlist** — Head-to-head comparison of 2–3 deals on true cost per 170g serving, species quality, yield, and trip distance, alongside a persistent `localStorage` butcher-ticket shortlist with a shareable deal card.
8. **Salmon Cut, Species & Freshness Buyer's Guide + Provenance Transparency** — Editorial guide to cuts, species, yield, and freshness cues paired with `Verified on <date>` source links and honest stale-flyer warning badges.

## Pure Static Architecture and Deployment for `filet.to`

`filet` is designed from day one as a **100% static website** targeting custom domain **`filet.to`**:

- **Zero Runtime Backend or Database:** No application server, database, live scraper daemon, or runtime API dependency. Every calculation (unit conversion, `'Il Taglio'` ranking, filtering, sorting, deal comparison, and flyer expiry evaluation) runs deterministically in the browser.
- **Reproducible Static JSON Price Catalog *(Planned)*:** A versioned JSON catalog schema and verified Mississauga dataset will be bundled into the static build alongside a reproducible refresh/validation script that checks schema shape, `$/lb` ↔ `$/kg` ↔ `$/100g` conversions, `'Il Taglio'` math, `L5A 4E6` distance metadata, source URLs, and flyer expiry states.
- **Client-Only Persistence *(Planned)*:** `'La Mia Lista'`, selected unit (`$/lb`, `$/kg`, `$/100g`), active light/dark theme, and comparison selections persist purely in `localStorage` with graceful fallback if storage is unavailable or corrupted.
- **Frontend Engineering Constraints *(Planned in `frontend/`)*:**
  - Angular standalone components + Angular Signals (`signal`, `computed`, `linkedSignal`) with zero `NgModules`.
  - One folder per component with strictly separate `.ts`, `.html`, and `.scss` files.
  - Strict BEM CSS + semantic CSS custom property design tokens — **zero utility CSS frameworks** (no Tailwind CSS, UnoCSS, or Bootstrap utilities) anywhere in `frontend/`, `docs/mocks/`, or `docs/design-system/`.
- **Static Hosting & Custom Domain Plan for `filet.to` *(Planned)*:**
  - Production builds emit purely static assets (HTML, JS, CSS, SVG/media, and the static catalog JSON) deployable directly to GitHub Pages, Cloudflare Pages, Netlify, or any static CDN.
  - Published static output will include a `CNAME` file containing `filet.to` and static 404/route fallback configuration so direct URLs resolve cleanly.
  - Apex DNS for `filet.to` maps via static host `A`/`AAAA` (or ALIAS/ANAME) records with enforced HTTPS once the first static build is published.

## 50-Round Magic Patterns Design Hill-Climb

Before locking mocks, design tokens, or Angular UI code, `filet-v1` undergoes a disciplined **50-round aggressive visual design hill-climb** in Magic Patterns MagicOS (`magicpatterns.com/os/<osId>`).

- **Magic Patterns MagicOS Registry:** [docs/designs.md](docs/designs.md)
- **Protocol & Directory Contract:** [docs/design-hill-climb/README.md](docs/design-hill-climb/README.md)
- **Round-by-Round Logs (`round-01.md` … `round-50.md`, planned):** [docs/design-hill-climb/iterations/](docs/design-hill-climb/iterations/)
- **Promoted Champion Renders (planned):** [docs/design-hill-climb/renders/](docs/design-hill-climb/renders/)

Every hill-climb round, HTML mock, design-system check, and UI review covers the **six canonical review shots (`filet-v1`)** at desktop (`1280px`) and phone (`360px`) in both light and dark themes:

- **A.** Super Bowl Hero & Catch of the Week Spotlight (desktop `1280px` & phone `360px`, light & dark).
- **B.** Live Salmon Price Leaderboard with `$/lb` · `$/kg` · `$/100g` Switcher, Filter Ribbon & Il Taglio Value Index.
- **C.** Interactive `L5A 4E6` Mississauga Store Radar & Store Fishmonger Dossier Drawer with Directions.
- **D.** Price-Per-Kg Truth Calculator, Side-by-Side Deal Comparator & `'La Mia Lista'` Butcher-Ticket Shortlist.
- **E.** Salmon Cut & Freshness Editorial Buyer's Guide + Freshness Verification & Flyer Expiry Transparency.
- **F.** Complete Interactive States: Empty/No-Matches, Loading Skeletons, Stale-Flyer Warning, Offline/Error & Focus Rings.

**Hard Styling Boundary:** MagicOS visual exploration stays strictly on the Magic Patterns canvas. Winning design decisions are translated into semantic CSS custom property design tokens and strict BEM CSS — zero utility CSS classes or React boilerplate may enter `docs/mocks/`, `docs/design-system/`, or `frontend/`.

## Prerequisites

### Required Today (Current Repository State)

- **Git** (`2.30+` recommended) — cloning, diffing, and verifying repository state.
- **Node.js** (LTS `20+`, `22+`, or `24+`) and **npm** (`10+`) — running the zero-dependency Issues Viewer (`npm run issues`) and the repository test suite (`npm test`).
- **Playwright Chromium** (installed via `npx playwright install chromium` after `npm ci`) — running the Issues Viewer Playwright POM E2E suite (`npm run test:issues-viewer:e2e`).
- **Python 3** (`3.9+`) — verifying SVG brand assets, checking Markdown links, serving local static files (`python3 -m http.server`), and running bundled verification scripts in [.agents/skills/](.agents/skills/).
- **GitHub CLI (`gh`)** *(optional)* — inspecting repository metadata.

### Required for Upcoming Design and Implementation Phases *(Planned)*

Once downstream phases add `frontend/`, static mocks, and the 50-round visual hill-climb, contributors will also need:

- **Angular CLI** (via `npx @angular/cli` or global `ng`) for scaffolding and building `frontend/`.
- **Magic Patterns MagicOS** access for conducting the 50-round visual design hill-climb in project `4QKLgrmmqXcN9Q9euLSFvN`.

## Setup and Quick Start

The commands below have been verified in a clean environment against the current repository state (the `frontend/` Angular application has not been scaffolded yet).

### 1. Clone the repository

```sh
git clone https://github.com/QuinntyneBrown/filet.git
cd filet
```

### 2. Install test dependencies and run the verified test suite

Install the lockfile dependencies (`@playwright/test`) and run `npm test` (which executes the Node unit tests and Playwright POM E2E tests for [tools/issues-viewer/](tools/issues-viewer/), and the Node tests for [tools/logo-climb/](tools/logo-climb/)):

```sh
npm ci
npx playwright install chromium
npm test
```

### 3. Verify repository instructions and bundled agent skills

Confirm all 18 skill directories are present in both [.agents/skills/](.agents/skills/) and [.claude/skills/](.claude/skills/):

```sh
python3 -c '
import pathlib
a = sorted(p.name for p in pathlib.Path(".agents/skills").iterdir() if p.is_dir())
c = sorted(p.name for p in pathlib.Path(".claude/skills").iterdir() if p.is_dir())
assert a == c and len(a) == 18, (len(a), len(c))
print(f"OK {len(a)} skill directories present in .agents/skills and .claude/skills")
'
ls -1 .agents/skills
```

### 4. Verify the light and dark brand placeholder SVGs

Confirm both placeholder logos under [docs/assets/](docs/assets/) parse as valid SVG XML with expected viewBoxes:

```sh
python3 -c '
import xml.etree.ElementTree as ET
for path in ("docs/assets/logo-light.svg", "docs/assets/logo-dark.svg"):
    root = ET.parse(path).getroot()
    print("OK", path, root.attrib["viewBox"])
'
```

Expected output:

```text
OK docs/assets/logo-light.svg 0 0 356 96
OK docs/assets/logo-dark.svg 0 0 356 96
```

### 5. Inspect the project brief and engineering charter

Start with [docs/project-brief.md](docs/project-brief.md), [AGENTS.md](AGENTS.md), [docs/designs.md](docs/designs.md), and [docs/design-hill-climb/README.md](docs/design-hill-climb/README.md) before authoring research, hill-climb rounds, specs, issues, or application code.

> **Note on Frontend Setup:** Angular frontend commands (`ng serve`, `ng build`, frontend Playwright E2E, and static catalog validation) are **not yet available** because `frontend/` has not been scaffolded yet. Those commands will be added here once the Angular static application slice is created.

## Local Development

### Working Today: Issues Viewer, Static Asset Preview, and Agent Workflow

1. **Browse local file-based issues (`tools/issues-viewer/`):**

   ```sh
   npm run issues
   ```

   Opens the zero-dependency Issues Viewer at `http://127.0.0.1:4321/` with live reload on `docs/` changes (override the port with `PORT=5000 npm run issues`).

2. **Preview static brand assets (and upcoming `docs/mocks/` and `docs/design-system/`):**

   ```sh
   python3 -m http.server 8000
   ```

   Then visit:

   - `http://localhost:8000/docs/assets/logo-light.svg`
   - `http://localhost:8000/docs/assets/logo-dark.svg`

3. **Coding agent instructions:** Agents working in this repository automatically pick up [AGENTS.md](AGENTS.md) via [CLAUDE.md](CLAUDE.md) and [GEMINI.md](GEMINI.md), and load phase-specific workflows from [.agents/skills/](.agents/skills/) and [.claude/skills/](.claude/skills/).

### Planned: Application and Catalog Development *(After `frontend/` Scaffolding)*

Once `frontend/` and the static catalog pipeline are implemented, local development will include:

- Running the Angular standalone + signals dev server for `frontend/` with live light/dark theme switching and responsive verification at `360px`, `768px`, and `1280px+`.
- Running the reproducible static JSON catalog refresh/validation script to verify Mississauga (`L5A 4E6`) store metadata, `$/lb` · `$/kg` · `$/100g` conversions, `'Il Taglio'` scores, source links, and flyer expiry flags.
- Building the 100% static production bundle with `CNAME` (`filet.to`) for local preview and static deployment.

## Testing and Verification

### Working Today (Verified Commands)

Run these checks from the repository root to verify the Issues Viewer suite, documentation integrity, brand assets, skill directories, and ignore rules right now:

1. **Repository test suite** (runs 8 Node unit tests and 6 Playwright POM E2E tests for [tools/issues-viewer/](tools/issues-viewer/), then the [logo hill-climb harness](docs/design-hill-climb/logo/README.md) tests in [tools/logo-climb/](tools/logo-climb/)):

   ```sh
   npm test
   ```

   Or run the suites individually:

   ```sh
   npm run test:issues-viewer:unit
   npm run test:issues-viewer:e2e
   ```

2. **Bundled skill directory check** (verifies all 18 skill folders exist in both `.agents/skills/` and `.claude/skills/`):

   ```sh
   python3 -c '
   import pathlib
   a = sorted(p.name for p in pathlib.Path(".agents/skills").iterdir() if p.is_dir())
   c = sorted(p.name for p in pathlib.Path(".claude/skills").iterdir() if p.is_dir())
   assert a == c and len(a) == 18, (len(a), len(c))
   print(f"OK {len(a)} skill directories aligned")
   '
   ```

3. **Relative Markdown link, anchor, and HTML asset check** across all tracked top-level and `docs/` Markdown files:

   ```sh
   python3 -c '
   import pathlib, re, sys

   def slugify(heading):
       slug = re.sub(r"[`*_~]", "", heading.strip().lower())
       slug = re.sub(r"[^\w\s-]", "", slug)
       return slug.replace(" ", "-")

   docs = [
       pathlib.Path("README.md"),
       pathlib.Path("AGENTS.md"),
       pathlib.Path("docs/project-brief.md"),
       pathlib.Path("docs/designs.md"),
       pathlib.Path("docs/design-hill-climb/README.md"),
       pathlib.Path("docs/issues/README.md"),
   ]
   errors = []
   for doc in docs:
       text = doc.read_text(encoding="utf-8")
       anchors = {slugify(m.group(1)) for m in re.finditer(r"^#{1,6}\s+(.+)$", text, re.M)}
       prose = re.sub(r"```.*?```", "", text, flags=re.S)
       prose = re.sub(r"`[^`]+`", "", prose)
       for target in re.findall(r"\[[^\]]*\]\(([^)]+)\)", prose):
           if target.startswith(("http://", "https://", "mailto:")):
               continue
           path_part, _, frag = target.partition("#")
           if not path_part:
               if frag not in anchors:
                   errors.append(f"{doc}: missing anchor #{frag}")
               continue
           resolved = (doc.parent / path_part).resolve()
           if not resolved.exists():
               errors.append(f"{doc}: broken relative link {target}")
       for attr_val in re.findall(r"(?:href|src|srcset)=\"([^\"]+)\"", text):
           if attr_val.startswith(("http://", "https://", "mailto:", "#")):
               continue
           resolved = (doc.parent / attr_val).resolve()
           if not resolved.exists():
               errors.append(f"{doc}: broken HTML asset/link {attr_val}")
   if errors:
       print("\n".join(errors), file=sys.stderr)
       sys.exit(1)
   print(f"OK verified links across {len(docs)} Markdown files")
   '
   ```

4. **`.gitignore` policy verification** (run inside the cloned Git checkout):

   ```sh
   git check-ignore -v node_modules/ dist/ .cache/ docs/design-hill-climb/tmp/ .env
   ```

5. **Bundled skill verification scripts (already in repository, active once target docs exist):**
   - [check_mocks.py](.agents/skills/writing-html-mocks/scripts/check_mocks.py) — validates HTML mocks in `docs/mocks/` once authored.
   - [check_design_system.py](.agents/skills/extracting-design-systems/scripts/check_design_system.py) — validates the extracted design system in `docs/design-system/` once authored.
   - [check_contrast.py](.agents/skills/extracting-design-systems/scripts/check_contrast.py) — checks WCAG 2.2 AA contrast pairs in both light and dark themes.
   - [render_puml.py](.agents/skills/writing-software-design-documents/scripts/render_puml.py) — renders PlantUML diagrams for `docs/detailed-designs/`.

### Planned Testing Gates *(After Downstream Phases)*

- **ATDD on Every Slice:** Every L2 acceptance criterion in `docs/specs/L2.md` maps to an executable acceptance test (`// Traces to: L2-xxx`) verified RED on missing behavior before production code, then minimal GREEN, refactor, and regression.
- **Playwright Page Object Model (POM) E2E:** Browser journeys executed against the live static Angular app (`frontend/e2e/pages/`, `frontend/e2e/components/`, `frontend/e2e/specs/`) covering success, failure, and recovery flows with zero fixed sleeps, zero skipped tests, and zero weakened assertions.
- **Static Catalog Verification:** Deterministic unit tests verifying schema conformance, `$/lb` ↔ `$/kg` ↔ `$/100g` math, `'Il Taglio'` scoring, `Verified on <date>` provenance, and honest stale-flyer states.
- **WCAG 2.2 AA & Responsive Checks:** Verified contrast, keyboard navigation, visible focus rings, `prefers-reduced-motion`, and zero horizontal overflow at `360px`, `768px`, and `1280px+`.

## Brand Placeholder Logos (`docs/assets/`)

Clean, original light and dark placeholder brand logos for **`filet` (`filet.to`)** replace the starter `QuinntyneBrown/bozza` marks under [docs/assets/](docs/assets/):

| Asset | Intended Background | Description |
| --- | --- | --- |
| [docs/assets/logo-light.svg](docs/assets/logo-light.svg) | Light (`#ffffff`) | Deep coastal-ink fishmonger seal with marbled sockeye fillet mark, `#13232C` editorial serif `filet` wordmark, `#C83E2B` `.to` accent, and `L5A 4E6 · MISSISSAUGA SALMON INDEX` subtitle. |
| [docs/assets/logo-dark.svg](docs/assets/logo-dark.svg) | Dark (`#0d1117`) | Marine-slate seal with warm ivory hairline, `#FBF6EE` wordmark, `#FF7A63` `.to` accent, and `#B8C7D1` subtitle for high contrast on dark surfaces. |

GitHub automatically switches between the two SVGs at the top of this README via `<picture>` and `prefers-color-scheme`. These marks serve as clean brand placeholders until final brand artwork is locked through the [50-round Magic Patterns hill-climb](docs/design-hill-climb/README.md) and extracted into the design system.

## Repository Layout

| Path | Status | Purpose |
| --- | --- | --- |
| [README.md](README.md) | Present | Root project overview, static architecture, quick start, and workflow guide |
| [AGENTS.md](AGENTS.md) | Present | Authoritative engineering, design, testing, and publishing rules |
| [CLAUDE.md](CLAUDE.md) & [GEMINI.md](GEMINI.md) | Present | Agent entry points importing `AGENTS.md` |
| [LICENSE](LICENSE) | Present | MIT License |
| [package.json](package.json) & [package-lock.json](package-lock.json) | Present | Root npm scripts (`npm run issues`, `npm test`) and Playwright test dependency |
| [.gitignore](.gitignore) | Present | Excludes `node_modules/`, `dist/`, `.cache/`, temporary captures, test artifacts, and `.env` files |
| [.agents/skills/](.agents/skills/) & [.claude/skills/](.claude/skills/) | Present | 18 agent skill directories and verification scripts from `QuinntyneBrown/bozza` / Tutti |
| [docs/project-brief.md](docs/project-brief.md) | Present | Resolved `filet-v1` project brief, features, constraints, and canonical review shots A–F |
| [docs/definition-of-done.md](docs/definition-of-done.md) | Present | The eight ordered steps every issue clears before it is Completed |
| [docs/foundation-check.md](docs/foundation-check.md) | Present | Verified state of the foundation and known data gaps |
| [docs/designs.md](docs/designs.md) | Present | Registered Magic Patterns MagicOS project (`4QKLgrmmqXcN9Q9euLSFvN`), frames, and shot coverage tracker |
| [docs/assets/](docs/assets/) | Present | Clean light and dark placeholder SVG brand logos (`logo-light.svg`, `logo-dark.svg`) |
| [docs/design-hill-climb/README.md](docs/design-hill-climb/README.md) | Present | 50-round Magic Patterns hill-climb protocol and styling boundary |
| [docs/design-hill-climb/iterations/](docs/design-hill-climb/iterations/) | Present (`.gitkeep`) | Planned round-by-round hill-climb logs (`round-01.md` … `round-50.md`) |
| [docs/design-hill-climb/renders/](docs/design-hill-climb/renders/) | Present (`.gitkeep`) | Planned champion renders for canonical shots A–F (light & dark, `1280px` & `360px`) |
| [docs/research/filet-v1/](docs/research/filet-v1/) | Present (`.gitkeep`) | Planned verified local Mississauga (`L5A 4E6`) grocer/fishmonger & pricing research |
| [docs/issues/](docs/issues/) | Present | File-based numbered Markdown issues and epics ([README.md](docs/issues/README.md), [TEMPLATE.md](docs/issues/TEMPLATE.md)) |
| [tools/issues-viewer/](tools/issues-viewer/) | Present | Zero-dependency local Issues Viewer (`npm run issues`) with unit and Playwright POM E2E tests |
| `docs/specs/` | Planned | Traceable L1/L2 requirements (`L1.md`, `L2.md`) |
| `docs/mocks/` | Planned | Pure HTML + strict BEM + token static mocks for all canonical shots and states |
| `docs/design-system/` | Planned | Extracted design tokens (`tokens.css`, `tokens.json`, `contrast-pairs.json`) and component docs |
| `docs/detailed-designs/` | Planned | Detailed software design documents and C4/sequence/class diagrams |
| `frontend/` | Planned | Pure static Angular standalone + signals app, static JSON catalog, `CNAME` (`filet.to`), and Playwright POM E2E suite |

## Documentation and Bundled Skills

### Project Documentation

- [docs/project-brief.md](docs/project-brief.md) — Canonical product brief, scope, 8 features, and review shots A–F.
- [AGENTS.md](AGENTS.md) — Non-negotiable data integrity, static architecture, BEM/token styling, MagicOS boundary, hill-climb protocol, and ATDD/Playwright POM rules.
- [docs/designs.md](docs/designs.md) — Registered Magic Patterns MagicOS project (`4QKLgrmmqXcN9Q9euLSFvN`), initial frames, and canonical shot coverage tracker.
- [docs/design-hill-climb/README.md](docs/design-hill-climb/README.md) — 50-round Magic Patterns hill-climb structure and review criteria.
- [docs/issues/README.md](docs/issues/README.md) & [docs/issues/TEMPLATE.md](docs/issues/TEMPLATE.md) — File-based issue tracking index, conventions, and issue template (browsable via `npm run issues`).
- [docs/research/filet-v1/](docs/research/filet-v1/) — Destination for verified `L5A 4E6` store and pricing research.
- [docs/assets/](docs/assets/) — Light and dark placeholder brand logos.

### Bundled Agent Skills (`.agents/skills/` and `.claude/skills/`)

This repository inherits 18 skills from `QuinntyneBrown/bozza` (sourced from [Tutti](https://github.com/QuinntyneBrown/tutti/tree/e83b92fd05e8845a076bf3abd3ac275365aa8529)) covering the full delivery lifecycle:

| Stage | Skills |
| --- | --- |
| **Discovery & Requirements** | `grilling`, `grill-me`, `engineering-requirements` |
| **Visual Craft & Design System** | `writing-html-mocks`, `extracting-design-systems` |
| **Architecture & Sizing** | `writing-software-design-documents`, `estimating-designs` |
| **Issue Tracking & Delivery** | `creating-issues`, `creating-issues-viewer`, `creating-and-implementing-issues`, `implementing-issues`, `implementing-incrementally` |
| **Angular Implementation** | `angular-new-app`, `angular-developer` *(respect the `AGENTS.md` zero-utility-CSS override — do not install Tailwind CSS)* |
| **Utilities** | `writing-feature-prompts`, `creating-videos`, `time-bound-answers`, `time-bound-requests` |

## Contribution Workflow

All contributors — human and coding agents — follow the rules in [AGENTS.md](AGENTS.md):

1. **Read Authority Docs & Skills First:** Review [AGENTS.md](AGENTS.md), [docs/project-brief.md](docs/project-brief.md), and every relevant `SKILL.md` in [.agents/skills/](.agents/skills/) before changing files.
2. **Follow the Phased Delivery Order:**
   1. Verified local `L5A 4E6` research (`docs/research/filet-v1/`)
   2. 50-round Magic Patterns hill-climb ([docs/design-hill-climb/](docs/design-hill-climb/README.md))
   3. L1/L2 traceable requirements (`docs/specs/`)
   4. Pure HTML + strict BEM mocks (`docs/mocks/`) and extracted design system (`docs/design-system/`)
   5. Detailed software designs (`docs/detailed-designs/`)
   6. Numbered vertical-slice issues ([docs/issues/README.md](docs/issues/README.md) — do not use GitHub Issues) implemented with ATDD and Playwright POM E2E tests (`frontend/`)
3. **Protect Data Integrity:** Never fabricate store addresses, hours, distances, prices, or promo dates. Always cite verified sources and show `Verified on <date>` plus honest stale-flyer badges.
4. **Enforce Architecture & Styling Boundaries:** Keep `filet` 100% static (zero backend), use Angular standalone components + signals with separate `.ts`/`.html`/`.scss` files and strict BEM + CSS custom property tokens, and never import utility CSS frameworks or MagicOS canvas boilerplate into repository code.
5. **Keep Agent Skills Aligned:** Keep the skill directory set under `.agents/skills/` and `.claude/skills/` aligned when adding or updating skills.
6. **Verify Before Every Push:** Stage only intended files (no `node_modules/`, `dist/`, `.cache/`, scratch captures, or secrets), run `npm test` and all applicable documentation/link checks on the exact commit, integrate upstream changes cleanly, and push verified commits to `main` without force-pushing.

## Security

- **Static Attack Surface:** `filet` runs as a 100% static website with no backend server, no database, no user accounts, and no server-side secrets. Do not commit API keys, `.env` files, or credentials to this repository.
- **Reporting Vulnerabilities:** Please report security issues privately through GitHub's Security tab at <https://github.com/QuinntyneBrown/filet/security> rather than opening a public issue.

## License

`filet` is released under the [MIT License](LICENSE) (Copyright © 2026 Quinntyne Brown).

The bundled agent skills under [.agents/skills/](.agents/skills/) and [.claude/skills/](.claude/skills/) originate from `QuinntyneBrown/bozza` and [Tutti](https://github.com/QuinntyneBrown/tutti/tree/e83b92fd05e8845a076bf3abd3ac275365aa8529) under the [MIT License](LICENSE).
