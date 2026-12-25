# AGENTS.md — filet (`filet.to`)

Authoritative engineering, design, testing, and delivery instructions for **filet** (`filet.to`, edition `filet-v1`) — a blazing-fast, 100% static web application helping salmon lovers near **`L5A 4E6`** (Mississauga, Ontario — Cooksville, Hurontario & Dundas corridor and GTA west) find the best verified salmon prices right now.

Canonical project brief: [docs/project-brief.md](docs/project-brief.md)  
Canonical repository: <https://github.com/QuinntyneBrown/filet>

---

## 1. Non-Negotiable Product & Data Integrity Rules

- **100% Real, Verified Local Data Only:** Every grocer/fishmonger address, distance and drive/transit time from `L5A 4E6`, salmon price, cut, species, origin, Ontario Thursday flyer cycle window, and source link must be verified from real sources. Never fabricate prices, store hours, promo windows, or savings.
- **Radical Freshness Transparency:** Every offer displays a clear `Verified on <date>` badge with a source link. Expired or unverified flyer windows must render honest stale-flyer warnings — never hide staleness.
- **100% Original Craft:** All branding, copy, illustrations, art direction, and culinary editorial content are original to `filet` (`filet.to` / `"filetto"`).

---

## 2. Pure Static Website Architecture

`filet` is a **100% static website** deployed to custom domain **`filet.to`**:

- **Zero Runtime Backend or Database:** No Node/Express/FastAPI/ASP.NET runtime server, no database, no server-side secrets, and no required live backend API at page runtime.
- **Static Build & Custom Domain Config:**
  - Angular production output builds to static files deployable directly to static hosting (e.g., GitHub Pages / static CDN).
  - Include `CNAME` containing `filet.to` in the published static output (and static hosting routing/404 config as needed so direct paths resolve cleanly).
- **Reproducible Static JSON Price Catalog:**
  - Maintain a versioned static JSON price-catalog schema and dataset bundled as static frontend assets, plus a reproducible refresh/validation script that verifies schema conformance, `$/lb` ↔ `$/kg` ↔ `$/100g` conversions, `'Il Taglio'` (Filet Value Index) calculations, `L5A 4E6` distance metadata, source URLs, and flyer expiry status.
- **Client-Only State Persistence:** `'La Mia Lista'` butcher-ticket shortlist, selected unit (`$/lb`, `$/kg`, `$/100g`), active theme, and comparison selections persist in `localStorage` with resilient handling when `localStorage` is unavailable or corrupted.

---

## 3. Frontend Stack & Styling Standards

### Angular Standalone + Signals
- Use modern **Angular standalone components** and **Angular Signals** (`signal`, `computed`, `linkedSignal`, `input`, `output`, `effect` sparingly). Do not introduce `NgModules`.
- Avoid expensive filtering, sorting, or array construction directly in templates — derive view models with `computed()` signals.
- **File Separation:** Every Angular component lives in its own folder with strictly separate `.ts`, `.html`, and `.scss` files (no inline `template` or `styles` strings in `@Component`).

### Strict BEM CSS + CSS Custom Property Design Tokens (Zero Utility CSS Frameworks)
- **Strict BEM:** Structure component styles cleanly using Block–Element–Modifier naming (`.hero-spotlight`, `.hero-spotlight__price`, `.deal-card--stale`).
- **Design Tokens Only:** All colors, typography scales, spacing, radii, shadows, borders, z-index layers, and motion durations come from semantic CSS custom properties (`tokens.css` / `tokens.json`). No raw hex/rgb literals or magic spacing numbers outside token definitions.
- **Zero Utility CSS Frameworks:** **Tailwind CSS, UnoCSS, Bootstrap utility classes, and all other utility-first CSS frameworks are strictly forbidden** inside `frontend/`, `docs/mocks/`, and `docs/design-system/`.
  - *Override notice:* `.agents/skills/angular-new-app/` and `.agents/skills/angular-developer/` contain general Angular references that mention Tailwind CSS; **do not** follow Tailwind setup instructions in this repository.
- **Themes, Responsiveness & WCAG 2.2 AA:**
  - Full **light and dark themes** using semantic tokens, verified for **WCAG 2.2 AA** contrast in both themes.
  - Responsive across **360px** (grocery-aisle mobile), **768px** (tablet), and **1280px+ / 1440px+** (desktop) with zero horizontal scroll.
  - Complete keyboard operability, visible focus rings, proper WAI-ARIA roles/landmarks, `prefers-reduced-motion` support, and `font-variant-numeric: tabular-nums` for all prices, weights, scores, distances, and countdowns.

---

## 4. Magic Patterns MagicOS Styling Boundary

`filet` uses **Magic Patterns MagicOS** (`magicpatterns.com/os/<osId>`) strictly for visual design exploration, art direction, and hill-climb iteration:

