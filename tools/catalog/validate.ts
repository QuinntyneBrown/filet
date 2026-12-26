// npm run catalog:validate [-- --source <file>] [--date <YYYY-MM-DD>]
// Reads only the file it is given. It never fetches, guesses or fills a value.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { check, defaultSource, report } from './check.ts';
import { statusCounts, torontoInstant } from '../../frontend/src/app/domain/offer-status.ts';

const { values } = parseArgs({ options: { source: { type: 'string', default: defaultSource }, date: { type: 'string' } } });
if (values.date && new Date(`${values.date}T00:00:00Z`).toJSON()?.slice(0, 10) !== values.date) {
  console.error(`--date must be a real date as YYYY-MM-DD, not "${values.date}"`);
  process.exit(1);
}
const catalog = JSON.parse(readFileSync(values.source!, 'utf8'));
const failures = check(catalog);

if (failures.length) {
  console.error(report(failures));
  console.error(`catalog invalid: ${new Set(failures.map((f) => f.record)).size} failing record(s)`);
  process.exit(1);
}
console.log('schema: ok\nunique ids and references: ok\ndate windows: ok\nunit conversions: ok\ndistance metadata and source URLs: ok');
console.log(`catalog valid: ${catalog.stores.length} stores, ${catalog.offers.length} offers`);
if (values.date) {
  // Judged at Toronto noon of that day; a date before the check is judged as the day of the check.
  const n = statusCounts(catalog.offers, torontoInstant(values.date, 12));
  console.log(`on ${values.date}: current: ${n.current} (ends today: ${n.endsToday}), expired: ${n.expired}, upcoming: ${n.upcoming}, stale: ${n.stale}`);
}
