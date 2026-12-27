// Traces to: L2-047, L2-050
import { axeViolations, expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

for (const width of [360, 768, 1280]) {
  for (const scheme of ['light', 'dark'] as const) {
    test(`L2-047.3 the branded shell is accessible at ${width}px in the ${scheme} theme`, async ({ page }) => {
      // Axe reads four whole views, the price board with every row among them.
      test.slow();
      await page.setViewportSize({ width, height: 800 });
      await page.emulateMedia({ colorScheme: scheme });
      const shell = new ShellPage(page);
      for (const route of ['/', '/guide', '/lista', '/compare', '/chat']) {
        await shell.open(route);
        await expect(shell.header.logo()).toBeVisible();
        await expect(shell.header.navigation()).toBeVisible();
        for (const name of ['Prices', 'Compare', 'La Mia Lista', 'Guide', 'Chat']) await expect(shell.header.link(name)).toBeVisible();
        expect(await shell.overflowsSideways(), route).toBe(false);
        expect(await axeViolations(page), route).toEqual([]);
      }
    });
  }
}
