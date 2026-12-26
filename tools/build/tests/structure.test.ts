import { test } from 'node:test';
import assert from 'node:assert/strict';
import { appDir, existsSync, files, path, read } from './lib.ts';

const sources = () => files(appDir).filter((f) => f.endsWith('.ts') && !f.endsWith('.spec.ts'));
const components = () => sources().filter((f) => /@Component\(/.test(read(path.join(appDir, f))));

// Traces to: L2-058
test('L2-058.1 each component is in its own folder with separate .ts, .html and .scss files', () => {
  assert.ok(components().length > 0, 'no Angular components found');
  const folders = components().map((f) => path.posix.dirname(f));
  assert.deepEqual(folders.filter((f, i) => folders.indexOf(f) !== i), [], 'folders holding two components');
  for (const file of components()) {
    for (const extension of ['.html', '.scss']) {
      assert.ok(existsSync(path.join(appDir, file.replace(/\.ts$/, extension))), `${file} has no ${extension}`);
    }
  }
});

// Traces to: L2-058
test('L2-058.1 no NgModule, inline template or style, or opt-out of standalone', () => {
  assert.ok(sources().length > 0, 'no application source found');
  const bad = sources().filter((f) => /\bNgModule\b|^\s*(template|styles)\s*:|standalone\s*:\s*false|@Input\(|@Output\(/m.test(read(path.join(appDir, f))));
  assert.deepEqual(bad, []);
});

// Traces to: L2-058
test('L2-058.1 the application holds its state in signals', () => {
  assert.ok(sources().some((f) => /\b(signal|computed|linkedSignal)\b/.test(read(path.join(appDir, f)))), 'no signals in use');
});
