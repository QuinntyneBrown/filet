// Traces to: L2-052
import { expect, NOW, test } from '../fixtures/test';
import { LoadProfile, type LoadMeasures } from '../pages/load-profile';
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

const median = (values: number[]) => [...values].sort((a, b) => a - b)[values.length >> 1];

for (const width of [360, 1280]) {
  test(`L2-052.1 L2-052.2 on a mid-range phone at ${width}px the catch and the vitals are within budget`, async ({ browser, baseURL }) => {
    test.setTimeout(120_000);
    const runs: LoadMeasures[] = [];
    for (let run = 0; run < 5; run++) {
      const context = await browser.newContext({ baseURL, viewport: { width, height: 800 } });
      const page = await context.newPage();
      runs.push(await new LoadProfile(page).load(NOW));
      await context.close();
    }
    const of = (name: keyof LoadMeasures) => median(runs.map((run) => run[name]));
    console.log(`${width}px medians: hero ${of('hero').toFixed(0)} ms, LCP ${of('lcp').toFixed(0)} ms, CLS ${of('cls').toFixed(3)}, TBT ${of('tbt').toFixed(0)} ms`);
    expect(of('hero'), 'hero store and $/kg (ms)').toBeLessThanOrEqual(3000);
    expect(of('lcp'), 'Largest Contentful Paint (ms)').toBeLessThanOrEqual(2500);
    expect(of('cls'), 'Cumulative Layout Shift').toBeLessThanOrEqual(0.1);
    expect(of('tbt'), 'Total Blocking Time (ms)').toBeLessThanOrEqual(200);
  });
}
