// Worked examples taken from the catalog, never typed in by hand (L2-010.5).
import type { Catalog, Offer } from '../domain/catalog.ts';
import { pricePerKg, wholeCents } from '../domain/conversion.ts';
import { isCurrent, offerStatus, torontoDate, type OfferStatus } from '../domain/offer-status.ts';
import { longDate, shortDate, storeName } from '../offer-row/offer-view';

export interface Preset {
  id: string;
  label: string;
  price: string;
  basis: 'lb' | 'kg' | '100g' | 'pack';
  grams: string;
  yield: string;
  source: string;
  sourceUrl: string | null;
  sourceLabel: string;
}

function provenance(offer: Offer, status: OfferStatus): string {
  const lapsed = status.kind === 'expired' ? `flyer expired ${shortDate(offer.window!.to)}, `
    : status.kind === 'stale' ? 'stale price, '
    : status.kind === 'upcoming' ? `flyer starts ${shortDate(offer.window!.from)}, ` : '';
  return `${lapsed}verified on ${longDate(torontoDate(Date.parse(offer.verifiedAt)))}`;
}

/** A small tray, where the shelf price hides the most, and a whole fish, where the yield matters. */
export function calculatorPresets(catalog: Catalog, now: number): Preset[] {
  const stores = new Map(catalog.stores.map((store) => [store.id, storeName(store).name]));
  const perKg = (offer: Offer) => Number(wholeCents(pricePerKg(offer)!));
  const tray = catalog.offers
    .filter((o) => o.basis === 'pack' && o.format.startsWith('fresh_') && o.packageGrams!.min === o.packageGrams!.max && isCurrent(offerStatus(o, now)))
    .sort((a, b) => a.packageGrams!.min - b.packageGrams!.min || perKg(b) - perKg(a))[0];
  const whole = catalog.offers
    .filter((o) => o.format === 'whole_dressed' && o.basis !== 'unweighed')
    .sort((a, b) => b.verifiedAt.localeCompare(a.verifiedAt))[0];

  return [tray, whole].filter(Boolean).map((offer) => {
    const status = offerStatus(offer, now);
    const store = stores.get(offer.storeId)!;
    const label = offer === tray ? `${store} ${offer.advertisedUnit}` : `Whole salmon${status.kind === 'expired' ? ' (expired)' : ''}`;
    return {
      id: offer.id,
      label,
      price: offer.price.toFixed(2),
      basis: offer.basis as Preset['basis'],
      grams: offer.basis === 'pack' ? String(offer.packageGrams!.min) : '',
      // Only a published yield is the store's to fill in; a research estimate is left to the shopper.
      yield: offer.yield?.sourceUrl ? String(offer.yield.percent) : '',
      source: `Example from ${store}, ${provenance(offer, status)}.${offer.memberCondition ? ` Condition: ${offer.memberCondition}.` : ''}`,
      sourceUrl: offer.sourceUrl,
      sourceLabel: `Source for ${offer.productName} at ${store}`,
    };
  });
}
