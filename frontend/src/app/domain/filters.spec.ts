import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import { FORMATS, SPECIES, type Catalog } from './catalog.ts';
import { applyFilters, CUT_CHOICES, CUT_GROUP, NO_FILTERS, optionCounts, SPECIES_CHOICES, SPECIES_GROUP, statesOf } from './filters.ts';
import { listOffers } from './leaderboard.ts';

const catalog = source as unknown as Catalog;
const listed = listOffers(catalog.offers, catalog.stores, Date.parse('2026-12-24T12:00:00-05:00'));

// Traces to: L2-016
describe('the filters', () => {
  it('L2-016.3 give every species and cut in the catalog schema a choice', () => {
    expect(SPECIES.filter((species) => !(SPECIES_GROUP[species] in SPECIES_CHOICES))).toEqual([]);
    expect(FORMATS.filter((format) => !(CUT_GROUP[format] in CUT_CHOICES))).toEqual([]);
  });

  it('L2-016 count a fresh sashimi-grade fillet as both Fresh and Sashimi-grade', () => {
    expect(statesOf({ freshness: 'fresh', format: 'sashimi_grade_fillet' })).toEqual(['fresh', 'sashimi']);
    expect(statesOf({ freshness: 'smoked_frozen', format: 'smoked_cold' })).toEqual(['smoked']);
  });

  it('L2-016.2 keep a store at exactly the maximum distance', () => {
    const at = listed[0];
    const entry = (drivingKm: number) => ({ ...at, store: { ...at.store, drivingKm } });
    const filters = { ...NO_FILTERS, maxKm: 2 };
    expect(applyFilters([entry(2), entry(2.01)], filters).map((e) => e.store.drivingKm)).toEqual([2]);
  });

  it('L2-016.4 count what each choice would keep', () => {
    expect(optionCounts(listed.slice(0, 0)).species.sockeye).toBe(0);
    const counts = optionCounts(listed);
    expect(Object.values(counts.species).reduce((a, b) => a + b, 0)).toBe(listed.length);
  });
});
