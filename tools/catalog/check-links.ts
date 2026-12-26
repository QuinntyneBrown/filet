// npm run catalog:links — optional, needs the network. Reports whether each source address answers.
// An answering page says nothing about the price on it, so this re-verifies nothing.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { defaultSource } from './check.ts';

const { values } = parseArgs({ options: { source: { type: 'string', default: defaultSource } } });
const catalog = JSON.parse(readFileSync(values.source!, 'utf8'));
const urls = [...new Set<string>([...catalog.offers.map((o: any) => o.sourceUrl), ...catalog.stores.flatMap((s: any) => s.sourceUrls)])].sort();

for (const url of urls) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    console.log(`HTTP ${response.status} ${url}`);
  } catch {
    console.log(`unreachable ${url}`);
  }
}
console.log(`Checked ${urls.length} links. Link status only: no price was re-verified.`);
