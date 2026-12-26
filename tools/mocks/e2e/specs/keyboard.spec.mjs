import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { MockPage, MOCKS } from '../pages/mock-page.mjs';

const folders = { page: 'pages', dialog: 'dialogs', notification: 'notifications' };
const { screens } = JSON.parse(readFileSync(path.join(MOCKS, 'manifest.json'), 'utf8'));

// Traces to: L2-047
for (const screen of screens) {
  for (const state of screen.states) {
    const file = `${folders[screen.kind]}/${screen.id}/${state}.html`;
    for (const width of [360, 768, 1280]) {
      test(`${file} at ${width}px: every Tab stop shows focus, uncovered`, async ({ page }) => {
        test.setTimeout(180_000);
        const mock = new MockPage(page);
        await page.setViewportSize({ width, height: 800 });
        await mock.open(file, '?chrome=0');
        const stops = await mock.tabWalk();
        expect(stops.length).toBeGreaterThan(0);
        expect(stops.filter((s) => !s.ring).map((s) => s.name), 'without a focus ring').toEqual([]);
        expect(stops.filter((s) => s.covered).map((s) => s.name), 'covered when focused').toEqual([]);
        if (screen.kind === 'dialog') expect(stops.filter((s) => !s.inDialog).map((s) => s.name), 'left the dialog').toEqual([]);
      });
    }
  }
}
