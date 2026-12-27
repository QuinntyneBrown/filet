import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import type { Catalog, Format, Offer, Species, Store } from './catalog.ts';
import type { Rational } from './conversion.ts';
import {
  compareByValue, distanceComponent, formatClass, freshnessComponent, notRatedReason, qualityInputError, qualityPoints, scoreAll, type Score,
} from './il-taglio.ts';
import { listOffers, type Listed } from './leaderboard.ts';

// The test runs in Node; only the time zone variable is touched.
declare const process: { env: Record<string, string | undefined> };

const catalog = source as unknown as Catalog;
const noon = (date: string) => Date.parse(`${date}T12:00:00-05:00`);
const NOW = noon('2026-12-24');
const listed = (offers: Offer[] = catalog.offers, now = NOW, stores: Store[] = catalog.stores) => listOffers(offers, stores, now);
const value = ({ num, den }: Rational) => Number(num) / Number(den);
const totals = (scores: Map<string, Score>) => [...scores].map(([id, score]) => [id, score.total]).sort();

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const NOFRILLS = 'nofrills-fresh-atlantic-fillet-888';
const base = catalog.offers.find((offer) => offer.id === LOBLAWS)!;
const like = (id: string, edit: Partial<Offer> = {}): Offer => ({ ...base, id, ...edit });

// Traces to: L2-012
describe('price component', () => {
  it('L2-012.1 places the $19.58/kg fillets among the 21 fillets of the fixture', () => {
    const score = scoreAll(listed()).get(LOBLAWS)!;
    expect(score.cohort).toEqual({ n: 21, higher: 18, equal: 2 });
    expect(value(score.p)).toBe(95);
  });

  it('L2-012.2 gives a class of one offer 50', () => {
    const score = scoreAll(listed([like('only')])).get('only')!;
    expect(score.cohort.n).toBe(1);
    expect(value(score.p)).toBe(50);
  });

  it('L2-012.4 drops an expired offer from every other score', () => {
    const ending = like('ends-first', { price: 1, window: { from: '2026-12-17', to: '2026-12-24' } });
    const staying = [like('a', { price: 8, window: null }), like('b', { price: 9, window: null })];
    const next = noon('2026-12-25');
    const with_ = scoreAll(listed([ending, ...staying], next));
    expect(with_.has('ends-first')).toBe(false);
    expect([...with_]).toEqual([...scoreAll(listed(staying, next))]);
    expect(with_.size).toBe(2);
  });

  it('compares offers only within their format class', () => {
    const classes: Record<Format, string> = {
      fresh_fillet_skin_on: 'fillet', fresh_fillet_skinless: 'fillet', fresh_fillet_unspecified: 'fillet', fresh_side: 'fillet', sashimi_grade_fillet: 'fillet',
      fresh_steak: 'steak', fresh_tail: 'steak', fresh_portion: 'portion', frozen_value_pack: 'frozen', frozen_marinated_or_tataki: 'frozen',
      smoked_chunks: 'smoked', smoked_cold: 'smoked', whole_dressed: 'whole',
    };
    for (const [format, expected] of Object.entries(classes)) expect(formatClass(format as Format), format).toBe(expected);
  });
});

