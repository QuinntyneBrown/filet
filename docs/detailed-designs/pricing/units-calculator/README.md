# Unit prices and Truth Calculator

## Overview

Grocers advertise salmon per pound, per kilogram, per 100 g or per pack, which hides the cheapest choice. filet shows every price in one chosen unit and converts any flyer price on request.

**unit price** — price of a fixed weight, shown as `$/lb`, `$/kg` or `$/100g`

**price basis** — the unit in which the retailer advertised the price

**Truth Calculator** — form that turns a typed flyer price into unit prices and a cost per 170 g serving

The conversion functions are shared by every view, the calculator and the catalog validator.

## Description

### Components

- **`Rational`** — exact fraction on `bigint`, with addition, multiplication, division, comparison and one `roundHalfUp(places)`.
- **`pricePerKg(price, basis, grams)`** — applies the basis table of `L2-009` and returns a `Rational` or `null`.
- **`convert(perKg)`** — returns `perKg`, `perLb`, `per100g` and `perServing`, unrounded.
- **`formatCad(value)`** — the only rounding and formatting step.
- **`UnitStore`** — signal holding `'lb' | 'kg' | '100g'`, default `'kg'`, persisted through [device state](../../platform/resilience-states/README.md).
- **`UnitSwitcherComponent`** — `role="radiogroup"` of buttons in the header, as the design system draws it: one tab stop, and the arrow keys move the choice. A polite live region names the new unit.
- **`UNIT_NAMES`** — how each unit is written on a control, after a price and aloud. Views format their own price from the exact `$/kg`.
- **`TruthCalculatorComponent`** — signal form in the `#calculator` section, with a result that updates on each change. `calculatorPresets` takes its two examples from the catalog: the smallest current fresh pack and the latest whole fish.
- **`parseCalculatorField(kind, text)`** — pure parser returning a value or a range message.

### Interfaces

| Interface | Contract |
|---|---|
| `pricePerKg(price: string, basis, grams?: number)` | `Rational \| null` |
| `calculate(input: CalcInput)` | `{perKg, perLb, per100g, perServing, ediblePerKg}`, formatted; `ediblePerKg` is null without a yield |
| `compareToHero(perKg, hero)` | `{direction: 'higher' \| 'lower' \| 'the same'; delta; percent}`, on cent-rounded values; built with the hero in #036 |
| `UnitStore.unit`, `UnitStore.set(unit)` | signal and setter |

### Data

Prices enter as decimal strings or two-decimal numbers and become integer cents. `1 lb` is the fraction `45359237/100000000` kg. A pack range uses `min`. A rounded value is never an input to another conversion. A preset fills the form from a catalog offer and shows that offer's source and verification date.

### Failure handling

| Condition | Behaviour |
|---|---|
| Unweighed basis | `null`; the view shows "Weight varies — check counter label". |
| Invalid field | Inline message with field name and range, `aria-invalid`, `aria-describedby`, and no result. |
| No current hero | The comparison line is omitted. |

### Security

Calculator input is parsed by a strict pattern and is never evaluated or rendered as markup. Input is not stored.

### Dependencies

[Catalog](../../catalog/catalog-validation/README.md) for presets and [Catch of the Week](../../discovery/catch-of-the-week/README.md) for the hero comparison.

### Test strategy

Unit tests cover the arithmetic exhaustively, including a sweep of every weighed fixture offer against the recorded values. Playwright covers the switcher and calculator journeys. A performance test loads a 200-offer variant under 4× CPU throttling through the Chrome DevTools Protocol.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-008` | `L1-003` | One control selects `$/lb`, `$/kg` or `$/100g` for the whole interface. The default is `$/kg` (A-09). All prices use `font-variant-numeric: tabular-nums` and right-aligned numeric columns. |
| `L2-009` | `L1-003` | Constants: `1 lb = 0.45359237 kg` exactly; `100 g = 0.1 kg`; serving `= 170 g`. No other conversion constant is used. **Price basis** comes from the advertised unit: For per-lb, per-kg and per-100g prices, any recorded package weight is a typical size and is **not** used. Where a pack weight is a range, the smallest weight is used and the range is shown. From unrounded `$/kg`: `$/lb = $/kg × 0.45359237`, `$/100g = $/kg ÷ 10`, `$/170g = $/kg × 0.17`. Each output is rounded once, half-up to cents, at display. A rounded value is never converted again. Arithmetic is exact to the half-cent (decimal or scaled-integer), not subject to binary floating-point drift. Currency is shown as `$1,234.56`. (The accompanying table is in `L2.md`.) |
| `L2-010` | `L1-003` | The calculator accepts a price and one basis: per lb, per kg, per 100g, per pack (pack grams), or per fillets (count and grams each). An optional edible yield percentage gives the cost of edible fish. It uses L2-009 and shows `$/kg`, `$/lb`, `$/100g` and cost per 170g. |
| `L2-011` | `L1-003` | Limits: price `0.01`–`10000.00` with at most two decimals; weight `1`–`100000` g; count a whole number `1`–`100`; yield `1`–`100`. A leading `$` and surrounding spaces are ignored. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

All arithmetic sits in one pure module that the components call.

![C4 component view: Unit prices and Truth Calculator](diagrams/c4-component.png)

### Class structure

`Rational` is the only numeric type used for money.

![Class diagram: Unit prices and Truth Calculator](diagrams/class-structure.png)

### Behaviour — switch units

One signal change updates every visible price without a request.

![Sequence diagram: switch units](diagrams/sequence-switch.png)

### Behaviour — calculate and correct an input

An invalid field shows its range and no result; correcting it restores the result.

![Sequence diagram: calculate and correct an input](diagrams/sequence-calculate.png)
