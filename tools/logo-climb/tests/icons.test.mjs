// Hand-drawn small sizes: a folder may supply icon-<size>-{light,dark,mono}.svg for 16, 32 and 180 px.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { checkLogoFolder, renderComparison } from '../render.mjs';
import { makeWorkspace } from './fixtures.mjs';

let browser;
let ws;
before(async () => { browser = await chromium.launch(); ws = await makeWorkspace(); });
after(async () => { await browser?.close(); await ws?.cleanup(); });

const icon = (size, paint, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><title>t</title><desc>d</desc><rect width="${size}" height="${size}" fill="${paint}"/>${extra}</svg>`;
const set = (size) => ({
  [`icon-${size}-light.svg`]: icon(size, '#00a000'),
  [`icon-${size}-dark.svg`]: icon(size, '#0040d0'),
  [`icon-${size}-mono.svg`]: icon(size, 'currentColor'),
});
const gates = async (dir) => (await checkLogoFolder(dir, { browser })).failures.map((f) => `${f.gate} ${f.file}`);

/** The colour of the middle pixel of one tile on the sheet. */
async function centre(result, id) {
  const tile = result.tiles.find((t) => t.id === id);
  const page = await browser.newPage();
  try {
    const bytes = await (await import('node:fs/promises')).readFile(result.sheetPath);
    return await page.evaluate(async ([data, x, y]) => {
      const image = new Image();
      image.src = data;
      await image.decode();
      const context = new OffscreenCanvas(1, 1).getContext('2d');
      context.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
    }, [`data:image/png;base64,${bytes.toString('base64')}`, tile.x + Math.floor(tile.width / 2), tile.y + Math.floor(tile.height / 2)]);
  } finally {
    await page.close();
  }
}

test('a drawn icon replaces the scaled mark at its own size only', async () => {
  const drawn = await ws.folder('drawn', set(16));
  const plain = await ws.folder('plain', {}, { colour: '#d40000' });
  const result = await renderComparison({ folders: [drawn, plain], outDir: path.join(ws.root, 'out'), runId: 'i', browser, random: () => 0 });
  assert.deepEqual(await centre(result, 'A-light-full-16'), [0, 160, 0]);
  assert.deepEqual(await centre(result, 'A-dark-full-16'), [0, 64, 208]);
  assert.deepEqual(await centre(result, 'A-light-mono-16'), [24, 21, 18]);
  assert.deepEqual(await centre(result, 'A-light-full-32'), [212, 0, 0]);
});

test('drawn icons must be complete sets, on one geometry, and pass the gates', async () => {
  const { 'icon-32-mono.svg': _, ...partial } = set(32);
  assert.deepEqual(await gates(await ws.folder('partial', partial)), ['files icon-32-mono.svg']);
  const uneven = await ws.folder('uneven', { ...set(32), 'icon-32-dark.svg': icon(32, '#0040d0', '<rect width="1" height="1"/>') });
  assert.deepEqual(await gates(uneven), ['geometry icon-32-dark.svg']);
  const inked = await ws.folder('inked', { ...set(180), 'icon-180-mono.svg': icon(180, '#000') });
  assert.deepEqual(await gates(inked), ['mono icon-180-mono.svg']);
  assert.deepEqual(await gates(await ws.folder('whole', { ...set(16), ...set(32), ...set(180) })), []);
});
