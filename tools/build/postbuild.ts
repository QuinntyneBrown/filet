// Turns the Angular output into a site a plain static host can serve on every known path.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
const index = path.join(dist, 'index.html');

// The map of chunks is read by the budget check and is no part of the site.
mkdirSync(path.resolve(dist, '../test-results'), { recursive: true });
renameSync(path.join(dist, 'browser-stats.json'), path.resolve(dist, '../test-results/build-stats.json'));

// The footer names the build it came from (L2-059), so a report about a price can be traced to a revision.
function revision(): string {
  const git = (...args: string[]) => execFileSync('git', args, { cwd: path.dirname(dist), encoding: 'utf8' }).trim();
  try {
    return git('rev-parse', '--short=7', 'HEAD') + (git('status', '--porcelain', '--untracked-files=no') ? '+changes' : '');
  } catch {
    return 'unknown';
  }
}

// The catalog is asked for alongside the application, so the first prices do not wait for the script to run (L2-052).
const [catalog] = readdirSync(path.join(dist, 'data')).filter((name) => /^catalog\.[0-9a-f]+\.json$/.test(name));
const preload = `<link rel="preload" href="data/${catalog}" as="fetch" type="application/json" crossorigin="anonymous">`;

// The theme script blocks the parser, so everything else is named ahead of it: otherwise each of those requests
// waits a whole round trip for the script to arrive. It still runs before anything is painted.
const THEME = '<script src="theme-init.js"></script>';
const built = readFileSync(index, 'utf8');
const early = built.match(/<link rel="(?:stylesheet|modulepreload)"[^>]*>/g) ?? [];
const rest = [THEME, ...early].reduce((html, tag) => html.replace(tag, ''), built);
// The application script is named at the end of the body, so the parser would not reach it until the theme script
// had arrived.
const [, main] = built.match(/<script src="(main-[^"]+\.js)" type="module">/) ?? [];
if (!main) throw new Error('index.html names no application script');
const app = `<link rel="modulepreload" href="${main}">`;
const head = [preload, ...early, app, THEME, `<meta name="build-revision" content="${revision()}">`].join('');
if (!built.includes(THEME)) throw new Error('index.html has no theme script to place');

writeFileSync(index, rest.replace('</head>', `${head}</head>`));

copyFileSync(index, path.join(dist, '404.html'));
// Every store and every offer has its own address, so a shared link answers directly (L2-020.3, L2-027).
const { stores, offers }: Record<'stores' | 'offers', { id: string }[]> = JSON.parse(readFileSync(path.join(dist, 'data', catalog), 'utf8'));
for (const route of ['guide', 'lista', 'compare', 'chat', ...stores.map((store) => `store/${store.id}`), ...offers.map((offer) => `deal/${offer.id}`)]) {
  mkdirSync(path.join(dist, route), { recursive: true });
  copyFileSync(index, path.join(dist, route, 'index.html'));
}
