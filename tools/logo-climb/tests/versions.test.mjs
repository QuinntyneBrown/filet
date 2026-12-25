import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { checkLogoFolder } from '../render.mjs';
import { deriveVersions } from '../versions.mjs';

const champion = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs/design-hill-climb/logo/champion');
const THEMES = ['light', 'dark', 'mono'];
const NAMES = ['mark', 'stacked'].flatMap((kind) => THEMES.map((theme) => `${kind}-${theme}.svg`));
const read = async (file) => (await readFile(path.join(champion, file), 'utf8')).replace(/\r\n/g, '\n');
const shapes = (svg) => [...svg.matchAll(/<path [^>]*?\sd="([^"]+)"/g)].map((m) => m[1]);

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

test('champion/ holds the stacked and mark-only versions derived from its current lockup', async () => {
  const derived = await deriveVersions(champion, { browser });
  assert.deepEqual(Object.keys(derived).sort(), [...NAMES].sort());
  for (const name of NAMES) assert.equal(await read(name), derived[name], `${name} is stale: run npm run logo:versions`);
});

test('the mark-only version is the lockup mark, framed by markViewBox', async () => {
  const { markViewBox } = JSON.parse(await read('logo.json'));
  for (const theme of THEMES) {
    const mark = await read(`mark-${theme}.svg`);
    const lockup = shapes(await read(`logo-${theme}.svg`));
    assert.ok(shapes(mark).length >= 1);
    assert.deepEqual(shapes(mark), lockup.slice(0, shapes(mark).length));
    assert.equal(mark.match(/viewBox="([^"]+)"/)[1], markViewBox);
  }
});

test('the stacked version centres the mark above the wordmark, a third of the wordmark height apart', async () => {
  const page = await browser.newPage();
  try {
    for (const theme of THEMES) {
      await page.setContent(await read(`stacked-${theme}.svg`));
      const { mark, word, view } = await page.evaluate(() => {
        const svg = document.querySelector('svg');
        const box = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
        return { mark: box(svg.querySelector(':scope > path')), word: box(svg.querySelector(':scope > g')), view: box(svg) };
      });
      const centre = (b) => (b.left + b.right) / 2;
      assert.ok(Math.abs(centre(mark) - centre(word)) < 0.5, `${theme} centre`);
      assert.ok(Math.abs(word.top - mark.bottom - (word.bottom - word.top) / 3) < 0.5, `${theme} gap`);
      for (const b of [mark, word]) assert.ok(b.left >= view.left && b.right <= view.right && b.top >= view.top && b.bottom <= view.bottom, `${theme} clipped`);
    }
  } finally {
    await page.close();
  }
});

test('the stacked version passes the same automated gates as the lockup', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'logo-versions-'));
  try {
    for (const theme of THEMES) {
      await writeFile(path.join(dir, `logo-${theme}.svg`), await read(`stacked-${theme}.svg`));
      await writeFile(path.join(dir, `mark-${theme}.svg`), await read(`mark-${theme}.svg`));
    }
    assert.deepEqual((await checkLogoFolder(dir, { browser })).failures, []);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('a lockup without a wordmark group is refused, and derives again once restored', async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'logo-versions-'));
  try {
    const copy = async (name, change = (s) => s) => writeFile(path.join(dir, name), change(await read(name)));
    await copy('logo.json');
    for (const theme of THEMES) await copy(`logo-${theme}.svg`, (s) => s.replace(/<g [^>]*>|<\/g>/g, ''));
    await assert.rejects(deriveVersions(dir, { browser }), /logo-light\.svg: expected the mark followed by one wordmark <g>/);
    for (const theme of THEMES) await copy(`logo-${theme}.svg`);
    assert.equal(Object.keys(await deriveVersions(dir, { browser })).length, NAMES.length);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
