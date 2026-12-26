import { priceError } from './conversion.ts';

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
