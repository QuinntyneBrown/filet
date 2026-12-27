# Device state, loading, empty and failure states

## Overview

A shopper uses filet on a phone with weak signal and may block browser storage. The feature keeps the site usable and honest in those conditions.

**device state** — the four choices kept in `localStorage`: unit, theme, comparison selection and shortlist

**skeleton** — placeholder shape shown while data loads, containing no digits

**recoverable state** — message that says what happened and offers a next action

## Description

### Components

- **`DeviceStorage`** — the only code that touches `localStorage`. It guards every call, keeps an in-memory copy and reacts to the `storage` event from other tabs.
- **`Codec`** — one per key: decodes the value inside a `{v: 1, value}` envelope. `DeviceStorage` reads all four keys when it is created and rewrites invalid content with the default. A theme of `null` follows the system.
- **`NoticeAreaComponent`** — a dismissible notice naming the keys reset on this visit.
- **`LoadingSkeletonComponent`**, **`LoadErrorComponent`**, **`NoMatchesComponent`**, **`NoCurrentOffersComponent`**, **`OfflineIndicatorComponent`**.
- **`ConnectivityStore`** — signal over `navigator.onLine` and the `online` and `offline` events.
- **Section boundaries** — the catch, list, radar and calculator each sit in an Angular `@boundary`; its `@error` block shows `SectionErrorComponent`, whose "Try again" resets the boundary.
- **`StickerSumComponent`** — on the load-error view, turns one typed price into $/kg with no connection (`L2-046.6`).
- **`prepareForOffline`** — after load, when idle, imports every lazy part so it is there if the connection drops.

### Interfaces

| Interface | Contract |
|---|---|
| `DeviceStorage.read(key, codec)` | value or default |
| `DeviceStorage.write(key, value)` | boolean; never throws |
| `DeviceStorage.watch(key, changed)` | called when another tab changes the value |
| Catalog timeout | 10 s, by aborting the request |

### Data

| Key | Value |
|---|---|
| `filet.v1.unit` | `lb`, `kg` or `100g` |
| `filet.v1.theme` | `light` or `dark` |
| `filet.v1.compare` | up to 3 offer ids |
| `filet.v1.lista` | up to 30 `{id, addedAt}` |

Each value is wrapped with its schema version. No cookie, filter or personal datum is stored.

### Failure handling

| Condition | Behaviour |
|---|---|
| Storage throws or quota | In-memory values continue; one notice says choices will not be saved; later writes are still attempted. |
| Corrupt value | That key resets and is rewritten; the notice names it. |
| 404, 500, network, bad JSON, 10 s | Load-error view with "Retry" and no price. |
| Offline at load | Offline message; one automatic retry on `online`. |
| Offline after load | Indicator; loaded data stays usable. |
| Section exception | That section shows a message; others work. |

There is no service worker (assumption A-12).

### Security

Stored text is untrusted: the codec accepts only the listed shapes. Failure logs omit stored content.

### Dependencies

[Catalog repository](../../catalog/catalog-validation/README.md). Every persisting feature depends on this one.

### Test strategy

Unit tests cover codecs. Playwright uses init scripts to make storage throw and request interception to hold, fail or corrupt the catalog. A section fault is injected into the running production build by breaking a browser API that only that section uses, so no test-only code ships.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-039` | `L1-012` | Only unit, theme, comparison selection and shortlist are stored, in `localStorage` under keys beginning `filet.v1.`. Filters and sort are not stored. |
| `L2-040` | `L1-012` | Storage unavailable or full. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-041` | `L1-012` | Corrupted or outdated stored state. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-043` | `L1-013` | Loading state. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-044` | `L1-013` | Empty and no-match states. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-046` | `L1-013` | Load failure, offline and retry. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Features reach storage only through `DeviceStorage`.

![C4 component view: Device state, loading, empty and failure states](diagrams/c4-component.png)

### Class structure

A codec owns the default and limits of one key.

![Class diagram: Device state, loading, empty and failure states](diagrams/class-structure.png)

### Behaviour — fail to load and recover

The error state shows no price and retries without reloading the page.

![Sequence diagram: fail to load and recover](diagrams/sequence-retry.png)

### Behaviour — repair stored state

A bad value resets alone and is rewritten, so the notice does not repeat.

![Sequence diagram: repair stored state](diagrams/sequence-repair.png)
