import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { existsSync, path, root } from './lib.ts';

const scanner = path.join(root, 'tools/build/secrets.ts');
const scan = (...args: string[]) => spawnSync(process.execPath, [scanner, ...args], { cwd: root, encoding: 'utf8' });

// Traces to: L2-054
test('L2-054.2 the repository and build output hold no key, token, password or private email', () => {
  assert.ok(existsSync(scanner), 'there is no secret scan');
  const run = scan();
  assert.equal(run.status, 0, run.stderr);
});

// Traces to: L2-054
test('L2-054.2 a seeded secret fails the scan and names the file, and removing it recovers', () => {
  assert.ok(existsSync(scanner), 'there is no secret scan');
  const folder = mkdtempSync(path.join(tmpdir(), 'filet-scan-'));
  try {
    const file = path.join(folder, 'leak.txt');
    // Assembled here so this source never holds anything the scan would flag.
    writeFileSync(file, `token = ${'ghp_'}${'a1B2'.repeat(9)}\nowner: someone@${'gmail'}.com\n`);
    const run = scan('--dir', folder);
    assert.equal(run.status, 1);
    assert.match(run.stderr, /leak\.txt: GitHub token/);
    assert.match(run.stderr, /leak\.txt: private email address/);
    writeFileSync(file, 'nothing to see\n');
    assert.equal(scan('--dir', folder).status, 0);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});

// Traces to: L2-054
test('L2-054.3 production dependencies are locked and have no high or critical vulnerability', () => {
  assert.ok(existsSync(path.join(root, 'package-lock.json')), 'package-lock.json is missing');
  const run = spawnSync('npm audit --omit=dev --audit-level=high', { cwd: root, encoding: 'utf8', shell: true });
  assert.equal(run.status, 0, `${run.stdout}${run.stderr}`);
});
