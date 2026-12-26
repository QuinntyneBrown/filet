import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const mocks = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs/mocks');
const read = (file) => readFileSync(path.join(mocks, file), 'utf8');
const pages = () => ['pages', 'dialogs'].flatMap((folder) =>
  readdirSync(path.join(mocks, folder), { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => path.join(folder, f)));

// Traces to: L2-050
test('colours and lengths in the component kit come from tokens', () => {
  const css = read('../design-system/assets/components.css').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@media[^{]*/g, '');
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|(?<![-\w.])\d*\.?\d+(px|rem)\b/gi), null);
});

// Traces to: L2-050
test('mocks use BEM classes with no utility classes, framework leftovers or inline styling', () => {
  const utility = new Set(['row', 'stack', 'muted', 'small', 'num', 'flex', 'grid', 'hidden', 'sr']);
  const bem = /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/;
  const bad = [];
  for (const file of pages()) {
    const html = read(file);
    if (/data-mp=|tailwind|data-reactroot/i.test(html)) bad.push(`${file}: canvas leftovers`);
    for (const [, style] of html.matchAll(/ style="([^"]*)"/g)) {
      if (!/^--[\w-]+:\s*[\d.]+%?;?$/.test(style)) bad.push(`${file}: style="${style}"`);
    }
    for (const [, list] of html.matchAll(/ class="([^"]*)"/g)) {
      for (const name of list.split(/\s+/).filter(Boolean)) {
        if (utility.has(name) || !bem.test(name)) bad.push(`${file}: .${name}`);
      }
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});

// Traces to: L2-050
test('every mock takes its tokens and components from the design system', () => {
  const all = ['pages', 'dialogs', 'notifications'].flatMap((folder) =>
    readdirSync(path.join(mocks, folder), { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => path.join(folder, f)));
  const bad = all.filter((file) => {
    const html = read(file);
    return !html.includes('href="../../../design-system/tokens/tokens.css"')
      || !html.includes('href="../../../design-system/assets/components.css"')
      || /href="[./]*assets\/(tokens|ui)\.css"/.test(html);
  });
  assert.deepEqual(bad, []);
  // The generated gallery links assets/tokens.css, which only forwards to the system.
  assert.equal(read('assets/tokens.css').replace(/\/\*[\s\S]*?\*\//g, '').trim(),
    '@import url(../../design-system/tokens/tokens.css);');
});
