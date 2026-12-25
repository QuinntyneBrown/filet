import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile, readdir, access, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';
import { checkLogoFolder, renderComparison, pickOrder } from '../render.mjs';
import { lockupSvg, monoSvg, makeWorkspace } from './fixtures.mjs';

const run = promisify(execFile);
const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '../../..');
const cli = path.resolve(here, '../render.mjs');
const RED = [212, 0, 0];
const BLUE = [0, 64, 208];

let browser;
let ws;
before(async () => {
  browser = await chromium.launch();
  ws = await makeWorkspace();
});
after(async () => {
  await browser?.close();
  await ws?.cleanup();
});

const exists = (file) => access(file).then(() => true, () => false);
const gates = async (dir) => (await checkLogoFolder(dir, { browser })).failures.map((f) => f.gate);

/** Counts pixels close to `rgb` inside a tile of the rendered sheet, and pixels unlike the tile's corner. */
async function inspect(sheetPath, tile, rgb) {
  const page = await browser.newPage();
  try {
    const data = (await readFile(sheetPath)).toString('base64');
    return await page.evaluate(async ({ data, tile, rgb }) => {
      const img = new Image();
      img.src = `data:image/png;base64,${data}`;
      await img.decode();
      const canvas = document.createElement('canvas');
      canvas.width = tile.width;
      canvas.height = tile.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, tile.x, tile.y, tile.width, tile.height, 0, 0, tile.width, tile.height);
      const px = ctx.getImageData(0, 0, tile.width, tile.height).data;
      let match = 0;
      let ink = 0;
      for (let i = 0; i < px.length; i += 4) {
        if (rgb && Math.abs(px[i] - rgb[0]) < 12 && Math.abs(px[i + 1] - rgb[1]) < 12 && Math.abs(px[i + 2] - rgb[2]) < 12) match += 1;
        if (Math.abs(px[i] - px[0]) + Math.abs(px[i + 1] - px[1]) + Math.abs(px[i + 2] - px[2]) > 40) ink += 1;
      }
      return { match, ink };
    }, { data, tile, rgb });
  } finally {
    await page.close();
  }
}

describe('comparison sheet', () => {
  let result;
  before(async () => {
    const red = await ws.folder('sheet-red', {}, { colour: '#d40000' });
    const blue = await ws.folder('sheet-blue', {}, { colour: '#0040d0' });
    result = await renderComparison({ folders: [red, blue], outDir: path.join(ws.root, 'out'), runId: 'sheet', random: () => 1, browser });
    result.folders = { red, blue };
  });

  test('renders every variant for both sides on light and dark, with visible ink', async () => {
    assert.ok(await exists(result.sheetPath), 'sheet.png was written');
    const expected = [];
    for (const side of ['A', 'B']) {
      for (const theme of ['light', 'dark']) {
        for (const colour of ['full', 'mono']) {
          for (const variant of ['lockup', 'mark', '180', '32', '16']) expected.push(`${side}-${theme}-${colour}-${variant}`);
          for (const variant of ['32-zoom', '16-zoom']) expected.push(`${side}-${theme}-${colour}-${variant}`);
        }
      }
    }
    assert.deepEqual(result.tiles.map((t) => t.id).sort(), expected.sort());
    for (const tile of result.tiles) {
      const { ink } = await inspect(result.sheetPath, tile);
      assert.ok(ink > 0, `${tile.id} is blank`);
    }
  });

  test('renders 180, 32 and 16 px at exactly that size', () => {
    for (const size of [180, 32, 16]) {
      const tile = result.tiles.find((t) => t.id === `A-light-full-${size}`);
      assert.deepEqual([tile.width, tile.height], [size, size]);
    }
  });

  test('the key, not the order of arguments, says which folder is on which side', async () => {
    const key = JSON.parse(await readFile(result.keyPath, 'utf8'));
    assert.equal(key.sides.A.folder, result.folders.blue);
    assert.equal(key.sides.B.folder, result.folders.red);
    const tile = (id) => result.tiles.find((t) => t.id === id);
    assert.ok((await inspect(result.sheetPath, tile('A-light-full-180'), BLUE)).match > 1000);
    assert.equal((await inspect(result.sheetPath, tile('A-light-full-180'), RED)).match, 0);
    assert.ok((await inspect(result.sheetPath, tile('B-dark-full-180'), RED)).match > 1000);
  });

  test('the one-colour versions carry none of the brand colour', async () => {
    const mono = result.tiles.filter((t) => t.id.includes('-mono-'));
    assert.equal(mono.length, 28);
    for (const tile of mono) {
      assert.equal((await inspect(result.sheetPath, tile, RED)).match, 0, tile.id);
      assert.equal((await inspect(result.sheetPath, tile, BLUE)).match, 0, tile.id);
    }
  });

  test('keeps the key away from the sheet and names no folder on it', async () => {
    assert.notEqual(path.dirname(result.keyPath), path.dirname(result.sheetPath));
    assert.deepEqual(await readdir(path.dirname(result.sheetPath)), ['sheet.png']);
    assert.doesNotMatch(result.sheetText, /sheet-red|sheet-blue|champion|baseline/i);
  });
});

