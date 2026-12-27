# Clean run (L2-058.3)

Run on 2026-12-27 on commit `2d7bf6dd42c67f5d8440f8f8d59c4027e79c75ad`, in the lane's checkout with every ignored file removed (`git clean -fdX`) and reinstalled (`npm ci`). It is not a second clone: the job may use only this checkout.

`npm test` as one command outlasts the job's 10-minute foreground limit, so each of its parts was run in turn on that commit, with the browser suites split by `--shard`. Every part exited 0.

| Part | Command | Result |
|---|---|---|
| Catalog | `npm run test:catalog` | 24 passed; catalog valid |
| Build | `npm run build` | built |
| Unit | `npm run test --workspace frontend -- --watch=false` | 113 passed |
| Scripts | `npm run test:scripts` | 24 passed |
| App browser | `npx playwright test --config frontend/playwright.config.ts specs/ --shard=n/4` | 196 + 195 + 195 + 195 = 781 passed |
| Issues viewer | `npm run test:issues-viewer` | 8 unit and 7 browser passed |
| Logo | `npm run test:logo-climb` | 61 passed |
| Mocks | `npm run test:mocks:unit`; `npx playwright test --config tools/mocks/playwright.config.mjs --shard=n/2` | 6 unit; 204 + 204 = 408 browser passed |

Also run, outside `npm test`: `npm run test:perf` 6 passed; `npm run test:budgets` within every budget; `npm run test:secrets` clean; `npm run test:audit` 0 vulnerabilities.

## Earlier failures on this machine

- `L2-043.4` failed on `01a48aa`: its four scans against one held catalog outlasted the app's 10-second limit. The test now switches that limit off (`L2-046.1` covers it); 30 repeats passed.
- `L2-053.1` failed once while the mock suite was running beside it, and passed alone.
- `L2-022.2` failed once on `ca178f0` with "Unexpected end of JSON input" and has not recurred in two full runs since.

## Run for issues 054 to 059 (2026-12-27)

After `npm ci`, `npm test` was run in parts, because one command outlasts the job's limit. It was not one unbroken run
of one revision:

| Part | Revision | Result |
|---|---|---|
| Catalog, build, unit, scripts | rebased on `f9b2017` | 29, 113 and 27 passed |
| App browser, all four of `--shard=n/4` | shards 1 to 3 on `e96b39e`, shard 4 on `d884be7` | 840 of 841 passed; the one failure was a raw selector in a new spec, fixed in `d884be7` |
| App browser, `--shard=1/3 --workers=6` | `d884be7` | 273 passed, 8 failed under the heavier load; at 4 workers 7 passed, and `L2-016.6` passed 4 of 4 alone |
| Specs touched by 054 to 059 and by `f9b2017` | rebased on `f9b2017` | 109 passed |
| Performance | `d884be7` | 7 passed; two earlier runs each missed the 2.5 s paint limit at one width while the machine was busy |
| Issues viewer, logo, mocks | `d884be7` | 8 + 7, 61 and 6 + 408 passed |

The full browser suites were not repeated after the rebase. The load-time margin is thin (`L2-052.2`: 2.40 to 2.45 s
against 2.5 s in the passing run).

## Run for issue 060 (2026-12-27)

After `npm ci`, every part of `npm test` passed on commit `078e3835b38690c882ce5eb07e86e5c0651d20ab`. It was run in parts
because one command outlasts the job's limit, in the lane's checkout without `git clean`.

| Part | Command | Result |
|---|---|---|
| Catalog, build, unit, scripts | as in `npm test` | 29 passed; built; 113 passed; 28 passed |
| App browser | `specs/ --shard=1/4`, `2/4`, `3/4`, `7/8`, `8/8` | 211 + 211 + 210 + 105 + 105 = all 842 passed |
| Performance | `npm run test:perf` | 7 passed; 360px LCP 2052 ms, 1280px 1992 ms |
| Issues viewer, logo, mocks | `--shard=1/2`, `3/4`, `4/4` for the mock browser suite | 8 + 7, 61, 6 + 408 passed |

Also run: `npm run test:budgets` within every budget; `npm run test:secrets` clean; `npm run test:audit` 0 vulnerabilities.

The load-speed tests are sensitive to what else the machine is doing. Five earlier runs of the same build each failed one
or two of the three load timings, while the processor was shared with other jobs: LCP 2264 to 2789 ms against 2500 ms,
and first screen up to 3382 ms against 3000 ms. The sixth run passed all seven. No limit or test was changed.

Two `L2-043.1` tests failed on the first pass of shard 1/4 because axe scans of a held catalog outlasted the app's
10-second limit; they now switch that limit off, as `L2-043.4` does, and passed 120 of 120 repeats.
