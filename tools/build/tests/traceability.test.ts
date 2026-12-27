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

/** Criteria no automated test can decide, each with the reason and where the result is recorded (L2-058.2). */
const MANUAL: Record<string, string> = JSON.parse(read(path.join(root, 'docs/reviews/manual-criteria.json')));

// Traces to: L2-058
test('L2-058.2 every criterion of an implemented requirement has a tagged test or a recorded manual reason', () => {
  const specs = read(path.join(root, 'docs/specs/L2.md')).split(/^## (?=L2-\d{3}:)/m).slice(1);
  const titles = [...suites(), ...files(path.join(root, 'tools/catalog/tests')).filter((f) => f.endsWith('.ts')).map((f) => `tools/catalog/tests/${f}`)]
    .map((f) => read(path.join(root, f)))
    .join('\n');
  const untraced = specs.flatMap((section) => {
    const id = section.slice(0, 6);
    if (!/^\*\*Status:\*\* Implemented/m.test(section)) return [];
    const criteria = [...section.split('**Acceptance Criteria:**')[1].split(/^---/m)[0].matchAll(/^(\d+)\. /gm)].map((m) => `${id}.${m[1]}`);
    return criteria.filter((criterion) => !new RegExp(`${criterion.replace('.', '\\.')}(?!\\d)`).test(titles) && !MANUAL[criterion]);
  });
  assert.deepEqual(untraced, []);
});
