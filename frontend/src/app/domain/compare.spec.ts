import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import { buildComparison, call, edibleServing, servingCents } from './compare.ts';
import type { Catalog } from './catalog.ts';
import { wholeCents } from './conversion.ts';
import { listOffers } from './leaderboard.ts';

const catalog = source as unknown as Catalog;
const NOON = Date.parse('2026-12-24T12:00:00-05:00');
const listed = listOffers(catalog.offers, catalog.stores, NOON);
const offers = (...ids: string[]) => ids.map((id) => listed.find((entry) => entry.offer.id === id)!);

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const NOFRILLS = 'nofrills-fresh-atlantic-fillet-888';
const WALMART = 'walmart-coho-side-897';
const WHOLE = 'nations-whole-salmon-479-expired-dec20';

// Traces to: L2-025
describe('the comparison', () => {
  it('L2-025.1 costs 170 g to the cent', () => {
    expect(offers(LOBLAWS, WALMART).map(servingCents)).toEqual([333n, 336n]);
  });

  it('L2-025.2 marks every offer at the lowest cost, and none when there is nothing to set it against', () => {
    expect([...buildComparison(offers(WALMART, LOBLAWS, NOFRILLS)).cheapestIds]).toEqual([LOBLAWS, NOFRILLS]);
    expect(buildComparison(offers(LOBLAWS)).cheapestIds.size).toBe(0);
  });

  it('L2-025.3 costs 170 g of edible fish at the sourced yield', () => {
    expect(wholeCents(edibleServing(offers(WHOLE)[0])!)).toBe(290n);
  });

  it('L2-025.4 computes no edible cost without a sourced yield', () => {
    expect(edibleServing(offers(LOBLAWS)[0])).toBeNull();
  });

  it('L2-025.5 calls only between current prices, the nearer store first when they are equal', () => {
    expect(call(offers(WHOLE, LOBLAWS))).toBeNull();
    const made = call(offers(WHOLE, NOFRILLS, LOBLAWS))!;
    expect([made.winner.offer.id, made.next.offer.id, made.less]).toEqual([LOBLAWS, NOFRILLS, 0n]);
  });
});
