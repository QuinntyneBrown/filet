// Traces to: L2-050
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

test('L2-050.4 the header and title read "filet" and the wordplay "filetto" appears', async ({ page }) => {
  const shell = new ShellPage(page);
  await shell.open('/');
  await expect(shell.header.logo()).toBeVisible();
  await expect(page).toHaveTitle(/\bfilet\b/);
  await expect(shell.footer.root()).toContainText('filetto');
});
