// A typed flyer price turned into true cost (L2-010), with the sum written out.
import { convert, formatCad, perKgFrom, type Rational, type UnitPrices } from './conversion.ts';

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

export function calculate({ cents, basis, grams, count, yieldPercent }: CalcInput): CalcResult {
  const perKg = basis === 'fillets'
    ? perKgFrom(cents, 'pack', { num: grams!.num * count!.num, den: grams!.den * count!.den })
    : perKgFrom(cents, basis, grams);
  const edible = yieldPercent && { num: perKg.num * 100n * yieldPercent.den, den: perKg.den * yieldPercent.num };
  return { ...convert(perKg), ediblePerKg: edible ? formatCad(edible) : null };
}
