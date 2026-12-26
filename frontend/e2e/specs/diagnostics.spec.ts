// Traces to: L2-059
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

test('L2-059.1 the footer on every view names the edition, build, schema and verification date', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  for (const path of ['/', '/compare', '/lista', '/guide', '/no-such-page']) {
    await shell.open(path);
    await expect(shell.footer.buildLine()).toHaveText(/^Edition filet-v1 · Build [0-9a-f]{7,}(\+changes)? · Catalog schema 1\.0 · Verified on Dec 24, 2026$/);
  }
});