1. **MagicOS Surface Only:** Always work in MagicOS projects using `create_project`, `read_project_guide`, `ask_magicos`, `list_magicos_threads`, `create_frame`, `write_file`, `edit_file`, `check`, and `preview_design`. Never use deprecated legacy editor (`legacy_*` / `/c/`) tools.
2. **Hard Styling Boundary:** MagicOS frames render inside the external Magic Patterns canvas and may use MagicOS's native canvas authoring stack (e.g., React / utility classes) **exclusively on the Magic Patterns canvas**.
3. **Zero Leakage into Repo Code:** Never copy Tailwind/utility CSS classes, React JSX, or MagicOS runtime boilerplate into `frontend/`, `docs/mocks/`, or `docs/design-system/`.
4. **Canonical Translation Path:** Every winning visual decision from MagicOS must be extracted and translated cleanly into:
   - Semantic design tokens (`docs/design-system/tokens/tokens.css`, `tokens.json`, `contrast-pairs.json`)
   - Pure HTML + strict BEM CSS mocks (`docs/mocks/`)
   - Extracted component documentation (`docs/design-system/`)
   - Angular standalone components with separate `.ts` / `.html` / `.scss` files (`frontend/`)

---

## 5. 50-Round Aggressive Magic Patterns Hill-Climb Protocol (`docs/design-hill-climb/`)

Visual quality for `filet` (`filet.to`) must reach a **"10x better than a Super Bowl commercial"** Milanese culinary editorial bar through a disciplined **50-round aggressive hill-climb** under `docs/design-hill-climb/`:

### Directory Contract
- `docs/design-hill-climb/iterations/` — Round-by-round structured logs (`round-01.md` … `round-50.md`) capturing baseline critique, mutation hypothesis, MagicOS frame/thread references, rubric scores, visual delta, and keep/revert verdict.
- `docs/design-hill-climb/renders/` — Archived champion renders for the canonical review shots across desktop (`1280px`) and phone (`360px`), light and dark themes.
- Keep throwaway scratch screenshots and intermediate captures out of Git (excluded by `.gitignore`).

### Canonical Review Shots (`filet-v1`)
Every phase of the hill-climb, mock set, and UI verification maps against these 6 canonical shots:
- **A.** Super Bowl Hero & Catch of the Week Spotlight (desktop 1280px & phone 360px, light & dark).
- **B.** Live Salmon Price Leaderboard with $/lb · $/kg · $/100g Switcher, Filter Ribbon & Il Taglio Value Index.
- **C.** Interactive L5A 4E6 Mississauga Store Radar & Store Fishmonger Dossier Drawer with Directions.
- **D.** Price-Per-Kg Truth Calculator, Side-by-Side Deal Comparator & 'La Mia Lista' Butcher-Ticket Shortlist.
- **E.** Salmon Cut & Freshness Editorial Buyer's Guide + Freshness Verification & Flyer Expiry Transparency.
- **F.** Complete Interactive States: Empty/No-Matches, Loading Skeletons, Stale-Flyer Warning, Offline/Error & Focus Rings.

### Round Execution Discipline (Rounds 1–50)
1. **Inspect Current Champion:** Review the incumbent champion renders at desktop `1280px` and phone `360px` in both light and dark themes.
2. **Ruthless Rubric Critique:** Score and diagnose specific concrete defects across:
   - *Hero Magnetism & Salmon Art Direction*
   - *Typographic Craft & Instant Price Clarity (`tabular-nums`)*
   - *Milanese Editorial / Italian-Canadian Fishmonger Voice*
   - *Grocery-Aisle Mobile Ergonomics (`360px`) & Responsive Density*
   - *Light/Dark Surface Craft & WCAG 2.2 AA Contrast*
   - *Interactive States, Micro-Delight & Trust Signals*
3. **Targeted Mutation:** Drive one bold, high-leverage upgrade in MagicOS aimed directly at the highest-impact defect (no aimless churn).
4. **Render & Compare:** Capture candidate renders of all affected canonical shots and compare side-by-side against the incumbent champion.
5. **Strict Keep-or-Revert Gate:** Promote the candidate **only** if it delivers a clear net improvement with zero regressions (no clipped text, no horizontal scroll at 360px, no contrast drop below WCAG AA, no degraded price scannability). Revert regressions immediately and document why.
6. **Persist Evidence:** Record the round in `docs/design-hill-climb/iterations/` and update promoted champion renders in `docs/design-hill-climb/renders/`.

---

## 6. Skills, Issue Tracking, ATDD & Playwright Page Object Model (POM)

### Issue Tracking
- Issues and epics live as numbered Markdown files in `docs/issues/` (`NNN-short-slug.md`), created from [docs/issues/TEMPLATE.md](docs/issues/TEMPLATE.md) and indexed in [docs/issues/README.md](docs/issues/README.md).
- **Do not use GitHub Issues** for task or slice tracking in this repository.
- Browse issues locally with `npm run issues` (serves `tools/issues-viewer/` at `http://127.0.0.1:4321`, or override via `PORT=<port> npm run issues`).

