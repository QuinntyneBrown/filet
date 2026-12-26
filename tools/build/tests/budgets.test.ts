import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { existsSync, path, root } from './lib.ts';

const checker = path.join(root, 'tools/build/budgets.ts');
const check = (...args: string[]) => spawnSync(process.execPath, [checker, ...args], { cwd: root, encoding: 'utf8' });

// Traces to: L2-052
test('L2-052.3 the home route loads within every transfer budget', () => {
  assert.ok(existsSync(checker), 'there is no budget check');
  const run = check();
  assert.equal(run.status, 0, run.stderr);
  for (const name of ['JavaScript', 'CSS', 'catalog', 'fonts', 'total at 360px', 'total at 1280px']) assert.match(run.stdout, new RegExp(name));
});

// Traces to: L2-052
test('L2-052.4 an exceeded budget fails the check and names it', () => {
  assert.ok(existsSync(checker), 'there is no budget check');
  const folder = mkdtempSync(path.join(tmpdir(), 'filet-budget-'));
  try {
    const budgets = path.join(folder, 'budgets.json');
    writeFileSync(budgets, JSON.stringify({ CSS: 1 }));
    const run = check('--budgets', budgets);
    assert.equal(run.status, 1);
    assert.match(run.stderr, /CSS budget exceeded/);
    assert.equal(check().status, 0);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
