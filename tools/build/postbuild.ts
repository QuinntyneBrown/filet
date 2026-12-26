// Turns the Angular output into a site a plain static host can serve on every known path.
import { copyFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../dist');
const index = path.join(dist, 'index.html');

copyFileSync(index, path.join(dist, '404.html'));
// Store and deal paths are added when the catalog exists (their ids come from it).
for (const route of ['guide', 'lista', 'compare']) {
  mkdirSync(path.join(dist, route), { recursive: true });
  copyFileSync(index, path.join(dist, route, 'index.html'));
}
