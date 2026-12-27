import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import type { Catalog } from './catalog.ts';
import { pricePerKg } from './conversion.ts';
import { scoreAll } from './il-taglio.ts';
import { board, listOffers, type Listed } from './leaderboard.ts';
import { sortRanked } from './sort.ts';

const catalog = source as unknown as Catalog;
const listed = listOffers(catalog.offers, catalog.stores, Date.parse('2026-12-24T12:00:00-05:00'));
const { ranked } = board(listed);
const scores = scoreAll(listed);
const perKg = ({ offer }: Listed) => Number(pricePerKg(offer)!.num) / Number(pricePerKg(offer)!.den);

// Traces to: L2-017
describe('the sort orders', () => {
  it('L2-017.1 never lets the unrounded price per kg decrease', () => {
    const prices = sortRanked(ranked, 'price', scores).map(perKg);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('L2-017.1 breaks a price tie by drive, then score, then id', () => {
    const at = ranked[0];
    const entry = (id: string, drivingKm: number): Listed => ({ ...at, offer: { ...at.offer, id }, store: { ...at.store, drivingKm } });
    const tied = [entry('d', 2), entry('c', 1), entry('b', 1), entry('a', 1)];
    const sample = [...scores.values()][0];
    const totals: [string, number][] = [["a", 50], ["b", 90], ["c", 90], ["d", 99]];
    const given = new Map(totals.map(([id, total]) => [id, { ...sample, total }]));
    expect(sortRanked(tied, 'price', given).map((e) => e.offer.id)).toEqual(['b', 'c', 'a', 'd']);
  });

  it('L2-017.5 puts the highest price first and breaks a tie the same way', () => {
    const prices = sortRanked(ranked, 'price-high', scores).map(perKg);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
    const at = ranked[0];
    const entry = (id: string, drivingKm: number, price: number): Listed => ({ ...at, offer: { ...at.offer, id, price }, store: { ...at.store, drivingKm } });
    const sample = [...scores.values()][0];
    const given = new Map(['a', 'b', 'c'].map((id) => [id, { ...sample, total: 50 }]));
    const mixed = [entry('a', 1, 5), entry('c', 3, 9), entry('b', 2, 9)];
    expect(sortRanked(mixed, 'price-high', given).map((e) => e.offer.id)).toEqual(['b', 'c', 'a']);
  });

  it('L2-017.2 orders by drive, then price per kg, then id', () => {
    const sorted = sortRanked(ranked, 'drive', scores);
    for (let i = 1; i < sorted.length; i++) {
      const [a, b] = [sorted[i - 1], sorted[i]];
      expect(a.store.drivingKm).toBeLessThanOrEqual(b.store.drivingKm);
      if (a.store.drivingKm === b.store.drivingKm) expect(perKg(a)).toBeLessThanOrEqual(perKg(b));
    }
  });
});
