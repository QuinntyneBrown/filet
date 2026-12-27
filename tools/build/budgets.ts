// Sums the compressed transfers of the home route's initial load and fails naming any budget exceeded.
// `--budgets <file.json>` replaces individual limits.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
const KB = 1024;
const limits: Record<string, number> = {
  JavaScript: 150 * KB,
  CSS: 30 * KB,
  catalog: 40 * KB,
  fonts: 100 * KB,
  'total at 360px': 500 * KB,
  'total at 1280px': 650 * KB,
};
const flag = process.argv.indexOf('--budgets');
if (flag > 0) Object.assign(limits, JSON.parse(readFileSync(process.argv[flag + 1], 'utf8')));

const read = (file: string) => readFileSync(path.join(dist, file));
// Fonts and images are already compressed; text is what the host compresses.
const size = (file: string) => (/\.(woff2|png|ico|jpe?g|webp)$/.test(file) ? read(file).length : gzipSync(read(file)).length);
const sum = (list: Iterable<string>) => [...new Set(list)].reduce((total, file) => total + size(file), 0);

const html = read('index.html').toString();
const refs = (pattern: RegExp, text: string) => [...text.matchAll(pattern)].map((m) => m[1].replace(/^(\.\/|\/)/, ''));
// The application script is named twice, by its preload and by its tag, and is transferred once.
const scripts = [...new Set([...refs(/<script[^>]+src="([^"]+)"/g, html), ...refs(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g, html)])];

// The home route also fetches these by itself, without a tap or a scroll (their `@defer` blocks in home.html).
// The radar waits to come near the screen, so it is not part of the initial load.
const DEFERRED = ['src/app/leaderboard/leaderboard.ts', 'src/app/truth-calculator/truth-calculator.ts'];
type Chunk = { entryPoint?: string; imports: { path: string; kind: string }[] };
const chunks: Record<string, Chunk> = JSON.parse(readFileSync(path.resolve(dist, '../test-results/build-stats.json'), 'utf8')).outputs;
const deferred = DEFERRED.map((entry) => {
  const found = Object.keys(chunks).find((file) => chunks[file].entryPoint === entry);
  if (!found) throw new Error(`no chunk was built for ${entry}`);
  return found;
});
const reach = [...deferred];
for (let i = 0; i < reach.length; i++) {
  for (const { path: file, kind } of chunks[reach[i]].imports) if (kind === 'import-statement' && !reach.includes(file)) reach.push(file);
}
scripts.push(...reach);
console.log(`deferred on the home route: ${DEFERRED.map((entry) => path.basename(entry, '.ts')).join(', ')}`);
const styles = refs(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g, html);
const fonts = styles.flatMap((sheet) => refs(/url\(["']?([^"')]+\.woff2)["']?\)/g, read(sheet).toString()));
const images = [
  'brand/logo-light.svg', 'brand/logo-dark.svg', 'brand/favicon.svg',
  'art/slab-ice-bed-1-light.svg', 'art/slab-ice-bed-1-dark.svg', 'art/slab-fish-1-light.svg', 'art/slab-fish-1-dark.svg',
];
const data = path.join(dist, 'data');
const catalog = existsSync(data) ? readdirSync(data).filter((f) => /^catalog\..+\.json$/.test(f)).map((f) => `data/${f}`) : [];

const used: Record<string, number> = { JavaScript: sum(scripts), CSS: sum(styles), catalog: sum(catalog), fonts: sum(fonts) };
const total = sum(['index.html', ...scripts, ...styles, ...fonts, ...catalog, ...images]);
used['total at 360px'] = total;
used['total at 1280px'] = total;

let failed = false;
for (const [name, bytes] of Object.entries(used)) {
  const line = `${name}: ${(bytes / KB).toFixed(1)} KB of ${(limits[name] / KB).toFixed(1)} KB`;
  console.log(line);
  if (bytes > limits[name]) {
    console.error(`${name} budget exceeded — ${line}`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
