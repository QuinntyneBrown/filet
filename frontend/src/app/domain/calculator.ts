// A typed flyer price turned into true cost (L2-010), with the sum written out.
import { convert, formatCad, perKgFrom, wholeCents, type Rational, type UnitPrices } from './conversion.ts';

export type CalcBasis = 'lb' | 'kg' | '100g' | 'pack' | 'fillets';

export interface CalcInput {
  cents: Rational;
  basis: CalcBasis;
  /** A pack's weight, or one fillet's. */
  grams?: Rational;
  count?: Rational;
  yieldPercent?: Rational;
}

export interface CalcResult extends UnitPrices {
  ediblePerKg: string | null;
}

/** The exact cents per kilogram of what was typed, as bought. */
export function typedPerKg({ cents, basis, grams, count }: CalcInput): Rational {
  return basis === 'fillets'
    ? perKgFrom(cents, 'pack', { num: grams!.num * count!.num, den: grams!.den * count!.den })
    : perKgFrom(cents, basis, grams);
}

export interface HeroComparison { direction: 'higher' | 'lower' | 'the same'; delta: string; percent: string }

/** How a price sits against the Catch of the Week, both taken to the whole cent as they are shown (L2-010.4). */
export function compareToHero(perKg: Rational, hero: Rational): HeroComparison {
  const theirs = wholeCents(hero);
  const difference = wholeCents(perKg) - theirs;
  const size = difference < 0n ? -difference : difference;
  const tenths = (2000n * size + theirs) / (2n * theirs);
  return {
    direction: difference > 0n ? 'higher' : difference < 0n ? 'lower' : 'the same',
    delta: formatCad({ num: size, den: 1n }),
    percent: `${tenths / 10n}.${tenths % 10n}`,
  };
}

export function calculate(input: CalcInput): CalcResult {
  const { yieldPercent } = input;
  const perKg = typedPerKg(input);
  const edible = yieldPercent && { num: perKg.num * 100n * yieldPercent.den, den: perKg.den * yieldPercent.num };
  return { ...convert(perKg), ediblePerKg: edible ? formatCad(edible) : null };
}
