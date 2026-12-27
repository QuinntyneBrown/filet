# 061 — Expose salmon offers through WebMCP

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #059

## Goal

Let a shopper use a compatible browser assistant to find and compare current offers and approve a pick for La Mia Lista.

## Dependencies

- [#059 — Assert every criterion clause](059-assert-every-criterion-clause.md)

## Requirements

- [L2-060](../specs/L2.md#l2-060-webmcp-salmon-tools) — WebMCP salmon tools

## Design

- [Detailed design](../detailed-designs/discovery/webmcp/README.md)

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns N/A — no new application screen
- [x] 4. HTML mocks N/A — approval uses a native browser dialog
- [x] 5. Design system N/A — existing list and feedback use existing tokens
- [x] 6. Detailed design written
- [x] 7. Acceptance tests written and failing, then passing with npm test green
- [x] 8. Status and journey updated and pushed to main

## Notes

J02 began this slice at 12 of 14 days complete (86%).

### Verification

- L2-060.1–6 run in `frontend/e2e/specs/webmcp.spec.ts` against the production build. The page object uses Chromium's experimental WebMCP testing API. Only the absent and rejected registration cases substitute the browser API.
- RED — `node_modules/.bin/playwright test --config frontend/playwright.config.ts specs/webmcp.spec.ts` found no registered tools. Nine tests failed on missing behavior and the two fallback cases passed. A later paging check (`-g 'L2-060.2'`) received invalid for a valid offset before pagination was implemented.
- GREEN — `npm run build`, `npm run test:budgets` and the same Playwright command passed all 11 cases including paging, approval, expiry, full list and retry.
- Regression gate — `npm test` covers catalog, production build, unit, script, browser, performance, issue viewer, logo and mock checks before publication.
