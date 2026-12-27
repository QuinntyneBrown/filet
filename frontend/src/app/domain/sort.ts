// The four orders of the ranked list (L2-017). Unranked offers follow it in every one of them.
import { pricePerKg, wholeCents, type Rational } from './conversion.ts';
import { compareByValue, type Score } from './il-taglio.ts';
import type { Listed } from './leaderboard.ts';

export type Sort = 'price' | 'price-high' | 'value' | 'drive';

const compare = <T extends number | bigint | string>(a: T, b: T) => (a < b ? -1 : a > b ? 1 : 0);
/** Exact, so two offers that print the same price still order by what they really cost. */
const byExactPrice = (x: Rational, y: Rational) => compare(x.num * y.den, y.num * x.den);

/** From the highest price down. Offers at one price keep the order the ascending list gave them. */
export const highestFirst = <T extends Listed>(cheapestFirst: T[]): T[] =>
  [...cheapestFirst].sort((a, b) => byExactPrice(pricePerKg(b.offer)!, pricePerKg(a.offer)!));

/** A new list in the chosen order. Every offer given is rankable, so each has a price and a score. */
export function sortRanked<T extends Listed>(ranked: T[], sort: Sort, scores: Map<string, Score>): T[] {
  if (sort === 'price-high') return highestFirst(sortRanked(ranked, 'price', scores));
  if (sort === 'value') return [...ranked].sort(compareByValue(scores));
  const keyed = ranked.map((entry) => ({ entry, perKg: pricePerKg(entry.offer)!, score: scores.get(entry.offer.id)!.total }));
  keyed.sort((a, b) => {
    const price = byExactPrice(a.perKg, b.perKg);
    const drive = compare(a.entry.store.drivingKm, b.entry.store.drivingKm);
    const last = compare(a.entry.offer.id, b.entry.offer.id);
    return sort === 'price' ? price || drive || compare(b.score, a.score) || last : drive || price || last;
  });
  return keyed.map(({ entry }) => entry);
}

/** Whether two neighbours share a rank: by price, the same cents; otherwise equal on every key before the id. */
export function tiedUnder(sort: Sort, scores: Map<string, Score>): (a: Listed, b: Listed) => boolean {
  return (a, b) => {
    const x = pricePerKg(a.offer)!;
    const y = pricePerKg(b.offer)!;
    if (sort === 'price' || sort === 'price-high') return wholeCents(x) === wholeCents(y);
    const same = byExactPrice(x, y) === 0 && a.store.drivingKm === b.store.drivingKm;
    if (sort === 'drive') return same;
    return same && scores.get(a.offer.id)!.total === scores.get(b.offer.id)!.total && a.offer.verifiedAt === b.offer.verifiedAt;
  };
}
