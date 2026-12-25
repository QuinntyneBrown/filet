#!/usr/bin/env node
// Blind A/B comparison sheet for the logo hill climb. Protocol: docs/design-hill-climb/logo/README.md.
import { createHash, randomBytes, randomInt } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const DEFAULT_OUT = path.join(REPO_ROOT, '.cache', 'logo-climb');

const THEMES = {
  light: { ground: '#FAF7F2', ink: '#181512' },
  dark: { ground: '#110F0D', ink: '#F5F0E8' },
};
const LOCKUP_WIDTH = 360;
const MARK_SIZE = 256;
const ICONS = [{ size: 180 }, { size: 32, zoom: 6 }, { size: 16, zoom: 12 }];
// Optional hand-drawn files that replace the scaled mark at one of those sizes.
const iconSet = (size) => ['light', 'dark', 'mono'].map((theme) => `icon-${size}-${theme}.svg`);
const PAIRS = [['logo-light.svg', 'logo-dark.svg'], ['mark-light.svg', 'mark-dark.svg'],
  ...ICONS.map(({ size }) => iconSet(size).slice(0, 2))];
// A round 00 placeholder may fail these and still be rendered. Missing files and external content never pass.
const EXEMPTIBLE = new Set(['live-text', 'title-desc', 'geometry', 'mono']);

export function pickOrder(random = () => randomInt(2)) {
  return random() === 1 ? [1, 0] : [0, 1];
}

