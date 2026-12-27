# Slice reports (L2-058.4)

Manual review, 2026-12-27: each completed slice in [docs/issues/](../issues/README.md) was read for a failing run before the code and passing and regression runs after. Most issues carry it in their Verification, Result or Notes section.

`#034`, `#035`, `#040`, `#041`, `#044` and `#045` recorded no complete failing run. Nothing was written from memory. Instead the run was **reproduced after the fact**: the revision before the slice's commit was exported to a temporary folder, the slice commit's `frontend/e2e/` was laid over it, it was built, and the slice's browser specs were run. Tests that passed there cover behaviour delivered by earlier slices. Unit specs were not replayed, because on the older tree they stop at a missing import. This is a reconstruction, not the original report.

| Slice | Code before (commit) | Specs from | Failed | Passed (earlier behaviour) | Passing and regression after |
|---|---|---|---|---|---|
| #034 | `7f6dfa0` | `d45c745`: hero-selection, empty-states | 14 | 2 | Full suite, see [clean run](clean-run.md) |
| #035 | `d45c745` | `fe8aa95`: hero-content, hero-saving, invalid-records, leaderboard-coverage, responsive, unit-switcher | 21 | 13 | Same |
| #040 | `820f812` | `1f351a3`: compare-selection | 16 | 0 | Same |
| #041 | `1f351a3` | `8e52bbc`: compare-content, compare-selection, responsive | 20 | 6 | Same |
| #044 | `2f602d9` | `0bc741d`: price-basis, provenance, stale-warnings, unsupported-facts | 13 | 11 | Same |
| #045 | `0bc741d` | `2817c16`: guide, direct-paths | 14 | 2 | Same. Reproduced later the same day (#058) |
