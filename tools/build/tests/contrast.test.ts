import { test } from 'node:test';
import assert from 'node:assert/strict';
import { path, read, root } from './lib.ts';

const tokens = path.join(root, 'docs/design-system/tokens');
const css = read(path.join(tokens, 'tokens.css')).replace(/\/\*[\s\S]*?\*\//g, '');
const { pairs }: { pairs: { fg: string; bg: string; min: number; note: string }[] } = JSON.parse(read(path.join(tokens, 'contrast-pairs.json')));

/** Custom properties as one theme sees them: every unconditional block whose selector applies to it, in order. */
function theme(name: 'light' | 'dark'): Map<string, string> {
  const values = new Map<string, string>();
  const unconditional = css.slice(0, css.indexOf('@media'));
  for (const [, selector, body] of unconditional.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const applies = selector.split(',').map((s) => s.trim()).some((s) => s === ':root' || s === '[data-theme]' || s === `[data-theme="${name}"]`);
    if (!applies) continue;
    for (const [, key, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) values.set(key, value.trim());
  }
  return values;
}

function colour(values: Map<string, string>, key: string): number[] {
  let value = values.get(key);
  for (let i = 0; value?.startsWith('var(') && i < 10; i++) value = values.get(/var\(\s*(--[\w-]+)/.exec(value)![1]);
  const hex = /^#([0-9a-f]{6})$/i.exec(value ?? '')?.[1];
  assert.ok(hex, `${key} is not a solid colour: ${value}`);
  return [0, 2, 4].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
}

const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Traces to: L2-048
for (const name of ['light', 'dark'] as const) {
  test(`L2-048.2 every token pair meets its ratio in the ${name} theme`, () => {
    const values = theme(name);
    assert.ok(pairs.length > 20, 'no token pairs found');
    assert.ok(pairs.every((pair) => pair.min >= 3), 'a pair asks for less than 3:1');
    const failures = pairs.flatMap(({ fg, bg, min }) => {
      const [high, low] = [luminance(colour(values, fg)), luminance(colour(values, bg))].sort((a, b) => b - a);
      const ratio = (high + 0.05) / (low + 0.05);
      return ratio < min ? [`${fg} on ${bg}: ${ratio.toFixed(2)} < ${min}`] : [];
    });
    assert.deepEqual(failures, []);
  });
}
