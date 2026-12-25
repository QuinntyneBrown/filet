import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { MockPage, MOCKS } from '../pages/mock-page.mjs';

const folders = { page: 'pages', dialog: 'dialogs', notification: 'notifications' };
let files = [];
try {
  const manifest = JSON.parse(readFileSync(path.join(MOCKS, 'manifest.json'), 'utf8'));
  files = manifest.screens.flatMap((s) => s.states.map((state) => `${folders[s.kind]}/${s.id}/${state}.html`));
} catch {
  files = ['pages/home/default.html'];
}

// Traces to: L2-051, L2-050
for (const width of [360, 768, 1280]) {
  for (const theme of ['light', 'dark']) {
    test(`every mock fits ${width}px in the ${theme} theme`, async ({ page }) => {
      test.setTimeout(180_000);
      const mock = new MockPage(page);
      await page.setViewportSize({ width, height: 800 });
      const problems = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
      for (const file of files) {
        await mock.open(file, `?theme=${theme}&chrome=0`);
        await expect(mock.main).toBeVisible();
        await expect(mock.heading, file).toHaveCount(1);
        expect(await mock.theme(), file).toBe(theme);
        expect(await mock.overflow(), file).toBeLessThanOrEqual(0);
      }
      expect(problems).toEqual([]);
    });
  }
}
