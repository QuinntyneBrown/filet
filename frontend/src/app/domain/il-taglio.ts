import { FORMATS, SPECIES, type Offer } from './catalog.ts';

/** Why an offer cannot be scored for quality, or null: its species and cut must be in the point tables. */
export function qualityInputError(offer: Pick<Offer, 'id' | 'species' | 'format'>): string | null {
  if (!SPECIES.includes(offer.species)) return `${offer.id}: species "${offer.species}" is not in the quality table`;
  if (!FORMATS.includes(offer.format)) return `${offer.id}: format "${offer.format}" is not in the quality table`;
  return null;
}