/** Runs inside the browser: helpers that need a real XML parser and computed styles. */
function installSvgTools() {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SENTINEL = 'rgb(1, 2, 3)';
  const BANNED = new Set(['script', 'foreignObject', 'image', 'feImage', 'font', 'font-face', 'iframe', 'audio', 'video']);
  const TEXT = new Set(['text', 'tspan', 'textPath', 'tref']);
  const SHAPES = new Set(['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'textPath', 'use']);
  const UNDRAWN = new Set(['title', 'desc', 'metadata', 'style']);
  const GEOMETRY = ['x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'fx', 'fy', 'x1', 'y1', 'x2', 'y2', 'dx', 'dy', 'points', 'd',
    'viewBox', 'preserveAspectRatio', 'transform', 'gradientTransform', 'patternTransform', 'gradientUnits', 'patternUnits', 'clipPathUnits',
    'maskUnits', 'offset', 'pathLength', 'font-size', 'font-family', 'font-weight', 'letter-spacing', 'text-anchor'];
  const ARITY = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };

  const parse = (source) => new DOMParser().parseFromString(source, 'image/svg+xml');
  const elementsOf = (root) => [root, ...root.querySelectorAll('*')];
  const localUrl = (value) => [...value.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)].every((m) => m[2].startsWith('#'));

  function mount(source) {
    const node = document.importNode(parse(source).documentElement, true);
    document.body.appendChild(node);
    return node;
  }

  function numbers(value) {
    return (value.match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?|[A-Za-z#%]+|[^\s,]/g) ?? [])
      .map((token) => (Number.isNaN(Number(token)) ? token : Math.round(Number(token) * 1000) / 1000));
  }

  // Writes out implicit path commands so "L1 1 2 2" and "L1 1 L2 2" compare equal.
  function pathData(value) {
    const out = [];
    let command = null;
    let count = 0;
    for (const token of numbers(value)) {
      if (typeof token === 'string') {
        command = token === 'Z' ? 'z' : token;
        count = 0;
        out.push(command);
        continue;
      }
      const arity = ARITY[command?.toLowerCase()] ?? 0;
      if (arity && count === arity) {
        command = command === 'M' ? 'L' : command === 'm' ? 'l' : command;
        out.push(command);
        count = 0;
      }
      out.push(token);
      count += 1;
    }
    return out;
  }

  function geometry(source) {
    const root = mount(source);
    try {
      const all = elementsOf(root).filter((el) => !UNDRAWN.has(el.localName));
      const refIndex = (value) => {
        const id = value?.match(/#([^"')]+)/)?.[1];
        return id ? all.findIndex((el) => el.id === id) : null;
      };
      return all.map((el) => {
        const entry = { tag: el.localName, attrs: {} };
        for (const name of GEOMETRY) {
          // The root's size attributes set display size only; viewBox carries the geometry.
          if (!el.hasAttribute(name) || (el === root && (name === 'width' || name === 'height'))) continue;
          entry.attrs[name] = name === 'd' ? pathData(el.getAttribute(name)) : numbers(el.getAttribute(name));
        }
        const style = getComputedStyle(el);
        entry.clip = refIndex(style.clipPath === 'none' ? null : style.clipPath);
        entry.mask = refIndex(style.maskImage === 'none' ? null : style.maskImage) ?? refIndex(el.getAttribute('mask'));
        entry.use = refIndex(el.getAttribute('href') ?? el.getAttribute('xlink:href'));
        entry.transform = style.transform;
        if (SHAPES.has(el.localName)) {
          let visible = style.visibility === 'visible';
          for (let node = el; node && node !== document.body; node = node.parentElement) {
            const s = getComputedStyle(node);
            if (s.display === 'none' || Number(s.opacity) === 0) visible = false;
          }
          const stroked = style.stroke !== 'none' && parseFloat(style.strokeWidth) > 0 && Number(style.strokeOpacity) > 0;
          const box = el.getBBox?.();
          entry.box = box ? [box.x, box.y, box.width, box.height].map((n) => Math.round(n * 100) / 100) : null;
          entry.paint = {
            visible,
            fill: style.fill !== 'none' && Number(style.fillOpacity) > 0,
            rule: style.fillRule,
            stroke: stroked ? [style.strokeWidth, style.strokeLinecap, style.strokeLinejoin, style.strokeDasharray] : null,
          };
          if (TEXT.has(el.localName)) entry.text = el.textContent.trim();
        }
        return entry;
      });
    } finally {
      root.remove();
    }
  }

  function inspect(source, { mono }) {
    const found = [];
    const report = (gate, message) => found.push({ gate, message });
    const doc = parse(source);
    const root = doc.documentElement;
    if (doc.getElementsByTagName('parsererror').length || root.localName !== 'svg' || root.namespaceURI !== SVG_NS) {
      report('files', 'not a well-formed SVG document');
      return { found, safe: false };
    }
    if (!/^\s*[-\d.]+[\s,]+[-\d.]+[\s,]+[\d.]+[\s,]+[\d.]+\s*$/.test(root.getAttribute('viewBox') ?? '')) report('files', 'the root needs a viewBox');

    let safe = true;
    if (/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(source)) report('external-reference', 'DOCTYPE, ENTITY and stylesheet instructions are not allowed');
    for (const el of elementsOf(root)) {
      if (BANNED.has(el.localName)) {
        report('external-reference', `<${el.localName}> is not allowed`);
        safe = false;
      }
      for (const attr of el.attributes) {
        if (/^on/i.test(attr.name)) {
          report('external-reference', `event handler ${attr.name}`);
          safe = false;
        }
        if (attr.localName === 'href' && !attr.value.startsWith('#')) report('external-reference', `href "${attr.value.slice(0, 60)}"`);
        if (attr.name === 'xml:base') report('external-reference', 'xml:base is not allowed');
        if (!localUrl(attr.value)) report('external-reference', `url() in ${attr.name} points outside the file`);
      }
      if (el.localName === 'style' && (/@import|@font-face/i.test(el.textContent) || !localUrl(el.textContent))) {
        report('external-reference', 'stylesheet loads an external resource or font');
      }
      if (TEXT.has(el.localName)) report('live-text', `<${el.localName}> "${el.textContent.trim().slice(0, 40)}" must be outlines`);
    }
    for (const name of ['title', 'desc']) {
      if (![...root.children].some((el) => el.localName === name && el.textContent.trim())) report('title-desc', `missing <${name}>`);
    }

    if (mono && safe) {
      const node = mount(source);
      try {
        node.style.setProperty('color', SENTINEL, 'important');
        const wrong = elementsOf(node).some((el) => {
          if (el.closest('mask, clipPath')) return false;
          const s = getComputedStyle(el);
          if (Number(s.opacity) !== 1) return true;
          if (!SHAPES.has(el.localName)) return false;
          return [[s.fill, s.fillOpacity], [s.stroke, s.strokeOpacity]]
            .some(([paint, opacity]) => paint !== 'none' && (paint !== SENTINEL || Number(opacity) !== 1));
        });
        if (wrong) report('mono', 'every paint must be solid currentColor or none');
      } finally {
        node.remove();
      }
    }
    return { found, safe };
  }

  /** Returns a copy of the SVG sized for one tile, recoloured to a single ink when asked. */
  function variant(source, { width, height, viewBox, ink, derive }) {
    const node = mount(source);
    try {
      if (derive) {
        for (const el of elementsOf(node)) {
          if (el.closest('mask, clipPath')) continue;
          const s = getComputedStyle(el);
          const { fill, stroke } = s;
          el.style.setProperty('opacity', '1', 'important');
          if (!SHAPES.has(el.localName)) continue;
          for (const [name, paint] of [['fill', fill], ['stroke', stroke]]) {
            el.style.setProperty(name, paint === 'none' ? 'none' : 'currentColor', 'important');
            el.style.setProperty(`${name}-opacity`, '1', 'important');
          }
        }
      }
      if (ink) node.style.setProperty('color', ink, 'important');
      if (viewBox) node.setAttribute('viewBox', viewBox);
      node.setAttribute('width', width);
      node.setAttribute('height', height);
      return new XMLSerializer().serializeToString(node);
    } finally {
      node.remove();
    }
  }

  window.svgTools = { inspect, geometry, variant };
}

async function openPage(browser) {
  const context = await browser.newContext({ deviceScaleFactor: 1, viewport: { width: 1840, height: 900 } });
  await context.route('**/*', (route) => route.abort());
  const page = await context.newPage();
  await page.setContent('<!doctype html><meta charset="utf-8"><body></body>');
  await page.evaluate(installSvgTools);
  return { context, page };
}

async function withBrowser(browser, work) {
  const own = browser ? null : await chromium.launch();
  try {
    return await work(browser ?? own);
  } finally {
    await own?.close();
  }
}

async function readOptional(file) {
  try {
    return await readFile(file, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function loadFolder(dir) {
  const names = ['logo-light.svg', 'logo-dark.svg', 'mark-light.svg', 'mark-dark.svg', 'logo-mono.svg', 'mark-mono.svg', 'logo.json', ...ICONS.flatMap(({ size }) => iconSet(size))];
  const contents = await Promise.all(names.map((name) => readOptional(path.join(dir, name))));
  const files = Object.fromEntries(names.map((name, i) => [name, contents[i]]).filter(([, content]) => content !== null));
  const failures = [];
  const fail = (gate, file, message) => failures.push({ gate, file, message });

  let manifest = {};
  if (files['logo.json']) {
    try {
      manifest = JSON.parse(files['logo.json']) ?? {};
    } catch {
      fail('files', 'logo.json', 'not valid JSON');
    }
  }
  for (const name of ['logo-light.svg', 'logo-dark.svg']) {
    if (!files[name]) fail('files', name, 'missing');
  }
  const marks = ['mark-light.svg', 'mark-dark.svg'].filter((name) => files[name]);
  if (marks.length === 1) fail('files', marks[0], 'mark-light.svg and mark-dark.svg come as a pair');
  const box = String(manifest.markViewBox ?? '');
  if (!marks.length && !/^\s*-?[\d.]+\s+-?[\d.]+\s+(?=[\d.]*[1-9])[\d.]+\s+(?=[\d.]*[1-9])[\d.]+\s*$/.test(box)) {
    fail('files', 'logo.json', 'add mark-light.svg and mark-dark.svg, or a markViewBox of "x y width height"');
  }
  for (const name of marks.length ? ['logo-mono.svg', 'mark-mono.svg'] : ['logo-mono.svg']) {
    if (!files[name]) fail('mono', name, 'missing one-colour version');
  }
  for (const set of ICONS.map(({ size }) => iconSet(size))) {
    if (!set.some((name) => files[name])) continue;
    for (const name of set.filter((n) => !files[n])) fail('files', name, 'drawn icons come in light, dark and mono');
  }
  return { dir: path.resolve(dir), files, manifest, failures };
}

async function checkWith(page, folder) {
  const failures = [...folder.failures];
  const safe = new Set();
  for (const [file, source] of Object.entries(folder.files)) {
    if (!file.endsWith('.svg')) continue;
    const result = await page.evaluate(([svg, options]) => window.svgTools.inspect(svg, options), [source, { mono: file.endsWith('-mono.svg') }]);
    failures.push(...result.found.map((f) => ({ ...f, file })));
    if (result.safe) safe.add(file);
  }
  for (const [light, dark] of PAIRS) {
    if (!safe.has(light) || !safe.has(dark)) continue;
    const [a, b] = await page.evaluate(([x, y]) => [window.svgTools.geometry(x), window.svgTools.geometry(y)], [folder.files[light], folder.files[dark]]);
    const at = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => i).find((i) => JSON.stringify(a[i]) !== JSON.stringify(b[i]));
    if (at !== undefined) {
      failures.push({ gate: 'geometry', file: dark, message: `differs from ${light} at element ${at} (<${(a[at] ?? b[at]).tag}>)` });
    }
  }
  return { failures, safe };
}

export async function checkLogoFolder(dir, { browser } = {}) {
  const folder = await loadFolder(dir);
  return withBrowser(browser, async (shared) => {
    const { context, page } = await openPage(shared);
    try {
      return { failures: (await checkWith(page, folder)).failures };
    } finally {
      await context.close();
    }
  });
}

async function tilesFor(page, folder, side) {
  const { files, manifest } = folder;
  const tiles = [];
  for (const [theme, { ink }] of Object.entries(THEMES)) {
    const lockup = files[`logo-${theme}.svg`];
    const mark = files[`mark-${theme}.svg`] ?? lockup;
    const markBox = files[`mark-${theme}.svg`] ? null : manifest.markViewBox;
    for (const colour of ['full', 'mono']) {
      const mono = colour === 'mono';
      // Without a one-colour file (round 00 only) every paint is forced to the ink.
      const oneColour = (file, original) => {
        if (!mono) return { source: original, recolour: {} };
        const supplied = files[file];
        return { source: supplied ?? original, recolour: { ink, derive: !supplied } };
      };
      const full = oneColour('logo-mono.svg', lockup);
      // A folder with its own mark files supplies mark-mono.svg; otherwise the mark is cropped from the lockup.
      const small = files[`mark-${theme}.svg`] ? oneColour('mark-mono.svg', mark) : oneColour('logo-mono.svg', mark);
      const make = async (name, source, options, extra = {}) => {
        const svg = await page.evaluate(([s, o]) => window.svgTools.variant(s, o), [source, options]);
        tiles.push({ id: `${side}-${theme}-${colour}-${name}`, width: options.width, height: options.height, svg, ...extra });
      };
      const [, , boxWidth, boxHeight] = full.source.match(/viewBox\s*=\s*["']([^"']+)["']/)[1].trim().split(/[\s,]+/).map(Number);
      await make('lockup', full.source, { width: LOCKUP_WIDTH, height: Math.round((LOCKUP_WIDTH * boxHeight) / boxWidth), ...full.recolour });
      await make('mark', small.source, { width: MARK_SIZE, height: MARK_SIZE, viewBox: markBox, ...small.recolour });
      for (const { size, zoom } of ICONS) {
        const drawn = files[`icon-${size}-${mono ? 'mono' : theme}.svg`];
        const [source, options] = drawn
          ? [drawn, mono ? { ink } : {}]
          : [small.source, { viewBox: markBox, ...small.recolour }];
        await make(String(size), source, { width: size, height: size, ...options }, { zoom });
      }
    }
  }
  return tiles;
}

function sheetHtml(columns) {
  const img = (tile) => `<img class="sheet__art" data-tile="${tile.id}" width="${tile.width}" height="${tile.height}" alt="" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(tile.svg)}">`;
  const row = (tile) => {
    const [, , colour, ...rest] = tile.id.split('-');
    const name = rest.join('-');
    const label = `${colour === 'mono' ? 'one colour · ' : ''}${/^\d/.test(name) ? `${name} px` : name}`;
    const zoom = tile.zoom
      ? `<canvas class="sheet__zoom" data-tile="${tile.id}-zoom" data-source="${tile.id}" width="${tile.width}" height="${tile.height}" style="width:${tile.width * tile.zoom}px;height:${tile.height * tile.zoom}px"></canvas>`
      : '';
    return `<figure class="sheet__row"><figcaption class="sheet__label">${label}${tile.zoom ? ` · actual and ${tile.zoom}×` : ''}</figcaption><div class="sheet__specimen">${img(tile)}${zoom}</div></figure>`;
  };
  const panels = columns.flatMap(({ side, tiles }) => Object.keys(THEMES).map((theme) => `
    <section class="sheet__panel sheet__panel--${theme}">
      <h2 class="sheet__side">${side} · ${theme}</h2>
      ${tiles.filter((t) => t.id.startsWith(`${side}-${theme}-`)).map(row).join('')}
    </section>`));
  return `<style>
    :root { --ground-light: ${THEMES.light.ground}; --ink-light: ${THEMES.light.ink}; --ground-dark: ${THEMES.dark.ground}; --ink-dark: ${THEMES.dark.ink}; --rule: #8a8178; }
    body { margin: 0; }
    .sheet { display: grid; grid-template-columns: repeat(4, 460px); font: 14px/20px system-ui, sans-serif; }
    .sheet__panel { padding: 24px 32px; border-right: 1px solid var(--rule); }
    .sheet__panel--light { background: var(--ground-light); color: var(--ink-light); }
    .sheet__panel--dark { background: var(--ground-dark); color: var(--ink-dark); }
    .sheet__side { margin: 0 0 16px; font-size: 32px; line-height: 40px; }
    .sheet__row { margin: 0 0 24px; }
    .sheet__label { margin-bottom: 8px; }
    .sheet__specimen { display: flex; align-items: flex-start; gap: 32px; }
    .sheet__art { display: block; flex: none; }
    .sheet__zoom { image-rendering: pixelated; }
  </style><main class="sheet">${panels.join('')}</main>`;
}

async function screenshotSheet(page, columns) {
  await page.evaluate(async (html) => {
    document.body.innerHTML = html;
    await Promise.all([...document.images].map((image) => image.decode()));
    for (const canvas of document.querySelectorAll('canvas')) {
      const source = document.querySelector(`img[data-tile="${canvas.dataset.source}"]`);
      canvas.getContext('2d').drawImage(source, 0, 0, canvas.width, canvas.height);
    }
  }, sheetHtml(columns));
  const tiles = await page.evaluate(() => [...document.querySelectorAll('[data-tile]')].map((el) => {
    const box = el.getBoundingClientRect();
    return { id: el.dataset.tile, x: Math.round(box.x), y: Math.round(box.y), width: Math.round(box.width), height: Math.round(box.height) };
  }));
  const sheetText = await page.evaluate(() => document.body.innerText);
  const png = await page.screenshot({ fullPage: true, animations: 'disabled' });
  return { png, tiles, sheetText };
}

function describeFailures(folders, checks) {
  return folders.flatMap((folder, i) => checks[i].failures.map((f) => `- [${f.gate}] ${path.join(folder.dir, f.file)}: ${f.message}`)).join('\n');
}

/**
 * Renders two logo folders side by side as A and B and writes the key separately.
 * `baseline` names a round 00 folder whose exemptible gate failures are recorded instead of blocking.
 */
export async function renderComparison({ folders, baseline, outDir = DEFAULT_OUT, runId, random, browser }) {
  const loaded = await Promise.all(folders.map(loadFolder));
  const exempt = baseline ? path.resolve(baseline) : null;
  if (exempt) {
    const target = loaded.find((folder) => folder.dir === exempt);
    if (!target) throw new Error('--baseline must name one of the two folders being compared');
    if (target.manifest.round !== 0) throw new Error('--baseline only applies to a folder whose logo.json says round 0');
  }
  const id = runId ?? `${new Date().toISOString().replace(/\D/g, '').slice(0, 14)}-${randomBytes(3).toString('hex')}`;

  return withBrowser(browser, async (shared) => {
    const { context, page } = await openPage(shared);
    try {
      const checks = [];
      for (const folder of loaded) checks.push(await checkWith(page, folder));
      const blocking = loaded.map((folder, i) => ({
        failures: checks[i].failures.filter((f) => folder.dir !== exempt || !EXEMPTIBLE.has(f.gate)),
      }));
      if (blocking.some((b) => b.failures.length)) throw new Error(`Gate failures, no sheet written:\n${describeFailures(loaded, blocking)}`);

      const order = pickOrder(random);
      const columns = [];
      for (const [i, side] of ['A', 'B'].entries()) columns.push({ side, tiles: await tilesFor(page, loaded[order[i]], side) });
      const { png, tiles, sheetText } = await screenshotSheet(page, columns);

      const sheetPath = path.join(outDir, id, 'sheet.png');
      const keyPath = path.join(outDir, 'keys', `${id}.json`);
      const key = {
        schemaVersion: 1,
        runId: id,
        sheet: sheetPath,
        sides: Object.fromEntries(['A', 'B'].map((side, i) => {
          const folder = loaded[order[i]];
          return [side, {
            folder: folder.dir,
            monoDerived: !folder.files['logo-mono.svg'],
            gateFailures: checks[order[i]].failures,
            sha256: Object.fromEntries(Object.entries(folder.files)
              .map(([file, content]) => [file, createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex')])),
          }];
        })),
      };
      await mkdir(path.dirname(sheetPath), { recursive: true });
      await mkdir(path.dirname(keyPath), { recursive: true });
      await writeFile(sheetPath, png);
      await writeFile(keyPath, `${JSON.stringify(key, null, 2)}\n`);
      return { sheetPath, keyPath, tiles, sheetText };
    } finally {
      await context.close();
    }
  });
}

const USAGE = 'Usage: node tools/logo-climb/render.mjs <logo-folder> <logo-folder> [--baseline <round-00-folder>] [--out <dir>]';

async function main(argv) {
  let args;
  try {
    args = parseArgs({ args: argv, allowPositionals: true, options: { baseline: { type: 'string' }, out: { type: 'string' } } });
  } catch (error) {
    console.error(`${error.message}\n${USAGE}`);
    return 2;
  }
  if (args.positionals.length !== 2) {
    console.error(USAGE);
    return 2;
  }
  try {
    const result = await renderComparison({
      folders: args.positionals,
      baseline: args.values.baseline,
      outDir: args.values.out ? path.resolve(args.values.out) : DEFAULT_OUT,
    });
    // Paths only: a judge may see this output, so it must not say which folder is which.
    console.log(JSON.stringify({ sheet: result.sheetPath, key: result.keyPath }));
    return 0;
  } catch (error) {
    console.error(error.message);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = await main(process.argv.slice(2));
}
