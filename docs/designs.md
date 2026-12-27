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
| `Page 1` | `canvas` | `pmKBQFLmoNnrcFFBPE7Fjx` | *(root canvas)* | <https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=pmKBQFLmoNnrcFFBPE7Fjx> | Primary workspace page placing the `Project Brief` frame (`project-brief` at `(0, 0)`), then the `filet` design and each of its other screens in a row |
| `Project Brief` | `markdown` | `toZqSUsmCta1F8uxyFgk8y` | `pmKBQFLmoNnrcFFBPE7Fjx` | <https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=toZqSUsmCta1F8uxyFgk8y> | Seeded summary of [docs/project-brief.md](project-brief.md) (`filet.to`, `L5A 4E6` Mississauga salmon prices, 10x Super Bowl commercial quality bar, 8 pillars, canonical shots A–F) |

---

## Brand

Added 2026-12-25 on its own page, to show the champion of the [10-round logo climb](design-hill-climb/logo/verdict.md). It is a record of the logo, not part of the baseline design.

| Frame | Kind | Id |
| --- | --- | --- |
| [Brand page](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=jzWvvAQmpuysSTPpVyvBLj) | canvas | `jzWvvAQmpuysSTPpVyvBLj` |
| [Brand](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=jR7bEWkFEs59HEi3KL1ups) | design | `jR7bEWkFEs59HEi3KL1ups` |
| [Logo sheet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=pagE4x56WM9WbRNfBs2LmX) | screen | `pagE4x56WM9WbRNfBs2LmX` |

The sheet shows the light and dark champion with its stacked and mark versions, the round 00 re-score and the champion after each round from 00 to 10. Its pictures load from this repository at commit `2d94127`, so a new champion needs that commit changed. Checked on 2026-12-25: `check` type-checked and built cleanly, and live previews at 1280 and 390px wide showed it rendering. Links need a Magic Patterns sign-in. The repository rules for the logo are in the [brand guide](assets/brand/README.md).

---

## Locked champion designs

