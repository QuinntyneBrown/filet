# Memory profile: the page left open with the countdown running

Criterion `L2-053.3` (issue [#036](../issues/036-countdown-and-live-recalculation.md)).

**Result: passes.** Over 10 minutes the JavaScript heap grew by 0.15 MB (limit 5 MB). The countdown text changed 10 times, once a minute, and the list was not touched.

## Method

Production build of 2026-12-26 (the #036 change), served by `tools/build/serve.ts`, headless Chromium 161.0.8219.4 at 1280×800 on Windows 11. The run was driven by a script over the Chrome DevTools Protocol, not by hand in the DevTools window. The page's date started at noon on 2026-12-24 in Toronto and advanced in real time. Each reading forced garbage collection twice and then read `Runtime.getHeapUsage`. Mutation observers on the leaderboard and the countdown counted DOM changes from minute 0. Other work was running on the machine.

| Minute | Heap used (bytes) | Countdown text | Leaderboard mutations | Countdown mutations |
|---|---|---|---|---|
| 0 | 5,551,840 | Ends tonight · 12 h 0 min left | 0 | 0 |
| 2 | 5,603,696 | Ends tonight · 11 h 58 min left | 0 | 2 |
| 4 | 5,612,420 | Ends tonight · 11 h 56 min left | 0 | 4 |
| 6 | 5,640,868 | Ends tonight · 11 h 54 min left | 0 | 6 |
| 8 | 5,678,552 | Ends tonight · 11 h 52 min left | 0 | 8 |
| 10 | 5,704,800 | Ends tonight · 11 h 50 min left | 0 | 10 |