// Traces to: L2-013
describe('quality component', () => {
  const q = (species: Species, format: Format, harvest: Offer['harvest'] = 'farmed', freshness: Offer['freshness'] = 'fresh') =>
    value(qualityPoints({ species, format, harvest, freshness }));

  it('L2-013.1 gives farmed Atlantic skin-on fillet 72.5', () => {
    expect(q('atlantic', 'fresh_fillet_skin_on')).toBe(72.5);
  });

  it('L2-013.2 gives farmed Atlantic sashimi-grade fillet 82.5', () => {
    expect(q('atlantic', 'sashimi_grade_fillet')).toBe(82.5);
  });

  it('L2-013.3 takes 15 cut points off a previously frozen farmed Coho fillet: 70', () => {
    expect(q('coho', 'fresh_fillet_unspecified', 'farmed', 'frozen_or_previously_frozen')).toBe(70);
  });

  it('L2-013.4 matches every row of both tables', () => {
    const species: [Species, Offer['harvest'], number][] = [
      ['sockeye', 'wild', 100], ['chinook', 'wild', 100], ['chinook', 'farmed', 100], ['coho', 'wild', 90], ['coho', 'farmed', 75], ['coho', 'unspecified', 75],
      ['pacificUnnamed', 'wild', 70], ['atlantic', 'farmed', 65], ['steelhead', 'farmed', 55], ['pink', 'wild', 50], ['pinkPacific', 'unspecified', 50],
    ];
    const cuts: [Format, number][] = [
      ['sashimi_grade_fillet', 100], ['fresh_fillet_skinless', 90], ['fresh_fillet_skin_on', 80], ['fresh_fillet_unspecified', 80], ['fresh_side', 80],
      ['smoked_cold', 75], ['fresh_portion', 70], ['whole_dressed', 70], ['fresh_steak', 65], ['frozen_marinated_or_tataki', 60], ['fresh_tail', 60],
      ['smoked_chunks', 55], ['frozen_value_pack', 50],
    ];
    // Atlantic is 65, so each cut's points are twice Q less 65; a steak is 65, so each species' are too.
    for (const [format, points] of cuts) expect(2 * q('atlantic', format) - 65, format).toBe(points);
    for (const [name, harvest, points] of species) expect(2 * q(name, 'fresh_steak', harvest) - 65, `${harvest} ${name}`).toBe(points);
  });

  it('L2-013.4 takes nothing off a format that is frozen or smoked by nature', () => {
    expect(q('atlantic', 'frozen_value_pack', 'farmed', 'frozen')).toBe(57.5);
    expect(q('atlantic', 'smoked_cold', 'farmed', 'smoked_frozen')).toBe(70);
    expect(q('atlantic', 'whole_dressed', 'farmed', 'frozen')).toBe(60);
  });

  it('L2-013.5 fails an unknown species or format, naming the record', () => {
    const offer = { id: 'x-1', species: 'atlantic' as const, format: 'fresh_side' as const, harvest: 'farmed' as const };
    expect(qualityInputError(offer)).toBeNull();
    expect(qualityInputError({ ...offer, species: 'tuna' as never })).toMatch(/x-1.*species/);
    expect(qualityInputError({ ...offer, format: 'canned' as never })).toMatch(/x-1.*format/);
    // The tables hold only wild Sockeye and wild unnamed Pacific.
    expect(qualityInputError({ ...offer, species: 'sockeye' })).toMatch(/x-1.*species/);
    expect(qualityInputError({ ...offer, species: 'pacificUnnamed', harvest: 'unspecified' })).toMatch(/x-1.*species/);
  });
});

