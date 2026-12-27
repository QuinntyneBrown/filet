import { test } from 'node:test';
import assert from 'node:assert/strict';
import { files, path, read, root } from './lib.ts';

const scripts: Record<string, string> = JSON.parse(read(path.join(root, 'package.json'))).scripts;

/** Every command `npm test` runs, with each `npm run` it calls written out. */
const commands = (name: string): string[] =>
  scripts[name].split('&&').map((part) => part.trim()).flatMap((part) => {
    const called = /^npm run ([\w:-]+)/.exec(part)?.[1];
    // A workspace's script of the same name is another package's, not one of these.
    return called && scripts[called] && !part.includes('--workspace') ? commands(called) : [part];
  });

// Traces to: L2-058
test('L2-058.3 npm test runs every browser folder of the application, the speed measurements among them', () => {
  const folders = [...new Set(files(path.join(root, 'frontend/e2e')).filter((f) => /\.(spec|perf)\.ts$/.test(f)).map((f) => f.split('/')[0]))];
  const run = commands('test').filter((command) => command.includes('frontend/playwright.config.ts'));
  assert.deepEqual(folders.filter((folder) => !run.some((command) => command.includes(`${folder}/`))), []);
});
