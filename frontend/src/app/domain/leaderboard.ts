// Which offers are on the board, and in what order (L2-005, L2-006, L2-017).
import type { Offer, Store } from './catalog.ts';
import { pricePerKg, wholeCents } from './conversion.ts';
import { isCurrent, offerStatus, type OfferStatus } from './offer-status.ts';

export interface Listed { offer: Offer; store: Store; status: OfferStatus }
export interface Ranked extends Listed { rank: number }
export interface Board { ranked: Ranked[]; unranked: Listed[] }

/** A price the check flagged as out of line with the retailer's own prices; it is listed but never ranked. */
export const isAnomaly = (offer: Offer) => offer.verification === 'verified_with_anomaly_caveat';

const perKgCents = (offer: Offer) => {
  const perKg = pricePerKg(offer);
  return perKg ? wholeCents(perKg) : null;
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

export function board(listed: Listed[]): Board {
  const current = listed.filter((entry) => isCurrent(entry.status)).sort(byPrice);
  const rankable = (entry: Listed) => !isAnomaly(entry.offer) && perKgCents(entry.offer) !== null;
  const prices = current.filter(rankable).map((entry) => perKgCents(entry.offer));
  // Competition ranking: equal cent prices share a rank and the next rank skips past them.
  const ranked = current.filter(rankable).map((entry) => ({ ...entry, rank: prices.indexOf(perKgCents(entry.offer)) + 1 }));
  return { ranked, unranked: current.filter((entry) => !rankable(entry)) };
}
