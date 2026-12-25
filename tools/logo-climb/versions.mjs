#!/usr/bin/env node
// Derives the stacked and mark-only versions from a lockup. Rules: docs/design-hill-climb/logo/lockups.md.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '@playwright/test';

const THEMES = ['light', 'dark', 'mono'];
const STACKED_MARK_SCALE = 1.6;
const PADDING = 8;
const round = (value) => +value.toFixed(4);

/** Splits a lockup into its mark elements and its wordmark group. */
function parts(source, file) {
  const body = source.slice(source.indexOf('</desc>') + '</desc>'.length, source.lastIndexOf('</svg>')).trim();
  const start = body.indexOf('<g ');
  if (start <= 0 || !body.endsWith('</g>')) throw new Error(`${file}: expected the mark followed by one wordmark <g>`);
  return { mark: body.slice(0, start).trim(), word: body.slice(start) };
}

/** Ink bounds of the mark and the wordmark, in lockup viewBox units. */
async function measure(page, source) {
  await page.setContent(source);
  return page.evaluate(() => {
    const svg = document.querySelector('svg');
    const toUser = svg.getScreenCTM().inverse();
    const union = (elements) => {
      const points = elements.flatMap((el) => {
        const r = el.getBoundingClientRect();
        return [new DOMPoint(r.left, r.top), new DOMPoint(r.right, r.bottom)].map((p) => p.matrixTransform(toUser));
      });
      const xs = points.map((p) => p.x);
      const ys = points.map((p) => p.y);
      return { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
    };
    const drawn = [...svg.children].filter((el) => !['title', 'desc'].includes(el.localName));
    return { mark: union(drawn.slice(0, -1)), word: union(drawn.slice(-1)) };
  });
}

const svgDocument = (id, viewBox, desc, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${round(viewBox[2])}" height="${round(viewBox[3])}" viewBox="${viewBox.map(round).join(' ')}" role="img" aria-labelledby="${id}-title ${id}-desc">
  <title id="${id}-title">filet.to</title>
  <desc id="${id}-desc">${desc}</desc>
  ${body}
</svg>
`;

/** Puts `transform` in front of whatever transform each mark element already has. */
const place = (mark, transform) => mark.replace(/<(path|circle|ellipse|rect|polygon|g)\b([^>]*?)(\/?)>/g, (_, tag, attrs, close) =>
  `<${tag}${/\stransform="/.test(attrs) ? attrs.replace(/(\stransform=")/, `$1${transform} `) : ` transform="${transform}"${attrs}`}${close}>`);

export async function deriveVersions(dir, { browser } = {}) {
  const read = async (file) => (await readFile(path.join(dir, file), 'utf8')).replace(/\r\n/g, '\n');
  const { markViewBox } = JSON.parse(await read('logo.json'));
  const box = markViewBox.trim().split(/\s+/).map(Number);
  const own = browser ? null : await chromium.launch();
  const page = await (browser ?? own).newPage();
  try {
    const out = {};
    for (const theme of THEMES) {
      const file = `logo-${theme}.svg`;
      const source = await read(file);
      const { mark, word } = parts(source, file);
      const bounds = await measure(page, source);
      const id = `filet-${theme}`;

      out[`mark-${theme}.svg`] = svgDocument(`${id}-mark`, box, 'filet.to mark, without the wordmark.', mark);

      const k = STACKED_MARK_SCALE;
      const gap = bounds.word.height / 3;
      const top = bounds.word.y - gap - bounds.mark.height * k;
      const left = bounds.word.x + (bounds.word.width - bounds.mark.width * k) / 2;
      const transform = `translate(${round(left - bounds.mark.x * k)} ${round(top - bounds.mark.y * k)}) scale(${k})`;
      const viewBox = [bounds.word.x - PADDING, top - PADDING, bounds.word.width + 2 * PADDING, bounds.word.y + bounds.word.height - top + 2 * PADDING];
      out[`stacked-${theme}.svg`] = svgDocument(`${id}-stacked`, viewBox, 'filet.to stacked logo: the mark centred above the drawn wordmark filet.to.', `${place(mark, transform)}\n  ${word}`);
    }
    return out;
  } finally {
    await page.close();
    await own?.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2] ?? 'docs/design-hill-climb/logo/champion';
  for (const [file, content] of Object.entries(await deriveVersions(dir))) await writeFile(path.join(dir, file), content);
}
