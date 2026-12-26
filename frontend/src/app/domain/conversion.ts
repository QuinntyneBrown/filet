import type { Offer } from './catalog.ts';

/** The reason a price cannot be used, or null. A pack needs a positive weight. */
export function priceError(offer: Pick<Offer, 'price' | 'basis' | 'packageGrams'>): string | null {
  if (!(offer.price > 0)) return 'price must be greater than zero';
  if (offer.basis === 'pack' && !(offer.packageGrams && offer.packageGrams.min > 0)) return 'packageGrams must give a positive weight for a pack';
  return null;
}
