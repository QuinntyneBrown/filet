# Acceptance test design — Catalog schema, validation and delivery

[Feature design](README.md) · [Shared test rules](../../README.md#test-strategy)

Each scenario is written and run RED before the production code it covers, then run GREEN and regression-checked. Each test carries the comment `// Traces to: L2-xxx` and names its criterion id in the title. No result is recorded here, because no test has been run.

## Page and component objects

`HomePage.goto()`, `NoticeArea.text()`, `LoadError.retry()` and `Leaderboard.rows()`. Script tests need no page object.

## Test data

`catalog.fixture.json` is a frozen copy built from the research data: 26 stores and 55 offers. A `catalogVariant(edit)` helper clones it, applies one edit and serves it with `page.route('**/data/catalog*.json')`. No variant adds a price or store to the published data.

## Scenarios

### L2-031 — Catalog schema

Test file: `tools/catalog/tests/schema.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-031.1` | Script | Validate the published catalog against the schema. | Zero errors. |
| `L2-031.2` | Script | Table-driven: missing field, unknown enum, `http` URL, `valid_to` before `valid_from`, extra field. | Exit 1; output names record id and field for each. |
| `L2-031.3` | Script | Count the fixture and resolve every `storeId`. | 26 stores, 55 offers, unique ids, no dangling reference. |
| `L2-031.4` | Script | Remove coordinates, driving km, each estimate range and source URLs in turn. | Each removal fails validation naming the store. |
| `L2-031.5` | Script | Walk the schema property names. | No `status` or `expires_tonight` property. |

### L2-034 — Reproducible refresh and validation script

Test file: `tools/catalog/tests/commands.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-034.1` | Script | Run build twice into two directories from one source. | Byte-identical files and identical names. |
| `L2-034.2` | Script | Run validate on the valid fixture with a date. | Exit 0; each listed check reports as run. |
| `L2-034.3` | Script | Introduce two bad records and run validate. | Exit 1; both record ids appear. |
| `L2-034.4` | Script | Run validate with `--date 2026-12-24`. | 50 current, 2 expired, 3 upcoming. |
| `L2-034.5` | Script | Assert the `test` script chain names `catalog:validate`; run that command alone against a temporary broken copy (never `npm test` from inside itself). | Chain includes validation; the command exits 1. |
| `L2-034.6` | Script | Run build and validate with network access blocked by a test preload that throws on any socket. | Both exit 0; link-check output never states a price was verified. |

### L2-035 — No invented or unsupported facts

Test file: `frontend/e2e/specs/unsupported-facts.spec.ts`, `tools/catalog/tests/facts.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-035.1` | E2E | Open a dossier and rows with unknown origin, harvest and hours. | Text reads "Not stated", "Unspecified" or "Not published"; no zero or guess. |
| `L2-035.2` | E2E | Serve a variant with changed address, hours, price and distance. | Every changed value appears; the old values appear nowhere on the page. |
| `L2-035.3` | E2E | Serve a variant with one offer removed. | Counts, median and saving change to the recomputed values. |
| `L2-035.4` | E2E | Clock 2026-12-25 noon; view the Sobeys loyalty offer. | The loyalty condition is stated beside the price. |

### L2-038 — Catalog delivery and versioning

Test file: `frontend/e2e/specs/catalog-version.spec.ts`, `tools/catalog/tests/commands.test.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-038.1` | Script | Build, change one price, build again. | File name and manifest differ; the old name is not referenced. |
| `L2-038.2` | E2E | Serve `schemaVersion` 1.9 with an extra optional field. | Offers render. |
| `L2-038.3` | E2E | Serve `schemaVersion` 2.0, then restore 1.0 and retry. | Load-error view and no offer; after retry, offers render. |

### L2-045 — Invalid records

Test file: `frontend/src/app/catalog/parse-catalog.spec.ts`, `frontend/e2e/specs/invalid-records.spec.ts`

| Criterion | Level | Arrange and act | Expected visible or observable outcome |
|---|---|---|---|
| `L2-045.1` | E2E | Serve the fixture with one offer missing its price. | Notice "1 offer could not be shown"; other rows present. |
| `L2-045.2` | Unit | Parse an offer whose `storeId` does not exist. | Offer is in `rejected`. |
| `L2-045.3` | E2E | Corrupt the cheapest fillet and load on 2026-12-24. | Hero, median, scores and counts equal those of a catalog without that offer. |

## Expected RED

Each script test fails because the command or assertion target does not exist in behaviour: a stub command that exits 0 and writes nothing is in place first, so the failure is an assertion, not a missing module. Browser tests fail on the absent notice or rows.

## Recovery paths

Fixing the named field and rerunning validation exits 0. After a load error from a major-version mismatch, serving a compatible catalog and activating "Retry" shows offers without a page reload.
