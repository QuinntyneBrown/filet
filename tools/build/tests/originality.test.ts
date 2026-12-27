import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dist, files, path, read, root } from './lib.ts';

/** The files the originality review records as original or licensed: those named in a table row that says so. */
function cleared(): Set<string> {
  const rows = read(path.join(root, 'docs/reviews/originality.md')).split('\n')
    .filter((line) => line.startsWith('|') && /\|\s*(?:Original|Licensed|Original \/ licensed)\s*\|\s*$/.test(line));
  return new Set(rows.flatMap((row) => [...row.split('|')[1].matchAll(/`([^`]+)`/g)].map((match) => match[1])));
}

// Traces to: L2-050
test('L2-050.1 every image and font file the site ships is recorded as original or licensed', () => {
  const shipped = files(dist).filter((file) => /\.(?:png|jpe?g|gif|webp|avif|svg|ico|woff2?)$/i.test(file));
  assert.ok(shipped.length > 0, 'the output holds no image or font');
  const recorded = cleared();
  // A built font carries a content hash before its extension.
  assert.deepEqual(shipped.filter((file) => !recorded.has(path.basename(file).replace(/-[A-Z0-9]{8}(?=\.woff2?$)/, ''))), []);
});
