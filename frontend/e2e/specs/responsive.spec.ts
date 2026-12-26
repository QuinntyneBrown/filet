// Traces to: L2-051
import { Hero } from '../components/hero.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

for (const width of [1200, 1280, 1440]) {
  test(`L2-051.4 at ${width}px the catch is laid out in columns with a readable measure`, async ({ page }) => {
    const home = new HomePage(page);
    const hero = new Hero(page);
    await page.setViewportSize({ width, height: 800 });
    await home.open();
    await expect(hero.facts()).toBeVisible();
    expect((await hero.columns()).length).toBeGreaterThan(1);
    expect(await hero.widestMeasure()).toBeLessThanOrEqual(90);
    expect(await home.overflowsSideways()).toBe(false);
  });
}
