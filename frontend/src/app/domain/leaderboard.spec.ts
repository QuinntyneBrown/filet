import source from '../../../../data/catalog.source.json';
import type { Catalog } from './catalog.ts';
import { board, listOffers } from './leaderboard.ts';

const catalog = source as unknown as Catalog;
const at = (instant: string) => board(listOffers(catalog.offers, catalog.stores, Date.parse(instant)));

// Traces to: L2-006
describe('the board', () => {
  it('L2-006.2 ranks equal cent prices together and skips the ranks they use', () => {
    const { ranked } = at('2026-12-24T12:00:00-05:00');
    expect(ranked.slice(0, 7).map((r) => r.rank)).toEqual([1, 2, 3, 3, 3, 3, 7]);
    expect(ranked[0].offer.id).toBe('freshpalace-salmon-steak-798');
  });

  it('L2-005.1 holds 47 ranked and 3 unranked offers on the fixture date', () => {
    const { ranked, unranked } = at('2026-12-24T12:00:00-05:00');
    expect([ranked.length, unranked.length]).toEqual([47, 3]);
  });
});
