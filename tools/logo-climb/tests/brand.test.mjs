// The published brand: the champion logo at docs/assets/ and its versions and icons in docs/assets/brand/.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access, mkdtemp, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { checkLogoFolder } from '../render.mjs';
import { buildBrand } from '../brand.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const assets = path.join(root, 'docs/assets');
const brand = path.join(assets, 'brand');
const champion = path.join(root, 'docs/design-hill-climb/logo/champion');
const lf = (text) => text.replace(/\r\n/g, '\n');
const read = async (...parts) => lf(await readFile(path.join(...parts), 'utf8'));
const body = (svg) => svg.slice(svg.indexOf('</desc>') + '</desc>'.length).trim();
const SVGS = ['logo-mono', 'mark-light', 'mark-dark', 'mark-mono', 'stacked-light', 'stacked-dark', 'stacked-mono', 'favicon', 'icon-maskable'].map((n) => `${n}.svg`);
const BINARIES = ['favicon.ico', 'apple-touch-icon.png', 'icon-maskable-192.png', 'icon-maskable-512.png', 'clear-space.png', 'misuse.png'];
const published = () => [path.join(assets, 'logo-light.svg'), path.join(assets, 'logo-dark.svg'), ...SVGS.map((n) => path.join(brand, n))];

let browser;
let page;
before(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});
after(async () => { await browser?.close(); });

/** Decodes an image in the browser and returns its size, transparent pixel count and reach of ink from the centre. */
const inspectPng = (buffer) => page.evaluate(async (base64) => {
  const image = new Image();
  image.src = `data:image/png;base64,${base64}`;
  await image.decode();
  const { naturalWidth: width, naturalHeight: height } = image;
  const context = new OffscreenCanvas(width, height).getContext('2d');
  context.drawImage(image, 0, 0);
  const { data } = context.getImageData(0, 0, width, height);
  let clear = 0;
  let reach = 0;
  let ink = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] !== 255) clear += 1;
    if (data[i + 3] > 0 && Math.abs(data[i] - data[0]) + Math.abs(data[i + 1] - data[1]) + Math.abs(data[i + 2] - data[2]) + Math.abs(data[i + 3] - data[3]) > 24) {
      ink += 1;
      reach = Math.max(reach, Math.hypot(((i / 4) % width) + 0.5 - width / 2, Math.floor(i / 4 / width) + 0.5 - height / 2));
    }
  }
  return { width, height, clear, ink, reach, pixels: Array.from(data) };
}, buffer.toString('base64'));

function icoEntries(buffer) {
  assert.equal(buffer.readUInt16LE(0), 0);
  assert.equal(buffer.readUInt16LE(2), 1, 'icon type');
  return Array.from({ length: buffer.readUInt16LE(4) }, (_, i) => {
    const at = 6 + 16 * i;
    const offset = buffer.readUInt32LE(at + 12);
    return { size: buffer.readUInt8(at), png: buffer.subarray(offset, offset + buffer.readUInt32LE(at + 8)) };
  });
}

test('docs/assets/logo-light.svg and logo-dark.svg are the champion lockups', async () => {
  for (const file of ['logo-light.svg', 'logo-dark.svg']) {
    assert.equal(body(await read(assets, file)), body(await read(champion, file)), file);
  }
});

test('docs/assets/brand/ holds the mark, one-colour, stacked and icon files and its guide', async () => {
  const found = await readdir(brand).catch(() => []);
  assert.deepEqual(found.sort(), [...SVGS, ...BINARIES, 'README.md'].sort());
});

