# Acceptance test design — La Mia Lista and shareable deal card

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Leaderboard.save(store, product)`, `ListaPage.items()`, `ListaPage.remove(store)`, `ListaPage.undo()`, `ListaPage.emptyLink()`, `DealPage.field(label)`, `DealPage.share()`, `DealPage.manualText()`, `DealPage.notFound()`.

## Test data

Fixture catalog; a seeded 30-entry list; a stored unknown id; the expired T&T offer.

## Scenarios

### L2-026 — La Mia Lista shortlist

Test file: `frontend/e2e/specs/lista.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-026.1` | E2E | Add an offer and activate again. | Appears once; control shows saved; change announced. |
| `L2-026.2` | E2E | Remove, then Undo. | Leaves and returns in place. |
| `L2-026.3` | E2E | Add three and reload. | Same order. |
| `L2-026.4` | E2E | Seed an offer and set a clock after its window. | "Expired <date>". |
| `L2-026.5` | E2E | Seed an unknown id and remove it. | "No longer listed" line, then gone. |
| `L2-026.6` | E2E | Seed 30 and add one. | Refusal message; 30 remain. |
| `L2-026.7` | E2E | Open an empty list. | Explanation and a working link to the leaderboard. |

### L2-027 — Shareable deal card

Test file: `frontend/e2e/specs/deal-card.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-027.1` | E2E | Stub Web Share and capture the argument. | Product, store, price with unit, validity, date and URL; nothing about the visitor. |
| `L2-027.2` | E2E | Remove Web Share; then make it reject. | Clipboard holds the text; "Copied" announced. |
| `L2-027.3` | E2E | Remove Web Share and deny clipboard. | Text field shown with its content selected. |
| `L2-027.4` | E2E | Web Share rejects with `AbortError`. | No error or message. |
| `L2-027.5` | E2E | Open the card of an expired offer. | States it expired and the date. |
| `L2-027.6` | E2E | Goto `/deal/unknown`. | "Offer not found" and a link to current offers. |

## Expected RED

With `/lista` and `/deal/:id` rendering headings only, ticket and card assertions fail.

## Recovery paths

Undo restores a removed offer. A failed share still leaves the text available. An unknown card links back to current offers.
