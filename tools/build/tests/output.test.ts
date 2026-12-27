import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dist, existsSync, files, path, read, root } from './lib.ts';

const inDist = (file: string) => path.join(dist, file);

// Traces to: L2-036
test('L2-036.1 the build produces static files and no server bundle', () => {
  assert.ok(existsSync(inDist('index.html')), 'dist/index.html is missing');
  const output = files(dist);
  assert.deepEqual(output.filter((f) => /(^|\/)server\/|\.server\.m?js$|(^|\/)package\.json$/.test(f)), [], 'server bundle');
  for (const [, ref] of read(inDist('index.html')).matchAll(/<(?:script|link)[^>]+(?:src|href)="\/?([^"#]+\.(?:js|css))"/g)) {
    assert.ok(existsSync(inDist(ref)), `${ref} is referenced but missing`);
  }
});

// Traces to: L2-037
test('L2-037.1 the output root holds CNAME, .nojekyll and 404.html', () => {
  for (const file of ['CNAME', '.nojekyll', '404.html']) assert.ok(existsSync(inDist(file)), `${file} is missing`);
  assert.equal(read(inDist('CNAME')), 'filet.to');
});

// Traces to: L2-037
test('L2-037.1 known routes have a copy of the application page', () => {
  for (const route of ['guide', 'lista', 'compare', 'chat']) {
    assert.ok(existsSync(inDist(`${route}/index.html`)), `${route}/index.html is missing`);
  }
});

// Traces to: L2-037
test('L2-037.4 delivery adds no deploy step, workflow or DNS change', () => {
  const { scripts } = JSON.parse(read(path.join(root, 'package.json')));
  assert.ok(scripts.build, 'there is no build command to review');
  assert.deepEqual(Object.entries(scripts).filter(([name, command]) => /deploy|publish|gh-pages|dns/i.test(`${name} ${command}`)), []);
  assert.deepEqual(files(path.join(root, '.github/workflows')), []);
});

// Traces to: L2-036
test('L2-036.4 the output holds the catalog the application names, and every font and image it uses', () => {
  const output = files(dist);
  const bundles = output.filter((f) => f.endsWith('.js')).map((f) => read(inDist(f))).join('');
  const catalog = bundles.match(/data\/catalog\.[0-9a-f]{8}\.json/)?.[0];
  assert.ok(catalog, 'the application names no catalog');
  assert.ok(existsSync(inDist(catalog)), `${catalog} is missing`);
  const styles = output.filter((f) => f.endsWith('.css')).map((f) => read(inDist(f))).join('');
  const used = [...`${styles}${bundles}`.matchAll(/["'`(]((?:\.\/|\/)?(?:media|fonts|art|brand)\/[^"'`)]+\.(?:woff2|svg|png))["'`)]/g)].map((m) => m[1].replace(/^\.?\//, ''));
  assert.ok(used.some((f) => f.endsWith('.woff2')) && used.some((f) => f.startsWith('art/')), `fonts and art are not referenced: ${used}`);
  assert.deepEqual(used.filter((f) => !existsSync(inDist(f))), []);
});

// Traces to: L2-036
test('L2-036.4 the output holds exactly the proof images the catalog names', () => {
  const [name] = files(inDist('data')).filter((f) => /catalog\.[0-9a-f]+\.json$/.test(f));
  const { offers } = JSON.parse(read(path.isAbsolute(name) ? name : path.join(dist, 'data', path.basename(name))));
  const named: string[] = offers.flatMap((offer: { proofImage?: string }) => offer.proofImage ?? []);
  const held = files(inDist('proof')).map((file) => `proof/${file}`);
  assert.deepEqual(held.toSorted(), [...new Set(named)].toSorted());
});

// Traces to: L2-052
test('L2-052.2 index.html asks for the application script before the theme script holds the parser', () => {
  const html = read(inDist('index.html'));
  const [, main] = html.match(/<script src="(main-[^"]+\.js)" type="module"><\/script>/) ?? [];
  assert.ok(main, 'index.html names no application script');
  const preload = html.indexOf(`<link rel="modulepreload" href="${main}">`);
  assert.ok(preload > -1, `${main} is not preloaded`);
  assert.ok(preload < html.indexOf('<script src="theme-init.js">'), 'the preload comes after the script that blocks the parser');
});