### Skills-First Workflow
Before starting any task, inspect `.agents/skills/` and `.claude/skills/` and read every relevant `SKILL.md` (including its `references/`, `scripts/`, and checklists):
- Requirements: `engineering-requirements` (`docs/specs/L1.md`, `docs/specs/L2.md`)
- Mocks: `writing-html-mocks` (`docs/mocks/`)
- Design system: `extracting-design-systems` (`docs/design-system/`)
- Detailed designs: `writing-software-design-documents` (`docs/detailed-designs/`)
- Issue tracking & execution: `creating-issues`, `implementing-issues`, `implementing-incrementally`
- Angular implementation: `angular-developer`, `angular-new-app` (respecting the zero-utility-CSS rule above)

### ATDD on Every Implementation Slice
1. **Requirement Mapping:** Map every acceptance criterion in `docs/specs/L2.md` to an executable acceptance test annotated with `// Traces to: L2-xxx`.
2. **Confirmed RED:** Run the new acceptance test **before** writing production code and confirm it fails specifically on the missing behavior (never on setup, import, or build errors). Fix unexpected passes or setup errors before implementing.
3. **Minimal GREEN:** Implement the smallest coherent production change needed to make the test pass, then re-run and verify GREEN.
4. **Refactor & Regression:** Refactor cleanly without changing behavior, then run full unit, build, contrast/mock (where applicable), and E2E regression checks.

### Playwright Page Object Model (POM) Rules
- **Run Against the Live App:** Execute Playwright E2E acceptance tests against the running static Angular application (never mocked-out shells that bypass the rendered UI).
- **Strict POM Separation:**
  - Page Objects and Component Objects (e.g., `frontend/e2e/pages/`, `frontend/e2e/components/`) own all locators (preferring `getByRole`, `getByLabel`, `getByText`, and semantic ARIA hooks) and reusable user actions.
  - Spec files (`frontend/e2e/specs/`) orchestrate user journeys and hold **visible outcome assertions only** — no raw CSS/XPath selectors inside specs.
- **Full Scenario Coverage:** Cover **success, failure, and recovery** journeys (e.g., filtering and unit switching, zero-match empty state + clear-filters recovery, stale-flyer warning visibility, catalog load error + retry/offline recovery, invalid Truth Calculator input + inline validation + correction, keyboard navigation and focus retention across drawers/dialogs).
- **Hard Prohibitions:**
  - **No fixed sleeps** (`page.waitForTimeout`, `setTimeout`, arbitrary delays). Use Playwright auto-waiting and deterministic web-first assertions.
  - **No skipped tests** (`test.skip`, `test.fixme`, `xit`) and **no weakened assertions**.
- **Reporting:** Every completed slice reports criterion ID, test file path, exact commands run, RED evidence, GREEN evidence, and regression check evidence. Explain any non-browser exemption explicitly.

---

## 7. Repository Layout

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Shared authoritative instructions (imported by `CLAUDE.md` and `GEMINI.md`) |
| `docs/project-brief.md` | Resolved project brief, metadata, features, and canonical review shots A–F |
| `docs/definition-of-done.md` | The eight ordered steps every numbered issue clears before it is Completed |
| `docs/foundation-check.md` | Verified state of the foundation and known gaps later jobs must handle |
| `docs/research/filet-v1/` | Verified local Mississauga (`L5A 4E6`) grocer/fishmonger & salmon price research |
| `docs/design-hill-climb/iterations/` | 50-round Magic Patterns hill-climb logs and keep/revert verdicts |
| `docs/design-hill-climb/renders/` | Promoted champion renders for canonical shots A–F |
| `docs/specs/` | L1 and L2 traceable requirements (`L1.md`, `L2.md`) |
| `docs/mocks/` | Static HTML + strict BEM + token mocks for every screen and state |
| `docs/design-system/` | Extracted Figma-grade design system (`tokens.css`, `tokens.json`, components) |
| `docs/detailed-designs/` | Detailed software design documents written prior to code |
| `docs/issues/` | Numbered vertical-slice implementation issues and epics (`README.md`, `TEMPLATE.md`) |
| `tools/issues-viewer/` | Zero-dependency local Issues Viewer (`npm run issues` → `http://127.0.0.1:4321`) + unit & Playwright POM tests |
| `frontend/` | Angular standalone + signals static app, BEM SCSS, catalog assets, and Playwright POM E2E suite |
| `.agents/skills/` & `.claude/skills/` | Repository agent skills and verification scripts |

---

## 8. Git Checkpoints & Publishing Discipline

- Keep the verified main checkout at `~/projects/filet` on branch `main`. Never create Git checkouts inside temporary job workspaces.
- Stage only changes belonging to the active task. Never commit `node_modules/`, `dist/`, `.cache/`, temporary captures, or secrets.
- Fetch and integrate concurrent changes safely before pushing. Never force-push or bypass branch protections.
- Run all applicable checks on the exact revision before every push, and verify after pushing that `origin/main` equals (tip) or contains (ancestor) the pushed full lowercase commit SHA.
