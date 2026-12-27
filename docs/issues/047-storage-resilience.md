# 047 — Work when device storage is blocked or full

**Status:** Completed · **Type:** Slice · **Journey:** J02 · **Effort:** 2 days · **Depends on:** #042

**Build step:** B12 Offline, error and focus states. **Epic:** [002 — Compare local prices](002-epic-compare-local-prices.md)

## Goal

Every feature works when storage throws, with one notice, and only the four allowed values are ever stored.

## Dependencies

- [#042 — Keep a shopping ticket in La Mia Lista](042-la-mia-lista.md)

## Requirements

- [L2-039](../specs/L2.md#l2-039-what-is-stored-on-the-device) — What is stored on the device (criteria 1)
- [L2-040](../specs/L2.md#l2-040-storage-unavailable-or-full) — Storage unavailable or full (all criteria)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-040.1` | E2E | `frontend/e2e/specs/storage-unavailable.spec.ts` | Make every storage call throw and use all features. | All work; one dismissible notice. |
| `L2-040.2` | E2E | `frontend/e2e/specs/storage-unavailable.spec.ts` | Throw quota on write and save an offer. | Offer stays; notice; no unhandled error. |
| `L2-040.3` | E2E | `frontend/e2e/specs/storage-unavailable.spec.ts` | Restore writes, change again and reload. | The change is saved. |
| `L2-039.1` | E2E | `frontend/e2e/specs/device-storage.spec.ts` | Use every feature, then dump storage and cookies. | Only the four keys with ids, enums and timestamps; no cookie. |

### Initial failure (RED)

With storage throwing, saving fails with an unhandled error and no notice; no spec audits the stored keys.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `Notices.dismiss()`, `ListaPage`, `Header`.
- **Success:** After using every feature only the four `filet.v1.*` values exist and there is no cookie.
- **Error:** Throwing reads or quota writes keep items on screen with one dismissible notice and no unhandled error.
- **Recovery:** When storage becomes writable the next change is saved.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Device state, loading, empty and failure states](../detailed-designs/platform/resilience-states/README.md) and its [acceptance tests](../detailed-designs/platform/resilience-states/acceptance-tests.md)
- Magic Patterns: [La Mia Lista](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNkxq85YdeKdqrXHuupoSn). Mocks `pages/lista`: [default](../mocks/pages/lista/default.html), [empty](../mocks/pages/lista/empty.html), [expired-and-unlisted](../mocks/pages/lista/expired-and-unlisted.html), [full](../mocks/pages/lista/full.html), [removed-undo](../mocks/pages/lista/removed-undo.html), [storage-unavailable](../mocks/pages/lista/storage-unavailable.html), [unit-100g](../mocks/pages/lista/unit-100g.html), [unit-lb](../mocks/pages/lista/unit-lb.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [banner](../design-system/components/banner.html), [butcher-ticket](../design-system/components/butcher-ticket.html), [button](../design-system/components/button.html)
- Patterns: [notifications](../design-system/patterns/notifications.html), [feedback](../design-system/patterns/feedback.html)

## Blockers

- Issue blockers: #042.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated  — N/A: L2-039 and L2-040 already cover it
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI) — existing mocks and frames cover the states; no new design needed
- [x] 4. HTML mocks match the design (UI) — N/A: mocks already exist
- [x] 5. Design system updated (UI) — N/A: no new component style or token
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Result (2026-12-26)

- RED against the previous production code: `L2-040.1`, `.2` and `.3` failed because no notice appeared.
- `L2-039.1` is an audit and passed unchanged; with a seeded extra key (`filet.v1.sort`) it failed and named the key.
- GREEN: `npx playwright test --config frontend/playwright.config.ts specs/storage specs/device-storage`.
- The storage log line and notice shipped with #046, whose `L2-059.3` needs them.
