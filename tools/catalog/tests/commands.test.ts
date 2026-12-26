import { test } from 'node:test';
import assert from 'node:assert/strict';
import { offer, store, validate, variant } from './lib.ts';

// Traces to: L2-034
test('L2-034.3 two bad records are both named and the exit code is 1', () => {
  const { code, output } = validate(variant((c) => {
    offer(c, 'sobeys-coho-fillet-899').price = -1;
    delete store(c, 'metro-iona').address;
  }));
  assert.equal(code, 1, output);
  assert.match(output, /sobeys-coho-fillet-899/);
  assert.match(output, /metro-iona/);
});
