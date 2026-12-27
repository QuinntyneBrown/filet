import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { offer, schemaFile, source, sourceFile, store, validate, variant } from './lib.ts';

// Traces to: L2-031
test('L2-031.1 the catalog validates against the schema with no errors', () => {
  const { code, output } = validate(sourceFile);
  assert.equal(code, 0, output);
  assert.match(output, /schema: ok/);
});

const bad: [string, (c: any) => void, RegExp][] = [
  ['a missing required field', (c) => delete offer(c, 'sobeys-coho-fillet-899').productName, /sobeys-coho-fillet-899.*productName/],
  ['an unknown enum value', (c) => (offer(c, 'sobeys-coho-fillet-899').harvest = 'ranched'), /sobeys-coho-fillet-899.*harvest/],
  ['a non-https URL', (c) => (offer(c, 'sobeys-coho-fillet-899').sourceUrl = 'http://example.com/x'), /sobeys-coho-fillet-899.*sourceUrl/],
  ['a window ending before it starts', (c) => (offer(c, 'sobeys-coho-fillet-899').window = { from: '2026-12-24', to: '2026-12-17' }), /sobeys-coho-fillet-899.*window/],
  ['an impossible date', (c) => (offer(c, 'sobeys-coho-fillet-899').window = { from: '2026-12-17', to: '2026-13-40' }), /sobeys-coho-fillet-899.*window/],
  ['an unknown extra field', (c) => (offer(c, 'sobeys-coho-fillet-899').status = 'active'), /sobeys-coho-fillet-899.*status/],
];

// Traces to: L2-031
for (const [name, edit, expected] of bad) {
  test(`L2-031.2 ${name} fails, naming the record and field`, () => {
    const { code, output } = validate(variant(edit));
    assert.equal(code, 1, output);
    assert.match(output, expected);
  });
}

// Traces to: L2-031
test('L2-031.3 the fixture has 26 stores and 55 offers with unique ids and no dangling reference', () => {
  const { stores, offers } = source();
  assert.equal(stores.length, 26);
  assert.equal(offers.length, 55);
  assert.equal(new Set(stores.map((s: any) => s.id)).size, 26);
  assert.equal(new Set(offers.map((o: any) => o.id)).size, 55);
  const ids = new Set(stores.map((s: any) => s.id));
  assert.deepEqual(offers.filter((o: any) => !ids.has(o.storeId)), []);

  const dangling = validate(variant((c) => (offer(c, 'sobeys-coho-fillet-899').storeId = 'nowhere')));
  assert.equal(dangling.code, 1, dangling.output);
  assert.match(dangling.output, /sobeys-coho-fillet-899.*storeId/);
  const twice = validate(variant((c) => c.offers.push({ ...offer(c, 'sobeys-coho-fillet-899') })));
  assert.equal(twice.code, 1, twice.output);
  assert.match(twice.output, /sobeys-coho-fillet-899.*duplicate/);
});

// Traces to: L2-031
for (const field of ['coordinates', 'drivingKm', 'driveMin', 'transitMin', 'sourceUrls']) {
  test(`L2-031.4 a store without ${field} fails, naming the store`, () => {
    const { code, output } = validate(variant((c) => delete store(c, 'metro-iona')[field]));
    assert.equal(code, 1, output);
    assert.match(output, new RegExp(`metro-iona.*${field}`));
  });
}

// Traces to: L2-031
test('L2-031.5 the schema stores no status that depends on the date', () => {
  const names: string[] = [];
  const walk = (node: any) => {
    if (!node || typeof node !== 'object') return;
    if (node.properties) names.push(...Object.keys(node.properties));
    Object.values(node).forEach(walk);
  };
  const schema = JSON.parse(readFileSync(schemaFile, 'utf8'));
  walk(schema);
  assert.ok(names.includes('window'), 'the schema does not describe offers');
  // A store's "status" (open, or outside Mississauga) does not depend on the date; an offer has none.
  assert.ok(!Object.keys(schema.$defs.offer.properties).includes('status'));
  assert.ok(!names.includes('expires_tonight') && !names.includes('expiresTonight'));
});

// Traces to: L2-031
test('L2-031.4 a store with an empty list of sources fails, naming the store', () => {
  const { code, output } = validate(variant((c) => (store(c, 'metro-iona').sourceUrls = [])));
  assert.equal(code, 1, output);
  assert.match(output, /metro-iona.*sourceUrls/);
});

// Traces to: L2-009
test('L2-009.4 a pack without a positive weight is rejected by validation', () => {
  for (const grams of [{ min: 0, max: 0 }, undefined]) {
    const { code, output } = validate(variant((c) => {
      const pack = offer(c, 'sobeys-boxing-skinless-908g-35');
      pack.packageGrams = grams;
      delete pack.recordedNormalized;
    }));
    assert.equal(code, 1, output);
    assert.match(output, /sobeys-boxing-skinless-908g-35/);
  }
});

// Traces to: L2-013
test('L2-013.5 a Sockeye not recorded as wild fails validation', () => {
  const { code, output } = validate(variant((c) => {
    const fish = offer(c, 'sobeys-coho-fillet-899');
    fish.species = 'sockeye';
    fish.harvest = 'farmed';
  }));
  assert.equal(code, 1, output);
  assert.match(output, /sobeys-coho-fillet-899/);
});

// Traces to: L2-034
test('L2-034.2 a verification date that is not a date fails, naming the record', () => {
  const { code, output } = validate(variant((c) => (offer(c, 'sobeys-coho-fillet-899').verifiedAt = 'last Tuesday')));
  assert.equal(code, 1, output);
  assert.match(output, /sobeys-coho-fillet-899.*verifiedAt/);
});