describe('random order', () => {
  test('produces both orders', () => {
    const seen = new Set();
    for (let i = 0; i < 200; i += 1) seen.add(pickOrder().join(''));
    assert.deepEqual([...seen].sort(), ['01', '10']);
  });
});

describe('gates', () => {
  test('a clean folder passes', async () => {
    assert.deepEqual(await gates(await ws.folder('clean')), []);
  });

  const external = {
    'remote image': '<image href="https://example.com/a.png" width="4" height="4"/>',
    'embedded raster': '<image href="data:image/png;base64,iVBORw0KGgo=" width="4" height="4"/>',
    'relative file': '<use href="other.svg#x"/>',
    'xlink href': '<use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="https://example.com/s.svg#x"/>',
    'remote paint': '<rect width="4" height="4" fill="url(https://example.com/g.svg#g)"/>',
    'css import': '<style>@import "https://example.com/a.css";</style>',
    'web font': '<style>@font-face{font-family:x;src:url(x.woff2)}</style>',
    'script': '<script>1</script>',
    'event handler': '<rect width="4" height="4" onload="1"/>',
    'foreign object': '<foreignObject width="4" height="4"/>',
  };
  for (const [name, extra] of Object.entries(external)) {
    test(`fails on an external or active reference: ${name}`, async () => {
      const dir = await ws.folder(`ext-${name.replaceAll(' ', '-')}`, { 'logo-light.svg': lockupSvg({ extra }) });
      assert.ok((await gates(dir)).includes('external-reference'));
    });
  }

  test('allows references inside the same file', async () => {
    const extra = (s) => `<defs><clipPath id="c-${s}"><rect width="96" height="96"/></clipPath></defs><g clip-path="url(#c-${s})"><rect x="1" y="1" width="2" height="2"/></g>`;
    const dir = await ws.folder('local-ref', {
      'logo-light.svg': lockupSvg({ extra: extra('l') }),
      'logo-dark.svg': lockupSvg({ suffix: 'dark', ink: '#eeeeee', extra: extra('d') }),
    });
    assert.deepEqual(await gates(dir), []);
  });

  test('fails on live text elements', async () => {
    const extra = '<text x="1" y="9">filet</text>';
    const dir = await ws.folder('live-text', {
      'logo-light.svg': lockupSvg({ extra }),
      'logo-dark.svg': lockupSvg({ suffix: 'dark', extra }),
    });
    assert.ok((await gates(dir)).includes('live-text'));
  });

  for (const [name, head] of [['title', '<desc>d</desc>'], ['desc', '<title>t</title>'], ['empty title', '<title> </title><desc>d</desc>']]) {
    test(`fails on a missing ${name}`, async () => {
      const dir = await ws.folder(`no-${name.replace(' ', '-')}`, { 'logo-light.svg': lockupSvg({ head }) });
      assert.ok((await gates(dir)).includes('title-desc'));
    });
  }

  const geometry = {
    'a moved point': { mark: 'M10 48 L48 12 L86 48 L48 86 Z' },
    'an added shape': { extra: '<circle cx="5" cy="5" r="3"/>' },
  };
  for (const [name, change] of Object.entries(geometry)) {
    test(`fails when light and dark geometry differ by ${name}`, async () => {
      const dir = await ws.folder(`geo-${name.replaceAll(' ', '-')}`, { 'logo-dark.svg': lockupSvg({ suffix: 'dark', ...change }) });
      assert.ok((await gates(dir)).includes('geometry'));
    });
  }

  test('fails when only one theme strokes a shape, even through CSS', async () => {
    const dir = await ws.folder('geo-stroke', { 'logo-dark.svg': lockupSvg({ suffix: 'dark', extra: '<style>path{stroke:#fff;stroke-width:3}</style>' }) });
    assert.ok((await gates(dir)).includes('geometry'));
  });

  test('accepts colour differences and reformatted numbers between themes', async () => {
    const dir = await ws.folder('geo-same', { 'logo-dark.svg': lockupSvg({ suffix: 'dark', colour: '#ff8866', ink: '#eeeeee', mark: 'M 10,48 L 48.0,10 86,48 48,86 z' }) });
    assert.deepEqual(await gates(dir), []);
  });

  test('requires a one-colour file that uses only currentColor', async () => {
    assert.ok((await gates(await ws.folder('no-mono', { 'logo-mono.svg': null }))).includes('mono'));
    assert.ok((await gates(await ws.folder('two-tone', { 'logo-mono.svg': monoSvg({ extra: '<rect width="4" height="4" fill="#f00"/>' }) }))).includes('mono'));
    assert.ok((await gates(await ws.folder('tinted', { 'logo-mono.svg': monoSvg({ extra: '<rect width="4" height="4" fill="currentColor" fill-opacity="0.4"/>' }) }))).includes('mono'));
  });

  test('requires a one-colour mark when the folder supplies its own mark files', async () => {
    const marks = { 'mark-light.svg': lockupSvg(), 'mark-dark.svg': lockupSvg({ suffix: 'dark' }) };
    assert.ok((await gates(await ws.folder('own-mark', marks))).includes('mono'));
    assert.deepEqual(await gates(await ws.folder('own-mark-mono', { ...marks, 'mark-mono.svg': monoSvg() })), []);
  });

  test('fails on malformed XML and missing files', async () => {
    assert.ok((await gates(await ws.folder('broken', { 'logo-light.svg': '<svg><g></svg>' }))).includes('files'));
    assert.ok((await gates(await ws.folder('missing', { 'logo-dark.svg': null }))).includes('files'));
    assert.ok((await gates(await ws.folder('no-mark', { 'logo.json': '{"round":1}' }))).includes('files'));
  });
});

