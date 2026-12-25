// The champion ships drawn small sizes, a favicon that follows the colour scheme and a maskable icon.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const champion = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs/design-hill-climb/logo/champion');
const read = async (file) => (await readFile(path.join(champion, file), 'utf8')).replace(/\r\n/g, '\n');
const paths = (svg) => [...svg.matchAll(/<path [^>]*?\sd="([^"]+)"/g)].map((m) => m[1]);

let browser;
before(async () => { browser = await chromium.launch(); });
after(async () => { await browser?.close(); });

test('16, 32 and 180 px are each drawn on their own grid in light, dark and one colour', async () => {
  for (const size of [16, 32, 180]) {
    for (const theme of ['light', 'dark', 'mono']) {
      assert.match(await read(`icon-${size}-${theme}.svg`), new RegExp(`viewBox="0 0 ${size} ${size}"`));
    }
  }
});

test('favicon.svg is the 16 px drawing and follows the colour scheme', async () => {
  const favicon = await read('favicon.svg');
  assert.deepEqual(paths(favicon), paths(await read('icon-16-light.svg')));
  assert.match(favicon, /<title[^>]*>[^<]+<\/title>[\s\S]*<desc[^>]*>[^<]+<\/desc>/);
  assert.doesNotMatch(favicon, /<text|<image|<script|href=|url\(|@import/);
  const page = await browser.newPage();
  try {
    for (const [colorScheme, fill] of [['light', 'rgb(217, 85, 43)'], ['dark', 'rgb(255, 138, 92)']]) {
      await page.emulateMedia({ colorScheme });
      await page.setContent(favicon);
      assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('path')).fill), fill, colorScheme);
    }
  } finally {
    await page.close();
  }
});

test('icon-maskable.svg is opaque edge to edge and keeps the mark inside the safe circle', async () => {
  const source = await read('icon-maskable.svg');
  const page = await browser.newPage();
  try {
    const seen = await page.evaluate(async (svg) => {
      const image = new Image();
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      await image.decode();
      const context = new OffscreenCanvas(512, 512).getContext('2d');
      context.drawImage(image, 0, 0, 512, 512);
      const { data } = context.getImageData(0, 0, 512, 512);
      const ground = data.slice(0, 3);
      let clear = 0;
      let ink = 0;
      let reach = 0;
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] !== 255) clear += 1;
        if (Math.abs(data[i] - ground[0]) + Math.abs(data[i + 1] - ground[1]) + Math.abs(data[i + 2] - ground[2]) > 24) {
          ink += 1;
          reach = Math.max(reach, Math.hypot((i / 4) % 512 + 0.5 - 256, Math.floor(i / 2048) + 0.5 - 256));
        }
      }
      return { clear, ink, reach };
    }, source);
    assert.equal(seen.clear, 0);
    assert.ok(seen.ink > 20000, `mark too small: ${seen.ink} px`);
    assert.ok(seen.reach <= 0.4 * 512, `mark reaches ${seen.reach.toFixed(1)} px from the centre`);
  } finally {
    await page.close();
  }
});
