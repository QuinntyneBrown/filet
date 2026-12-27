# 043 — Share a deal card

**Status:** Completed · **Type:** Slice · **Journey:** J13 · **Effort:** 2 days · **Depends on:** #042

**Build step:** B10 La Mia Lista. **Epic:** [013 — Share a deal](013-epic-share-a-deal.md)

## Goal

A shopper opens `/deal/<id>` and sends it by share sheet, clipboard or manual copy.

## Dependencies

- [#042 — Keep a shopping ticket in La Mia Lista](042-la-mia-lista.md)

## Requirements

- [L2-027](../specs/L2.md#l2-027-shareable-deal-card) — Shareable deal card (all criteria)
- [L2-056](../specs/L2.md#l2-056-untrusted-input-and-content-security) — Untrusted input and content security (criteria 2)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-027.1` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Stub Web Share and capture the argument. | Product, store, price with unit, validity, date and URL; nothing about the visitor. |
| `L2-027.2` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Remove Web Share; then make it reject. | Clipboard holds the text; "Copied" announced. |
| `L2-027.3` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Remove Web Share and deny clipboard. | Text field shown with its content selected. |
| `L2-027.4` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Web Share rejects with `AbortError`. | No error or message. |
| `L2-027.5` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Open the card of an expired offer. | States it expired and the date. |
| `L2-027.6` | E2E | `frontend/e2e/specs/deal-card.spec.ts` | Goto `/deal/unknown`. | "Offer not found" and a link to current offers. |
| `L2-056.2` | E2E | `frontend/e2e/specs/content-security.spec.ts` | Hostile route ids and stored ids. | Not-found or discarded; app works. |

### Initial failure (RED)

`/deal/<id>` renders no card and no "Share" control; unknown and hostile ids show nothing useful.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `DealPage` (facts, share), `ManualCopyDialog`, `Toasts`, `NotFoundPage`.
- **Success:** Share data holds product, store, price and unit, validity, date and card URL, and nothing about the visitor.
- **Error:** No Web Share copies and announces "Copied"; no clipboard shows the selected text; cancel is silent; unknown or hostile ids show "Offer not found" or are discarded.
- **Recovery:** From not-found the current-offers link works; an expired card says when it lapsed.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [La Mia Lista and shareable deal card](../detailed-designs/decisions/shortlist-deal-card/README.md) and its [acceptance tests](../detailed-designs/decisions/shortlist-deal-card/acceptance-tests.md)
- Detailed design: [Static build, hosting, performance and security](../detailed-designs/delivery/static-build-hosting/README.md) and its [acceptance tests](../detailed-designs/delivery/static-build-hosting/acceptance-tests.md)
- Magic Patterns: [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa). Mocks `pages/deal`: [copied](../mocks/pages/deal/copied.html), [default](../mocks/pages/deal/default.html), [expired](../mocks/pages/deal/expired.html), [loading](../mocks/pages/deal/loading.html), [unit-100g](../mocks/pages/deal/unit-100g.html), [unit-lb](../mocks/pages/deal/unit-lb.html)
- Magic Patterns: [Deal card](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=wwqNCtHwk5gPboWQYHKmUa). Mocks `dialogs/manual-copy`: [default](../mocks/dialogs/manual-copy/default.html)
- Magic Patterns: [Not found](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uNk7aUny2Gjh314SPVZ1Wa). Mocks `pages/not-found`: [default](../mocks/pages/not-found/default.html), [offer](../mocks/pages/not-found/offer.html), [store](../mocks/pages/not-found/store.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/toast`: [back-online](../mocks/notifications/toast/back-online.html), [compare-added](../mocks/notifications/toast/compare-added.html), [copied](../mocks/notifications/toast/copied.html), [danger](../mocks/notifications/toast/danger.html), [deal-lapsed](../mocks/notifications/toast/deal-lapsed.html), [info](../mocks/notifications/toast/info.html), [stacked](../mocks/notifications/toast/stacked.html), [success](../mocks/notifications/toast/success.html), [warning](../mocks/notifications/toast/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [deal-card](../design-system/components/deal-card.html), [card](../design-system/components/card.html), [button](../design-system/components/button.html), [dialog](../design-system/components/dialog.html), [textarea](../design-system/components/textarea.html), [toast](../design-system/components/toast.html), [error-page](../design-system/components/error-page.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html), [notifications](../design-system/patterns/notifications.html)

## Blockers

- Issue blockers: #042.
- No external blocker known.

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated (every criterion in scope already had an issue; statuses updated)
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI): Deal card, Not found and Notifications screens in the MagicOS project
- [x] 4. HTML mocks match the design (UI): N/A — existing mocks used unchanged
- [x] 5. Design system updated (UI): N/A — only documented components are used
- [x] 6. Detailed design written (updated to match the build)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.

## Evidence

- RED (2026-12-26): `npx playwright test --config frontend/playwright.config.ts specs/deal-card specs/content-security specs/direct-paths` — 17 failed: no card, share control, not-found view or `/deal` path. The 7 that passed cover earlier behaviour (L2-056.1, .3, .4, the unknown path) and the discarding of hostile stored ids, which #042 delivered.
- GREEN: the same specs with `specs/lista` — 39 of 39 passed.
- The share text gives the validity in dates, not "Ends tonight", because a message may be read later; it adds a member condition or price anomaly when the offer has one.
- "Proof" on the card belongs to #044 and is not built.
