import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { offer, publishedFile, root, run, sourceFile, store, validate, variant } from './lib.ts';

// Traces to: L2-034
test('L2-034.3 two bad records are both named and the exit code is 1', () => {
  const { code, output } = validate(variant((c) => {
    offer(c, 'sobeys-coho-fillet-899').price = -1;
    delete store(c, 'metro-iona').address;
  }));
  assert.equal(code, 1, output);
  assert.match(output, /sobeys-coho-fillet-899/);
  assert.match(output, /metro-iona/);
});

const build = (source: string, nodeArgs: string[] = []) => {
  const out = mkdtempSync(path.join(tmpdir(), 'filet-build-'));
  const result = run('build.ts', ['--source', source, '--out', out], nodeArgs);
  const files = existsSync(out) ? readdirSync(out).sort() : [];
  const read = (name: string) => readFileSync(path.join(out, name), 'utf8');
  return { ...result, files, read, name: files.find((f) => /^catalog\.[0-9a-f]{8}\.json$/.test(f)) };
};

// Traces to: L2-034
test('L2-034.1 two builds of one source give identical names and bytes', () => {
  const [first, second] = [build(sourceFile), build(sourceFile)];
  assert.equal(first.code, 0, first.output);
  assert.ok(first.name, `no hashed catalog in ${first.files}`);
  assert.deepEqual(first.files, second.files);
  for (const file of first.files) assert.equal(first.read(file), second.read(file), file);
  // Record order in the source does not change the output.
  assert.equal(build(variant((c) => c.offers.reverse())).name, first.name);
});

// Traces to: L2-034
test('L2-034.1 an invalid source stops the build and writes no catalog', () => {
  const result = build(variant((c) => (offer(c, 'sobeys-coho-fillet-899').price = 0)));
  assert.equal(result.code, 1, result.output);
  assert.deepEqual(result.files, []);
});

// Traces to: L2-038
test('L2-038.1 changed data changes the file name and the manifest, which drops the old name', () => {
  const before = build(sourceFile);
  // A new price comes with no recorded conversions, which would otherwise contradict it.
  const after = build(variant((c) => {
    offer(c, 'sobeys-coho-fillet-899').price = 9.49;
    delete offer(c, 'sobeys-coho-fillet-899').recordedNormalized;
  }));
  assert.ok(before.name && after.name, before.output);
  assert.notEqual(after.name, before.name);
  assert.ok(after.read('catalog-manifest.ts').includes(after.name!));
  assert.ok(!after.read('catalog-manifest.ts').includes(before.name!));
});

// Traces to: L2-034
test('L2-034.2 a valid catalog exits 0 and reports each check it ran', () => {
  const { code, output } = validate(sourceFile, '--date', '2026-12-24');
  assert.equal(code, 0, output);
  for (const check of ['schema', 'unique ids and references', 'date windows', 'distance metadata and source URLs']) {
    assert.ok(output.includes(`${check}: ok`), `${check} is not reported in ${output}`);
  }
});

// Traces to: L2-034
test('L2-034.5 npm test includes validation, which fails on a broken catalog', () => {
  const { scripts } = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
  const chain = (name: string): string =>
    (scripts[name] ?? '').replace(/npm run ([\w:-]+)(?![\w:-])(?! --workspace)/g, (all: string, next: string) => `${all} [${chain(next)}]`);
  assert.match(chain('test'), /npm run catalog:validate/);
  assert.equal(validate(variant((c) => (c.offers[0].sourceUrl = 'http://example.com'))).code, 1);
});

// Traces to: L2-034
test('L2-034.6 build and validate succeed with the network blocked, and link checking verifies no price', () => {
  const offline = ['--import', pathToFileURL(path.join(root, 'tools/catalog/tests/no-network.mjs')).href];
  const built = build(sourceFile, offline);
  assert.equal(built.code, 0, built.output);
  assert.ok(built.name, built.output);
  assert.equal(run('validate.ts', [], offline).code, 0);
  const links = run('check-links.ts', ['--source', variant((c) => {
    c.offers = c.offers.slice(0, 1);
    c.stores = c.stores.filter((s: any) => s.id === c.offers[0].storeId);
  })], offline);
  assert.match(links.output, /no price was re-verified/i);
  assert.match(links.output, /unreachable/i);
  assert.doesNotMatch(links.output, /price (is |was )?(verified|confirmed)\b/i);
});

// Traces to: L2-034
test('L2-034.4 --date counts current, ends-today, expired, upcoming and stale offers', () => {
  const on = (date: string) => validate(sourceFile, '--date', date).output;
  assert.match(on('2026-12-24'), /current: 50\b.*expired: 2\b.*upcoming: 3\b.*stale: 0\b/);
  assert.match(on('2026-12-24'), /ends today: [1-9]/);
  assert.match(on('2027-01-01'), /stale: [1-9]/);
  assert.equal(validate(sourceFile, '--date', '2026-02-30').code, 1);
});

// Traces to: L2-009
test('L2-009.5 validate fails a recorded value that disagrees with the conversion', () => {
  const { code, output } = validate(variant((c) => (offer(c, 'sobeys-coho-fillet-899').recordedNormalized.perKg = 19.83)));
  assert.equal(code, 1, output);
  assert.match(output, /sobeys-coho-fillet-899.*recordedNormalized\.perKg/);
  assert.match(validate(sourceFile).output, /unit conversions: ok/);
});

// Traces to: L2-034
test('L2-034.2 validation computes Il Taglio results for the given date and reports the check', () => {
  const christmas = validate(sourceFile, '--date', '2026-12-25');
  assert.equal(christmas.code, 0, christmas.output);
  assert.match(christmas.output, /Il Taglio results on 2026-12-25: ok \(\d+ offers scored\)/);
  // Without a date the scores are computed for the day the catalog was verified.
  assert.match(validate(sourceFile).output, /Il Taglio results on 2026-12-24: ok \(47 offers scored\)/);
});

// Traces to: L2-032, L2-034
test('L2-034.4 the published catalog, refreshed on 2026-12-27, counts what applies that day and after its flyers lapse', () => {
  const on = (date: string) => validate(publishedFile, '--date', date);
  assert.equal(on('2026-12-27').code, 0, on('2026-12-27').output);
  assert.match(on('2026-12-27').output, /current: 27\b.*expired: 29\b.*upcoming: 0\b.*stale: 0\b/);
  assert.match(on('2027-01-01').output, /stale: [1-9]/);
});
