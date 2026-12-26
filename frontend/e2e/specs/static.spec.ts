// Traces to: L2-036
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

test('L2-036.1 the served build opens with its heading', async ({ page }) => {
  const shell = new ShellPage(page);
  await shell.open('/');
  await expect(shell.heading()).toHaveText('Catch of the Week');
});
