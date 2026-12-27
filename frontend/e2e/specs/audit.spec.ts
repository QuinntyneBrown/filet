// Traces to: L2-042, L2-048, L2-049
// The production audit (docs/verification/audit.md): the conditions no single feature owns.
import { Audit } from '../components/audit.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FocusWalk } from '../components/focus-walk.component';
import { paintedAs } from '../components/forced-colours.component';
import { Header } from '../components/header.component';
import { Leaderboard } from '../components/leaderboard.component';
import { MobileTabBar } from '../components/mobile-tab-bar.component';
import { StickyBars } from '../components/sticky-bars.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { VIEWS } from '../fixtures/views';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

/** A 1280×800 window zoomed to 200% lays the page out in this many CSS pixels. */
const ZOOMED = { width: 640, height: 400 };

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`forced colours, ${scheme}`, () => {
    test.use({ colorScheme: scheme, contextOptions: { forcedColors: 'active' } });

    test('L2-048.7 the chosen unit, page and filter still look chosen', async ({ page }) => {
      const units = new UnitSwitcher(page);
      const header = new Header(page);
      const ribbon = new FilterRibbon(page);
      await new HomePage(page).open();
      await new Leaderboard(page).drawn();
      expect(await paintedAs(units.option('$/kg'))).not.toBe(await paintedAs(units.option('$/lb')));
      expect(await paintedAs(header.link('Prices'))).not.toBe(await paintedAs(header.link('Guide')));
      await ribbon.choose('Species', 'Atlantic');
      await expect(ribbon.chip('Atlantic')).toBeVisible();
      expect(await paintedAs(ribbon.option('Species', 'Atlantic'))).not.toBe(await paintedAs(ribbon.option('Species', 'Coho')));
    });

    test('L2-048.7 on a phone the current tab and the chosen order still look chosen', async ({ page }) => {
      const ribbon = new FilterRibbon(page);
      const tabs = new MobileTabBar(page);
      await page.setViewportSize({ width: 360, height: 740 });
      await new HomePage(page).open();
      await new Leaderboard(page).drawn();
      expect(await paintedAs(tabs.link('Prices'))).not.toBe(await paintedAs(tabs.link('Guide')));
      expect(await paintedAs(ribbon.dockSort('Cheapest'))).not.toBe(await paintedAs(ribbon.dockSort('Closest')));
    });
  });
}

test.describe('a dark high-contrast system with the light theme chosen', () => {
  test.use({ colorScheme: 'dark', contextOptions: { forcedColors: 'active' } });

  test('L2-048.7 the logo is the one drawn for a dark ground', async ({ page }) => {
    const header = new Header(page);
    await new HomePage(page).open();
    // The system is dark, so one press stores the light theme.
    await header.chooseOtherTheme();
    await expect(header.themeToggle()).toHaveAccessibleName(/light/i);
    await expect(header.logo()).toHaveAttribute('src', 'brand/logo-dark.svg');
  });
});

test('L2-048.8 at 200% zoom the sticky bars leave at least half the window to the page', async ({ page }) => {
  await page.setViewportSize(ZOOMED);
  await new HomePage(page).open();
  const list = new Leaderboard(page);
  await list.drawn();
  await list.ranked().nth(6).scrollIntoViewIfNeeded();
  expect(await new StickyBars(page).uncovered()).toBeGreaterThanOrEqual(0.5);
});

for (const view of VIEWS) {
  test(`L2-048.4 ${view.name} holds at 200% zoom`, async ({ page, guards }) => {
    await page.setViewportSize(view.phone ? { width: 320, height: 400 } : ZOOMED);
    // The filter ribbon belongs to wide windows, so these two are reached there and then zoomed.
    if (view.name === 'filtered list' || view.name === 'no matches') await page.setViewportSize({ width: 1280, height: 800 });
    await view.go(page, guards);
    await page.setViewportSize(view.phone ? { width: 320, height: 400 } : ZOOMED);
    expect(await new Audit(page).clipped()).toEqual([]);
  });

  test(`L2-049.1 ${view.name} moves nothing with reduced motion`, async ({ page, guards }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    if (view.phone) await page.setViewportSize({ width: 360, height: 740 });
    await view.go(page, guards);
    const shell = new ShellPage(page);
    expect(await shell.runningAnimations()).toBe(0);
    expect(await shell.longestMotion()).toBeLessThanOrEqual(0.01);
  });
}

test('L2-047.2 at 200% zoom no focused control on the home page is hidden behind a bar', async ({ page }) => {
  test.setTimeout(180_000);
  await page.setViewportSize(ZOOMED);
  await new HomePage(page).open();
  await new Leaderboard(page).drawn();
  const rings = await new FocusWalk(page).rings();
  expect(rings.length).toBeGreaterThan(20);
  expect(rings.filter((ring) => ring.hidden)).toEqual([]);
});
