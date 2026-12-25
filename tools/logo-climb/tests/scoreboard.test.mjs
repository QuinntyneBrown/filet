import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLogoFolder } from '../render.mjs';

const climb = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs/design-hill-climb/logo');
const load = async () => JSON.parse(await readFile(path.join(climb, 'scoreboard.json'), 'utf8'));
const WEIGHTS = { distinctiveness: 20, 'reads-salmon-filet': 15, 'small-size-silhouette': 15, geometry: 15, wordmark: 15, character: 10, versions: 10 };
const GATES = ['original', 'external-reference', 'live-text', 'title-desc', 'contrast', 'clipped', 'geometry'];
const AUTOMATED = ['external-reference', 'live-text', 'title-desc', 'geometry'];

test('the rubric has the agreed weights, adding to 100, and the agreed hard gates', async () => {
  const board = await load();
  assert.deepEqual(Object.fromEntries(board.rubric.map((c) => [c.id, c.max])), WEIGHTS);
  assert.equal(Object.values(WEIGHTS).reduce((a, b) => a + b), 100);
  assert.deepEqual(board.gates.map((g) => g.id), GATES);
});

test('every round gives a reason for each score and gate, and totals add up', async () => {
  const board = await load();
  assert.ok(board.rounds.length >= 1);
  for (const round of board.rounds) {
    assert.deepEqual(Object.keys(round.scores), Object.keys(WEIGHTS), `round ${round.round}`);
    for (const [id, { score, reason }] of Object.entries(round.scores)) {
      assert.ok(Number.isInteger(score) && score >= 0 && score <= WEIGHTS[id], `${id} score`);
      assert.ok(reason?.trim().length > 20, `${id} needs a reason`);
    }
    assert.equal(round.total, Object.values(round.scores).reduce((sum, s) => sum + s.score, 0));
    assert.deepEqual(Object.keys(round.gates), GATES);
    for (const [id, gate] of Object.entries(round.gates)) {
      assert.equal(typeof gate.pass, 'boolean', id);
      assert.ok(gate.evidence?.trim().length > 10, `${id} needs evidence`);
    }
  }
});

test('the champion entry matches champion/ and what the harness finds there', async () => {
  const board = await load();
  const entry = board.rounds.find((r) => r.round === board.champion.round);
  assert.equal(board.champion.total, entry.total);
  const dir = path.join(climb, board.champion.dir);
  await access(path.join(dir, 'logo-light.svg'));
  await access(path.join(dir, 'logo-dark.svg'));
  assert.equal(JSON.parse(await readFile(path.join(dir, 'logo.json'), 'utf8')).round, board.champion.round);
  const found = new Set((await checkLogoFolder(dir)).failures.map((f) => f.gate));
  for (const id of AUTOMATED) {
    assert.equal(entry.gates[id].harnessPass, !found.has(id), `${id} harness result`);
    // The judged verdict may be stricter than the harness (device fonts), never more lenient.
    if (entry.gates[id].pass) assert.ok(entry.gates[id].harnessPass, `${id} passed although the harness fails it`);
  }
});
