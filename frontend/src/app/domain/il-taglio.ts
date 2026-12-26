// Il Taglio, the value score (L2-012 to L2-015). Exact fractions, rounded once; nothing here is stored.
import { FORMATS, SPECIES, type Format, type Offer, type Species } from './catalog.ts';
import { pricePerKg, wholeCents, type Rational } from './conversion.ts';
import { isAnomaly, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

export type FormatClass = 'fillet' | 'steak' | 'portion' | 'frozen' | 'smoked' | 'whole';
export interface Cohort { n: number; higher: number; equal: number }
export interface Score { total: number; p: Rational; q: Rational; d: Rational; f: Rational; cohort: Cohort }
export type NotRated = 'expired' | 'stale' | 'upcoming' | 'weight not published' | 'price anomaly';

/** The share of each component in the score, in percent. */
export const WEIGHTS = { p: 45, q: 25, d: 15, f: 15 } as const;

interface Cut { class: FormatClass; points: number; freshCounter: boolean }

/** A new catalog format does not compile until it has a row here. */
const CUTS: Record<Format, Cut> = {
  sashimi_grade_fillet: { class: 'fillet', points: 100, freshCounter: true },
  fresh_fillet_skinless: { class: 'fillet', points: 90, freshCounter: true },
  fresh_fillet_skin_on: { class: 'fillet', points: 80, freshCounter: true },
  fresh_fillet_unspecified: { class: 'fillet', points: 80, freshCounter: true },
  fresh_side: { class: 'fillet', points: 80, freshCounter: true },
  smoked_cold: { class: 'smoked', points: 75, freshCounter: false },
  fresh_portion: { class: 'portion', points: 70, freshCounter: true },
  whole_dressed: { class: 'whole', points: 70, freshCounter: true },
  fresh_steak: { class: 'steak', points: 65, freshCounter: true },
  frozen_marinated_or_tataki: { class: 'frozen', points: 60, freshCounter: false },
  fresh_tail: { class: 'steak', points: 60, freshCounter: true },
  smoked_chunks: { class: 'smoked', points: 55, freshCounter: false },
  frozen_value_pack: { class: 'frozen', points: 50, freshCounter: false },
};

/** Points by species and recorded harvest, or null where the table has no row. */
const SPECIES_POINTS: Record<Species, (harvest: Offer['harvest']) => number | null> = {
  sockeye: (harvest) => (harvest === 'wild' ? 100 : null),
  chinook: () => 100,
  coho: (harvest) => (harvest === 'wild' ? 90 : 75),
  pacificUnnamed: (harvest) => (harvest === 'wild' ? 70 : null),
  atlantic: () => 65,
  steelhead: () => 55,
  pink: () => 50,
  pinkPacific: () => 50,
};

/** Why an offer cannot be scored for quality, or null: its species and cut must be in the point tables. */
export function qualityInputError(offer: Pick<Offer, 'id' | 'species' | 'format' | 'harvest'>): string | null {
  if (!SPECIES.includes(offer.species) || SPECIES_POINTS[offer.species](offer.harvest) === null) {
    return `${offer.id}: species "${offer.species}" with harvest "${offer.harvest}" is not in the quality table`;
  }
  if (!FORMATS.includes(offer.format)) return `${offer.id}: format "${offer.format}" is not in the quality table`;
  return null;
}

export const formatClass = (format: Format): FormatClass => CUTS[format].class;

/** True when a fish sold at the fresh counter is labelled frozen or previously frozen, which costs 15 cut points. */
export const isThawed = (offer: Pick<Offer, 'format' | 'freshness'>) =>
  CUTS[offer.format].freshCounter && (offer.freshness === 'frozen' || offer.freshness === 'frozen_or_previously_frozen');

export function qualityPoints(offer: Pick<Offer, 'species' | 'harvest' | 'format' | 'freshness'>): Rational {
  const cut = CUTS[offer.format].points - (isThawed(offer) ? 15 : 0);
  return { num: BigInt(SPECIES_POINTS[offer.species](offer.harvest)! + cut), den: 2n };
}

const ratio = (num: number, den: number): Rational => ({ num: BigInt(num), den: BigInt(den) });

/** 100 next door, nothing from 20 km; distances are recorded to the hundredth of a kilometre. */
export const distanceComponent = (drivingKm: number) => ratio(Math.max(0, 2000 - Math.round(drivingKm * 100)), 20);

/** 100 on the day of the check, nothing from seven days later. */
export const freshnessComponent = (ageDays: number) => ratio(100 * (7 - Math.min(7, Math.max(0, ageDays))), 7);

/** Why an offer has no score, or null when it is rankable: current, with a price per kg and no anomaly. */
export function notRatedReason({ offer, status }: Listed): NotRated | null {
  if (status.kind === 'expired' || status.kind === 'stale' || status.kind === 'upcoming') return status.kind;
  if (isAnomaly(offer)) return 'price anomaly';
  return pricePerKg(offer) ? null : 'weight not published';
}

function weighted(parts: [number, Rational][]): number {
  const sum = parts.reduce((total, [weight, { num, den }]) => ({ num: total.num * den + BigInt(weight) * num * total.den, den: total.den * den }), { num: 0n, den: 1n });
  // Half up to a whole number: the sum is in hundredths.
  return Number(wholeCents({ num: sum.num, den: sum.den * 100n }));
}

/** A score for every rankable offer, each against its own format class. Filters never reach this. */
export function scoreAll(listed: Listed[]): Map<string, Score> {
  const rankable = listed
    .filter((entry) => isCurrent(entry.status) && notRatedReason(entry) === null)
    .map((entry) => ({ ...entry, cents: wholeCents(pricePerKg(entry.offer)!), group: formatClass(entry.offer.format) }));
  return new Map(
    rankable.map(({ offer, store, status, cents, group }) => {
      const others = rankable.filter((other) => other.group === group && other.offer.id !== offer.id);
      const cohort = { n: others.length + 1, higher: others.filter((o) => o.cents > cents).length, equal: others.filter((o) => o.cents === cents).length };
      const p = cohort.n === 1 ? ratio(50, 1) : ratio(100 * (2 * cohort.higher + cohort.equal), 2 * (cohort.n - 1));
      const q = qualityPoints(offer);
      const d = distanceComponent(store.drivingKm);
      const f = freshnessComponent(status.ageDays);
      const total = weighted([[WEIGHTS.p, p], [WEIGHTS.q, q], [WEIGHTS.d, d], [WEIGHTS.f, f]]);
      return [offer.id, { total, p, q, d, f, cohort }];
    }),
  );
}

const compare = <T extends number | bigint | string>(a: T, b: T) => (a < b ? -1 : a > b ? 1 : 0);

/** Highest score, then lower exact price per kg, shorter drive, later check, and id by code point. */
export const compareByValue = (scores: Map<string, Score>) => (a: Listed, b: Listed): number => {
  const x = pricePerKg(a.offer)!;
  const y = pricePerKg(b.offer)!;
  return (
    compare(scores.get(b.offer.id)!.total, scores.get(a.offer.id)!.total) ||
    compare(x.num * y.den, y.num * x.den) ||
    compare(a.store.drivingKm, b.store.drivingKm) ||
    compare(Date.parse(b.offer.verifiedAt), Date.parse(a.offer.verifiedAt)) ||
    compare(a.offer.id, b.offer.id)
  );
};
