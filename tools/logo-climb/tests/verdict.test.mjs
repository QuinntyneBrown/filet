// The closing verdict of the 10-round climb: a blind re-score of the final champion against every earlier champion.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const climb = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../docs/design-hill-climb/logo');
const board = async () => JSON.parse(await readFile(path.join(climb, 'scoreboard.json'), 'utf8'));
const mean = (numbers) => numbers.reduce((a, b) => a + b, 0) / numbers.length;
const promotedRounds = (b) => b.rounds.filter((r) => /^promoted/.test(r.verdict)).map((r) => r.round);

test('the final champion was re-scored against round 00 and every champion before it', async () => {
  const b = await board();
  const verdict = b.finalRescore;
  assert.ok(verdict, 'scoreboard.json needs finalRescore');
  assert.deepEqual(verdict.promotedRounds, promotedRounds(b));
  const earlier = [0, ...promotedRounds(b).filter((round) => round !== b.champion.round)];
  assert.deepEqual(verdict.comparisons.map((c) => c.opponentRound), earlier);
  for (const comparison of verdict.comparisons) {
    await access(path.join(climb, comparison.opponent, 'logo-light.svg'));
    assert.ok(comparison.judges.length >= 1);
    for (const judge of comparison.judges) {
      await access(path.join(climb, judge.sheet));
      for (const side of ['champion', 'opponent']) {
        assert.deepEqual(Object.keys(judge[side].scores), b.rubric.map((c) => c.id));
        for (const { id, max } of b.rubric) {
          const { score, reason } = judge[side].scores[id];
          assert.ok(Number.isInteger(score) && score >= 0 && score <= max, `${id} score`);
          assert.ok(reason.length > 20, `${id} reason`);
        }
        assert.equal(judge[side].total, Object.values(judge[side].scores).reduce((sum, s) => sum + s.score, 0));
      }
    }
  }
});

test('the champion that stays beats every earlier champion on the same sheets', async () => {
  const b = await board();
  for (const { opponentRound, judges } of b.finalRescore?.comparisons ?? [assert.fail('no finalRescore')]) {
    assert.ok(mean(judges.map((j) => j.champion.total)) > mean(judges.map((j) => j.opponent.total)), `round ${opponentRound}`);
  }
});
