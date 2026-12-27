# WebMCP salmon tools

## Overview

A compatible browser can ask the open Filet tab for current prices. The static site hosts no agent service. The browser controls discovery and access.

## Description

An Angular application initializer registers independent tools with the page lifetime. Unsupported browsers and rejected registrations leave navigation and catalog loading intact. Each invocation validates a closed argument schema and reads the latest repository state. A loading or failed catalog produces a retryable status. No tool accepts a URL or reads back the shopping list.

- `search_salmon_offers` accepts optional confirmed species group, cut, harvest, freshness, store ID, sort order (price, price-high or drive; price-high runs from the highest cost per kg down), maximum driving kilometres from L5A 4E6 and pagination (offset and limit). It filters ranked entries and returns the total before truncation.
- `compare_salmon_offers` accepts two or three distinct offer IDs from search. All must still rank. The comparator identifies every lowest 170 g cost as bought.
- `save_salmon_offer` takes one ID. A native confirmation uses only catalog details. Rechecking eligibility and cancellation before writing protects a shopper crossing a flyer boundary. ShortlistStore owns deduplication, capacity, storage fallback and visible feedback.

Both reads use the same Toronto clock, price conversion, conditions and source evidence as the board. Invalid input is never echoed. A fresh call recovers after catalog retry.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|---|---|---|
| [L2-060](../../../specs/L2.md#l2-060-webmcp-salmon-tools) | L1-002 | A shopper can search and compare ranked offers and approve a shortlist addition through WebMCP. |

[Acceptance scenarios](acceptance-tests.md)

## Diagrams

### Context

![context](context.png)

[Source](context.puml)

### Containers

![containers](containers.png)

[Source](containers.puml)

### Components

![components](components.png)

[Source](components.puml)

### Classes

![classes](classes.png)

[Source](classes.puml)

### Registration

![registration](registration.png)

[Source](registration.puml)

### Read

![read](read.png)

[Source](read.puml)

### Save

![save](save.png)

[Source](save.puml)
