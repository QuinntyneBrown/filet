# Side-by-side deal comparator

## Overview

Two deals often differ in more than price. The **comparator** places two or three offers side by side on the facts that decide a purchase.

**serving cost** — price of 170 g as bought

**edible yield** — sourced share of a purchase that can be eaten, published only for some products

A shopper selects offers from any list. The selection is remembered on the device.

## Description

### Components

- **`CompareStore`** — ordered list of at most three offer ids, persisted through `DeviceStorage`. Once the catalog has loaded it drops ids no longer listed; a failed load keeps them.
- **`ToastStore`, `ToastsComponent`, `ToastComponent`** — confirmation (leaves after 8 s) and refusal (assertive, stays). A modal dialog holds its own outlet.
- **`CompareButtonComponent`** — toggle on each offer, with `aria-pressed`.
- The count beside **Compare** in the header and tab bar serves as the compare bar.
- **`ComparePageComponent`** — table with one column per offer and one row per attribute.
- **`buildComparison(entries)`**, **`call(entries)`**, **`servingCents`**, **`edibleServing`** (`domain/compare.ts`) — the lowest serving cost and who has it, the offer the verdict names, and the two costs.
- **`VerdictComponent`**, **`ComparisonTableComponent`** — draw what the page has worked out.

### Interfaces

| Interface | Contract |
|---|---|
| `CompareStore.add(id)` | `'added' \| 'full' \| 'present'` |
| `CompareStore.remove(id)`, `clear()`, `ids` | |
| `buildComparison(entries)` | `{lowest; cheapestIds}`; equality on cent-rounded serving cost |
| `call(entries)` | `{winner; next; cents; less}` or null with fewer than two current, confirmed, weighed offers |

Below 768px each attribute is a row heading followed by the offers' values stacked, so no horizontal scroll occurs.

### Data

Stored value: `filet.v1.compare` holding offer ids and a schema version. Edible cost is `serving cost ÷ (yield ÷ 100)` and is computed only when the offer has a sourced yield. The only figure, about 62% for the Nations whole salmon, is a research estimate; `sourceNote` says so, and no flyer is credited with it. The Truth Calculator fills in only yields that have a source URL.

### Failure handling

| Condition | Behaviour |
|---|---|
| Fourth offer | "Compare up to 3 offers. Remove one first."; selection unchanged. |
| One offer | Asks for at least one more. |
| Stored id no longer listed | Dropped with a notice. |
| Lapsed or upcoming offer | Column carries its label; "Not rated". A lowest price among them is marked in words, without the salmon fill. |
| Catalog fails to load | Error and Retry; the selection is kept. |

### Security

Stored ids are compared with catalog ids and are otherwise discarded.

### Dependencies

[Il Taglio](../../pricing/il-taglio/README.md) and [device state](../../platform/resilience-states/README.md).

### Test strategy

Unit tests cover `buildComparison`. Playwright covers selection limits, focus, reload and narrow layout.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-024` | `L1-007` | Comparator selection. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-025` | `L1-007` | Comparator content. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Only ids are held; values are always read from the current catalog.

![C4 component view: Side-by-side deal comparator](diagrams/c4-component.png)

### Class structure

`Comparison` is derived on demand and never persisted.

![Class diagram: Side-by-side deal comparator](diagrams/class-structure.png)

### Behaviour — select, overflow and remove

The store refuses a fourth offer and leaves the selection unchanged.

![Sequence diagram: select, overflow and remove](diagrams/sequence-select.png)
