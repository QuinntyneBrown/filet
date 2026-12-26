// Which offers are on the board, and in what order (L2-005, L2-006, L2-017).
import type { Offer, Store } from './catalog.ts';
import { pricePerKg, wholeCents } from './conversion.ts';
import { isCurrent, offerStatus, torontoDate, type OfferStatus } from './offer-status.ts';

export interface Listed { offer: Offer; store: Store; status: OfferStatus }
export interface Ranked extends Listed { rank: number }
export interface Board { ranked: Ranked[]; unranked: Listed[]; lapsed: Listed[]; upcoming: Listed[] }

/** A price the check flagged as out of line with the retailer's own prices; it is listed but never ranked. */
export const isAnomaly = (offer: Offer) => offer.verification === 'verified_with_anomaly_caveat';

const known = new WeakMap<Offer, bigint | null>();

/** Worked out once per offer: sorting and ranking ask for it over and over. */
const perKgCents = (offer: Offer) => {
  let cents = known.get(offer);
  if (cents === undefined) {
    const perKg = pricePerKg(offer);
    known.set(offer, (cents = perKg ? wholeCents(perKg) : null));
  }
  return cents;
};

/** Nearest first, then by id, so the order never depends on the catalog's. */
const byDistance = (a: Listed, b: Listed) => a.store.drivingKm - b.store.drivingKm || a.offer.id.localeCompare(b.offer.id);

/** Cheapest first; offers without a weight go last. */
function byPrice(a: Listed, b: Listed) {
  const x = perKgCents(a.offer);
  const y = perKgCents(b.offer);
  if (x !== y) return x === null ? 1 : y === null ? -1 : x < y ? -1 : 1;
  return byDistance(a, b);
}

/** Every offer with its store and its status at this instant. */
export function listOffers(offers: Offer[], stores: Store[], now: number): Listed[] {
  const byId = new Map(stores.map((store) => [store.id, store]));
  return offers.map((offer) => ({ offer, store: byId.get(offer.storeId)!, status: offerStatus(offer, now) }));
}

type Tied = (a: Listed, b: Listed) => boolean;

const samePrice: Tied = (a, b) => perKgCents(a.offer) === perKgCents(b.offer);

/** Competition ranking of an ordered list: tied neighbours share a rank and the next one skips. */
function rank(ordered: Listed[], tied: Tied = samePrice): Ranked[] {
  const places: Ranked[] = [];
  ordered.forEach((entry, i) => {
    places.push({ ...entry, rank: i && tied(ordered[i - 1], entry) ? places[i - 1].rank : i + 1 });
  });
  return places;
}

/** A place in a list that stays whole: an offer the filters leave out has no place and no rank. */
export type Placed = Listed & { shown: boolean; rank: number | null };

/** Which offers of an ordered list are shown, the ranks closing up over the rest. Nothing is sorted again. */
export function place(ordered: Listed[], keep: (entry: Listed) => boolean, tied?: Tied): Placed[] {
  const ranks = new Map(rank(ordered.filter(keep), tied).map((entry) => [entry.offer.id, entry.rank]));
  return ordered.map((entry) => ({ ...entry, shown: ranks.has(entry.offer.id), rank: ranks.get(entry.offer.id) ?? null }));
}

export function board(listed: Listed[]): Board {
  const current = listed.filter((entry) => isCurrent(entry.status)).sort(byPrice);
  const rankable = (entry: Listed) => !isAnomaly(entry.offer) && perKgCents(entry.offer) !== null;
  const ranked = rank(current.filter(rankable));
  // Lapsed offers are kept apart and are never ranked (L2-030, L2-033).
  const lapsed = listed.filter((entry) => entry.status.kind === 'expired' || entry.status.kind === 'stale').sort(byPrice);
  // Flyers that have not started are listed only as starting soon (L2-033.6).
  const upcoming = listed.filter((entry) => entry.status.kind === 'upcoming').sort(byPrice);
  return { ranked, unranked: current.filter((entry) => !rankable(entry)), lapsed, upcoming };
}

/** Why an audited store has no price: what lapsed last, what starts next, or nothing at all. */
export type Unpriced =
  | { store: Store; reason: 'none' }
  | { store: Store; reason: 'expired' | 'stale' | 'upcoming'; date: string };

/** Every audited store with no current offer, nearest first. A store is never here and on the board. */
export function unpricedStores(listed: Listed[], stores: Store[]): Unpriced[] {
  const priced = new Set(listed.filter((entry) => isCurrent(entry.status)).map((entry) => entry.store.id));
  return stores
    .filter((store) => !priced.has(store.id))
    .sort((a, b) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id))
    .map((store): Unpriced => {
      const own = listed.filter((entry) => entry.store.id === store.id);
      const latest = (dates: string[]) => dates.sort().at(-1);
      const expired = latest(own.filter((e) => e.status.kind === 'expired').map((e) => e.offer.window!.to));
      if (expired) return { store, reason: 'expired', date: expired };
      const stale = latest(own.filter((e) => e.status.kind === 'stale').map((e) => torontoDate(Date.parse(e.offer.verifiedAt))));
      if (stale) return { store, reason: 'stale', date: stale };
      const next = own.filter((e) => e.status.kind === 'upcoming').map((e) => e.offer.window!.from).sort()[0];
      return next ? { store, reason: 'upcoming', date: next } : { store, reason: 'none' };
    });
}

/** "26 audited stores: 24 in Mississauga and 2 in Oakville", counted from the catalog. */
export function storeCounts(stores: Store[]): string {
  const cities = new Map<string, number>();
  for (const { city } of stores) cities.set(city, (cities.get(city) ?? 0) + 1);
  const parts = [...cities].sort((a, b) => b[1] - a[1]).map(([city, count]) => `${count} in ${city}`);
  return `${stores.length} audited stores: ${parts.join(' and ')}`;
}