describe('failure, baseline and recovery', () => {
  const textFiles = (round) => ({
    'logo-light.svg': lockupSvg({ extra: '<text x="1" y="9">f</text>' }),
    'logo-dark.svg': lockupSvg({ suffix: 'dark', extra: '<text x="1" y="9">f</text>' }),
    'logo-mono.svg': null,
    'logo.json': JSON.stringify({ round, markViewBox: '0 0 96 96' }),
  });

  test('refuses to render a failing folder, then renders once it is fixed', async () => {
    const outDir = path.join(ws.root, 'recovery');
    const good = await ws.folder('recovery-good');
    const bad = await ws.folder('recovery-bad', { 'logo-light.svg': lockupSvg({ extra: '<text>f</text>' }) });
    await assert.rejects(renderComparison({ folders: [good, bad], outDir, runId: 'r1', browser }), /live-text/);
    assert.equal(await exists(path.join(outDir, 'r1', 'sheet.png')), false);
    await ws.folder('recovery-bad');
    const result = await renderComparison({ folders: [good, bad], outDir, runId: 'r2', browser });
    assert.ok(await exists(result.sheetPath));
  });

  test('renders a round 00 baseline that fails gates and records the failures in the key only', async () => {
    const placeholder = await ws.folder('placeholder', textFiles(0));
    const good = await ws.folder('baseline-good');
    const result = await renderComparison({ folders: [placeholder, good], baseline: placeholder, outDir: path.join(ws.root, 'base'), runId: 'b', browser, random: () => 0 });
    const key = JSON.parse(await readFile(result.keyPath, 'utf8'));
    assert.ok(key.sides.A.gateFailures.some((f) => f.gate === 'live-text'));
    assert.equal(key.sides.A.monoDerived, true);
    assert.equal(key.sides.B.monoDerived, false);
    assert.deepEqual(key.sides.B.gateFailures, []);
  });

  test('will not exempt a folder that is not round 00', async () => {
    const later = await ws.folder('later', textFiles(3));
    const good = await ws.folder('later-good');
    await assert.rejects(renderComparison({ folders: [later, good], baseline: later, outDir: path.join(ws.root, 'later-out'), runId: 'x', browser }), /round 0/);
  });
});

describe('command line', () => {
  test('writes into .cache/ by default and does not reveal the mapping', async () => {
    const one = await ws.folder('cli-one', { 'logo.json': JSON.stringify({ round: 0, markViewBox: '0 0 96 96' }), 'logo-mono.svg': null });
    const two = await ws.folder('cli-two');
    const { stdout, stderr } = await run(process.execPath, [cli, one, two, '--baseline', one], { cwd: ws.root });
    const output = JSON.parse(stdout);
    const cache = path.join(repoRoot, '.cache', 'logo-climb');
    assert.ok(output.sheet.startsWith(cache));
    assert.ok(output.key.startsWith(path.join(cache, 'keys')));
    assert.doesNotMatch(stdout + stderr, /cli-one|cli-two|mono|gate/i);
    await rm(path.dirname(output.sheet), { recursive: true, force: true });
    await rm(output.key, { force: true });
  });

  test('exits non-zero and says why when a gate fails', async () => {
    const good = await ws.folder('cli-good');
    const bad = await ws.folder('cli-bad', { 'logo-light.svg': lockupSvg({ extra: '<text>f</text>' }) });
    await assert.rejects(run(process.execPath, [cli, good, bad]), (error) => error.code === 1 && /live-text/.test(error.stderr));
  });

  test('exits with usage when folders are missing', async () => {
    await assert.rejects(run(process.execPath, [cli]), (error) => error.code === 2 && /Usage/.test(error.stderr));
  });
});
