// npm run catalog:validate [-- --source <file>] [--date <YYYY-MM-DD>]
// Reads only the file it is given. It never fetches, guesses or fills a value.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { check, defaultSource, report } from './check.ts';

const { values } = parseArgs({ options: { source: { type: 'string', default: defaultSource }, date: { type: 'string' } } });
const catalog = JSON.parse(readFileSync(values.source!, 'utf8'));
const failures = check(catalog);

if (failures.length) {
  console.error(report(failures));
  console.error(`catalog invalid: ${new Set(failures.map((f) => f.record)).size} failing record(s)`);
  process.exit(1);
}
console.log('schema: ok\nunique ids and references: ok\ndate windows: ok\ndistance metadata and source URLs: ok');
console.log(`catalog valid: ${catalog.stores.length} stores, ${catalog.offers.length} offers`);
