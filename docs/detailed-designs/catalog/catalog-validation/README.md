# Catalog schema, validation and delivery

## Overview

filet is a static website that shows salmon prices near the postal code `L5A 4E6`. It has no server, so every fact on screen comes from one file published with the site.

**catalog** — versioned JSON document holding the audited stores, salmon offers, anchor point and regional notes

**offer** — one advertised salmon price for one product at one store

**source file** — committed, human-verified JSON from which the catalog is built

This feature covers the catalog's shape, the commands that build and check it, the way the browser fetches it, and the browser's own defence against a bad record. The initial source file is transcribed from the research data set `docs/research/filet-v1/r01-l5a-salmon-market/verified-prices.json`. Every other feature reads the catalog through this one.

## Description

### Components

- **`data/catalog.source.json`** — human-edited source file. A person adds a fact only after checking its source.
- **`data/catalog.schema.json`** — JSON Schema (draft 2020-12), with `additionalProperties: false` on every object.
- **`tools/catalog/build.ts`** — reads the source file, sorts stores and offers by id, writes keys in schema order and emits `frontend/public/data/catalog.<sha8>.json` and `catalog-manifest.ts` (the hashed file name). It fetches nothing and fills nothing.
- **`tools/catalog/validate.ts`** — runs the schema, then the cross-record checks of `L2-034`, and exits non-zero with one line per failing record.
- **`tools/catalog/check-links.ts`** — optional command that reports HTTP status per source URL. Its output states that no price was re-verified.
- **`CatalogRepository`** — Angular service that fetches the hashed file, checks the major version and exposes `state` as a signal.
- **`parseCatalog`** — pure function that turns unknown JSON into a `Catalog` plus a list of rejected records. It is a small hand-written guard, so the schema validator library is not shipped to the browser.

### Interfaces

| Interface | Contract |
|---|---|
| `npm run catalog:build` | Source file to hashed catalog and manifest. Identical input gives identical bytes. |
| `npm run catalog:validate -- --date <YYYY-MM-DD>` | Exit 0 or 1. Prints counts of current, ends-today, expired, upcoming and stale offers. `npm test` runs it. |
| `npm run catalog:links` | Optional, network only. |
| `CatalogRepository.state` | `Signal<{kind:'loading'} \| {kind:'ready'; catalog; rejected} \| {kind:'error'; reason}>` |
| `CatalogRepository.reload()` | Repeats the request without a page reload. |

### Data

| Object | Fields |
|---|---|
| `metadata` | `edition`, `schemaVersion` (`major.minor`), `verifiedDate`, `verifiedAt`, `currency` (`CAD`), `constants` |
| `anchor` | `postalCode`, `lat`, `lon` |
| `stores[]` | `id`, `name`, `chain`, `status`, `city`, `inMississauga`, `address`, `phone`, `hours` or null, `holidayNote`, `flyerCycle`, `counterType`, `tips`, `coordinates`, `drivingKm`, `driveMin`, `transitMin`, `transitRoute`, `auditNote`, `sourceUrls[]`, `verifiedDate` |
| `offers[]` | `id`, `storeId`, `productName`, `species`, `speciesConfirmed`, `harvest`, `format`, `freshness`, `origin` or null, `price`, `basis` (`lb`, `kg`, `100g`, `pack`, `unweighed`), `advertisedUnit`, `packageGrams` `{min,max}` or null, `window` `{from,to}` or null, `verification`, `verifiedAt`, `sourceUrl`, and the optional `loyaltyPrice`, `memberCondition`, `printedMetric`, `proofImage`, `yield` `{percent, sourceNote, sourceUrl?}`, `caveat`, `recordedNormalized` |
| `notes[]` | `id`, `storeName`, `storeId` or null, `text` |

`species` is one of `atlantic`, `coho`, `chinook`, `sockeye`, `pink`, `pinkPacific`, `pacificUnnamed`, `steelhead`. `format` is one of the 13 values in the research data, from `fresh_fillet_skin_on` to `whole_dressed`. `verifiedDate` on a store is the date of its audit. No field stores a status that depends on the current date.

A minor version adds optional fields only. The browser guard ignores fields it does not know, so a higher minor version loads (`L2-038`). The build schema stays strict.

### Failure handling

| Condition | Behaviour |
|---|---|
| Schema or cross-record failure at build | `validate` exits 1 and names record and field; the build stops. |
| One invalid offer at run time, including a missing store (the home view shows the notice itself until a `NoticeService` is needed by a second cause) | The offer is excluded before any calculation, and `NoticeService` reports "1 offer could not be shown". |
| Invalid metadata, anchor or major version | `state` becomes `error`; the load-error view of [resilience and states](../../platform/resilience-states/README.md) appears. |
| Invalid store | The store and its offers are excluded and counted. |

### Security

Catalog text is untrusted. Templates bind it with interpolation only, and no component uses `innerHTML` or bypasses Angular sanitisation. The build schema rejects a non-`https` URL. In the browser, `parseCatalog` keeps the record but nulls that URL, so no link is rendered and the view reads "Source link unavailable" (`L2-056`). The browser requests only the same-origin catalog file.

### Dependencies

- The research data set of 2026-12-24.
- Time status from [offer status](../offer-status/README.md) for `validate --date`.
- Conversions from [units and calculator](../../pricing/units-calculator/README.md) and scores from [Il Taglio](../../pricing/il-taglio/README.md), which the validator imports rather than reimplements.
- Development packages `ajv` and `ajv-formats`, pinned in the lockfile. The commands are TypeScript run directly by Node 22, which strips the types.

### Test strategy

Script tests run the real commands against temporary copies of the source file. Unit tests cover `parseCatalog`. A parity test feeds each invalid fixture to both the schema and `parseCatalog` and asserts that both reject it, except unknown fields and non-`https` URLs, which the browser handles by dropping the link. Browser tests serve altered catalogs through request interception against the running build.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-031` | `L1-009` | A JSON Schema, versioned `major.minor`, defines the catalog: metadata (edition, schema version, verified date and time, currency, constants), anchor, stores, offers and regional notes. Required per offer: id, store id, product name, species, harvest method, format, freshness state, origin or null, advertised price and unit, package grams where the unit is a pack, validity window or null, verification status and time, `https` source URL. Optional facts (loyalty price, member condition, printed metric, proof image, yield with source, species-confirmed flag, caveat) are explicit fields. Derived values that depend on the date (status, "expires tonight") are not stored. |
| `L2-034` | `L1-009` | One documented command builds the catalog from a committed, human-verified source file; another validates it. Neither scrapes, guesses or fills values. |
| `L2-035` | `L1-009` | No invented or unsupported facts. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-038` | `L1-011` | The app reads the catalog as a same-origin static JSON file. |
| `L2-045` | `L1-013` | The build fails on an invalid catalog (L2-034). The app still defends itself against one. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

The two Node scripts run at build time. `CatalogRepository` and `parseCatalog` run in the browser.

![C4 component view: Catalog schema, validation and delivery](diagrams/c4-component.png)

### Class structure

`Offer` refers to `Store` by id. `parseCatalog` returns accepted and rejected records together.

![Class diagram: Catalog schema, validation and delivery](diagrams/class-structure.png)

### Behaviour — load the catalog

The repository fetches the hashed file, checks the major version and filters invalid records before any consumer sees them.

![Sequence diagram: load the catalog](diagrams/sequence-load.png)

### Behaviour — build and validate

The build command is deterministic, and validation names every failing record.

![Sequence diagram: build and validate](diagrams/sequence-build.png)
