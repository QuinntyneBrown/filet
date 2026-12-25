# Acceptance test design — Catch of the Week

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Hero.store()`, `Hero.pricePerKg()`, `Hero.mainPrice()`, `Hero.alsoAt()`, `Hero.badge()`, `Hero.saving()`, `Hero.countdown()`, `Hero.directions(provider)`, `Hero.sourceLink()`, `Hero.noDealMessage()`, `Hero.showLapsed()`.

## Test data

Fixture catalog at the criterion dates. Variants: cheaper ineligible offers of each kind, an equal-price equal-distance pair, a two-offer set, and a hero with no window.

## Scenarios

### L2-001 — Catch of the Week selection

Test file: `frontend/e2e/specs/hero-selection.spec.ts`, `frontend/src/app/domain/hero.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-001.1` | E2E | Load on 2026-12-24. | Loblaws (Port Credit) `$19.58/kg`; No Frills and Superstore under "also at this price". |
| `L2-001.2` | E2E | Clock 2026-12-25. | Food Basics `$19.80/kg`. |
| `L2-001.3` | E2E | Clock 2026-12-26. | Marché Adonis `$22.02/kg`. |
| `L2-001.4` | Unit | Add one cheaper offer of each ineligible kind, table-driven. | Selection is unchanged in every case. |
| `L2-001.5` | Unit | Equal price and km pair in two input orders. | Same offer both times. |
| `L2-001.6` | E2E | Clock 2027-01-01, then activate the reveal control. | No-deal text and verification date; lapsed offers appear labelled; no current price anywhere. |

### L2-002 — Catch of the Week content

Test file: `frontend/e2e/specs/hero-content.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-002.1` | E2E | Load on 2026-12-24. | `$19.58/kg`, `$3.33 / 170g`, "Fresh fillet", "Atlantic", "Farmed", "8–11 min drive (estimate)", "Verified on Dec 24, 2026" linking to the source. |
| `L2-002.2` | E2E | Select `$/lb`. | Main price `$8.88/lb`; `$19.58/kg` still shown. |
| `L2-002.3` | E2E | Viewports 360×640 and 1280×720. | Store, `$/kg` and "Catch of the Week" are each fully in the viewport before any scroll. |
| `L2-002.4` | E2E | Activate each directions link and capture the popup request. | New tab; origin `L5A 4E6`; destination is the store address. |
| `L2-002.5` | E2E | Hero variant without origin. | "Origin not stated". |

### L2-003 — Savings against the Mississauga median

Test file: `frontend/e2e/specs/hero-saving.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-003.1` | E2E | Load on 2026-12-24. | "15.3% below the Mississauga fresh fillet median of $23.13/kg (18 offers)". |
| `L2-003.2` | E2E | Clock 2026-12-25. | `18.3%`, `$24.23/kg`, 7 offers. |
| `L2-003.3` | E2E | Variant with two qualifying offers. | No saving or median text. |
| `L2-003.4` | E2E | Variant where all qualifying offers share one price. | No saving claim. |

### L2-004 — Flyer countdown

Test file: `frontend/e2e/specs/hero-countdown.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-004.1` | E2E | Clock 2026-12-24 noon. | "Ends tonight · 12 h 0 min left". |
| `L2-004.2` | E2E | Hero ending on a later date. | Days, hours and end date. |
| `L2-004.3` | E2E | Clock 23:30 on the end date. | "30 min left". |
| `L2-004.4` | E2E | `page.clock.install`, then `runFor` past midnight with the page open. | Within 60 s of expiry the hero, rows and median change; the lapsed offer is not current. |
| `L2-004.5` | E2E | Windowless hero variant. | "Counter price · verified <date>"; no countdown. |

## Expected RED

With `HeroComponent` rendering only its heading, each content assertion fails on missing text.

## Recovery paths

From the no-deal panel, "Show expired and stale offers" reveals labelled offers. A later catalog with a current fillet restores the deal panel on the next load.
