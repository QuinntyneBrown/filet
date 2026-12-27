import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { appDir, existsSync, files, path, read, root } from './lib.ts';

const frontend = path.join(root, 'frontend');
const appFiles = (extension: string) => files(appDir).filter((f) => f.endsWith(extension)).map((f) => ({ file: f, text: read(path.join(appDir, f)) }));
const block = /^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$/;

// Traces to: L2-050
test('L2-050.3 the application is styled only from the design system', () => {
  const { projects } = JSON.parse(read(path.join(frontend, 'angular.json')));
  const styles: string[] = projects.frontend.architect.build.options.styles;
  for (const sheet of ['docs/design-system/tokens/tokens.css', 'docs/design-system/assets/components.css']) {
    assert.ok(styles.includes(`../${sheet}`), `${sheet} is not applied`);
  }
  const pkg = JSON.parse(read(path.join(frontend, 'package.json')));
  const installed = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
  assert.deepEqual(installed.filter((name) => /tailwind|unocss|bootstrap|windicss|tachyons/i.test(name)), [], 'utility framework');
});

// Traces to: L2-050
test('L2-050.3 component styles use tokens, never raw colours or lengths', () => {
  const bad = appFiles('.scss').filter(({ text }) =>
    /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|(?<![-\w.])\d*\.?\d+(px|rem|em)\b|@tailwind|@apply/i.test(text.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '').replace(/@media[^{]*/g, '')),
  );
  assert.deepEqual(bad.map((b) => b.file), []);
});

// Traces to: L2-050
test('L2-050.3 templates use BEM class names and no inline styling', () => {
  const templates = appFiles('.html').filter(({ file }) => file.startsWith('app/'));
  const classes = templates.flatMap(({ file, text }) => [...text.matchAll(/\sclass="([^"]*)"/g)].flatMap(([, list]) => list.split(/\s+/).filter(Boolean).map((name) => ({ file, name }))));
  assert.ok(classes.length > 0, 'no styled templates found');
  assert.deepEqual(classes.filter(({ name }) => !block.test(name)), []);
  assert.deepEqual(templates.filter(({ text }) => /\sstyle="/.test(text)).map((t) => t.file), []);
});

// Traces to: L2-050
test('L2-050.1 every shipped image, icon and font is recorded in the originality review', () => {
  const record = path.join(root, 'docs/reviews/originality.md');
  assert.ok(existsSync(record), 'docs/reviews/originality.md is missing');
  const review = read(record);
  const assets = files(path.join(frontend, 'public')).filter((f) => /\.(svg|png|ico|woff2?|jpe?g|webp)$/.test(f));
  assert.ok(assets.length > 0, 'no brand assets are shipped');
  assert.deepEqual(assets.filter((f) => !review.includes(`\`${path.posix.basename(f)}\``)), []);
});

// Traces to: L2-050
test('L2-050.1 shipped logos and icons are the recorded originals, byte for byte', () => {
  const shipped = files(path.join(frontend, 'public/brand'));
  assert.ok(shipped.length > 0, 'no brand assets are shipped');
  for (const file of shipped) {
    const original = readFileSync(path.join(root, 'docs/assets/brand', file.replace(/^logo-(light|dark)\.svg$/, '../logo-$1.svg')));
    assert.ok(readFileSync(path.join(frontend, 'public/brand', file)).equals(original), `${file} differs from docs/assets`);
  }
});

// Traces to: L2-050
test('L2-050.2 rounds 01 to 50 are recorded in full and every shot has its champion renders', () => {
  const climb = path.join(root, 'docs/design-hill-climb');
  const fields: [string, RegExp][] = [
    ['critique', /^## .*Critique/m],
    ['change', /^## .*Change/m],
    ['MagicOS reference', /magicpatterns\.com\/os\/4QKLgrmmqXcN9Q9euLSFvN/],
    ['scores', /^## .*Scores/m],
    ['keep or revert verdict', /^## .*Verdict/m],
  ];
  const missing = Array.from({ length: 50 }, (_, i) => `round-${String(i + 1).padStart(2, '0')}.md`).flatMap((name) => {
    const file = path.join(climb, 'iterations', name);
    if (!existsSync(file)) return [`${name} is missing`];
    const text = read(file);
    return fields.filter(([, pattern]) => !pattern.test(text)).map(([field]) => `${name} has no ${field}`);
  });
  for (const shot of ['a', 'b', 'c', 'd-calculator', 'd-compare', 'd-lista', 'e', 'f-no-matches', 'f-loading', 'f-stale', 'f-load-error', 'f-focus']) {
    for (const width of [1280, 360]) {
      for (const theme of ['light', 'dark']) {
        const render = `${shot}-${width}-${theme}.jpg`;
        if (!existsSync(path.join(climb, 'renders', render))) missing.push(`${render} is missing`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

// Traces to: L2-050
test('L2-050.3 the design system pages use no utility classes', () => {
  const pages = files(path.join(root, 'docs/design-system')).filter((f) => f.endsWith('.html'));
  assert.ok(pages.length > 0, 'no design system pages found');
  const utility = /^(-?(m|p)[trblxy]?-\d+|(w|h|gap|space-[xy])-\d+|text-(xs|sm|base|lg|xl|\d?xl)|(bg|text|border)-[a-z]+-\d{2,3}|flex-(row|col|wrap)|items-center|justify-(between|center)|rounded-(sm|md|lg|xl|full))$/;
  const found = pages.flatMap((page) =>
    [...read(path.join(root, 'docs/design-system', page)).matchAll(/\sclass="([^"]*)"/g)].flatMap(([, list]) => list.split(/\s+/).filter((name) => utility.test(name)).map((name) => `${page}: ${name}`)),
  );
  assert.deepEqual(found, []);
});
