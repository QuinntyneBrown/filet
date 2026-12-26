// The browser's own defence against a bad record (L2-045). The build already validates with the schema;
// this small guard excludes anything unusable before a count or a price is derived from it.
import { FORMATS, SPECIES, type Catalog, type Offer, type Store } from '../domain/catalog.ts';
import { priceError } from '../domain/conversion.ts';

export type Parsed = { kind: 'ok'; catalog: Catalog; rejected: string[] } | { kind: 'version' } | { kind: 'invalid' };

/** The major version this build understands. A higher minor version only adds optional fields. */
const MAJOR = '1';

type Json = Record<string, any>;
type Check = (value: any) => boolean;

const text: Check = (v) => typeof v === 'string' && v.length > 0;
const positive: Check = (v) => typeof v === 'number' && v > 0;
const flag: Check = (v) => typeof v === 'boolean';
const record: Check = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const date: Check = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && new Date(`${v}T00:00:00Z`).toJSON()?.startsWith(v) === true;
const instant: Check = (v) => text(v) && !Number.isNaN(Date.parse(v));
const oneOf = (...values: readonly string[]): Check => (v) => values.includes(v);
const orNull = (check: Check): Check => (v) => v === null || check(v);
const range: Check = (v) => record(v) && positive(v.min) && positive(v.max);
const passes = (value: unknown, shape: Record<string, Check>) => record(value) && Object.entries(shape).every(([key, check]) => check((value as Json)[key]));

const STORE: Record<string, Check> = {
  id: text, name: text, status: oneOf('open', 'regional_outside_mississauga'), inMississauga: flag, address: text,
  coordinates: (v) => record(v) && typeof v.lat === 'number' && typeof v.lon === 'number',
  drivingKm: positive, driveMin: range, transitMin: range, sourceUrls: Array.isArray, verifiedDate: date,
};

const OFFER: Record<string, Check> = {
  id: text, storeId: text, productName: text, species: oneOf(...SPECIES), speciesConfirmed: flag,
  harvest: oneOf('farmed', 'wild', 'unspecified'), format: oneOf(...FORMATS),
  freshness: oneOf('fresh', 'frozen', 'frozen_or_previously_frozen', 'smoked_chilled', 'smoked_frozen'),
  origin: orNull(text), price: positive, basis: oneOf('lb', 'kg', '100g', 'pack', 'unweighed'), advertisedUnit: text,
  packageGrams: orNull(range), window: orNull((v) => record(v) && date(v.from) && date(v.to) && v.from <= v.to),
  verification: text, verifiedAt: instant,
};

/** An address that is not https is never linked. */
const safeUrl = (url: unknown) => (typeof url === 'string' && url.startsWith('https://') ? url : null);

export function parseCatalog(json: unknown): Parsed {
  if (!record(json)) return { kind: 'invalid' };
  const { metadata, anchor, stores, offers, notes } = json as Json;
  const version = metadata?.['schemaVersion'];
  if (!text(version)) return { kind: 'invalid' };
  if (version.split('.')[0] !== MAJOR) return { kind: 'version' };
  if (!passes(metadata, { edition: text, verifiedDate: date, verifiedAt: instant }) || !passes(anchor, { postalCode: text }) || !Array.isArray(stores) || !Array.isArray(offers)) {
    return { kind: 'invalid' };
  }

  const kept: Store[] = stores
    .filter((store) => passes(store, STORE))
    .map((store: Store) => ({ ...store, sourceUrls: store.sourceUrls.map(safeUrl) }));
  const storeIds = new Set(kept.map((store) => store.id));
  const accepted: Offer[] = [];
  const rejected: string[] = [];
  offers.forEach((offer: any, index: number) => {
    if (passes(offer, OFFER) && storeIds.has(offer.storeId) && !priceError(offer)) accepted.push({ ...offer, sourceUrl: safeUrl(offer.sourceUrl) });
    else rejected.push(String(offer?.id ?? `offer ${index + 1}`));
  });
  return { kind: 'ok', catalog: { metadata, anchor, stores: kept, offers: accepted, notes: Array.isArray(notes) ? notes : [] } as Catalog, rejected };
}
