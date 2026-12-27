import { parsePlan, shoppingQuery, type Query } from './query';

const example = {
  intent: 'price', topic: 'none', people: 4, maxKm: 0,
  species: 'coho', cut: 'keep', state: 'keep', harvest: 'keep',
};

// Traces to: L2-061.3, L2-061.4, L2-061.8
describe('the boundary between Nano and the salmon tools', () => {
  it('L2-061.8 rejects malformed output and every field outside the allowed plan', () => {
    for (const raw of ['', '{}', 'null', '[]', 'Find salmon']) {
      expect(() => parsePlan(raw)).toThrow();
    }
    for (const extra of [
      { intent: 'save_salmon_offer' }, { species: 'constructor' }, { cut: 'sashimi' },
      { topic: 'https://example.org' }, { people: '4' }, { people: -1 }, { people: 4.5 },
      { people: 100 }, { maxKm: -1 }, { maxKm: 1001 }, { storeId: 'guess' }, { price: 0.01 },
    ]) {
      expect(() => parsePlan(JSON.stringify({ ...example, ...extra }))).toThrow();
    }
  });

  it('L2-061.3 leaves all cuts open when portions are a quantity or filet is a greeting', () => {
    expect(shoppingQuery('Hey filet, any coho for four?', [])).toEqual({ intent: 'price', species: 'coho', people: 4 });
    expect(shoppingQuery('How much for 4 portions of coho?', [])).toEqual({ intent: 'price', species: 'coho', people: 4 });
    expect(shoppingQuery('Any salmon portions within 4.5 km?', [])).toEqual({ intent: 'price', cut: 'portion', maxKm: 4.5 });
  });

  it('L2-061.4 preserves the previous turn and accepts only changes supported by the new question', () => {
    const previous: Query = { intent: 'price', species: 'coho', people: 4, maxKm: 5, state: 'fresh', harvest: 'farmed' };
    const plan = parsePlan(JSON.stringify({ ...example, intent: 'closest', species: 'any', harvest: 'any', state: 'frozen', people: 1 }));
    expect(shoppingQuery('Could I make a shorter trip?', [], Object.freeze(previous), plan))
      .toEqual({ ...previous, intent: 'closest' });
    expect(shoppingQuery('Any species at any distance', [], previous))
      .toEqual({ intent: 'price', people: 4, state: 'fresh', harvest: 'farmed' });
  });
});
