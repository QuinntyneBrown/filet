import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { gzipSync } from 'node:zlib';
import { dist, existsSync, path, root } from './lib.ts';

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

// Traces to: L2-052
test('L2-052.3 the JavaScript budget counts the chunks the home route fetches by itself, not only those index.html names', () => {
  const html = readFileSync(path.join(dist, 'index.html'), 'utf8');
  const named = [...html.matchAll(/<(?:script[^>]+src|link rel="modulepreload"[^>]+href)="([^"]+\.js)"/g)].map((m) => m[1]);
  const atFirst = [...new Set(named)].reduce((sum, file) => sum + gzipSync(readFileSync(path.join(dist, file))).length, 0);
  const folder = mkdtempSync(path.join(tmpdir(), 'filet-budget-'));
  try {
    const budgets = path.join(folder, 'budgets.json');
    // Room for what index.html names and 4 KB more: the deferred list and calculator are far larger than that.
    writeFileSync(budgets, JSON.stringify({ JavaScript: atFirst + 4096 }));
    const run = check('--budgets', budgets);
    assert.equal(run.status, 1, run.stdout);
    assert.match(run.stderr, /JavaScript budget exceeded/);
    assert.match(run.stdout, /deferred on the home route: .*leaderboard.*truth-calculator/);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
