# Acceptance test design — Buyer's guide, provenance and stale warnings

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`Provenance.verifiedOn()`, `Provenance.sourceLink()`, `Provenance.open()`, `Provenance.proof()`, `LapsedToggle.label()`, `LapsedToggle.toggle()`, `Banner.text()`, `GuidePage.contents()`, `GuidePage.section(name)`.

## Test data

Fixture catalog on 2026-12-24 and 2027-01-01, including the T&T steak and offers with and without proof.

## Scenarios

### L2-028 — Buyer's guide

Test file: `frontend/e2e/specs/guide.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-028.1` | E2E | Open `/guide` and follow each contents entry. | Every topic has its own heading and is reached. |
| `L2-028.2` | E2E | Read the Steelhead section. | States rainbow trout (*Oncorhynchus mykiss*), sold as "Steelhead Salmon". |
| `L2-028.3` | E2E | Inspect every safety or raw-consumption paragraph. | Link to a named source; retailer claims attributed. |
| `L2-028.4` | E2E | Inspect availability statements. | Each carries its verification date. |
| `L2-028.5` | E2E | 360px and 1280px. | At most 75 characters per rendered line and no horizontal scroll. |

### L2-029 — Verification provenance on every offer

Test file: `frontend/e2e/specs/provenance.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-029.1` | E2E | Visit hero, leaderboard, dossier, comparator, shortlist and card. | Date in Toronto calendar and source link visible or one activation away. |
| `L2-029.2` | E2E | Open provenance with and without proof. | Image shown, or "No proof image". |
| `L2-029.3` | E2E | Activate a source link. | New tab with `rel="noopener noreferrer"`. |
| `L2-029.4` | E2E | Offer with a member or in-store source. | Catalog note shown. |

### L2-030 — Stale and expired warnings

Test file: `frontend/e2e/specs/stale-warnings.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-030.1` | E2E | Load on 2026-12-24. | Lapsed excluded; control states the count. |
| `L2-030.2` | E2E | Turn the control on, then off. | Badges with text and icon; no rank or score; hidden again when off. |
| `L2-030.3` | E2E | Show the T&T steak on 2026-12-24. | Reads expired. |
| `L2-030.4` | E2E | Clock 2027-01-02, past the age trigger; visit each route. Then a test-only variant verified today with every offer expired. | Each trigger alone shows the persistent banner with the last verified date. |

## Expected RED

With components rendering no text, date, badge and heading assertions fail.

## Recovery paths

Turning the toggle off restores the current-only list. A failed proof image leaves the source link usable.
