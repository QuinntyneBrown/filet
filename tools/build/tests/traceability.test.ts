import { test } from 'node:test';
import assert from 'node:assert/strict';
import { files, path, read, root } from './lib.ts';

const suites = () => [
  ...files(path.join(root, 'tools/build/tests')).filter((f) => f.endsWith('.test.ts')).map((f) => `tools/build/tests/${f}`),
  ...files(path.join(root, 'frontend/e2e')).filter((f) => /\.(spec|perf)\.ts$/.test(f)).map((f) => `frontend/e2e/${f}`),
  ...files(path.join(root, 'frontend/src')).filter((f) => f.endsWith('.spec.ts')).map((f) => `frontend/src/${f}`),
];

// Traces to: L2-058
test('L2-058.1 every application test names the requirement it traces to', () => {
  assert.ok(suites().some((f) => f.startsWith('frontend/')), 'no application tests found');
  assert.deepEqual(suites().filter((f) => !/\/\/ Traces to: L2-\d{3}/.test(read(path.join(root, f)))), []);
});
