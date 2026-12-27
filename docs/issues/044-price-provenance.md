# 044 — Open the proof behind any price

**Status:** Completed · **Type:** Slice · **Journey:** J04 · **Effort:** 2 days · **Depends on:** #037, #041, #043

**Build step:** B11 Buyer guide and verification. **Epic:** [004 — Verify a price](004-epic-verify-a-price.md)

## Goal

From any price a shopper reaches its date, source, proof image and caveats, and is warned when the data is old.

## Dependencies

- [#037 — Open a store dossier by link or click](037-store-dossier.md)
- [#041 — Compare offers on true cost and quality](041-compare-content.md)
- [#043 — Share a deal card](043-price-share-card.md)

## Requirements

- [L2-009](../specs/L2.md#l2-009-exact-conversion-and-rounding) — Exact conversion and rounding (criteria 6)
- [L2-029](../specs/L2.md#l2-029-verification-provenance-on-every-offer) — Verification provenance on every offer (criteria 1, 2, 4)
- [L2-030](../specs/L2.md#l2-030-stale-and-expired-warnings) — Stale and expired warnings (criteria 4)
- [L2-035](../specs/L2.md#l2-035-no-invented-or-unsupported-facts) — No invented or unsupported facts (criteria 2, 3)

## ATDD cases

Write each case first, annotated `// Traces to: L2-xxx` with the criterion id in its title. Unit paths are relative to the design's test layout.

| Criterion | Level | Test path | Arrange and act | Expected outcome |
|---|---|---|---|---|
| `L2-029.1` | E2E | `frontend/e2e/specs/provenance.spec.ts` | Visit hero, leaderboard, dossier, comparator, shortlist and card. | Date in Toronto calendar and source link visible or one activation away. |
| `L2-029.2` | E2E | `frontend/e2e/specs/provenance.spec.ts` | Open provenance with and without proof. | Image shown, or "No proof image". |
| `L2-029.4` | E2E | `frontend/e2e/specs/provenance.spec.ts` | Offer with a member or in-store source. | Catalog note shown. |
| `L2-009.6` | E2E | `frontend/e2e/specs/price-basis.spec.ts` | Open the Metro `$9.99/lb` offer in `$/100g`. | `$2.20` shown; "Printed on flyer" `$2.21` shown. |
| `L2-030.4` | E2E | `frontend/e2e/specs/stale-warnings.spec.ts` | Clock 2027-01-02, past the age trigger; visit each route. Then a test-only variant verified today with every offer expired. | Each trigger alone shows the persistent banner with the last verified date. |
| `L2-035.2` | E2E | `frontend/e2e/specs/unsupported-facts.spec.ts` | Serve a variant with changed address, hours, price and distance. | Every changed value appears; the old values appear nowhere on the page. |
| `L2-035.3` | E2E | `frontend/e2e/specs/unsupported-facts.spec.ts` | Serve a variant with one offer removed. | Counts, median and saving change to the recomputed values. |

### Initial failure (RED)

No price source dialog exists, no "Printed on flyer" or member note can be opened and no old-data banner appears at 8 days.

A setup, import, selector-typo or build error does not count. Add only the scaffold needed to run, then confirm each case fails on the behaviour above. Investigate any case that passes unexpectedly.

## Page objects and scenarios

- **Page and component objects:** `PriceSourceDialog` (date, source, proof, notes), `Banner`.
- **Success:** Hero, list, dossier, comparator, ticket and card all lead to date and source; counts and figures follow the catalog.
- **Error:** Offers without proof say "No proof image"; old data raises the persistent banner on every page.
- **Recovery:** A newly verified catalog removes the banner.

Page objects live in `frontend/e2e/pages/` and `frontend/e2e/components/` and own every locator and action; specs hold only visible outcome assertions. Reuse the objects added by earlier issues. No fixed sleeps, skipped tests or weakened assertions. Each view touched is also checked with axe in both themes and for horizontal scroll at 360px and 1280px.

## Design

- Detailed design: [Catalog schema, validation and delivery](../detailed-designs/catalog/catalog-validation/README.md) and its [acceptance tests](../detailed-designs/catalog/catalog-validation/acceptance-tests.md)
- Detailed design: [Unit prices and Truth Calculator](../detailed-designs/pricing/units-calculator/README.md) and its [acceptance tests](../detailed-designs/pricing/units-calculator/acceptance-tests.md)
- Detailed design: [Buyer's guide, provenance and stale warnings](../detailed-designs/trust/guide-verification/README.md) and its [acceptance tests](../detailed-designs/trust/guide-verification/acceptance-tests.md)
- Magic Patterns: [Price source](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=uXuBhuZnak1DpPtnQLrAms). Mocks `dialogs/price-source`: [anomaly](../mocks/dialogs/price-source/anomaly.html), [default](../mocks/dialogs/price-source/default.html), [expired](../mocks/dialogs/price-source/expired.html), [member-price](../mocks/dialogs/price-source/member-price.html), [no-proof-image](../mocks/dialogs/price-source/no-proof-image.html)
- Magic Patterns: [Notifications](https://www.magicpatterns.com/os/4QKLgrmmqXcN9Q9euLSFvN?file=vcSfXNnjJyiyLsxDFdsuDe). Mocks `notifications/banner`: [dropped-ids](../mocks/notifications/banner/dropped-ids.html), [info](../mocks/notifications/banner/info.html), [invalid-record](../mocks/notifications/banner/invalid-record.html), [stale](../mocks/notifications/banner/stale.html), [storage](../mocks/notifications/banner/storage.html), [warning](../mocks/notifications/banner/warning.html)
- Design system: [tokens](../design-system/README.md#tokens) ([tokens.css](../design-system/tokens/tokens.css)), [component catalog](../design-system/README.md#components) ([components.css](../design-system/assets/components.css))
- Components: [price-proof](../design-system/components/price-proof.html), [dialog](../design-system/components/dialog.html), [link](../design-system/components/link.html), [banner](../design-system/components/banner.html), [description-list](../design-system/components/description-list.html)
- Patterns: [dialogs](../design-system/patterns/dialogs.html), [content](../design-system/patterns/content.html)
- Foundations: [content](../design-system/foundations/content.html)

## Blockers

- Issue blockers: #037, #041, #043.
- Uses the frozen fixture catalog and `page.clock`; current-price refresh is not needed to build or test.
- Owner decision on proof images with retailer artwork is open (`L2-029` vs `L2-050`); until decided ship unbranded crops only, otherwise "No proof image".

## Definition of done

See [the definition of done](../definition-of-done.md).

- [x] 1. L1/L2 requirements added or updated
- [x] 2. Journeys updated at start
- [x] 3. Magic Patterns design confirmed (UI)
- [x] 4. HTML mocks match the design (UI)
- [x] 5. Design system updated (UI)
- [x] 6. Detailed design written (exists; update it if the build differs)
- [x] 7. Acceptance tests written and failing, then passing; `npm test` green
- [x] 8. Requirement statuses, journeys and this issue's status updated; pushed to `main`

## Notes

- Built: every offer view (hero, leaderboard, dossier, comparator, ticket, card) has a "Proof" control that opens one dialog; the old-data banner is in the app shell. 12 offers have a text-only proof crop in `frontend/public/proof/`; the rest say "No proof image".
- Steps 3 to 5: the price-source dialog, banner and price-proof component already existed in the MagicOS project, mocks and design system; no new design. Differences from the mock: the proof image is shown in the dialog instead of a link to the full screenshot (which carries retailer artwork).
- `L2-035.2` and `L2-035.3` passed on their first run because every figure already came from the catalog. Each was checked to fail when the changed catalog is not served.

- Skills: `implementing-issues`, `implementing-incrementally`, `angular-developer` (no Tailwind).
- Report each criterion with test path, commands, RED, GREEN and regression output. Do not deploy.
