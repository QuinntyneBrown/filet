// Traces to: L2-049
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

const routes = ['/', '/guide', '/lista', '/compare'];

test('L2-049.1 with reduced motion no view runs movement or looping animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const shell = new ShellPage(page);
  for (const route of routes) {
    await shell.open(route);
    await expect(shell.header.root()).toBeVisible();
    expect(await shell.runningAnimations(), route).toBe(0);
    expect(await shell.longestMotion(), route).toBeLessThanOrEqual(0.001);
  }
});

test('L2-049.3 the page is Canadian English and Italian words are marked', async ({ page }) => {
  const shell = new ShellPage(page);
  for (const route of routes) {
    await shell.open(route);
    await expect(shell.footer.root()).toContainText('filetto');
    expect(await shell.language()).toBe('en-CA');
    expect(await shell.unmarkedItalian(['filetto', 'La Mia Lista', 'Il Taglio']), route).toEqual([]);
  }
});
