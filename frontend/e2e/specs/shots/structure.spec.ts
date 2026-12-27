// Traces to: L2-057
import { readdirSync, readFileSync } from 'node:fs';
import { expect, test } from '../../fixtures/test';

const specs = `${__dirname}/..`;
const RULES: [string, RegExp][] = [
  ['a fixed sleep', /waitForTimeout|new Promise\([^)]*setTimeout/],
  ['a skipped or focused test', /\b(test|describe)\.(skip|fixme|only)\b|\bxit\(/],
  ['a raw selector', /\.locator\(|\.\$\$?\(|querySelector|getByTestId\(/],
  ['the real clock', /\bDate\.now\(\)|new Date\(\)/],
];

test('L2-057.3 no spec sleeps for a fixed time, skips, holds a raw selector or reads the real clock', () => {
  const files = (readdirSync(specs, { recursive: true }) as string[]).filter((file) => file.endsWith('.spec.ts') && !file.endsWith('structure.spec.ts'));
  expect(files.length).toBeGreaterThan(20);
  const broken = files.flatMap((file) => {
    const text = readFileSync(`${specs}/${file}`, 'utf8');
    return RULES.filter(([, pattern]) => pattern.test(text)).map(([rule]) => `${file.replaceAll('\\', '/')}: ${rule}`);
  });
  expect(broken).toEqual([]);
});
