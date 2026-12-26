import type { Unit } from '../core/codecs';

/** How each unit is written on a control, after a price, and said aloud. */
export const UNIT_NAMES: Record<Unit, { short: string; per: string; spoken: string }> = {
  lb: { short: '$/lb', per: 'per lb', spoken: 'per pound' },
  kg: { short: '$/kg', per: 'per kg', spoken: 'per kilogram' },
  '100g': { short: '$/100g', per: 'per 100g', spoken: 'per 100 grams' },
};
