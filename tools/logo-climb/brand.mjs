#!/usr/bin/env node
// Publishes the champion logo to docs/assets/ and docs/assets/brand/. Guide: docs/assets/brand/README.md.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const CHAMPION = path.join(ROOT, 'docs/design-hill-climb/logo/champion');
const ASSETS = path.join(ROOT, 'docs/assets');
const GROUNDS = { light: '#FAF7F2', dark: '#110F0D' };
/** Champion file to published file, both relative. SVG ids lose the challenger's name. */
const COPIES = {
  'logo-light.svg': 'logo-light.svg',
  'logo-dark.svg': 'logo-dark.svg',
  ...Object.fromEntries(['logo-mono', 'mark-light', 'mark-dark', 'mark-mono', 'stacked-light', 'stacked-dark', 'stacked-mono', 'favicon', 'icon-maskable']
    .map((name) => [`${name}.svg`, `brand/${name}.svg`])),
};

const dataUrl = (type, content) => `data:${type};base64,${Buffer.from(content).toString('base64')}`;
const sized = (svg, width, height = width) => svg.replace(/(<svg[^>]*?) width="[^"]*" height="[^"]*"/, `$1 width="${width}" height="${height}"`);

async function shoot(page, html, width, height, omitBackground = false) {
  await page.setViewportSize({ width, height });
  await page.setContent(`<!doctype html><style>html,body{margin:0;background:transparent}svg,img{display:block}</style>${html}`);
  await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
  return page.screenshot({ omitBackground });
}

/** An .ico whose entries are PNG images, which every current browser reads. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(png.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.png)]);
}

const SHEET_CSS = `body{font:16px/22px system-ui,sans-serif;color:#181512}
  .sheet{display:grid;grid-template-columns:repeat(2,440px);gap:16px;padding:16px;background:#fff}
  figure{margin:0;background:#FAF7F2;border:1px solid #8a8178}
  .stage{height:180px;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}
  figcaption{padding:12px 16px;border-top:1px solid #8a8178;background:#fff}
  img{width:300px}`;

/** Six things not to do, each drawn from the real lockup. */
function misuseSheet(light) {
  const img = (svg, style = '') => `<img alt="" src="${dataUrl('image/svg+xml', svg)}" style="${style}">`;
  const panels = [
    ['Don’t stretch or squash it.', img(light, 'width:220px;transform:scaleY(2)')],
    ['Don’t recolour it.', img(light.replaceAll('#D9552B', '#2B6CD9'))],
    ['Don’t rotate or tilt it.', img(light, 'transform:rotate(-14deg)')],
    ['Don’t put the light version on a dark ground.', img(light), '#181512'],
    ['Don’t crowd it: keep the clear space.', `${img(light)}<span style="position:absolute;bottom:40px;font-weight:700">SALMON DEALS THIS WEEK ONLY</span>`],
    ['Don’t add shadows, outlines or effects.', img(light, 'filter:drop-shadow(6px 6px 2px #5a6b8a)')],
  ];
  return `<style>${SHEET_CSS}</style><main class="sheet">${panels.map(([caption, art, ground]) =>
    `<figure><div class="stage"${ground ? ` style="background:${ground}"` : ''}>${art}</div><figcaption>✕ ${caption}</figcaption></figure>`).join('')}</main>`;
}

/** The lockup with its clear space: X is a third of the wordmark's ink height, measured from the ink. */
async function clearSpaceSheet(page, light) {
  await page.setContent(light);
  const svg = await page.evaluate(() => {
    const root = document.querySelector('svg');
    const ink = root.getBBox();
    const x = root.querySelector('g').getBBox().height / 3;
    const box = (grow) => [ink.x - grow, ink.y - grow, ink.width + 2 * grow, ink.height + 2 * grow];
    const [vx, vy, vw, vh] = box(x + 4);
    const rect = ([left, top, width, height], dash) => `<rect x="${left}" y="${top}" width="${width}" height="${height}" fill="none" stroke="#181512" stroke-width="0.6" stroke-dasharray="${dash}"/>`;
    const label = (left, top) => `<text x="${left}" y="${top}" font-family="system-ui" font-size="10" text-anchor="middle" fill="#181512">X</text>`;
    const marks = rect(box(x), '3 2') + rect(box(0), '1 2')
      + label(ink.x + ink.width / 2, ink.y - x / 2 + 3) + label(ink.x + ink.width / 2, ink.y + ink.height + x / 2 + 3)
      + label(ink.x - x / 2, ink.y + ink.height / 2 + 3) + label(ink.x + ink.width + x / 2, ink.y + ink.height / 2 + 3);
    root.setAttribute('viewBox', `${vx} ${vy} ${vw} ${vh}`);
    root.setAttribute('width', 880);
    root.setAttribute('height', Math.round((880 * vh) / vw));
    root.insertAdjacentHTML('beforeend', marks);
    return new XMLSerializer().serializeToString(root);
  });
  const height = Number(svg.match(/ height="(\d+)"/)[1]);
  return shoot(page, `<div style="background:${GROUNDS.light}">${svg}</div>`, 880, height);
}

/** Every published file, keyed by its path under docs/assets/: SVG as text, images as buffers. */
export async function buildBrand({ browser } = {}) {
  const read = async (file) => (await readFile(path.join(CHAMPION, file), 'utf8')).replace(/\r\n/g, '\n');
  const out = {};
  for (const [from, to] of Object.entries(COPIES)) out[to] = (await read(from)).replaceAll('i-virgole-corte', 'logo');

  const own = browser ? null : await chromium.launch();
  const context = await (browser ?? own).newContext({ deviceScaleFactor: 1 });
  const page = await context.newPage();
  try {
    const images = [];
    for (const [size, file] of [[16, 'icon-16-light.svg'], [32, 'icon-32-light.svg'], [48, 'mark-light.svg']]) {
      images.push({ size, png: await shoot(page, sized(await read(file), size), size, size, true) });
    }
    out['brand/favicon.ico'] = ico(images);
    out['brand/apple-touch-icon.png'] = await shoot(page, await read('icon-180-light.svg'), 180, 180);
    const maskable = await read('icon-maskable.svg');
    for (const size of [192, 512]) out[`brand/icon-maskable-${size}.png`] = await shoot(page, sized(maskable, size), size, size);
    out['brand/clear-space.png'] = await clearSpaceSheet(page, out['logo-light.svg']);
    await page.setViewportSize({ width: 928, height: 700 });
    await page.setContent(`<!doctype html>${misuseSheet(out['logo-light.svg'])}`);
    await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
    out['brand/misuse.png'] = await page.locator('.sheet').screenshot();
    return out;
  } finally {
    await context.close();
    await own?.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await mkdir(path.join(ASSETS, 'brand'), { recursive: true });
  for (const [file, content] of Object.entries(await buildBrand())) await writeFile(path.join(ASSETS, file), content);
}
