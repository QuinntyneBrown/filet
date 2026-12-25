# Acceptance test design — Unit prices and Truth Calculator

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`UnitSwitcher.choose(unit)`, `UnitSwitcher.selected()`, `Calculator.fill({price, basis, grams, count, yield})`, `Calculator.preset(name)`, `Calculator.result()`, `Calculator.errorFor(label)`, `Leaderboard.priceOf(store)`.

## Test data

The conversion table of `L2-009`, the calculator examples of `L2-010`, the fixture catalog, and a generated 200-offer variant used only for timing.

## Scenarios

### L2-008 — Instant unit switcher

Test file: `frontend/e2e/specs/unit-switcher.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-008.1` | E2E | Select each unit and read the `$8.88/lb` offer. | `$8.88/lb`, `$19.58/kg`, `$1.96/100g`. |
| `L2-008.2` | E2E | Select `$/lb`; visit hero, leaderboard, dossier, comparator, shortlist and deal card. | Every unit price is named `/lb`; the hero also keeps `$/kg`. |
| `L2-008.3` | E2E | 200-offer variant, 4× CPU; switch unit while recording requests. | Visible prices change within 100 ms, measured in-page from input event to next frame; no request. |
| `L2-008.4` | E2E | Choose `$/100g` and reload. | `$/100g` is selected. |
| `L2-008.5` | E2E | Collect computed styles of price, weight, score, distance and countdown elements. | Each includes `tabular-nums`. |
| `L2-008.6` | E2E | Focus the group and press arrow keys. | Selection moves, prices follow, and the live region names the unit. |

### L2-009 — Exact conversion and rounding

Test file: `frontend/src/app/domain/conversion.spec.ts`, `frontend/e2e/specs/price-basis.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-009.1` | Unit | Table-driven over the six inputs. | Exact strings for all four outputs. |
| `L2-009.2` | Unit | `$10.05/kg` per 100 g. | `$1.01`. |
| `L2-009.3` | Unit | Request each unit for an unweighed offer. | `null` each time. |
| `L2-009.4` | Script | Validate zero price, negative price, pack without positive grams. | Each record rejected. |
| `L2-009.5` | Unit | Convert every weighed fixture offer. | Equal to the recorded normalized values to the cent. |
| `L2-009.6` | E2E | Open the Metro `$9.99/lb` offer in `$/100g`. | `$2.20` shown; "Printed on flyer" `$2.21` shown. |
| `L2-009.7` | E2E | Clock 2026-12-25 noon, when the Sobeys window has opened; view the offer and its rank. | Ranked at `$38.55/kg`; `$27.53/kg` only as a labelled extra line. |

### L2-010 — Truth Calculator conversions

Test file: `frontend/e2e/specs/truth-calculator.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-010.1` | E2E | 4.99 per pack of 113 g. | `$44.16/kg`, `$20.03/lb`, `$4.42/100g`, `$7.51` per serving. |
| `L2-010.2` | E2E | 12.00 for 2 fillets of 170 g. | `$35.29/kg`, `$6.00` per serving. |
| `L2-010.3` | E2E | 4.79 per lb with yield 62. | `$10.56/kg` as bought, `$17.03/kg` edible. |
| `L2-010.4` | E2E | Enter prices above, below and equal to the hero. | "higher", "lower" and "the same" with difference and percent. |
| `L2-010.5` | E2E | Select a catalog preset. | Inputs fill; source link and verification date shown. |
| `L2-010.6` | E2E | Edit a field after a result, pressing no button. | Result changes within 100 ms. |

### L2-011 — Truth Calculator validation and recovery

Test file: `frontend/src/app/domain/calculator-input.spec.ts`, `frontend/e2e/specs/truth-calculator-validation.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-011.1` | E2E | Enter empty, 0, -1, `abc`, `4,99`, 10000.01 and 1.999. | Message names field and range; field invalid and described by it; no result. |
| `L2-011.2` | E2E | Correct the invalid field. | Message gone, result shown. |
| `L2-011.3` | Unit | Each limit and the value just beyond it for price, weight, count and yield. | First accepted, second rejected; `$` and spaces ignored. |
| `L2-011.4` | E2E | Leave yield empty. | No edible line and no error. |
| `L2-011.5` | E2E | Type `<img src=x onerror=...>` while watching dialogs and console. | Invalid message; nothing executes; no console error. |

## Expected RED

Unit tests run against functions stubbed to return zero. Browser tests fail on the absent radio group and form.

## Recovery paths

Every invalid calculator entry is followed by a correction that clears the message and shows the result.
