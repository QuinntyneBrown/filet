# Buyer's guide, provenance and stale warnings

## Overview

Trust in a price depends on seeing where it came from. This feature covers the proof attached to every offer, the warnings when data ages and the editorial guide to buying salmon.

**provenance** — verification date, source link, proof image and access notes of an offer

**lapsed offer** — expired or stale offer

**global stale banner** — persistent message that the data needs checking

The guide is original copy. It states nothing about food safety without a named source.

## Description

### Components

- **`ProofButton`** and **`PriceSource`** — each view keeps its own "Verified on <date>" line and source link and adds a "Proof" control. It opens one lazy dialog with the stamp, advertised price, arithmetic, check date, catalog notes, proof image and source link.
- **`StaleBadgeComponent`** — icon plus "Expired <date>" or "Stale — verified <date>".
- **`LapsedToggleComponent`** — states how many lapsed offers exist and reveals them.
- **Old-data banner** — part of `NoticeArea` in the app shell, shown when no offer is current or the catalog is more than 7 days old (`isCatalogStale`). It cannot be dismissed.
- **`GuidePage`** — lazy route `/guide`: cut chart and dated availability lines from the catalog, a table of contents and one section per topic from typed content in `guide.content.ts`. The topics read even when the catalog cannot be loaded.

### Interfaces

| Interface | Contract |
|---|---|
| `ProofButton` | inputs `offerId`, `subject` |
| `isCatalogStale(verifiedDate, offers, now)` | boolean |
| `GuideSection` | `{id; heading; paragraphs; sources: {name; url; retailer?: string}[]; verifiedDate?}` |

### Data

Provenance fields come from the offer. Proof images are crops of the research screenshots that show the price text without retailer logos or artwork, because `L2-050` forbids those. They are kept in `public/proof/` and load only when the disclosure opens. An offer whose screenshot cannot be cropped that way has no `proofImage`. Whether unbranded crops satisfy `L2-029`, or full screenshots get a recorded exception, is an open product-owner decision. Guide content is compiled into the lazy chunk. Safety statements each carry their named source (Health Canada, or the retailer for its own claim) in `guide.content.ts`.

### Failure handling

A missing proof image path shows "No proof image". Offline, an unloaded image shows "Proof image unavailable offline". An image that fails to load shows the same text and keeps the source link. A login-gated or in-store source shows the catalog note.

### Security

Source links are `https` only, with `rel="noopener noreferrer"`. Proof images are same-origin. Guide content is static text bound by interpolation.

### Dependencies

[Offer status](../../catalog/offer-status/README.md). Guide copy and named sources from the content owner.

### Test strategy

Playwright checks provenance in each of the six offer views, the lapsed toggle, the banner at fixed dates and the guide structure. A content test fails when a safety paragraph has no source.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-028` | `L1-008` | An original guide at `/guide` covering Sockeye, Chinook/King, Coho, Atlantic, Steelhead, sashimi-grade, whole dressed, smoked/lox and frozen packs: cuts, yield, freshness cues and counter questions. |
| `L2-029` | `L1-008` | Verification provenance on every offer. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-030` | `L1-008` | Stale and expired warnings. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Provenance and badges are shared components, so no view can present an offer differently.

![C4 component view: Buyer's guide, provenance and stale warnings](diagrams/c4-component.png)

### Class structure

`GuideSection` keeps each statement next to its sources.

![Class diagram: Buyer's guide, provenance and stale warnings](diagrams/class-structure.png)

### Behaviour — warn about lapsed data and open proof

Lapsed offers stay hidden until requested; proof loads on demand.

![Sequence diagram: warn about lapsed data and open proof](diagrams/sequence-provenance.png)