**Locked on 2026-12-25.** The champion is the [filet design](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV) as it stands after hill-climb round 49 (round 50 was reverted) plus the [lock audit](#lock-audit-2026-12-25) fixes. A locked frame is a Magic Patterns screen frame in one `state`, marked 🔒 in the tables below, in both themes. Mocks, the design system and the app are built from these frames. Changing one needs a new keep-or-revert round or a recorded spec gap.

### Locked frame per shot

| Shot | Locked frames and states | Champion renders |
| --- | --- | --- |
| A | 🔒 Home `j62EsZA9boTSSKVoih2xH6`: `default`, `christmas-day`, `boxing-day`, `no-current-deal` | `a-*`, `f-stale-*` |
| B | 🔒 Leaderboard `iZbPfa1q7ckUhuvyUVGien`: `default`, `filtered`, `expired-shown`, `focus-rings`; Filter sheet `uPZbzLhz6JsM8RJrPmrSg3`: all 3; How this is scored `oF4bZHU89vxBwnDeWGwaLk`: both | `b-*` |
| C | 🔒 Store radar `wTgLbGSBTJ5afJSsg2dCSF`: `default`, `focus-rings`; Store dossier `tP5ToagJY54mtpsP5GXTBG`: all 8 | `c-*`, `c-dossier-*` |
| D | 🔒 Truth Calculator `gWdcW9ebqVAgVRz5rXbrxH`: all 7; Compare `bP7CXDbUx3ti29dHufCKu4`: all 7; La Mia Lista `uNkxq85YdeKdqrXHuupoSn`: all 6; Deal card `wwqNCtHwk5gPboWQYHKmUa`: all 5 | `d-*` |
| E | 🔒 Buyer's guide `bbhFvNc4qgPM6j5pUPp6fm`: both; Price source `uXuBhuZnak1DpPtnQLrAms`: all 5; the expired states of Home and Leaderboard | `e-*`, `e-source-*` |
| F | 🔒 Home: `no-current-deal`, `loading`, `load-error`, `offline-at-load`, `offline-after-load`, `catalog-version-error`, `invalid-record`, `storage-unavailable`, `storage-reset`, `focus-rings`; Leaderboard: `no-matches`, `loading`, `no-current-offers`, `section-error`, `focus-rings`; Store radar: `loading`, `section-error`, `focus-rings`; Not found `uNk7aUny2Gjh314SPVZ1Wa`: all 3; Notifications `vcSfXNnjJyiyLsxDFdsuDe`: all 15 | `f-*` |

## Recorded spec gaps (2026-12-27)

The specs require these and the locked frames do not show them. The app follows the specs, using existing components;
the frames and mocks are unchanged (issues 055 to 059).

| Where | Added | Requirement |
| --- | --- | --- |
| Radar, no-match suggestions, lapsed catch, calculator, compare suggestions, ticket stub | The member condition beside a price | L2-035.4 |
| Store filter and chip, suggestions, score dialog, verdict, ticket stub | "Outside Mississauga" | L2-005.4 |
| Lapsed catch | Verification date and Proof control | L2-029.1 |
| La Mia Lista lines | Compare control; serving sum worked from the chosen unit | L2-024.1, L2-008.2 |
| Comparator score row | The score opens "How this is scored" | L2-015.3 |
| Store dossier counter note | A raw-fish claim attributed to the retailer, with its source | L2-028.3 |

## Baseline design (hill-climb round 0)

Built 2026-12-24 to 25 in the project above from the R01 offers verified on 2026-12-24. It is the starting champion for the 50-round hill climb.

- **The design (play it):** [filet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=qbx8YkqCuTXkfvFfcADJHV)
- **Every state side by side:** [State inventory page](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vLwMsSBaP4WxqZtrc7oc7k), with shots A to F repeated at phone and desktop width in both themes
- **Screens:** 14 screens, 88 states
- **Champion renders:** [design-hill-climb/renders/](design-hill-climb/renders/)

**How to review one state:** follow the screen link, then pick the state in the `state` control. On the State inventory page each state is a placement named `<screen>: <state>`. Magic Patterns links address a frame, not a state, so the render columns below are the direct per-state links. Links need a Magic Patterns sign-in; the renders do not.

The champion renders and the per-state renders below both show the locked champion. The per-state renders (light, 1280 and 360px) were retaken at the lock. Long pages are cut at 1500px (desktop) or 1600px (phone). Dialog, sheet, toast and notification renders are one window tall. In long phone renders the fixed bottom navigation shows where the first screen ends, not at the foot of the image.

## Hill-climb tracker

One row per round that was run. Scores are out of 60, six dimensions of 10, from the judge named in the round log. Logs are in [design-hill-climb/iterations/](design-hill-climb/iterations/).

| Round | Shot | Change | Champion | Candidate | Verdict |
| --- | --- | --- | ---: | ---: | --- |
| 01 | A | The slab states the whole verdict at 360px | 34.5 | 42.5 | Keep ([log](design-hill-climb/iterations/round-01.md)) |
| 02 | A | A drawn fillet on crushed ice replaces the stripes | 37.5 | 41.5 | Keep ([log](design-hill-climb/iterations/round-02.md)) |
| 03 | A | A paper price tag names the product (candidate) | 38.5 | 40.0 | Revert ([log](design-hill-climb/iterations/round-03.md)) |
| 04 | A | Claim and product name beside the price (candidate) | 40.0 | 38.5 | Revert ([log](design-hill-climb/iterations/round-04.md)) |
| 05 | A | The saving box leads with "Lowest fillet price" (candidate) | 40.5 | 41.0 | Revert ([log](design-hill-climb/iterations/round-05.md)) |
| 06 | B | Ledger rows with one fixed price column | 29.5 | 35.0 | Keep ([log](design-hill-climb/iterations/round-06.md)) |
| 07 | B | Filters and sort move into a thumb dock on phones | 30.5 | 33.0 | Keep ([log](design-hill-climb/iterations/round-07.md)) |
| 08 | B | The top ledger row becomes a salmon slab on ice | 33.5 | 40.0 | Keep ([log](design-hill-climb/iterations/round-08.md)) |
| 09 | B | The unit switch joins the thumb dock (candidate) | 39.5 | 39.0 | Revert ([log](design-hill-climb/iterations/round-09.md)) |
| 10 | B | Heavy grotesque price column (candidate) | 40.5 | 40.5 | Revert ([log](design-hill-climb/iterations/round-10.md)) |
| 11 | C | Every radar list row gets one-tap directions | 31.0 | 36.0 | Keep ([log](design-hill-climb/iterations/round-11.md)) |
| 12 | C | Each radar list row states the lowest price at that store | 32.5 | 38.5 | Keep ([log](design-hill-climb/iterations/round-12.md)) |
| 13 | C | Radar pins never overlap and read without colour | 36.5 | 42.0 | Keep ([log](design-hill-climb/iterations/round-13.md)) |
| 14 | C | A salmon slab states the lowest fillet, with one-tap directions | 37.0 | 44.0 | Keep ([log](design-hill-climb/iterations/round-14.md)) |
| 15 | C | The dossier leads with price and pins directions | 40.5 | 45.0 | Keep ([log](design-hill-climb/iterations/round-15.md)) |
| 16 | D | The calculator leads with its answer and writes out the sum | 35.0 | 42.0 | Keep ([log](design-hill-climb/iterations/round-16.md)) |
| 17 | D | The comparator sets offers head to head, one row per fact | 28.0 | 43.5 | Keep ([log](design-hill-climb/iterations/round-17.md)) |
| 18 | D | La Mia Lista becomes a paper counter ticket with its sums | 35.0 | 43.5 | Keep ([log](design-hill-climb/iterations/round-18.md)) |
| 19 | D | The deal card becomes a ticket with the fillet on ice and its sums | 33.5 | 44.5 | Keep ([log](design-hill-climb/iterations/round-19.md)) |
| 20 | D | Solid price figures with a heavy raised "$" (candidate) | 45.0 | 46.5 | Revert ([log](design-hill-climb/iterations/round-20.md)) |
| 21 | E | A drawn cut chart with a real price per cut opens the guide | 33.0 | 39.0 | Keep ([log](design-hill-climb/iterations/round-21.md)) |
| 22 | E | Species become illustrated cards with a price tag each (candidate) | 36.0 | 36.5 | Revert ([log](design-hill-climb/iterations/round-22.md)) |
| 23 | E | A flyer expiry board for all 55 prices (candidate) | 37.0 | 38.0 | Revert ([log](design-hill-climb/iterations/round-23.md)) |
| 24 | E | A compact expiry strip above the cut chart (candidate) | 37.0 | 37.5 | Revert ([log](design-hill-climb/iterations/round-24.md)) |
| 25 | E | The price source dialog becomes a proof ticket with its arithmetic | 32.0 | 42.0 | Keep ([log](design-hill-climb/iterations/round-25.md)) |
| 26 | F | "No matches" offers each filter back with its real count and lowest price | 22.0 | 42.0 | Keep ([log](design-hill-climb/iterations/round-26.md)) |
| 27 | F | A failed or offline load still checks a sticker price | 29.5 | 40.5 | Keep ([log](design-hill-climb/iterations/round-27.md)) |
| 28 | F | The stale home shows the last price as lapsed and leads to that counter | 35.0 | 41.5 | Keep ([log](design-hill-climb/iterations/round-28.md)) |
| 29 | F | Loading keeps the catch on ice and offers the sticker check | 21.0 | 42.0 | Keep ([log](design-hill-climb/iterations/round-29.md)) |
| 30 | F | A two-tone focus ring and a marked ledger row (candidate) | 41.5 | 43.0 | Revert ([log](design-hill-climb/iterations/round-30.md)) |
| 31 | A, B | A thick side of salmon on a petrol-dark ice counter | 41.5 | 44.0 | Keep ([log](design-hill-climb/iterations/round-31.md)) |
| 32 | B | The winning price, poster size, on the ice (candidate) | 42.0 | 41.0 | Revert ([log](design-hill-climb/iterations/round-32.md)) |
| 33 | A, B | One header row on phones holds the wordmark, unit switch and theme | 42.5 | 44.5 | Keep ([log](design-hill-climb/iterations/round-33.md)) |
| 34 | A | The phone hero ends with directions, verified date and source | 40.5 | 43.5 | Keep ([log](design-hill-climb/iterations/round-34.md)) |
| 35 | A | The saving drawn as two bars to scale (candidate) | 46.0 | 45.0 | Revert ([log](design-hill-climb/iterations/round-35.md)) |
| 36 | C | Name the fish counter on the radar and dossier (candidate) | 44.0 | 45.0 | Revert ([log](design-hill-climb/iterations/round-36.md)) |
| 37 | D | Phone calculator: the sticker row first, its true price right under it | 40.0 | 42.0 | Keep ([log](design-hill-climb/iterations/round-37.md)) |
| 38 | D | The comparator opens with the fishmonger's call | 35.5 | 41.0 | Keep ([log](design-hill-climb/iterations/round-38.md)) |
| 39 | C | Counter, distance and hours in the drawer head (candidate) | 42.5 | 43.5 | Revert ([log](design-hill-climb/iterations/round-39.md)) |
| 40 | D | La Mia Lista opens with what it adds up to (candidate) | 44.5 | 42.5 | Revert ([log](design-hill-climb/iterations/round-40.md)) |
| 41 | E | Counter questions become spoken "Ask at the banco" lines | 40.5 | 42.5 | Keep ([log](design-hill-climb/iterations/round-41.md)) |
| 42 | F | The empty result answers like a fishmonger, *niente* on the ice | 42.0 | 44.5 | Keep ([log](design-hill-climb/iterations/round-42.md)) |
| 43 | F | A failed load's sticker sum becomes a paper price tag | 35.5 | 40.5 | Keep ([log](design-hill-climb/iterations/round-43.md)) |
| 44 | E | The source and proof links are pinned to the sheet's foot | 38.5 | 45.0 | Keep ([log](design-hill-climb/iterations/round-44.md)) |
| 45 | F | An edge bar and price plate mark the focused offer (candidate) | 49.5 | 48.0 | Revert ([log](design-hill-climb/iterations/round-45.md)) |
| 46 | All | One title style with a salmon rule under it (candidate) | 44.5 | 45.0 | Revert ([log](design-hill-climb/iterations/round-46.md)) |
| 47 | All | One title style with a salmon bar beside it (candidate) | 43.5 | 42.0 | Revert ([log](design-hill-climb/iterations/round-47.md)) |
| 48 | B | Phone dock folded into one row (candidate) | 42.0 | 42.5 | Revert ([log](design-hill-climb/iterations/round-48.md)) |
| 49 | All | Every price figure uses one sturdy optical size | 46.5 | 48.5 | Keep ([log](design-hill-climb/iterations/round-49.md)) |
| 50 | All | Dimmer paper and ice in the dark theme (candidate) | 47.0 | 48.0 | Revert ([log](design-hill-climb/iterations/round-50.md)) |

All 50 rounds have been run. Left open by rounds 46 to 50: page titles still come in several sizes, the phone leaderboard's filter dock takes two rows, "Il Taglio" is not explained on the list, and the cream tickets and coral slabs stay at daylight brightness in the dark theme.

## Canonical review shots

| Shot | Scope | Screen frames | Renders (1280 and 360, light and dark) |
| --- | --- | --- | --- |
| **A** | Catch of the Week hero | [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) | hero: [1280L](design-hill-climb/renders/a-1280-light.jpg) [1280D](design-hill-climb/renders/a-1280-dark.jpg) [360L](design-hill-climb/renders/a-360-light.jpg) [360D](design-hill-climb/renders/a-360-dark.jpg) |
| **B** | Leaderboard, units, filters, Il Taglio | [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien), [Filter sheet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3), [How this is scored](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=oF4bZHU89vxBwnDeWGwaLk) | leaderboard: [1280L](design-hill-climb/renders/b-1280-light.jpg) [1280D](design-hill-climb/renders/b-1280-dark.jpg) [360L](design-hill-climb/renders/b-360-light.jpg) [360D](design-hill-climb/renders/b-360-dark.jpg) |
| **C** | Store radar, dossier, directions | [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF), [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) | radar: [1280L](design-hill-climb/renders/c-1280-light.jpg) [1280D](design-hill-climb/renders/c-1280-dark.jpg) [360L](design-hill-climb/renders/c-360-light.jpg) [360D](design-hill-climb/renders/c-360-dark.jpg)<br>dossier: [1280L](design-hill-climb/renders/c-dossier-1280-light.jpg) [1280D](design-hill-climb/renders/c-dossier-1280-dark.jpg) [360L](design-hill-climb/renders/c-dossier-360-light.jpg) [360D](design-hill-climb/renders/c-dossier-360-dark.jpg) |
| **D** | Calculator, comparator, La Mia Lista, deal card | [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH), [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4), [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn), [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) | calculator: [1280L](design-hill-climb/renders/d-calculator-1280-light.jpg) [1280D](design-hill-climb/renders/d-calculator-1280-dark.jpg) [360L](design-hill-climb/renders/d-calculator-360-light.jpg) [360D](design-hill-climb/renders/d-calculator-360-dark.jpg)<br>compare: [1280L](design-hill-climb/renders/d-compare-1280-light.jpg) [1280D](design-hill-climb/renders/d-compare-1280-dark.jpg) [360L](design-hill-climb/renders/d-compare-360-light.jpg) [360D](design-hill-climb/renders/d-compare-360-dark.jpg)<br>list: [1280L](design-hill-climb/renders/d-lista-1280-light.jpg) [1280D](design-hill-climb/renders/d-lista-1280-dark.jpg) [360L](design-hill-climb/renders/d-lista-360-light.jpg) [360D](design-hill-climb/renders/d-lista-360-dark.jpg)<br>deal card: [1280L](design-hill-climb/renders/d-deal-1280-light.jpg) [1280D](design-hill-climb/renders/d-deal-1280-dark.jpg) [360L](design-hill-climb/renders/d-deal-360-light.jpg) [360D](design-hill-climb/renders/d-deal-360-dark.jpg) |
| **E** | Buyer's guide and provenance | [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm), [Price source](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) | guide: [1280L](design-hill-climb/renders/e-1280-light.jpg) [1280D](design-hill-climb/renders/e-1280-dark.jpg) [360L](design-hill-climb/renders/e-360-light.jpg) [360D](design-hill-climb/renders/e-360-dark.jpg)<br>source: [1280L](design-hill-climb/renders/e-source-1280-light.jpg) [1280D](design-hill-climb/renders/e-source-1280-dark.jpg) [360L](design-hill-climb/renders/e-source-360-light.jpg) [360D](design-hill-climb/renders/e-source-360-dark.jpg) |
| **F** | Empty, loading, stale, errors, focus | [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6), [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien), [Not found](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa), [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) | no matches: [1280L](design-hill-climb/renders/f-no-matches-1280-light.jpg) [1280D](design-hill-climb/renders/f-no-matches-1280-dark.jpg) [360L](design-hill-climb/renders/f-no-matches-360-light.jpg) [360D](design-hill-climb/renders/f-no-matches-360-dark.jpg)<br>load error: [1280L](design-hill-climb/renders/f-load-error-1280-light.jpg) [1280D](design-hill-climb/renders/f-load-error-1280-dark.jpg) [360L](design-hill-climb/renders/f-load-error-360-light.jpg) [360D](design-hill-climb/renders/f-load-error-360-dark.jpg)<br>loading: [1280L](design-hill-climb/renders/f-loading-1280-light.jpg) [1280D](design-hill-climb/renders/f-loading-1280-dark.jpg) [360L](design-hill-climb/renders/f-loading-360-light.jpg) [360D](design-hill-climb/renders/f-loading-360-dark.jpg)<br>stale: [1280L](design-hill-climb/renders/f-stale-1280-light.jpg) [1280D](design-hill-climb/renders/f-stale-1280-dark.jpg) [360L](design-hill-climb/renders/f-stale-360-light.jpg) [360D](design-hill-climb/renders/f-stale-360-dark.jpg)<br>focus: [1280L](design-hill-climb/renders/f-focus-1280-light.jpg) [1280D](design-hill-climb/renders/f-focus-1280-dark.jpg) [360L](design-hill-climb/renders/f-focus-360-light.jpg) [360D](design-hill-climb/renders/f-focus-360-dark.jpg) |

## Visual direction: "al banco" (at the fish counter)

The page is the counter at a good fishmonger: crushed-ice ground, ink type, and one slab of salmon flesh. A thick drawn side of salmon on faceted ice over a petrol-dark counter sits above it on phones and down its right side from 1200px ([round 31](design-hill-climb/iterations/round-31.md)). The slab carries the verdict, led by the biggest thing on screen, the true `$/kg`, then the saving, the store and the expiry ([hill-climb rounds 01 and 02](design-hill-climb/iterations/round-02.md)). Everything else stays quiet. On phones one header row holds the wordmark, unit switch and theme, and the slab ends with directions, the verified date and the source ([rounds 33 and 34](design-hill-climb/iterations/round-34.md)). The leaderboard is a ledger with one price column, its first row a salmon slab under a band of ice, and on phones its filters and sort ride in a thumb dock above the tab bar ([rounds 06 to 08](design-hill-climb/iterations/round-08.md)). The store radar opens with the lowest fillet price on a smaller slab, its pins are told apart by shape, its list states price and directions, and a store's dossier leads with its offers ([rounds 11 to 15](design-hill-climb/iterations/round-15.md)). The calculator writes out the sum and leads with its answer, which on phones sits right under a one-row sticker entry ([round 37](design-hill-climb/iterations/round-37.md)), the comparator says which to take and then sets offers head to head one row per fact ([round 38](design-hill-climb/iterations/round-38.md)), and the shortlist and deal card are cream counter tickets with their working shown ([rounds 16 to 19](design-hill-climb/iterations/round-19.md)). The buyer's guide opens with a drawn cut chart that prices each cut, with each species' counter question set as a spoken line, "Ask at the *banco*" ([round 41](design-hill-climb/iterations/round-41.md)), and a price's source is a proof ticket: what was advertised, the arithmetic, and when it was checked, with the source and proof links pinned to the sheet's foot ([rounds 21, 25 and 44](design-hill-climb/iterations/round-44.md)). A state that has no price still helps: an empty result answers like a fishmonger, *niente* on the ice, and offers each filter back with its real price, a failed or offline load checks a sticker price on a paper price tag, a stale list shows the last price struck through and leads to that counter, and loading keeps the fillet on ice ([rounds 26 to 29](design-hill-climb/iterations/round-29.md), [42 and 43](design-hill-climb/iterations/round-43.md)). The same fat lines rule off sections, the shortlist and deal card are torn butcher tickets, and Italian appears sparingly (`Il Taglio`, `La Mia Lista`, *filetto*, *banco del pesce*).

- **Display type:** Bodoni Moda (Parma's Bodoni, OFL) for prices and headings. Every price figure uses optical size 6 so hairlines survive; only the hero poster price uses 28 ([round 49](design-hill-climb/iterations/round-49.md)).
- **Interface type:** Archivo (OFL), tabular figures everywhere.
- **Shape:** the hero slab has one deep corner, like the tail of a fillet; pills for controls; 6px and 14px radii for notices and cards.
- **Motion:** sheets and dialogs rise 200ms; skeletons pulse. Both stop under reduced motion.
- **Art:** the fillet on ice, rules, radar and not-found fish are original inline SVG. There is no photography and no retailer artwork.
- **Logo:** the design draws the published champion, [assets/logo-light.svg](assets/logo-light.svg) and [assets/logo-dark.svg](assets/logo-dark.svg) ([brand guide](assets/brand/README.md)). It replaced the round 00 placeholder before hill-climb round 01.

The canvas loads both fonts from Google Fonts. The static app must self-host them (L2-036, L2-052).

### Type scale

| Role | Size | Family, weight |
| --- | --- | --- |
| Hero price | `clamp(68px, 22vw, 156px)`; 122px from 1200px | Bodoni Moda 800 |
| Page heading | `clamp(32px, 6vw, 64px)` | Bodoni Moda 700 |
| Section heading | `clamp(28px, 4vw, 42px)` | Bodoni Moda 700 |
| Row price | 30px | Bodoni Moda 800 |
| Sub-heading | 21px | Bodoni Moda 700 |
| Body | 16px / 1.5 | Archivo 400 to 750 |
| Small | 13.5px | Archivo |

Spacing: 4, 8, 12, 16, 24, 32, 48, 72px. Breakpoints: 576, 768, 992, 1200px.

### Colour tokens

The values live as CSS custom properties on `.f` in the design's `index.css` (the hero art adds `--ice` and `--ice-facet`; its other colours are still literals in the SVG), styled with BEM class names, ready to lift into `docs/design-system/tokens/`.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--ground` | `#edf3f4` | `#0b1a22` | Page (crushed ice) |
| `--surface` | `#ffffff` | `#13262f` | Cards, sheets |
| `--ink` | `#13232c` | `#fbf6ee` | Text (logo ink) |
| `--muted` | `#425561` | `#b8c7d1` | Secondary text |
| `--line` | `#c3d3da` | `#2c4654` | Decorative rules |
| `--line-strong` | `#647a86` | `#7f98a6` | Control borders |
| `--salmon` | `#e1523d` | `#ff7a63` | Marble rules, selection marks |
| `--salmon-text` | `#ad321f` | `#ff9681` | Links, ranks |
| `--flesh` | `#f57a62` | `#f26852` | Hero and result slabs |
| `--flesh-deep` | `#ea6a53` | `#e2604a` | Slab gradient end |
| `--on-flesh` | `#13232c` | `#0b1a22` | Text on slabs |
| `--marble` | `#fff4e8` | `#fff4e8` | Fat lines, slab badges |
| `--peach` | `#f7c59f` | `#f7c59f` | Fine marbling |
| `--skin` | `#9ac6d3` | `#b4dce8` | Silver-skin edge, radar rings |
| `--action` | `#13232c` | `#f7c59f` | Primary action |
| `--on-action` | `#ffffff` | `#0b1a22` | Text on action |
| `--focus` | `#0b63b6` | `#ffd166` | Focus ring |
| `--good` | `#14644a` | `#86dcbc` | Current, lowest |
| `--good-bg` | `#dcf1e8` | `#103a2f` |  |
| `--warn` | `#664400` | `#ffd66b` | Ends tonight, caveats |
| `--warn-bg` | `#ffedb8` | `#3b2f09` |  |
| `--danger` | `#9b1c16` | `#ffa79e` | Errors, expired |
| `--danger-bg` | `#fde4e1` | `#44191a` |  |

### Contrast (computed, WCAG 2.2)

| Pair | Minimum | Light | Dark |
| --- | ---: | ---: | ---: |
| `ink` on `ground` | 4.5:1 | 14.36 | 16.47 |
| `ink` on `surface` | 4.5:1 | 16.10 | 14.50 |
| `muted` on `ground` | 4.5:1 | 6.93 | 10.23 |
| `muted` on `surface` | 4.5:1 | 7.77 | 9.01 |
| `salmon-text` on `ground` | 4.5:1 | 5.76 | 8.38 |
| `salmon-text` on `surface` | 4.5:1 | 6.46 | 7.38 |
| `on-flesh` on `flesh` | 4.5:1 | 6.01 | 5.80 |
| `on-flesh` on `flesh-deep` | 4.5:1 | 5.12 | 5.07 |
| `on-action` on `action` | 4.5:1 | 16.10 | 11.34 |
| `good` on `good-bg` | 4.5:1 | 6.03 | 7.78 |
| `warn` on `warn-bg` | 4.5:1 | 7.55 | 9.45 |
| `danger` on `danger-bg` | 4.5:1 | 6.75 | 8.05 |
| `line-strong` on `surface` | 3:1 | 4.50 | 5.16 |
| `line-strong` on `ground` | 3:1 | 4.01 | 5.86 |
| `focus` on `ground` | 3:1 | 5.39 | 12.29 |
| `focus` on `surface` | 3:1 | 6.04 | 10.82 |

## Inventory: pages, dialogs and notifications

Render links: **D** desktop 1280px, **P** phone 360px, light theme. Dark renders exist for the canonical shots above; every state was audited in dark at the lock. 🔒 marks the locked frame for the state.

### Pages and page sections

#### [Home: Catch of the Week](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) (route `/`, shot A, F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Hero: Loblaws $19.58/kg, ties, median saving, countdown, directions; leaderboard, radar and calculator below | L2-001–004 | [D](designs/renders/home--default--1280.jpg) · [P](designs/renders/home--default--360.jpg) | A | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=default` |
| `christmas-day` | Clock at Dec 25: Food Basics hero, recalculated median | L2-001, 003 | [D](designs/renders/home--christmas-day--1280.jpg) · [P](designs/renders/home--christmas-day--360.jpg) | A | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=christmas-day` |
| `boxing-day` | Clock at Dec 26: Adonis hero | L2-001 | [D](designs/renders/home--boxing-day--1280.jpg) · [P](designs/renders/home--boxing-day--360.jpg) | A | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=boxing-day` |
| `no-current-deal` | Clock at Jan 1, 2027: stale banner; lapsed counter card with the last lowest price struck through, directions to that counter, sticker check and reveal control | L2-001, 030 | [D](designs/renders/home--no-current-deal--1280.jpg) · [P](designs/renders/home--no-current-deal--360.jpg) | A, E, F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=no-current-deal` |
| `loading` | The salmon slab with its fillet on ice and a loading plate, blank bars, and a sticker-price check; announced | L2-043 | [D](designs/renders/home--loading--1280.jpg) · [P](designs/renders/home--loading--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=loading` |
| `load-error` | Counter-closed card: what happened, Retry, and a sticker-price sum that needs no list | L2-046 | [D](designs/renders/home--load-error--1280.jpg) · [P](designs/renders/home--load-error--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=load-error` |
| `offline-at-load` | Counter-closed card for a device offline at first load; Retry and the sticker-price sum | L2-046 | [D](designs/renders/home--offline-at-load--1280.jpg) · [P](designs/renders/home--offline-at-load--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=offline-at-load` |
| `offline-after-load` | Loaded content with offline banner | L2-046 | [D](designs/renders/home--offline-after-load--1280.jpg) · [P](designs/renders/home--offline-after-load--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=offline-after-load` |
| `catalog-version-error` | Different major catalog version: no price shown; fetch the current list or check a sticker price | L2-038 | [D](designs/renders/home--catalog-version-error--1280.jpg) · [P](designs/renders/home--catalog-version-error--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=catalog-version-error` |
| `invalid-record` | One offer excluded, with notice | L2-045 | [D](designs/renders/home--invalid-record--1280.jpg) · [P](designs/renders/home--invalid-record--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=invalid-record` |
| `storage-unavailable` | Storage blocked or full notice | L2-040 | [D](designs/renders/home--storage-unavailable--1280.jpg) · [P](designs/renders/home--storage-unavailable--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=storage-unavailable` |
| `storage-reset` | Corrupted stored value reset notice | L2-041 | [D](designs/renders/home--storage-reset--1280.jpg) · [P](designs/renders/home--storage-reset--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=storage-reset` |
| `focus-rings` | Skip link and hero control focus rings | L2-047 | [D](designs/renders/home--focus-rings--1280.jpg) · [P](designs/renders/home--focus-rings--360.jpg) | F | 🔒 [`j62EsZA9boTSSKVoih2xH6`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=j62EsZA9boTSSKVoih2xH6) `state=focus-rings` |

#### [Leaderboard](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) (route `/` (section), shot B, F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | 47 ranked, 3 unranked, unpriced stores; sort, filter ribbon, unit switch | L2-005–009, 016–018 | [D](designs/renders/leaderboard--default--1280.jpg) · [P](designs/renders/leaderboard--default--360.jpg) | B | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=default` |
| `highest-first` | Sorted by “Highest $/kg”; on phones “Filters” starts the quick filters and four sorts share the row below. Added 2026-12-27 for [#071](issues/071-highest-price-and-sort.md); the dock change shows in every state and is newer than the other renders here | L2-017, 018 | See the frame | B | [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=highest-first` |
| `filtered` | Coho filter with removable chip | L2-016, 018 | [D](designs/renders/leaderboard--filtered--1280.jpg) · [P](designs/renders/leaderboard--filtered--360.jpg) | B | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=filtered` |
| `no-matches` | Filters named; each one that can be dropped, with its real count and lowest price; Clear and Change filters | L2-044 | [D](designs/renders/leaderboard--no-matches--1280.jpg) · [P](designs/renders/leaderboard--no-matches--360.jpg) | F | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=no-matches` |
| `expired-shown` | Expired offers revealed, struck through, labelled | L2-030 | [D](designs/renders/leaderboard--expired-shown--1280.jpg) · [P](designs/renders/leaderboard--expired-shown--360.jpg) | B, E | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=expired-shown` |
| `loading` | Row skeletons | L2-043 | [D](designs/renders/leaderboard--loading--1280.jpg) · [P](designs/renders/leaderboard--loading--360.jpg) | F | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=loading` |
| `no-current-offers` | Clock at Jan 2: nothing current, under the stale-data banner | L2-030, 044 | [D](designs/renders/leaderboard--no-current-offers--1280.jpg) · [P](designs/renders/leaderboard--no-current-offers--360.jpg) | F | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=no-current-offers` |
| `section-error` | Section failure with Try again | L2-046 | [D](designs/renders/leaderboard--section-error--1280.jpg) · [P](designs/renders/leaderboard--section-error--360.jpg) | F | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=section-error` |
| `focus-rings` | Focus rings on unit switch, sort, row action | L2-047 | [D](designs/renders/leaderboard--focus-rings--1280.jpg) · [P](designs/renders/leaderboard--focus-rings--360.jpg) | B, F | 🔒 [`iZbPfa1q7ckUhuvyUVGien`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=iZbPfa1q7ckUhuvyUVGien) `state=focus-rings` |

#### [Store radar](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) (route `/` (section), shot C, F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Lowest-fillet slab; 26 pins by bearing and distance, never overlapping, distinct by shape; equivalent list with price and one-tap directions; the Fu Yao exclusion note | L2-019, 023 | [D](designs/renders/radar--default--1280.jpg) · [P](designs/renders/radar--default--360.jpg) | C | 🔒 [`wTgLbGSBTJ5afJSsg2dCSF`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) `state=default` |
| `loading` | Radar and list skeletons | L2-043 | [D](designs/renders/radar--loading--1280.jpg) · [P](designs/renders/radar--loading--360.jpg) | F | 🔒 [`wTgLbGSBTJ5afJSsg2dCSF`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) `state=loading` |
| `section-error` | Radar failed; rest works | L2-046 | [D](designs/renders/radar--section-error--1280.jpg) · [P](designs/renders/radar--section-error--360.jpg) | F | 🔒 [`wTgLbGSBTJ5afJSsg2dCSF`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) `state=section-error` |
| `focus-rings` | Focused map pin | L2-047 | [D](designs/renders/radar--focus-rings--1280.jpg) · [P](designs/renders/radar--focus-rings--360.jpg) | C, F | 🔒 [`wTgLbGSBTJ5afJSsg2dCSF`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wTgLbGSBTJ5afJSsg2dCSF) `state=focus-rings` |

#### [Truth Calculator](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) (route `/` (section), shot D)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `empty` | No input yet | L2-010 | [D](designs/renders/calculator--empty--1280.jpg) · [P](designs/renders/calculator--empty--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=empty` |
| `result-pack` | 113g tray: $44.16/kg, compared with the hero | L2-010 | [D](designs/renders/calculator--result-pack--1280.jpg) · [P](designs/renders/calculator--result-pack--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=result-pack` |
| `result-yield` | Whole salmon at 62% yield: $17.03/kg edible; expired source labelled | L2-010 | [D](designs/renders/calculator--result-yield--1280.jpg) · [P](designs/renders/calculator--result-yield--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=result-yield` |
| `result-fillets` | Two 170g fillets: $35.29/kg | L2-010 | [D](designs/renders/calculator--result-fillets--1280.jpg) · [P](designs/renders/calculator--result-fillets--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=result-fillets` |
| `invalid` | Comma decimal and zero weight: inline messages, no result | L2-011 | [D](designs/renders/calculator--invalid--1280.jpg) · [P](designs/renders/calculator--invalid--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=invalid` |
| `no-current-deal` | Result with no hero to compare | L2-010 | [D](designs/renders/calculator--no-current-deal--1280.jpg) · [P](designs/renders/calculator--no-current-deal--360.jpg) | D | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=no-current-deal` |
| `focus-rings` | Focused price field | L2-047 | [D](designs/renders/calculator--focus-rings--1280.jpg) · [P](designs/renders/calculator--focus-rings--360.jpg) | D, F | 🔒 [`gWdcW9ebqVAgVRz5rXbrxH`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=gWdcW9ebqVAgVRz5rXbrxH) `state=focus-rings` |

#### [Compare](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) (route `/compare`, shot D)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `empty` | Nothing selected | L2-024 | [D](designs/renders/compare--empty--1280.jpg) · [P](designs/renders/compare--empty--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=empty` |
| `one` | Asks for one more | L2-024 | [D](designs/renders/compare--one--1280.jpg) · [P](designs/renders/compare--one--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=one` |
| `two` | Side by side, lowest marked with text and icon | L2-024, 025 | [D](designs/renders/compare--two--1280.jpg) · [P](designs/renders/compare--two--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=two` |
| `three` | Three offers | L2-025 | [D](designs/renders/compare--three--1280.jpg) · [P](designs/renders/compare--three--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=three` |
| `full-refused` | Fourth refused with message | L2-024 | [D](designs/renders/compare--full-refused--1280.jpg) · [P](designs/renders/compare--full-refused--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=full-refused` |
| `dropped-ids` | Saved id no longer listed notice | L2-024 | [D](designs/renders/compare--dropped-ids--1280.jpg) · [P](designs/renders/compare--dropped-ids--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=dropped-ids` |
| `expired-offer` | Expired columns labelled; whole-fish yield | L2-025 | [D](designs/renders/compare--expired-offer--1280.jpg) · [P](designs/renders/compare--expired-offer--360.jpg) | D | 🔒 [`bP7CXDbUx3ti29dHufCKu4`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bP7CXDbUx3ti29dHufCKu4) `state=expired-offer` |

#### [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) (route `/lista`, shot D)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Butcher ticket with three offers | L2-026 | [D](designs/renders/lista--default--1280.jpg) · [P](designs/renders/lista--default--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=default` |
| `empty` | How to add, link to leaderboard | L2-026 | [D](designs/renders/lista--empty--1280.jpg) · [P](designs/renders/lista--empty--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=empty` |
| `removed-undo` | Removed with Undo | L2-026 | [D](designs/renders/lista--removed-undo--1280.jpg) · [P](designs/renders/lista--removed-undo--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=removed-undo` |
| `expired-and-unlisted` | Expired line and "No longer listed" | L2-026 | [D](designs/renders/lista--expired-and-unlisted--1280.jpg) · [P](designs/renders/lista--expired-and-unlisted--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=expired-and-unlisted` |
| `full` | 30 offers; 31st refused | L2-026 | [D](designs/renders/lista--full--1280.jpg) · [P](designs/renders/lista--full--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=full` |
| `storage-unavailable` | Storage notice | L2-040 | [D](designs/renders/lista--storage-unavailable--1280.jpg) · [P](designs/renders/lista--storage-unavailable--360.jpg) | D | 🔒 [`uNkxq85YdeKdqrXHuupoSn`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn) `state=storage-unavailable` |

#### [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) (route `/deal/<offer id>`, shot D)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Shareable card | L2-027 | [D](designs/renders/deal--default--1280.jpg) · [P](designs/renders/deal--default--360.jpg) | D | 🔒 [`wwqNCtHwk5gPboWQYHKmUa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) `state=default` |
| `copied` | Clipboard fallback toast | L2-027 | [D](designs/renders/deal--copied--1280.jpg) · [P](designs/renders/deal--copied--360.jpg) | D | 🔒 [`wwqNCtHwk5gPboWQYHKmUa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) `state=copied` |
| `manual-copy` | Dialog with the text focused and selected when share and clipboard fail | L2-027 | [D](designs/renders/deal--manual-copy--1280.jpg) · [P](designs/renders/deal--manual-copy--360.jpg) | D | 🔒 [`wwqNCtHwk5gPboWQYHKmUa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) `state=manual-copy` |
| `expired` | Says it expired and when | L2-027 | [D](designs/renders/deal--expired--1280.jpg) · [P](designs/renders/deal--expired--360.jpg) | D | 🔒 [`wwqNCtHwk5gPboWQYHKmUa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) `state=expired` |
| `loading` | Skeleton | L2-043 | [D](designs/renders/deal--loading--1280.jpg) · [P](designs/renders/deal--loading--360.jpg) | D | 🔒 [`wwqNCtHwk5gPboWQYHKmUa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa) `state=loading` |

#### [Buyer's guide](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) (route `/guide`, shot E)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Table of contents, nine topics, how we verify | L2-028 | [D](designs/renders/guide--default--1280.jpg) · [P](designs/renders/guide--default--360.jpg) | E | 🔒 [`bbhFvNc4qgPM6j5pUPp6fm`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) `state=default` |
| `stale` | With stale-data banner | L2-030 | [D](designs/renders/guide--stale--1280.jpg) · [P](designs/renders/guide--stale--360.jpg) | E | 🔒 [`bbhFvNc4qgPM6j5pUPp6fm`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=bbhFvNc4qgPM6j5pUPp6fm) `state=stale` |

#### [Not found](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa) (route `404`, unknown ids, shot F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `page` | Unknown path | L2-037 | [D](designs/renders/notfound--page--1280.jpg) · [P](designs/renders/notfound--page--360.jpg) | F | 🔒 [`uNk7aUny2Gjh314SPVZ1Wa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa) `state=page` |
| `store` | Unknown store id | L2-020 | [D](designs/renders/notfound--store--1280.jpg) · [P](designs/renders/notfound--store--360.jpg) | F | 🔒 [`uNk7aUny2Gjh314SPVZ1Wa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa) `state=store` |
| `offer` | Unknown offer id | L2-027 | [D](designs/renders/notfound--offer--1280.jpg) · [P](designs/renders/notfound--offer--360.jpg) | F | 🔒 [`uNk7aUny2Gjh314SPVZ1Wa`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa) `state=offer` |

### Dialogs, drawers and sheets

#### [Filter sheet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3) (route `/` below 768px, shot B, F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Open, live count, all choices, zero-count choices disabled | L2-016, 018 | [D](designs/renders/filters--default--1280.jpg) · [P](designs/renders/filters--default--360.jpg) | B | 🔒 [`uPZbzLhz6JsM8RJrPmrSg3`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3) `state=default` |
| `selected` | Chips applied | L2-018 | [D](designs/renders/filters--selected--1280.jpg) · [P](designs/renders/filters--selected--360.jpg) | B | 🔒 [`uPZbzLhz6JsM8RJrPmrSg3`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3) `state=selected` |
| `no-matches` | Zero results inside the sheet, clear | L2-044 | [D](designs/renders/filters--no-matches--1280.jpg) · [P](designs/renders/filters--no-matches--360.jpg) | B | 🔒 [`uPZbzLhz6JsM8RJrPmrSg3`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uPZbzLhz6JsM8RJrPmrSg3) `state=no-matches` |

#### [How this is scored](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=oF4bZHU89vxBwnDeWGwaLk) (route `/`, shot B)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Score, four weights and component values | L2-012–015 | [D](designs/renders/score--default--1280.jpg) · [P](designs/renders/score--default--360.jpg) | B | 🔒 [`oF4bZHU89vxBwnDeWGwaLk`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=oF4bZHU89vxBwnDeWGwaLk) `state=default` |
| `not-rated` | Reason an offer has no score | L2-014 | [D](designs/renders/score--not-rated--1280.jpg) · [P](designs/renders/score--not-rated--360.jpg) | B | 🔒 [`oF4bZHU89vxBwnDeWGwaLk`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=oF4bZHU89vxBwnDeWGwaLk) `state=not-rated` |

#### [Store dossier](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) (route `/store/<id>`, shot C)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Loblaws: drawer from 768px, sheet below; offers first, then address, travel, hours, counter and cycle; directions pinned at the foot | L2-020–023 | [D](designs/renders/dossier--default--1280.jpg) · [P](designs/renders/dossier--default--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=default` |
| `starting-soon` | Oakville Sobeys with upcoming Boxing Week offer and closure note | L2-021, 032 | [D](designs/renders/dossier--starting-soon--1280.jpg) · [P](designs/renders/dossier--starting-soon--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=starting-soon` |
| `no-price` | FreshCo: audit note, no placeholder price | L2-021 | [D](designs/renders/dossier--no-price--1280.jpg) · [P](designs/renders/dossier--no-price--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=no-price` |
| `expired` | T&T: lapsed offer only | L2-021, 030 | [D](designs/renders/dossier--expired--1280.jpg) · [P](designs/renders/dossier--expired--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=expired` |
| `hours-not-published` | Montanha: hours not published | L2-021 | [D](designs/renders/dossier--hours-not-published--1280.jpg) · [P](designs/renders/dossier--hours-not-published--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=hours-not-published` |
| `closure-note` | Food World Plus: Highland Farms closure | L2-007 | [D](designs/renders/dossier--closure-note--1280.jpg) · [P](designs/renders/dossier--closure-note--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=closure-note` |
| `no-weekly-flyer` | Angelo's: counter board, no invented Thursday window | L2-021 | [D](designs/renders/dossier--no-weekly-flyer--1280.jpg) · [P](designs/renders/dossier--no-weekly-flyer--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=no-weekly-flyer` |
| `loading` | Drawer skeleton | L2-043 | [D](designs/renders/dossier--loading--1280.jpg) · [P](designs/renders/dossier--loading--360.jpg) | C | 🔒 [`tP5ToagJY54mtpsP5GXTBG`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=tP5ToagJY54mtpsP5GXTBG) `state=loading` |

#### [Price source](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) (route from any offer, shot E)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `default` | Verified date, validity, printed metric, source, proof on file | L2-029 | [D](designs/renders/provenance--default--1280.jpg) · [P](designs/renders/provenance--default--360.jpg) | E | 🔒 [`uXuBhuZnak1DpPtnQLrAms`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) `state=default` |
| `no-proof-image` | "No proof image" | L2-029 | [D](designs/renders/provenance--no-proof-image--1280.jpg) · [P](designs/renders/provenance--no-proof-image--360.jpg) | E | 🔒 [`uXuBhuZnak1DpPtnQLrAms`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) `state=no-proof-image` |
| `member-price` | Member condition | L2-029, 035 | [D](designs/renders/provenance--member-price--1280.jpg) · [P](designs/renders/provenance--member-price--360.jpg) | E | 🔒 [`uXuBhuZnak1DpPtnQLrAms`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) `state=member-price` |
| `anomaly` | Unranked online anomaly caveat | L2-006 | [D](designs/renders/provenance--anomaly--1280.jpg) · [P](designs/renders/provenance--anomaly--360.jpg) | E | 🔒 [`uXuBhuZnak1DpPtnQLrAms`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) `state=anomaly` |
| `expired` | Expired offer source | L2-030 | [D](designs/renders/provenance--expired--1280.jpg) · [P](designs/renders/provenance--expired--360.jpg) | E | 🔒 [`uXuBhuZnak1DpPtnQLrAms`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms) `state=expired` |

### Notifications

#### [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) (route over any page, shot F)

| State | What it shows | Requirements | Renders | Shot | Locked frame |
| --- | --- | --- | --- | --- | --- |
| `list-added` | Success toast with View | L2-026 | [D](designs/renders/notifications--list-added--1280.jpg) · [P](designs/renders/notifications--list-added--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=list-added` |
| `list-removed` | Info toast with Undo | L2-026 | [D](designs/renders/notifications--list-removed--1280.jpg) · [P](designs/renders/notifications--list-removed--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=list-removed` |
| `compare-added` | Success toast with Compare | L2-024 | [D](designs/renders/notifications--compare-added--1280.jpg) · [P](designs/renders/notifications--compare-added--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=compare-added` |
| `compare-full` | Warning toast | L2-024 | [D](designs/renders/notifications--compare-full--1280.jpg) · [P](designs/renders/notifications--compare-full--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=compare-full` |
| `list-full` | Danger toast | L2-026 | [D](designs/renders/notifications--list-full--1280.jpg) · [P](designs/renders/notifications--list-full--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=list-full` |
| `copied` | Success toast | L2-027 | [D](designs/renders/notifications--copied--1280.jpg) · [P](designs/renders/notifications--copied--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=copied` |
| `back-online` | Success toast | L2-046 | [D](designs/renders/notifications--back-online--1280.jpg) · [P](designs/renders/notifications--back-online--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=back-online` |
| `deal-lapsed` | Recalculated after expiry | L2-004 | [D](designs/renders/notifications--deal-lapsed--1280.jpg) · [P](designs/renders/notifications--deal-lapsed--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=deal-lapsed` |
| `stacked` | Three toasts; Escape clears them | L2-047 | [D](designs/renders/notifications--stacked--1280.jpg) · [P](designs/renders/notifications--stacked--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=stacked` |
| `offline-banner` | Persistent warning banner | L2-046 | [D](designs/renders/notifications--offline-banner--1280.jpg) · [P](designs/renders/notifications--offline-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=offline-banner` |
| `stale-banner` | Persistent warning banner | L2-030 | [D](designs/renders/notifications--stale-banner--1280.jpg) · [P](designs/renders/notifications--stale-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=stale-banner` |
| `storage-banner` | Dismissible banner | L2-040 | [D](designs/renders/notifications--storage-banner--1280.jpg) · [P](designs/renders/notifications--storage-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=storage-banner` |
| `reset-banner` | Dismissible banner | L2-041 | [D](designs/renders/notifications--reset-banner--1280.jpg) · [P](designs/renders/notifications--reset-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=reset-banner` |
| `invalid-record-banner` | Dismissible banner | L2-045 | [D](designs/renders/notifications--invalid-record-banner--1280.jpg) · [P](designs/renders/notifications--invalid-record-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=invalid-record-banner` |
| `dropped-ids-banner` | Dismissible banner | L2-024 | [D](designs/renders/notifications--dropped-ids-banner--1280.jpg) · [P](designs/renders/notifications--dropped-ids-banner--360.jpg) | F | 🔒 [`vcSfXNnjJyiyLsxDFdsuDe`](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe) `state=dropped-ids-banner` |

The manual-copy dialog is the `manual-copy` state of the deal card. No dialog here submits to a server, so none has a busy or failed state. filet has no destructive action, so there is no confirmation dialog: removing from La Mia Lista offers Undo. There are no accounts, so there are no sign-in or forbidden screens.

### [Ask filet](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=mLNcEANoHwoy98sYsCrkhb) · 2026-12-27

[Issue 062](issues/062-ask-filet.md) adds a fifth destination, Chat, to the shared navigation.
The screen sits on Page 1 beside the existing design. It covers [L2-061](specs/L2.md#l2-061-ask-filet).
The opening question takes centre stage. In conversation the illustration scales down into a speaker
mark, leaving the price, source and follow-up together. After checking the first previews, we kept
a wider gap below the italic descender and a single column for the offer at phone widths.

| Controls | States |
| --- | --- |
| Opening and keyboard | `empty`, `focus`, `long` |
| Local model and recovery | `checking`, `download`, `downloading`, `download-error`, `basic`, `thinking`, `error` |
| Catalog | `loading`, `catalog-error`, `offline`, `no-results`, `expired`, `stale` |
| Answers | `default`, `compare`, `fresh`, `guide`, `scope`, `unit-lb`, `unit-100g` |

The design and [HTML states](mocks/pages/chat/empty.html) use the Dec 24 catalog. Coho prices
are examples for that day. On Dec 27 the same question has no current coho match.

### Frames

| Frame | Kind | ID |
| --- | --- | --- |
| `Page 1` | page | `pmKBQFLmoNnrcFFBPE7Fjx` |
| `Project Brief` | markdown | `toZqSUsmCta1F8uxyFgk8y` |
| `State inventory` | page | `vLwMsSBaP4WxqZtrc7oc7k` |
| `filet` | design | `qbx8YkqCuTXkfvFfcADJHV` |
| `Catch of the Week (Home)` | screen | `j62EsZA9boTSSKVoih2xH6` |
| `Leaderboard` | screen | `iZbPfa1q7ckUhuvyUVGien` |
| `Filter sheet` | screen | `uPZbzLhz6JsM8RJrPmrSg3` |
| `Il Taglio dialog` | screen | `oF4bZHU89vxBwnDeWGwaLk` |
| `Store radar` | screen | `wTgLbGSBTJ5afJSsg2dCSF` |
| `Store dossier` | screen | `tP5ToagJY54mtpsP5GXTBG` |
| `Truth Calculator` | screen | `gWdcW9ebqVAgVRz5rXbrxH` |
| `Compare` | screen | `bP7CXDbUx3ti29dHufCKu4` |
| `La Mia Lista` | screen | `uNkxq85YdeKdqrXHuupoSn` |
| `Deal card` | screen | `wwqNCtHwk5gPboWQYHKmUa` |
| `Price source dialog` | screen | `uXuBhuZnak1DpPtnQLrAms` |
| `Buyer's guide` | screen | `bbhFvNc4qgPM6j5pUPp6fm` |
| `Not found` | screen | `uNk7aUny2Gjh314SPVZ1Wa` |
| `Ask filet` | screen | `mLNcEANoHwoy98sYsCrkhb` |
| `Notifications` | screen | `vcSfXNnjJyiyLsxDFdsuDe` |

Shared code on the canvas: `shared/data.ts` (R01 offers and stores), `shared/logic.ts` (conversion, status, score, hero), `shared/app.tsx`, `shared/deals.tsx`, `shared/tools.tsx`. It is canvas code and must not be copied into the repository app.

## Flow audit against the brief

| Brief item | Where it is designed | Result |
| --- | --- | --- |
| 1. Catch of the Week: saving, badges, drive time, countdown, directions | Home `default` and date states | Covered |
| 2. Leaderboard across verified stores | Leaderboard, unpriced list | Covered. FreshCo, Whole Foods, Costco, BTrust, Yuan Ming, Food World Plus, Montanha, T&T and Nations show no current price |
| 3. Unit switcher and Truth Calculator | Header switch on every page; calculator | Covered |
| 4. Il Taglio index | Row chips; scoring dialog | Covered |
| 5. Filter and sort: species, cut, wild/farmed, fresh/frozen/sashimi, distance, store | Ribbon; filter sheet | Covered |
| 6. Radar and dossier with drive, transit, hours, tips, flyer cycle, offers, maps | Radar; dossier | Covered |
| 7. Compare 2–3, La Mia Lista, share card | Compare; La Mia Lista; deal card | Covered |
| 8. Buyer's guide, verified dates, stale badges | Guide; price source; stale states | Covered |
| Light and dark, 360 to 1440px, keyboard, reduced motion | All screens | Covered in the design; see checks below |
| Static site, CNAME, catalog script, Angular, Playwright tests | Not a design item | Not started |

## Checks run on the baseline

Run against a build of the design in Chromium, with scripts that are not part of the repository.

| Check | Result |
| --- | --- |
| Canvas data against `verified-prices.json` (55 offers, 26 stores; fields, prices, windows, URLs) | Matches |
| Spec figures and journeys (hero on four dates, median, counts, five scores, calculator values, filters, dialog Escape, focus trap, skip link, Retry, Undo) | 33 of 33 pass |
| Horizontal overflow at 320, 576, 768, 992, 1200, 1440px, every state | None |
| Clipped elements, undersized targets and console errors at 360 and 1280px, every state, both themes | None |
| axe WCAG 2.0 to 2.2 A and AA, every state, both themes, 360 and 1280px | No violations at 1280px (176 checks). At 360px, 8 of 176 report `target-size` "partially obscured" in four states (filtered, no current offers, invalid calculator, empty compare): a sticky bar covers the control at the first scroll position. All clear once scrolled into view, and none is covered when focused |

This is design verification, not the acceptance suite in L2-057. No L2 status changes.

## Lock audit (2026-12-25)

Every state (14 screens, 88 states) was rendered from a build of the canvas in both themes at 360 and 1280px: 352 renders, none failed. Each had axe WCAG 2.0 to 2.2 A and AA, horizontal-overflow, clipping, heading, landmark and Tab-order checks. The scripts are temporary and not part of the repository.

### Gaps found and filled in the champion style

Each gap got a check that was run against the build before the change (16 failed on the missing behaviour; `compare three` and `deal default` already passed) and again after it (18 of 18 passed). These are canvas checks, not the app's acceptance suite: no L2 status changes.

| Requirement | Gap | Fix |
| --- | --- | --- |
| L2-007.2 | The Fu Yao exclusion note was nowhere in the design | "Left off the radar" note under the map |
| L2-030.4 | A leaderboard with nothing current had no stale-data banner | Banner added |
| L2-027.3 | Manual copy did not leave the text focused and selected | The dialog focuses the text field |
| L2-047.1 | Calculator Tab order jumped back up at 360px | Verified examples sit after the form in the phone focus order; they look unchanged |
| L2-047.3 | Compare and empty La Mia Lista skipped a heading level; deal loading had no `h1` | Heading levels set |
| L2-047.2 | Stacked toasts could cover a focused button at 360px | Escape clears them |
| L2-049.3 | La Mia Lista, Il Taglio, *banco* and *amico* were unmarked in places | `lang="it"`. The sort select's "Highest Il Taglio" option is left as is: an option cannot mark part of its text |

### Contrast, focus order and overflow at 360px

| Check | Result |
| --- | --- |
| Horizontal overflow, every state, both themes | None |
| Text contrast (axe), every state, both themes | No violations |
| axe `target-size` | Reports "partially obscured" at 360px only, where a sticky bar or banner covers a control at the first scroll position. The Tab check found no such control covered when focused, apart from the two below |
| Tab order | No calculator jumps remain. Other reported jumps are the radar list's columns, map pins in number order and positions inside scrolling dialogs |
| Focus trap | Dialogs, drawer and sheet keep Tab inside; Escape closes |
| Focus obscured | Only the forced skip link over the logo (`home focus-rings`) and `notifications stacked`, which Escape now clears |
| Clipped | Only the hero's ice art, which is cropped on purpose |
| Headings | Leaderboard, radar and calculator frames are sections of `/` and start at `h2`; dialogs are named by their title. The app's home page supplies the `h1` |
| Champion renders | All 60 match the locked build (under 0.2% of pixels differ, from text spans), so none were replaced |

## Open items for mock review and the hill climb

- **Left open by the hill climb:** page titles come in several sizes, the phone filter dock takes two rows, "Il Taglio" is not explained on the list itself (its score chip opens the explanation), and cream tickets and coral slabs stay at daylight brightness in the dark theme. None fails a requirement.
- **App work, not design:** the document title and focus move on route change (L2-047.6) cannot be designed on the canvas.
- **Sticky bars at 360px:** axe can report a control as partly covered by the bottom navigation or header at the first scroll position. It scrolls clear; the app should keep `scroll-padding` and test focus is not obscured.
- **Radar crowding:** resolved on the canvas in hill-climb round 13; pins are pushed apart with leader lines. The list stays the equivalent control (L2-019.4).
- **Store counter notes** are R01's wording, including "today" claims. They are shown dated; the catalog should get neutral, original copy.
- **Proof screenshots** contain retailer artwork, so the design links to them and does not embed them.
- **Per-state links:** Magic Patterns has none; renders stand in.
- **Simulated on the canvas:** clock changes, failures and storage faults are states, not real behaviour. Sorting, filtering, units, dialogs, lists and the calculator are interactive.
- **Data expiry:** most dated offers ended 2026-12-24 or 25. The design is pinned to 2026-12-24 at noon; refresh R01 before showing any price as current.

## MagicOS Styling & Architecture Boundary

Per [AGENTS.md](../AGENTS.md):

- **MagicOS Only:** All visual explorations, screen designs, and 50-round hill-climb iterations stay inside MagicOS project `4QKLgrmmqXcN9Q9euLSFvN` using MagicOS tools (`read_project_guide`, `ask_magicos`, `list_magicos_threads`, `create_frame`, `write_file`, `edit_file`, `check`, `preview_design`). Never use deprecated `legacy_*` editor tools.
- **Zero Utility CSS Leakage:** MagicOS canvas frames may use MagicOS's native canvas authoring stack exclusively on the Magic Patterns canvas. Never copy utility CSS classes or React JSX into `docs/mocks/`, `docs/design-system/`, or `frontend/`.
- **Canonical Translation:** Translate winning MagicOS visual decisions cleanly into semantic CSS custom property design tokens, strict BEM CSS, pure HTML mocks (`docs/mocks/`), Figma-grade design-system documentation (`docs/design-system/`), and Angular standalone + signals components (`frontend/`).
