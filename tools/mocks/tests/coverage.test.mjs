import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const docs = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs');
const read = (file) => readFileSync(path.join(docs, file), 'utf8');
const mockFiles = () => ['pages', 'dialogs', 'notifications'].flatMap((folder) =>
  readdirSync(path.join(docs, 'mocks', folder), { recursive: true })
    .filter((f) => f.endsWith('.html')).map((f) => `mocks/${folder}/${f.replaceAll('\\', '/')}`));

// Traces to: L2-058
test('every L2 requirement is mapped to a mock screen or recorded as having none', () => {
  const manifest = JSON.parse(read('mocks/manifest.json'));
  const ids = [...read('specs/L2.md').matchAll(/^## (L2-\d{3}):/gm)].map((m) => m[1]);
  const mapped = new Set(manifest.screens.flatMap((s) => s.requirements));
  const noMock = manifest.no_mock ?? {};
  assert.deepEqual(ids.filter((id) => !mapped.has(id) && !noMock[id]), [], 'unaccounted requirements');
  assert.deepEqual(Object.keys(noMock).filter((id) => mapped.has(id)), [], 'mapped and also excluded');
  assert.deepEqual([...mapped, ...Object.keys(noMock)].filter((id) => !ids.includes(id)), [], 'unknown ids');
});

// Traces to: L2-030
test('every expired or stale badge in the mocks has an icon and the required wording', () => {
  const bad = [];
  for (const file of mockFiles()) {
    for (const [, inner] of read(file).matchAll(/<span class="badge badge--(?:danger|warn)">((?:<svg[\s\S]*?<\/svg>)?\s*(?:Expired|Stale)[^<]*)</g)) {
      const text = inner.replace(/<svg[\s\S]*?<\/svg>/, '').trim();
      if (!inner.startsWith('<svg')) bad.push(`${file}: no icon on "${text}"`);
      if (text.startsWith('Stale') && !text.startsWith('Stale — verified ')) bad.push(`${file}: "${text}"`);
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});

// Traces to: L2-004
test('dated hero countdowns agree with the offer window in R01', () => {
  const offers = JSON.parse(read('research/filet-v1/r01-l5a-salmon-market/verified-prices.json')).offers;
  const endOf = (id) => offers.find((o) => o.id === id).flyer_window.valid_to;
  const expected = (now, validTo) => {
    // Expiry is 00:00 Toronto (UTC-5 in December) on the day after valid_to.
    const hours = (Date.parse(`${validTo}T00:00:00-05:00`) + 24 * 3600e3 - Date.parse(now)) / 3600e3;
    return hours <= 24 ? `Ends tonight · ${Math.floor(hours)} h 0 min left` : `${Math.floor(hours / 24)} days ${hours % 24} h left`;
  };
  const cases = {
    'christmas-day': ['2026-12-25T12:00:00-05:00', endOf('foodbasics-fresh-atlantic-fillet-898')],
    'boxing-day': ['2026-12-26T12:00:00-05:00', endOf('adonis-fresh-atlantic-fillet-999')],
  };
  for (const [state, [now, validTo]] of Object.entries(cases)) {
    const html = read(`mocks/pages/home/${state}.html`);
    assert.ok(html.includes(expected(now, validTo)), `${state}: expected "${expected(now, validTo)}"`);
  }
});
