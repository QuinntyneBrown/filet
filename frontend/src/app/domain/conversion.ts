// Exact conversion on integers (L2-009). Money is a fraction of cents and is rounded once, at display.
import type { Offer } from './catalog.ts';

type Priced = Pick<Offer, 'price' | 'basis' | 'packageGrams'>;

/** The reason a price cannot be used, or null. A pack needs a positive weight. */
export function priceError(offer: Priced): string | null {
  if (!(offer.price > 0)) return 'price must be greater than zero';
  if (offer.basis === 'pack' && !(offer.packageGrams && offer.packageGrams.min > 0)) return 'packageGrams must give a positive weight for a pack';
  return null;
}

export interface Rational { num: bigint; den: bigint }
export interface UnitPrices { perKg: string; perLb: string; per100g: string; perServing: string }

/** 1 lb = 45359237 / 100000000 kg, exactly. */
const LB = { num: 45_359_237n, den: 100_000_000n };
const times = (a: Rational, num: bigint, den = 1n): Rational => ({ num: a.num * num, den: a.den * den });

/** Cents per kilogram from a price in cents on a weighed basis; a pack's grams are its whole weight. */
export function perKgFrom(cents: Rational, basis: 'lb' | 'kg' | '100g' | 'pack', grams: Rational = { num: 1n, den: 1n }): Rational {
  switch (basis) {
    case 'lb': return times(cents, LB.den, LB.num);
    case 'kg': return cents;
    case '100g': return times(cents, 10n);
    case 'pack': return times(cents, 1000n * grams.den, grams.num);
  }
}

/** Cents per kilogram, or null when the price has no weight. A weight range uses its smallest. */
export function pricePerKg(offer: Priced): Rational | null {
  if (offer.basis === 'unweighed' || priceError(offer)) return null;
  const cents = { num: BigInt(Math.round(offer.price * 100)), den: 1n };
  const grams = offer.basis === 'pack' ? { num: BigInt(offer.packageGrams!.min), den: 1n } : undefined;
  return perKgFrom(cents, offer.basis, grams);
}

/** Half up to the whole cent. */
export const wholeCents = ({ num, den }: Rational): bigint => (2n * num + den) / (2n * den);

/** Rounds half up to the cent and writes it as $1,234.56. */
export function formatCad(amount: Rational): string {
  const cents = wholeCents(amount);
  const dollars = String(cents / 100n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `$${dollars}.${String(cents % 100n).padStart(2, '0')}`;
}

export function unitPrices(offer: Priced): UnitPrices | null {
  const perKg = pricePerKg(offer);
  return perKg && convert(perKg);
}

/** One exact $/kg as the price of the chosen unit, still exact. */
export const inUnit = (perKg: Rational, unit: 'lb' | 'kg' | '100g'): Rational =>
  unit === 'lb' ? times(perKg, LB.num, LB.den) : unit === '100g' ? times(perKg, 1n, 10n) : perKg;

/** The four prices of one exact $/kg, each rounded once from it. */
export function convert(perKg: Rational): UnitPrices {
  return {
    perKg: formatCad(perKg),
    perLb: formatCad(times(perKg, LB.num, LB.den)),
    per100g: formatCad(times(perKg, 1n, 10n)),
    perServing: formatCad(times(perKg, 17n, 100n)),
  };
}