// Traces to: L2-014
describe('score', () => {
  it('L2-014.1 scores the fixture offers on 2026-12-24', () => {
    const scores = scoreAll(listed());
    const ids = [LOBLAWS, NOFRILLS, 'rcss-fresh-atlantic-fillet-888', 'adonis-fresh-atlantic-fillet-999', 'angelos-sushi-grade-atlantic-2799'];
    expect(ids.map((id) => scores.get(id)!.total)).toEqual([88, 88, 87, 69, 47]);
  });

  it('L2-014.2 scores the Food Basics fillet 90 on 2026-12-25', () => {
    expect(scoreAll(listed(catalog.offers, noon('2026-12-25'))).get('foodbasics-fresh-atlantic-fillet-898')!.total).toBe(90);
  });

  it('L2-014.3 gives nothing for distance from 20 km or for freshness from 7 days', () => {
    expect([0, 4, 19.99, 20, 35].map((km) => value(distanceComponent(km)))).toEqual([100, 80, 0.05, 0, 0]);
    expect([-1, 0, 6, 7, 30].map((age) => value(freshnessComponent(age)))).toEqual([100, 100, 100 / 7, 0, 0]);
    const far = catalog.stores.map((store) => ({ ...store, drivingKm: 20 }));
    const week = noon('2026-12-31');
    const score = scoreAll(listed([like('old', { window: null })], week, far)).get('old')!;
    expect([value(score.d), value(score.f)]).toEqual([0, 0]);
    // 45% of 50 and 25% of 72.5, rounded half up.
    expect(score.total).toBe(41);
    expect(value(scoreAll(listed([like('old', { window: null })], NOW)).get('old')!.f)).toBe(100);
  });

  it('L2-014.4 gives no score to an expired, stale, upcoming, unweighed or anomaly offer, and says why', () => {
    const cases: [Offer, string][] = [
      [like('expired', { window: { from: '2026-12-10', to: '2026-12-16' } }), 'expired'],
      [like('stale', { window: null, verifiedAt: '2026-12-10T10:00:00-05:00' }), 'stale'],
      [like('upcoming', { window: { from: '2026-12-26', to: '2026-12-29' } }), 'upcoming'],
      [like('unweighed', { basis: 'unweighed' }), 'weight not published'],
      [like('anomaly', { verification: 'verified_with_anomaly_caveat' }), 'price anomaly'],
    ];
    const entries = listed(cases.map(([offer]) => offer));
    expect(entries.map(notRatedReason)).toEqual(cases.map(([, reason]) => reason));
    expect(scoreAll(entries).size).toBe(0);
    expect(listed([base]).map(notRatedReason)).toEqual([null]);
  });

  it('L2-014.5 is the same in any record order and device time zone', () => {
    const zone = process.env['TZ'];
    try {
      const runs = ['UTC', 'America/Toronto', 'Pacific/Kiritimati'].map((tz, i) => {
        process.env['TZ'] = tz;
        const offers = [...catalog.offers];
        if (i === 1) offers.reverse();
        if (i === 2) offers.sort((a, b) => a.price - b.price);
        return totals(scoreAll(listed(offers)));
      });
      expect(runs[0].length).toBe(47);
      expect(runs[0].every(([, total]) => Number.isInteger(total) && (total as number) > 0 && (total as number) <= 100)).toBe(true);
      expect(runs[1]).toEqual(runs[0]);
      expect(runs[2]).toEqual(runs[0]);
    } finally {
      if (zone === undefined) delete process.env['TZ'];
      else process.env['TZ'] = zone;
    }
  });
});

// Traces to: L2-015
describe('sorting by value', () => {
  const sorted = (offers: Offer[], stores = catalog.stores) => {
    const entries = listed(offers, NOW, stores);
    return entries.sort(compareByValue(scoreAll(entries))).map((entry: Listed) => entry.offer.id);
  };

  it('L2-015.1 puts the nearer of two equal scores at an equal price first', () => {
    const scores = scoreAll(listed());
    expect([scores.get(LOBLAWS)!.total, scores.get(NOFRILLS)!.total]).toEqual([88, 88]);
    const order = sorted(catalog.offers.filter((offer) => offer.id === LOBLAWS || offer.id === NOFRILLS).reverse());
    expect(order).toEqual([LOBLAWS, NOFRILLS]);
  });

  it('L2-015.2 orders offers equal in every key but id by id, in both input orders', () => {
    expect(sorted([like('b'), like('a'), like('B')])).toEqual(['B', 'a', 'b']);
    expect(sorted([like('B'), like('a'), like('b')])).toEqual(['B', 'a', 'b']);
  });

  it('L2-015 breaks a tie of score by the lower price, then the later verification', () => {
    const older = like('a-older', { verifiedAt: '2026-12-24T01:00:00-05:00' });
    expect(sorted([older, like('z-newer')])).toEqual(['z-newer', 'a-older']);
    // One cent more per lb in a class of one leaves the score alone.
    const dear = like('a-dear', { price: 8.89, format: 'whole_dressed' });
    const cheap = like('z-cheap', { price: 8.88, format: 'fresh_portion' });
    expect(scoreAll(listed([dear, cheap])).get('a-dear')!.total).toBeLessThanOrEqual(scoreAll(listed([dear, cheap])).get('z-cheap')!.total);
    expect(sorted([dear, cheap])).toEqual(['z-cheap', 'a-dear']);
  });
});
