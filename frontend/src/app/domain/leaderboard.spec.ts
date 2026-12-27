import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import type { Catalog } from './catalog.ts';
import { board, listOffers, storeCounts, unpricedStores } from './leaderboard.ts';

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

// Traces to: L2-005
describe('stores without a price', () => {
  const unpricedAt = (instant: string) => unpricedStores(listOffers(catalog.offers, catalog.stores, Date.parse(instant)), catalog.stores);

  it('L2-005.3 names the last expiry of a store whose flyers lapsed', () => {
    const entries = unpricedAt('2026-12-24T12:00:00-05:00');
    expect(entries.length).toBe(9);
    expect(entries.find((e) => e.store.id === 'tnt-central-pkwy')).toMatchObject({ reason: 'expired', date: '2026-12-21' });
    expect(entries.find((e) => e.store.id === 'costco-dundas-e')).toMatchObject({ reason: 'none' });
  });

  it('L2-007.1 counts the audited stores by city', () => {
    expect(storeCounts(catalog.stores)).toBe('26 audited stores: 24 in Mississauga and 2 in Oakville');
  });
});
