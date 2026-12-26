// Cuts the design system's web fonts down to the characters and axis ranges filet uses, so the home route
// stays inside the 100 KB font budget. Run once after replacing a font file; the result is committed.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import subsetFont from 'subset-font';

const folder = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../docs/design-system/assets/fonts');

const printableAscii = Array.from({ length: 95 }, (_, i) => String.fromCodePoint(0x20 + i)).join('');
// English, French and Italian letters, plus the punctuation and symbols prices are written with.
const text = `${printableAscii} ¢£°·×½¼¾±÷«»®©àâäçéèêëìíîïñòóôöùúûüÀÂÇÉÈÊËÎÏÔÙÛÜŒœ–—‘’‚“”„•…‹›€™←↑→↓−≈`;

const fonts = {
  'archivo-normal-latin.woff2': { wght: { min: 400, max: 800 }, wdth: { min: 87.5, max: 100 } },
  'bodoni-moda-normal-latin.woff2': { wght: { min: 500, max: 800 }, opsz: { min: 6, max: 48 } },
  'bodoni-moda-italic-latin.woff2': undefined,
};

for (const [name, variationAxes] of Object.entries(fonts)) {
  const file = path.join(folder, name);
  const before = readFileSync(file);
  const after = await subsetFont(before, text, { targetFormat: 'woff2', variationAxes });
  if (after.length < before.length) writeFileSync(file, after);
  console.log(`${name}: ${before.length} -> ${Math.min(after.length, before.length)} bytes`);
}
