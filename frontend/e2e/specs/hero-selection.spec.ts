// Traces to: L2-001
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const at = async (page: import('@playwright/test').Page, instant: string) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  await page.clock.setFixedTime(new Date(instant));
  await home.open();
  return { home, hero, board: new Leaderboard(page) };
};

test('L2-001.1 on Dec 24 the catch is Loblaws Port Credit, with the others at that price named', async ({ page }) => {
  const { hero } = await at(page, '2026-12-24T12:00:00-05:00');
  await expect(hero.title()).toHaveText('Catch of the Week');
  await expect(hero.store()).toHaveText('Loblaws, Port Credit');
  await expect(hero.pricePerKg()).toHaveText('$19.58');
  await expect(hero.alsoAt()).toHaveText('Also at this price: No Frills and Real Canadian Superstore');
});

for (const [title, day, store, price] of [
  ['L2-001.2 on Dec 25 the catch is Food Basics', '2026-12-25', 'Food Basics & Pharmacy', '$19.80'],
  ['L2-001.3 on Dec 26 the catch is Marché Adonis', '2026-12-26', 'Marché Adonis', '$22.02'],
]) {
  test(title, async ({ page }) => {
    const { hero } = await at(page, `${day}T12:00:00-05:00`);
    await expect(hero.store()).toContainText(store);
    await expect(hero.pricePerKg()).toHaveText(price);
  });
}

test('L2-001.6 with every fillet lapsed the panel says so and shows no price as current, then reveals them labelled', async ({ page }) => {
  const { hero, board } = await at(page, '2027-01-01T12:00:00-05:00');
  await expect(hero.noDealMessage()).toBeVisible();
  await expect(hero.root()).toContainText('Last verified Dec 24, 2026');
  await expect(hero.mainPrice()).toHaveCount(0);
  await expect(hero.lapsedPrice()).toContainText("Dec 24's lowest. Not today's price.");
  await expect(hero.lapsedPrice()).toContainText('$19.58');
  await expect(hero.lapsedPrice()).toContainText('Expired Dec 24');
  await expect(board.lapsed()).toHaveCount(0);
  await hero.showLapsed();
  await expect(board.lapsed().first()).toBeVisible();
  await expect(board.lapsed().filter({ hasText: 'Loblaws' }).first()).toContainText('Expired Dec 24');
  await expect(board.lapsedList()).toBeFocused();
});

test('L2-001.6 the no-deal panel leads to the counter and to the calculator', async ({ page }) => {
  const { hero } = await at(page, '2027-01-01T12:00:00-05:00');
  const url = await hero.follow(hero.askAtCounter());
  expect(url.searchParams.get('origin')).toBe('L5A 4E6, Mississauga, ON');
  expect(url.searchParams.get('destination')).toContain('250 Lakeshore Rd W');
  await hero.checkStickerControl().click();
  await expect(page.getByRole('region', { name: 'Truth Calculator' }).getByLabel('Price ($)')).toBeFocused();
});

for (const theme of ['light', 'dark'] as const) {
  for (const [name, instant] of [['deal', '2026-12-24T12:00:00-05:00'], ['no-deal', '2027-01-01T12:00:00-05:00']] as const) {
    test(`L2-001.1 the ${theme} ${name} panel is accessible and never scrolls sideways`, async ({ page }) => {
      const home = new HomePage(page);
      await home.chooseTheme(theme);
      const { hero } = await at(page, instant);
      await expect(hero.title()).toBeVisible();
      for (const width of [360, 768, 1280]) {
        await home.resize(width);
        expect(await axeViolations(page)).toEqual([]);
        expect(await home.overflowsSideways()).toBe(false);
      }
    });
  }
}
