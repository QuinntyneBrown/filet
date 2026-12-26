// What a shopper may type into the calculator (L2-011). Text is only matched against a pattern: never evaluated.
import type { Rational } from './conversion.ts';

export type FieldKind = 'price' | 'weight' | 'count' | 'yield';
export type Parsed = { value: Rational } | { error: string };

/** Limits and most decimals, with the message that names both. */
const RULES: Record<FieldKind, { min: [bigint, bigint]; max: bigint; decimals: number; error: string }> = {
  price: { min: [1n, 100n], max: 10_000n, decimals: 2, error: 'Price: enter 0.01 to 10000.00, using a dot and at most two decimals.' },
  weight: { min: [1n, 1n], max: 100_000n, decimals: Infinity, error: 'Weight: enter 1 to 100000 grams.' },
  count: { min: [1n, 1n], max: 100n, decimals: 0, error: 'Number of fillets: enter a whole number from 1 to 100.' },
  yield: { min: [1n, 1n], max: 100n, decimals: Infinity, error: 'Edible yield: enter 1 to 100 percent.' },
};

/** A price comes back in cents; every other field in its own unit. Both are exact. */
export function parseCalculatorField(kind: FieldKind, text: string): Parsed {
  const rule = RULES[kind];
  const match = /^(\d*)(?:(\.)(\d*))?$/.exec(text.trim().replace(/^\$/, '').trim());
  const [, whole = '', dot, fraction = ''] = match ?? [];
  if (!match || !(whole + fraction) || fraction.length > rule.decimals || (dot && rule.decimals === 0)) return { error: rule.error };
  const num = BigInt(whole + fraction);
  const den = 10n ** BigInt(fraction.length);
  const [low, per] = rule.min;
  if (num * per < low * den || num > rule.max * den) return { error: rule.error };
  return { value: kind === 'price' ? { num: (num * 100n) / den, den: 1n } : { num, den } };
}
