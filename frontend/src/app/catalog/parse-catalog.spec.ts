import source from '../../../../data/fixtures/catalog-2026-12-24.json';
import { parseCatalog } from './parse-catalog';

const variant = (edit: (catalog: any) => void) => {
  const catalog = structuredClone(source) as any;
  edit(catalog);
  return catalog;
};
const ID = 'sobeys-coho-fillet-899';
const offer = (catalog: any) => catalog.offers.find((o: any) => o.id === ID);
const accepted = (json: unknown) => {
  const parsed = parseCatalog(json);
  if (parsed.kind !== 'ok') throw new Error(parsed.kind);
  return parsed;
};

// Traces to: L2-045
describe('parseCatalog', () => {
  it('L2-045.2 accepts the published catalog whole', () => {
    const { catalog, rejected } = accepted(source);
    expect([catalog.stores.length, catalog.offers.length, rejected.length]).toEqual([26, 55, 0]);
  });

  it('L2-045.2 rejects an offer whose store does not exist', () => {
    const { catalog, rejected } = accepted(variant((c) => (offer(c).storeId = 'nowhere')));
    expect(rejected).toEqual([ID]);
    expect(catalog.offers.some((o) => o.id === ID)).toBe(false);
  });

  // The same records the build schema refuses.
  it.each<[string, (o: any) => void]>([
    ['a missing price', (o) => delete o.price],
    ['a zero price', (o) => (o.price = 0)],
    ['an unknown harvest method', (o) => (o.harvest = 'ranched')],
    ['an unknown species', (o) => (o.species = 'tuna')],
    ['an unknown format', (o) => (o.format = 'canned')],
    ['a missing product name', (o) => delete o.productName],
    ['a window ending before it starts', (o) => (o.window = { from: '2026-12-24', to: '2026-12-17' })],
    ['an unreadable verification time', (o) => (o.verifiedAt = 'yesterday')],
    ['a pack without a weight', (o) => Object.assign(o, { basis: 'pack', packageGrams: null })],
  ])('L2-045.2 rejects %s', (_name, edit) => {
    expect(accepted(variant((c) => edit(offer(c)))).rejected).toEqual([ID]);
  });

  it('L2-045.2 excludes an invalid store together with its offers', () => {
    const { catalog, rejected } = accepted(variant((c) => delete c.stores.find((s: any) => s.id === offer(c).storeId).drivingKm));
    expect(rejected).toContain(ID);
    expect(catalog.stores.length).toBe(25);
  });

  it('L2-045.2 keeps a record with a non-https address but drops the link', () => {
    const { catalog, rejected } = accepted(variant((c) => (offer(c).sourceUrl = 'javascript:alert(1)')));
    expect(rejected).toEqual([]);
    expect(catalog.offers.find((o) => o.id === ID)!.sourceUrl).toBeNull();
  });
});

// Traces to: L2-038
describe('catalog version', () => {
  it('L2-038.2 accepts a higher minor version', () => {
    expect(parseCatalog(variant((c) => (c.metadata.schemaVersion = '1.9'))).kind).toBe('ok');
  });

  it('L2-038.3 refuses another major version', () => {
    expect(parseCatalog(variant((c) => (c.metadata.schemaVersion = '2.0'))).kind).toBe('version');
  });

  it('L2-038.3 refuses a document that is not a catalog', () => {
    for (const bad of [null, [], {}, variant((c) => delete c.metadata.verifiedAt), variant((c) => delete c.anchor)]) {
      expect(parseCatalog(bad).kind).toBe('invalid');
    }
  });
});
