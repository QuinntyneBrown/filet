// Turns the Angular output into a site a plain static host can serve on every known path.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
const index = path.join(dist, 'index.html');

// The footer names the build it came from (L2-059), so a report about a price can be traced to a revision.
function revision(): string {
  const git = (...args: string[]) => execFileSync('git', args, { cwd: path.dirname(dist), encoding: 'utf8' }).trim();
  try {
    return git('rev-parse', '--short=7', 'HEAD') + (git('status', '--porcelain', '--untracked-files=no') ? '+changes' : '');
  } catch {
    return 'unknown';
  }
}

writeFileSync(index, readFileSync(index, 'utf8').replace('</head>', `<meta name="build-revision" content="${revision()}"></head>`));

copyFileSync(index, path.join(dist, '404.html'));
// Store and deal paths are added when the catalog exists (their ids come from it).
for (const route of ['guide', 'lista', 'compare']) {
  mkdirSync(path.join(dist, route), { recursive: true });
  copyFileSync(index, path.join(dist, route, 'index.html'));
}
