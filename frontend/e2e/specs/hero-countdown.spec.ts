// Traces to: L2-004
import type { Page } from '@playwright/test';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';

const at = async (page: Page, instant: string) => {
  const home = new HomePage(page);
  await page.clock.setFixedTime(new Date(instant));
  await home.open();
  return { home, hero: new Hero(page) };
};

test('L2-004.1 on the last day the hero counts down to tonight', async ({ page }) => {
  const { hero } = await at(page, '2026-12-24T12:00:00-05:00');
  await expect(hero.countdown()).toHaveText('Ends tonight · 12 h 0 min left');
});

test('L2-004.2 an offer ending on a later date shows whole days, hours and the end date', async ({ page }) => {
  const home = new HomePage(page);
  await home.serveCatalog((catalog) => (catalog.offers.find((o: any) => o.id === LOBLAWS).window.to = '2026-12-30'));
  await home.open();
  await expect(new Hero(page).countdown()).toHaveText('6 d 12 h left · ends Dec 30');
});

test('L2-004.3 with less than an hour left the countdown is in minutes', async ({ page }) => {
  const { hero } = await at(page, '2026-12-24T23:30:00-05:00');
  await expect(hero.countdown()).toHaveText('Ends tonight · 30 min left');
});

test('L2-004.4 left open past midnight, the hero, list and median recalculate within a minute', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await home.controlTime(new Date('2026-12-24T23:59:00-05:00'));
  await home.open();
  await expect(hero.store()).toHaveText('Loblaws, Port Credit');
  await expect(hero.countdown()).toHaveText('Ends tonight · 1 min left');
  await board.drawn();
  await expect(board.offer(LOBLAWS)).toBeVisible();
  await home.markWindow();

  await page.clock.runFor('02:00');

  await expect(hero.store()).toContainText('Food Basics & Pharmacy');
  await expect(hero.pricePerKg()).toHaveText('$19.80');
  await expect(hero.saving()).toContainText('18.3% below');
  await expect(hero.saving()).toContainText('$24.23/kg (7 offers)');
  await expect(board.offer(LOBLAWS)).toHaveCount(0);
  await expect(board.showLapsedControl()).toBeVisible();
  expect(await home.stillMarked()).toBe(true);
});

test('L2-004.5 a counter price has no countdown, only the date it was checked', async ({ page }) => {
  const { hero } = await at(page, '2026-12-31T12:00:00-05:00');
  await expect(hero.countdown()).toHaveText('Counter price · verified Dec 24');
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-004.3 the ${theme} last-hour countdown is accessible and never scrolls sideways`, async ({ page }) => {
    const home = new HomePage(page);
    await home.chooseTheme(theme);
    await at(page, '2026-12-24T23:18:00-05:00');
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      await expect(new Hero(page).countdown()).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
