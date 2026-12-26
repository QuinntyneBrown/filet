// Every rule a catalog must pass: the schema, then the checks that span records.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Ajv2020 } from 'ajv/dist/2020.js';
import ajvFormats from 'ajv-formats';
import type { Catalog } from '../../frontend/src/app/domain/catalog.ts';
import { priceError, unitPrices, type UnitPrices } from '../../frontend/src/app/domain/conversion.ts';
import { qualityInputError } from '../../frontend/src/app/domain/il-taglio.ts';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const defaultSource = path.join(root, 'data/catalog.source.json');
const schemaFile = path.join(root, 'data/catalog.schema.json');

export interface Failure { record: string; field: string; message: string }

function schemaFailures(catalog: any): Failure[] {
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  (ajvFormats as unknown as (instance: Ajv2020) => void)(ajv);
  const validate = ajv.compile(JSON.parse(readFileSync(schemaFile, 'utf8')));
  if (validate(catalog)) return [];
  return validate.errors!.filter((error) => error.keyword !== 'if').map((error) => {
    // "/offers/3/window/to" names the record by its id, then the field inside it.
    const [list, index, ...rest] = error.instancePath.split('/').slice(1);
    const record = index === undefined ? (list ?? 'catalog') : String(catalog[list]?.[Number(index)]?.id ?? `${list}[${index}]`);
    const named = error.params['missingProperty'] ?? error.params['additionalProperty'];
    return { record, field: [...rest, ...(named ? [String(named)] : [])].join('.') || list || 'catalog', message: error.message! };
  });
}

function duplicates(list: { id?: string }[], field: string): Failure[] {
  const seen = new Set<string>();
  return list.flatMap(({ id }) => {
    if (!id || !seen.has(id)) return seen.add(id!), [];
    return [{ record: id, field: 'id', message: `duplicate ${field} id` }];
  });
}

function crossFailures(catalog: Catalog): Failure[] {
  const stores = Array.isArray(catalog?.stores) ? catalog.stores : [];
  const offers = Array.isArray(catalog?.offers) ? catalog.offers : [];
  const ids = new Set(stores.map((store) => store?.id));
  const failures = [...duplicates(stores, 'store'), ...duplicates(offers, 'offer')];
  for (const offer of offers) {
    const fail = (field: string, message: string) => failures.push({ record: offer.id, field, message });
    if (!ids.has(offer.storeId)) fail('storeId', `no store "${offer.storeId}"`);
    if (offer.window && offer.window.to < offer.window.from) fail('window', 'valid_to is before valid_from');
    const price = priceError(offer);
    if (price) fail(price.split(' ')[0], price);
    const quality = qualityInputError(offer);
    if (quality) fail('species or format', quality);
    const converted = !price && offer.recordedNormalized ? unitPrices(offer) : null;
    for (const [unit, value] of Object.entries(converted ?? {})) {
      const recorded = offer.recordedNormalized![unit as keyof UnitPrices];
      if (value.replace(/[$,]/g, '') !== Number(recorded).toFixed(2)) fail(`recordedNormalized.${unit}`, `recorded ${recorded}, converts to ${value}`);
    }
  }
  return failures;
}

export function check(catalog: any): Failure[] {
  return [...schemaFailures(catalog), ...crossFailures(catalog)];
}

export const report = (failures: Failure[]) => failures.map((f) => `FAIL ${f.record} ${f.field}: ${f.message}`).join('\n');
