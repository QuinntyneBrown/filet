// Traces to: L2-052
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

test('L2-052.5 text shows in a fallback font while the fonts are still loading', async ({ page }) => {
  const shell = new ShellPage(page);
  const held = await shell.holdFonts();
  await shell.openWithoutWaiting('/');
  await expect(shell.heading()).toBeVisible();
  await expect.poll(held).toBeGreaterThan(0);
  expect(await shell.fontsStillLoading()).toBe(true);
  // Without swap the heading is laid out but painted invisibly while the font is held.
  expect(await shell.fontDisplayModes()).toEqual(['swap']);
});
