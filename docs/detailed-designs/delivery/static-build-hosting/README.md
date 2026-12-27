# Static build, hosting, performance and security

## Overview

filet ships as plain files that any static host can serve. This feature defines how those files are produced and the limits they respect.

**route copy** — copy of `index.html` placed at a route path so a static server answers a direct request

**budget** — upper limit on compressed transfer size or timing

**Content Security Policy** — browser rule listing where a page may load from

Nothing is deployed and no DNS record is changed by this work.

## Description

### Components

- **Angular application builder** — production build of `frontend/` with no server rendering entry.
- **`tools/build/postbuild.ts`** — writes route copies for `/guide`, `/lista`, `/compare`, `/chat`, every `store/<id>/` and every `deal/<id>/`, and `404.html`. It names the catalog, the stylesheet and the application script ahead of the blocking theme script, so none of them waits a round trip for it (`L2-052.2`).
- **`public/`** — `CNAME` (`filet.to`), `.nojekyll`, catalog, fonts, proof images and `theme-init.js`.
- **`tools/build/serve.ts`** — test server with compression, `404.html` for unknown paths and no rewrite rule.
- **`tools/build/budgets.ts`** — sums compressed transfers by type and fails naming the budget.
- **`tools/build/secrets.ts`** — scans repository and output for keys, tokens, passwords and private email addresses.
- The comparator, shortlist, deal card, guide and chat are lazy routes. The radar uses viewport deferral. After page load, `prepareForOffline` schedules the lazy modules for idle time. A shopper can open Chat or Guide before that work starts. Once the modules have arrived, navigation works offline without another script request (L2-046.4, L2-053.2). Guide illustrations that have never been viewed still need a connection.
- The first render waits up to 100 ms for the preloaded catalog, so the catch is normally in the first paint; a slower catalog shows the loading skeletons (`L2-043`, `L2-052`).
- The leaderboard is built after the catch: once the web fonts are in (or after 1.5 s), in separate tasks for the offers, the filter controls and every two rows, so that no task blocks a mid-range phone for long (`L2-052.2`). `data-drawn` marks a finished list. A request for the lapsed offers or the calculator made before then is kept until its target exists.

### Interfaces

| Command | Result |
|---|---|
| `npm ci && npm run build` | static output in `dist/` |
| `npm run serve` | serves `dist/` as a static host would |
| `npm run test:budgets`, `test:perf`, `test:secrets`, `test:audit` | part of `npm test` |

The policy in `index.html`: `default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'`. Critical-CSS inlining is disabled, because it adds an inline event handler the policy blocks. `manifest-src` is listed for the web app manifest that carries the maskable icons.

**As built (B01).** `postbuild.ts` writes `404.html` and the `/guide`, `/lista` and `/compare` copies; the `store/<id>/` and `deal/<id>/` copies follow with the catalog and the views that need them. `CNAME`, `.nojekyll`, `theme-init.js`, brand icons and `site.webmanifest` are in `frontend/public/`. `npm run fonts:subset` cuts the design-system fonts to the characters and axis ranges filet uses (97 KB in all); it is run by hand when a font changes and its result is committed.

### Data

Output contains application files, the hashed catalog, fonts, images and proof images. Route copies are derived from the catalog ids, so a new offer gets its path at the next build.

### Failure handling

A postbuild or budget failure exits non-zero and stops the build. An unknown path returns `404.html`, which starts the application and shows "Page not found". An unknown `/store/<id>` or `/deal/<id>` reaches the same file, and the router shows the specific not-found view.

### Security

There is no account, form post, upload or admin route. Dependencies are locked and audited. A meta policy cannot set `frame-ancestors`; response headers depend on the host, which is `<TO SUPPLY>`. External links carry `rel="noopener noreferrer"` and no visitor data.

### Dependencies

[Catalog build](../../catalog/catalog-validation/README.md). Self-hosted fonts `<TO SUPPLY>`. The audit command needs network access to the package registry.

### Test strategy

Script tests inspect the output. Playwright runs against `serve.ts`. Performance runs use a throttled mobile profile through the DevTools Protocol, median of 5 runs, separate from functional specs. One criterion is a recorded manual profile.

The [acceptance test design](acceptance-tests.md) holds one scenario for each acceptance criterion of this feature.

## Requirements

| L2 ID | Refines (L1) | Requirement |
|-------|--------------|-------------|
| `L2-036` | `L1-011` | Static production build. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-037` | `L1-011` | Custom domain and direct paths. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-052` | `L1-016` | Measured on the production build with compression, on a mid-range mobile profile (1.6 Mbps down, 150 ms round trip, 4× CPU slowdown, empty cache), as the median of 5 runs. |
| `L2-053` | `L1-016` | Interaction performance. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-054` | `L1-017` | The site is public and read-only, so there is nothing to authenticate or authorize (A-13). |
| `L2-055` | `L1-017` | Privacy and third parties. The obligation is stated by the acceptance criteria in `L2.md`. |
| `L2-056` | `L1-017` | Untrusted input and content security. The obligation is stated by the acceptance criteria in `L2.md`. |

Specification: [L2 requirements](../../../specs/L2.md).

## Diagrams

The system context and container views are shared by every feature and are in the [design index](../../README.md), so this page starts at component level.

### Components

Build scripts act on the output; the test server stands in for the host.

![C4 component view: Static build, hosting, performance and security](diagrams/c4-component.png)

### Class structure

Budgets are data, so each failure names its limit.

![Class diagram: Static build, hosting, performance and security](diagrams/class-structure.png)

### Behaviour — build and serve a direct path

Route copies let a server without rewrites answer every known path.

![Sequence diagram: build and serve a direct path](diagrams/sequence-build.png)
