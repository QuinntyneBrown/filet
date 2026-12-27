import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import type { Basis, Offer } from './catalog.ts';
import { priceError, unitPrices } from './conversion.ts';

const pack = { price: 4.99, basis: 'pack' as const, packageGrams: { min: 113, max: 113 } };

// Traces to: L2-009
describe('price validation', () => {
  it('L2-009.4 rejects a zero price, a negative price and a pack without a positive weight', () => {
    expect(priceError(pack)).toBeNull();
    expect(priceError({ ...pack, price: 0 })).toMatch(/price/);
    expect(priceError({ ...pack, price: -1 })).toMatch(/price/);
    expect(priceError({ ...pack, packageGrams: null })).toMatch(/packageGrams/);
    expect(priceError({ ...pack, packageGrams: { min: 0, max: 113 } })).toMatch(/packageGrams/);
    expect(priceError({ price: 9.99, basis: 'lb', packageGrams: null })).toBeNull();
  });
});

const priced = (price: number, basis: Basis, grams?: number) => ({ price, basis, packageGrams: grams ? { min: grams, max: grams } : null });

// Traces to: L2-009
describe('unit conversion', () => {
  it.each([
    [priced(8.88, 'lb'), '$19.58', '$8.88', '$1.96', '$3.33'],
    [priced(9.99, 'lb', 900), '$22.02', '$9.99', '$2.20', '$3.74'],
    [priced(4.99, 'pack', 113), '$44.16', '$20.03', '$4.42', '$7.51'],
    [priced(35.0, 'pack', 908), '$38.55', '$17.48', '$3.85', '$6.55'],
    [priced(39.98, 'pack', 2268), '$17.63', '$8.00', '$1.76', '$3.00'],
    [priced(5.99, '100g'), '$59.90', '$27.17', '$5.99', '$10.18'],
  ])('L2-009.1 converts %o exactly', (offer, perKg, perLb, per100g, perServing) => {
    expect(unitPrices(offer)).toEqual({ perKg, perLb, per100g, perServing });
  });

  it('L2-009.2 rounds a half cent up once: $10.05/kg is $1.01 per 100 g', () => {
    expect(unitPrices(priced(10.05, 'kg'))?.per100g).toBe('$1.01');
    expect(unitPrices(priced(1234.56, 'kg'))?.perKg).toBe('$1,234.56');
  });

  it('L2-009.3 produces no number for an unweighed offer', () => {
    expect(unitPrices(priced(18.99, 'unweighed'))).toBeNull();
  });

  it('L2-009.5 matches the recorded values of every weighed offer to the cent', () => {
    const weighed = (source.offers as unknown as Offer[]).filter((offer) => offer.basis !== 'unweighed');
    expect(weighed.length).toBe(53);
    for (const offer of weighed) {
      const { perKg, perLb, per100g, perServing } = offer.recordedNormalized!;
      const cents = (value: number) => `$${value.toFixed(2)}`;
      expect(unitPrices(offer), offer.id).toEqual({ perKg: cents(perKg), perLb: cents(perLb), per100g: cents(per100g), perServing: cents(perServing) });
    }
  });
});
