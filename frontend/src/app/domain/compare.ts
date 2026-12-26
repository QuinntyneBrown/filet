// What the comparator works out: cost per 170g as bought and edible, the lowest, and which to take (L2-025).
import { pricePerKg, wholeCents, type Rational } from './conversion.ts';
import { isAnomaly, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

/** Cost of 170 g as bought, in whole cents, or null when the price has no weight. */
export function servingCents(entry: Listed): bigint | null {
  const perKg = pricePerKg(entry.offer);
  return perKg && wholeCents({ num: perKg.num * 17n, den: perKg.den * 100n });
}

/** Cost of 170 g of edible fish, exact, or null without a sourced yield and a weight. */
export function edibleServing(entry: Listed): Rational | null {
  const perKg = pricePerKg(entry.offer);
  if (!perKg || !entry.offer.yield) return null;
  // The yield is taken to two decimals: 0.17 kg ÷ (yield ÷ 100).
  return { num: perKg.num * 1700n, den: perKg.den * BigInt(Math.round(entry.offer.yield.percent * 100)) };
}

export interface Comparison {
  /** The lowest serving cost, when there are two or more to set against each other. */
  lowest: bigint | null;
  /** Every offer at that cost. */
  cheapestIds: ReadonlySet<string>;
}

export function buildComparison(entries: Listed[]): Comparison {
  const costs = entries.flatMap((entry) => {
    const cents = servingCents(entry);
    return cents === null ? [] : [{ id: entry.offer.id, cents }];
  });
  if (costs.length < 2) return { lowest: null, cheapestIds: new Set() };
  const lowest = costs.reduce((least, { cents }) => (cents < least ? cents : least), costs[0].cents);
  return { lowest, cheapestIds: new Set(costs.filter((cost) => cost.cents === lowest).map((cost) => cost.id)) };
}

/**
 * The offer to take and the one it beats, from current prices with a weight and no anomaly, or null when fewer
 * than two can be called. Equal costs go to the nearer store.
 */
export function call(entries: Listed[]): { winner: Listed; next: Listed; cents: bigint; less: bigint } | null {
  const [winner, next] = entries
    .filter((entry) => isCurrent(entry.status) && !isAnomaly(entry.offer) && servingCents(entry) !== null)
    .sort((a, b) => Number(servingCents(a)! - servingCents(b)!) || a.store.drivingKm - b.store.drivingKm || a.offer.id.localeCompare(b.offer.id));
  if (!next) return null;
  const cents = servingCents(winner)!;
  return { winner, next, cents, less: servingCents(next)! - cents };
}
