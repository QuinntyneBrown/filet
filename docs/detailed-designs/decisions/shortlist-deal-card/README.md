# La Mia Lista and shareable deal card

## Overview

A shopper planning a trip keeps offers for later and sends one to someone else.

**La Mia Lista** — shortlist styled as a butcher ticket, holding at most 30 offers on the device

**deal card** — page at `/deal/<offer id>` showing one offer with its provenance

No account exists. The list stays in the browser, and a shared card carries only offer facts.

## Description

### Components

- **`ShortlistStore`** — ordered entries `{id, addedAt}` with a single-step undo, persisted through `DeviceStorage`.
- **`SaveButtonComponent`** — on each offer in the hero, leaderboard, dossier and comparator. Once saved it reads "Saved to La Mia Lista"; pressing it again says the offer is already there. Removal is on the ticket (`L2-026.1`).
- **`ListaPageComponent`** — the ticket at `/lista`.
- **`DealPageComponent`** — the card at `/deal/:id`.
- **`ShareService`** — tries Web Share, then the clipboard, then a selectable text field.
- **`buildShareData(offer, url)`** — pure function for title, text and URL; validity is given in dates.
- **`ManualCopyComponent`** — the dialog holding the selected text.

The build writes a `deal/<id>/index.html` for every offer, so a shared link answers directly.

### Interfaces

| Interface | Contract |
|---|---|
| `ShortlistStore.add(id)` | `'added' \| 'present' \| 'full'` |
| `ShortlistStore.remove(id)`, `undo()` | undo restores the entry at its former position until the next change |
| `ShareService.share(data)` | `'shared' \| 'cancelled' \| 'copied' \| 'manual'` |

`AbortError` from Web Share means cancelled. Any other rejection falls through to the clipboard.

### Data

`filet.v1.lista` holds ids and ISO timestamps with a schema version. Prices are never stored, so a saved offer always shows current catalog facts.

### Failure handling

| Condition | Behaviour |
|---|---|
| Saved offer expired | "Expired <date>"; not shown as current. |
| Saved id absent from catalog | "No longer listed" with remove control. |
| 31st offer | Refused with a message. |
| Sharing and clipboard unavailable | Text shown selected for manual copy. |
| Unknown card id | "Offer not found" and a link to current offers. |

### Security

Share data holds product, store, price with unit, validity, verification date and the card URL only. Route ids are matched against known ids.

### Dependencies

[Offer status](../../catalog/offer-status/README.md), [units](../../pricing/units-calculator/README.md), [device state](../../platform/resilience-states/README.md).

### Test strategy

Playwright stubs `navigator.share` and `navigator.clipboard` with an init script to drive each branch, and grants clipboard read only to check copied text.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-026` | `L1-007` | A butcher-ticket styled shortlist of at most 30 offers, stored on the device. |
| `L2-027` | `L1-007` | Each offer has a card at `/deal/<offer id>` showing store, address, product, `$/kg`, selected unit price, validity, current state, `Verified on <date>` and source link. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

The store owns the list; the share service owns the platform fallbacks.

![C4 component view: La Mia Lista and shareable deal card](diagrams/c4-component.png)

### Class structure

`ShareData` contains no visitor information.

![Class diagram: La Mia Lista and shareable deal card](diagrams/class-structure.png)

### Behaviour — share a deal with fallbacks

Each failure moves to the next method; a cancelled sheet is silent.

![Sequence diagram: share a deal with fallbacks](diagrams/sequence-share.png)
