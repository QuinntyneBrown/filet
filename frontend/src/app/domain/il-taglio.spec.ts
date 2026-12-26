import { qualityInputError } from './il-taglio.ts';

// Traces to: L2-013
describe('quality inputs', () => {
  it('L2-013.5 fails an unknown species or format, naming the record', () => {
    const offer = { id: 'x-1', species: 'atlantic' as const, format: 'fresh_side' as const };
    expect(qualityInputError(offer)).toBeNull();
    expect(qualityInputError({ ...offer, species: 'tuna' as never })).toMatch(/x-1.*species/);
    expect(qualityInputError({ ...offer, format: 'canned' as never })).toMatch(/x-1.*format/);
  });
});
