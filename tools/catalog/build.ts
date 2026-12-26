// npm run catalog:build [-- --source <file> --out <dir>]
// Turns the source file into catalog.<sha8>.json and a manifest naming it. The same source gives the same bytes.
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import path from 'node:path';
import { check, defaultSource, report, root } from './check.ts';

const { values } = parseArgs({ options: { source: { type: 'string', default: defaultSource }, out: { type: 'string' } } });
const source = JSON.parse(readFileSync(values.source!, 'utf8'));
const failures = check(source);
if (failures.length) {
  console.error(report(failures));
  console.error('catalog not built: fix the records above');
  process.exit(1);
}

const schema = JSON.parse(readFileSync(path.join(root, 'data/catalog.schema.json'), 'utf8'));

/** The value with its keys in the order the schema declares them. */
function ordered(value: any, node: any): any {
  if (node?.$ref) node = schema.$defs[node.$ref.split('/').pop()];
  if (node?.anyOf) node = node.anyOf[0];
  if (Array.isArray(value)) return value.map((item) => ordered(item, node?.items));
  if (!value || typeof value !== 'object' || !node?.properties) return value;
  return Object.fromEntries(Object.keys(node.properties).filter((key) => key in value).map((key) => [key, ordered(value[key], node.properties[key])]));
}

const byId = (a: { id: string }, b: { id: string }) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const sorted = { ...source, stores: source.stores.toSorted(byId), offers: source.offers.toSorted(byId), notes: source.notes.toSorted(byId) };
const body = `${JSON.stringify(ordered(sorted, schema))}\n`;
const name = `catalog.${createHash('sha256').update(body).digest('hex').slice(0, 8)}.json`;

const dataDir = values.out ?? path.join(root, 'frontend/public/data');
const manifest = path.join(values.out ?? path.join(root, 'frontend/src/app/catalog'), 'catalog-manifest.ts');
mkdirSync(dataDir, { recursive: true });
mkdirSync(path.dirname(manifest), { recursive: true });
for (const old of readdirSync(dataDir).filter((file) => /^catalog\.[0-9a-f]{8}\.json$/.test(file))) rmSync(path.join(dataDir, old));
writeFileSync(path.join(dataDir, name), body);
writeFileSync(manifest, `// Written by \`npm run catalog:build\`. Do not edit.\nexport const CATALOG_URL = 'data/${name}';\n`);
console.log(`built ${name}: ${source.stores.length} stores, ${source.offers.length} offers`);
