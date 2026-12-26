// The Catch of the Week: which fresh fillet leads the page, and how it sits against the rest (L2-001, L2-003).
import type { Catalog, Format } from './catalog.ts';
import { pricePerKg, wholeCents, type Rational } from './conversion.ts';
import { isAnomaly, listOffers, type Listed } from './leaderboard.ts';
import { isCurrent } from './offer-status.ts';

const FILLETS: ReadonlySet<Format> = new Set([
  'fresh_fillet_skin_on', 'fresh_fillet_skinless', 'fresh_fillet_unspecified', 'fresh_side', 'sashimi_grade_fillet',
]);

export interface Saving { percent: string; median: Rational }
export interface HeroSelection { hero: Listed; alsoAt: Listed[]; count: number; saving: Saving | null }

/** A fresh fillet that could be ranked, at an open store in Mississauga, whatever its flyer says today. */
const isFillet = ({ offer, store }: Listed) =>
  FILLETS.has(offer.format) && !isAnomaly(offer) && pricePerKg(offer) !== null && store.status === 'open' && store.inMississauga;

const byText = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** Cheapest to the cent, then nearest, then by store and offer id. */
function order(a: Listed, b: Listed): number {
  const x = wholeCents(pricePerKg(a.offer)!);
  const y = wholeCents(pricePerKg(b.offer)!);
  if (x !== y) return x < y ? -1 : 1;
  return a.store.drivingKm - b.store.drivingKm || byText(a.store.id, b.store.id) || byText(a.offer.id, b.offer.id);
}

/** The middle of the unrounded prices; the mean of the two middle ones for an even count. */
function median(prices: Rational[]): Rational {
  const sorted = [...prices].sort((a, b) => {
    const difference = a.num * b.den - b.num * a.den;
    return difference < 0n ? -1 : difference > 0n ? 1 : 0;
  });
  const half = sorted.length >> 1;
  const upper = sorted[half];
  if (sorted.length % 2) return upper;
  const lower = sorted[half - 1];
  return { num: lower.num * upper.den + upper.num * lower.den, den: 2n * lower.den * upper.den };
}

/** (median − price) ÷ median × 100, rounded half up to one decimal; a price above the median gives "0.0". */
export function savingPercent(price: Rational, middle: Rational): string {
  const num = middle.num * price.den - price.num * middle.den;
  if (num <= 0n) return '0.0';
  const den = middle.num * price.den;
  const tenths = (2000n * num + den) / (2n * den);
  return `${tenths / 10n}.${tenths % 10n}`;
}

/** Today's fresh fillets that could lead, the catch first. */
export const freshFillets = (listed: Listed[]): Listed[] => listed.filter((entry) => isCurrent(entry.status) && isFillet(entry)).sort(order);

export function selectHero(listed: Listed[]): HeroSelection | null {
  const set = freshFillets(listed);
  const hero = set[0];
  if (!hero) return null;
  const cents = wholeCents(pricePerKg(hero.offer)!);
  const alsoAt = set.slice(1).filter((entry) => wholeCents(pricePerKg(entry.offer)!) === cents);
  let saving: Saving | null = null;
  if (set.length >= 3) {
    const middle = median(set.map((entry) => pricePerKg(entry.offer)!));
    const percent = savingPercent(pricePerKg(hero.offer)!, middle);
    if (percent !== '0.0') saving = { percent, median: middle };
  }
  return { hero, alsoAt, count: set.length, saving };
}

/** With no deal today: the catch of the day the catalog was checked, if it has since lapsed. */
export function lastCatch(catalog: Catalog, listed: Listed[]): Listed | null {
  const then = selectHero(listOffers(catalog.offers, catalog.stores, Date.parse(catalog.metadata.verifiedAt)))?.hero;
  const now = then && listed.find((entry) => entry.offer.id === then.offer.id);
  return now && (now.status.kind === 'expired' || now.status.kind === 'stale') ? now : null;
}
