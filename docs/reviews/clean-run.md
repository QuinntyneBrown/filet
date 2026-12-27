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
