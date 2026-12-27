import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import type { Catalog, Offer, Store } from './catalog.ts';
import { lastCatch, savingPercent, selectHero } from './hero.ts';
import { listOffers } from './leaderboard.ts';

const catalog = source as unknown as Catalog;
const NOON = Date.parse('2026-12-24T12:00:00-05:00');
const pick = (offers: Offer[], stores: Store[] = catalog.stores, now = NOON) => selectHero(listOffers(offers, stores, now));

const base = catalog.offers.find((o) => o.id === 'loblaws-fresh-atlantic-fillet-888')!;
const cheaper = (changes: Partial<Offer>): Offer => ({ ...base, id: 'cheaper', price: 1, ...changes });
const outside: Store = { ...catalog.stores[0], id: 'elsewhere', inMississauga: false, status: 'regional_outside_mississauga' };

// Traces to: L2-001
describe('the fresh fillet set', () => {
  const unchanged = pick(catalog.offers)!;

  it('L2-001.1 holds 18 offers on the fixture date', () => {
    expect(unchanged.count).toBe(18);
    expect(unchanged.hero.offer.id).toBe(base.id);
    expect(unchanged.alsoAt.map((e) => e.store.id)).toHaveLength(2);
  });

  it.each([
    ['expired', { window: { from: '2026-12-01', to: '2026-12-20' } }],
    ['stale', { window: null, verifiedAt: '2026-12-01T12:00:00-05:00' }],
    ['upcoming', { window: { from: '2026-12-26', to: '2026-12-30' } }],
    ['anomaly-flagged', { verification: 'verified_with_anomaly_caveat' }],
    ['unweighed', { basis: 'unweighed' }],
    ['outside Mississauga', { storeId: 'elsewhere' }],
    ['a steak', { format: 'fresh_steak' }],
    ['a tail', { format: 'fresh_tail' }],
    ['a portion', { format: 'fresh_portion' }],
    ['a whole fish', { format: 'whole_dressed' }],
    ['smoked', { format: 'smoked_cold' }],
    ['a frozen pack', { format: 'frozen_value_pack' }],
  ] as [string, Partial<Offer>][])('L2-001.4 never chooses a cheaper offer that is %s', (_kind, changes) => {
    const selection = pick([...catalog.offers, cheaper(changes)], [...catalog.stores, outside])!;
    expect(selection.hero.offer.id).toBe(base.id);
    expect(selection.count).toBe(18);
  });

  it('L2-001.4 does choose a cheaper offer that is eligible', () => {
    expect(pick([...catalog.offers, cheaper({})])!.hero.offer.id).toBe('cheaper');
  });

  it('L2-001.5 breaks an equal price and distance the same way in either catalog order', () => {
    const pair = [cheaper({ id: 'b-offer' }), cheaper({ id: 'a-offer' })];
    for (const offers of [pair, [...pair].reverse()]) expect(pick(offers)!.hero.offer.id).toBe('a-offer');
    const near = { ...catalog.stores[0], id: 'b-store' };
    const same = { ...catalog.stores[0], id: 'a-store' };
    const stores = [cheaper({ id: 'a', storeId: 'b-store' }), cheaper({ id: 'b', storeId: 'a-store' })];
    for (const offers of [stores, [...stores].reverse()]) expect(pick(offers, [near, same])!.hero.store.id).toBe('a-store');
  });

  it('L2-032.6 never chooses or counts an upcoming offer', () => {
    const selection = pick([...catalog.offers, cheaper({ window: { from: '2026-12-26', to: '2026-12-30' } })])!;
    expect(selection.count).toBe(18);
    expect(selection.hero.offer.id).toBe(base.id);
  });

  it('L2-001.6 has nothing once every fillet has lapsed, and remembers the catch of the check day', () => {
    const later = listOffers(catalog.offers, catalog.stores, Date.parse('2027-01-01T12:00:00-05:00'));
    expect(selectHero(later)).toBeNull();
    expect(lastCatch(catalog, later)!.offer.id).toBe(base.id);
  });
});

// Traces to: L2-003
describe('the saving against the median', () => {
  const fillet = (id: string, price: number) => cheaper({ id, price, basis: 'kg' });

  it('L2-003.1 is 15.3% below a median of $23.13/kg on the fixture date', () => {
    const selection = pick(catalog.offers)!;
    expect(selection.saving).toMatchObject({ percent: '15.3' });
  });

  it('L2-003.3 is not stated for fewer than three offers', () => {
    expect(pick([fillet('a', 10), fillet('b', 20)])!.saving).toBeNull();
  });

  it('L2-003.4 is not claimed when it rounds to 0.0% or less', () => {
    expect(pick([fillet('a', 10), fillet('b', 10), fillet('c', 10)])!.saving).toBeNull();
    expect(pick([fillet('a', 100), fillet('b', 100.04), fillet('c', 100.04)])!.saving).toBeNull();
  });

  it('L2-003.1 takes the mean of the two middle prices of an even count', () => {
    const selection = pick([fillet('a', 10), fillet('b', 20), fillet('c', 30), fillet('d', 40)])!;
    expect(selection.saving!.percent).toBe('60.0');
  });

  it('L2-003.1 rounds half up to one decimal', () => {
    expect(savingPercent({ num: 1999n, den: 1n }, { num: 2000n, den: 1n })).toBe('0.1');
  });
});
