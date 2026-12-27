import { constraint, parsePlan, shoppingQuery, type Query } from './query';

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

  it('L2-061.8 tells the model the limits that its answer is held to', () => {
    // “100 g” once came back as 100 people, which the check above rejects.
    expect(constraint.properties.people).toEqual({ type: 'integer', minimum: 0, maximum: 99 });
    expect(constraint.properties.maxKm).toEqual({ type: 'number', minimum: 0, maximum: 1000 });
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

  it('L2-061.11 never counts a weight, a price or a distance as people', () => {
    expect(shoppingQuery('How much for 1 kg of coho?', [])).toEqual({ intent: 'price', species: 'coho', weight: { grams: 1000, label: '1 kg' } });
    expect(shoppingQuery('half a pound of coho', []).weight).toEqual({ grams: 227, label: '0.5 lb' });
    expect(shoppingQuery('coho for 10 dollars a pound', [])).toEqual({ intent: 'price', species: 'coho', unit: 'lb', limit: { dollars: 10, per: 'lb' } });
    const compare = parsePlan(JSON.stringify({ ...example, intent: 'compare', species: 'keep', people: 2 }));
    expect(shoppingQuery('what about two', [], { intent: 'price', species: 'coho' }, compare)).toEqual({ intent: 'price', species: 'coho', people: 2 });
    expect(shoppingQuery('coho, not farmed', [])).toEqual({ intent: 'price', species: 'coho', harvest: 'wild' });
    expect(shoppingQuery('and our two kids', [], { intent: 'price', people: 2 }).people).toBe(4);
    expect(shoppingQuery('there are 4 of us', [], { intent: 'price' }, undefined, { storeId: 'metro-iona', offers: true }))
      .toEqual({ intent: 'price', people: 4 });
    expect(shoppingQuery('coho for 5 km', []).people).toBeUndefined();
    expect(shoppingQuery('Where can I buy Coho single portion for the best price now', []))
      .toEqual({ intent: 'price', species: 'coho', single: true, people: 1 });
  });

  it('L2-061.12, .14 facts, sides and small talk never reach the next question', () => {
    const previous: Query = { intent: 'compare', people: 4, sides: [{ species: 'coho' }, { species: 'atlantic' }], limit: { dollars: 5 }, unit: 'lb', cheaper: true };
    expect(shoppingQuery('hey filet', [])).toEqual({ intent: 'scope', social: 'hello' });
    expect(shoppingQuery('thanks', [], previous)).toEqual({ intent: 'scope', people: 4, social: 'thanks', limit: { dollars: 5 } });
    expect(shoppingQuery('is it open?', [], previous, undefined, { storeId: 'metro-iona', offers: true })).toEqual({ intent: 'detail', people: 4, about: 'hours', limit: { dollars: 5 } });
    // A price limit is a constraint, so it stays until the shopper changes it or starts over.
    expect(shoppingQuery('and smoked?', [], previous)).toEqual({ intent: 'price', people: 4, cut: 'smoked', state: 'smoked', limit: { dollars: 5 } });
    expect(shoppingQuery('any price', [], previous).limit).toBeUndefined();
    expect(shoppingQuery('Where can I buy salmon?', [], previous).limit).toBeUndefined();
  });
});