test('every published SVG passes the automated gates and light and dark share one geometry', async () => {
  const temp = await mkdtemp(path.join(tmpdir(), 'filet-brand-'));
  try {
    const sets = {
      horizontal: { 'logo-light.svg': '../logo-light.svg', 'logo-dark.svg': '../logo-dark.svg', 'logo-mono.svg': 'logo-mono.svg', 'mark-light.svg': 'mark-light.svg', 'mark-dark.svg': 'mark-dark.svg', 'mark-mono.svg': 'mark-mono.svg' },
      stacked: { 'logo-light.svg': 'stacked-light.svg', 'logo-dark.svg': 'stacked-dark.svg', 'logo-mono.svg': 'stacked-mono.svg' },
    };
    for (const [name, files] of Object.entries(sets)) {
      const dir = await mkdtemp(path.join(temp, `${name}-`));
      for (const [as, from] of Object.entries(files)) await writeFile(path.join(dir, as), await read(brand, from));
      await writeFile(path.join(dir, 'logo.json'), await read(champion, 'logo.json'));
      assert.deepEqual((await checkLogoFolder(dir, { browser })).failures, [], name);
    }
    for (const file of published()) {
      const svg = await read(file);
      assert.match(svg, /<title[^>]*>[^<]+<\/title>\s*<desc[^>]*>[^<]+<\/desc>/, file);
      assert.doesNotMatch(svg, /<text|<image|<script|href=|url\(|@import|@font-face|font-family/, file);
    }
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('nothing is clipped: all artwork sits inside its viewBox', async () => {
  for (const file of published()) {
    await page.setContent(await read(file));
    const { box, view } = await page.evaluate(() => {
      const svg = document.querySelector('svg');
      const { x, y, width, height } = svg.getBBox();
      const v = svg.viewBox.baseVal;
      return { box: [x, y, x + width, y + height], view: [v.x, v.y, v.x + v.width, v.y + v.height] };
    });
    assert.ok(box[0] >= view[0] - 0.01 && box[1] >= view[1] - 0.01 && box[2] <= view[2] + 0.01 && box[3] <= view[3] + 0.01, `${file}: ${box} outside ${view}`);
  }
});

test('every colour meets 3:1 on its ground and the dark wordmark ink meets 4.5:1', () => {
  const luminance = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => (Math.max(luminance(a), luminance(b)) + 0.05) / (Math.min(luminance(a), luminance(b)) + 0.05);
  return Promise.all(['light', 'dark'].map(async (theme) => {
    const grounds = theme === 'light' ? ['#FAF7F2', '#FFFFFF'] : ['#110F0D', '#0D1117'];
    const fills = new Set((await read(assets, `logo-${theme}.svg`)).match(/(?<=fill=")#[0-9A-F]{6}/g));
    assert.equal(fills.size, 2);
    for (const fill of fills) for (const ground of grounds) assert.ok(ratio(fill, ground) >= 3, `${fill} on ${ground}`);
    for (const ground of grounds) assert.ok(Math.max(...[...fills].map((f) => ratio(f, ground))) >= 4.5);
  }));
});

test('favicon.ico holds 16, 32 and 48 px images', async () => {
  const entries = icoEntries(await readFile(path.join(brand, 'favicon.ico')));
  assert.deepEqual(entries.map((e) => e.size), [16, 32, 48]);
  for (const { size, png } of entries) {
    const image = await inspectPng(png);
    assert.equal(image.width, size);
    assert.equal(image.height, size);
  }
});

test('the touch icon is opaque at 180 px and maskable icons keep the mark in the safe circle', async () => {
  for (const [file, size, safe] of [['apple-touch-icon.png', 180, 0.5], ['icon-maskable-192.png', 192, 0.4], ['icon-maskable-512.png', 512, 0.4]]) {
    const image = await inspectPng(await readFile(path.join(brand, file)));
    assert.equal(image.width, size, file);
    assert.equal(image.height, size, file);
    assert.equal(image.clear, 0, `${file} must be opaque`);
    assert.ok(image.ink > size * size * 0.1, `${file}: mark too small`);
    assert.ok(image.reach <= safe * size, `${file}: mark reaches ${image.reach}`);
  }
});

test('the published files are what npm run logo:brand builds from the champion', async () => {
  const built = await buildBrand({ browser });
  assert.deepEqual(Object.keys(built).sort(), ['logo-light.svg', 'logo-dark.svg', ...[...SVGS, ...BINARIES].map((n) => `brand/${n}`)].sort());
  for (const [file, content] of Object.entries(built)) {
    if (typeof content === 'string') assert.equal(await read(assets, file), content, `${file} is stale`);
    else if (file.endsWith('.ico')) {
      const current = icoEntries(await readFile(path.join(assets, file)));
      for (const [i, { png }] of icoEntries(content).entries()) assert.deepEqual((await inspectPng(current[i].png)).pixels, (await inspectPng(png)).pixels, `${file} is stale`);
    } else if (!/clear-space|misuse/.test(file)) {
      // Captioned sheets use a system font, so their pixels differ between machines.
      assert.deepEqual((await inspectPng(await readFile(path.join(assets, file)))).pixels, (await inspectPng(content)).pixels, `${file} is stale`);
    }
  }
});

test('the brand guide covers clear space, minimum sizes, every colour and misuse', async () => {
  const guide = await read(brand, 'README.md');
  for (const heading of ['## Clear space', '## Minimum sizes', '## Colours', '## Misuse']) assert.ok(guide.includes(heading), heading);
  for (const file of published()) {
    for (const hex of (await read(file)).match(/#[0-9A-F]{6}/g) ?? []) assert.ok(guide.includes(hex), `guide lacks ${hex}`);
  }
});

test('README.md still shows the logo and every relative link in both guides resolves', async () => {
  const readme = await read(root, 'README.md');
  assert.match(readme, /srcset="docs\/assets\/logo-dark\.svg"/);
  assert.match(readme, /src="docs\/assets\/logo-light\.svg"/);
  for (const [dir, file] of [[root, 'README.md'], [brand, 'README.md']]) {
    const text = (await read(dir, file)).replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]+`/g, '');
    const targets = [...text.matchAll(/\]\(([^)\s]+)\)|(?:src|srcset|href)="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
    for (const target of targets.filter((t) => !/^(https?:|mailto:|#)/.test(t))) await access(path.join(dir, target.split('#')[0]));
  }
});

test('docs/designs.md links the Brand frame in the Magic Patterns project', async () => {
  const designs = await read(root, 'docs/designs.md');
  assert.match(designs, /^## Brand$/m);
  assert.match(designs, /\]\(https:\/\/www\.magicpatterns\.com\/os\/4QKLgrmmqXcN9Q9euLSFvN\?file=jR7bEWkFEs59HEi3KL1ups\)/);
});
