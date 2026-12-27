// Traces to: L2-018
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FilterSheet } from '../components/filter-sheet.component';
import { Leaderboard } from '../components/leaderboard.component';
import { NoMatches } from '../components/no-matches.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const open = async (page: import('@playwright/test').Page, width = 1280) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  const sheet = new FilterSheet(page);
  await home.resize(width);
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
  return { home, board, ribbon, sheet };
};

test('L2-018.1 at 360px Filters opens a sheet with a live count, applying at once, with a close control', async ({ page }) => {
  const { board, ribbon, sheet } = await open(page, 360);
  await expect(ribbon.select('Harvest')).toBeHidden();
  await sheet.open();
  await expect(sheet.liveCount()).toHaveText('50 offers match');
  await expect(sheet.clearControl()).toBeDisabled();
  await ribbon.choose('Species', 'Coho');
  await expect(sheet.liveCount()).toHaveText('5 offers match');
  await expect(sheet.apply()).toHaveText('Show 5 offers');
  await sheet.close();
  await expect(sheet.root()).toHaveCount(0);
  await expect(board.count()).toContainText('5 offers');
  await expect(sheet.opener()).toBeFocused();
  await expect(sheet.opener()).toHaveText('Filters (1)');
});

test('L2-018.1 the sheet says when nothing matches, and Escape and Clear filters recover', async ({ page }) => {
  const { board, ribbon, sheet } = await open(page, 360);
  await sheet.open();
  await ribbon.choose('Species', 'Coho');
  await ribbon.set('Harvest', 'wild');
  await ribbon.set('Max driving distance', '2');
  await expect(sheet.liveCount()).toHaveText('No matches for Coho, Wild, Within 2 km');
  await sheet.clearControl().click();
  await expect(sheet.liveCount()).toHaveText('50 offers match');
  await expect(sheet.closeButton()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(sheet.root()).toHaveCount(0);
  await expect(sheet.opener()).toBeFocused();
  await expect(board.count()).toContainText('50 offers');
});

for (const width of [768, 1280]) {
  test(`L2-018.2 at ${width}px filters and sort are reachable without a sheet`, async ({ page }) => {
    const { ribbon, sheet } = await open(page, width);
    await expect(ribbon.sortControl()).toBeVisible();
    await expect(ribbon.option('Species', 'Coho')).toBeVisible();
    await expect(ribbon.select('Store')).toBeVisible();
    await expect(sheet.opener()).toBeHidden();
  });
}

test('L2-018.3 each active filter is a chip that removes it', async ({ page }) => {
  const { board, ribbon } = await open(page);
  await ribbon.choose('Species', 'Coho');
  await ribbon.chip('Coho').click();
  await expect(ribbon.chips()).toHaveCount(0);
  await expect(board.count()).toContainText('50 offers');
});

test('L2-018.4 by keyboard, choices are reached, changed and removed and focus stays on a control', async ({ page }) => {
  const { board, ribbon } = await open(page);
  const press = async (control: ReturnType<typeof ribbon.chip>, key = 'Enter') => {
    await control.focus();
    await page.keyboard.press(key);
  };
  await press(ribbon.option('Species', 'Coho'), 'Space');
  await expect(ribbon.option('Species', 'Coho')).toBeFocused();
  await press(ribbon.option('Species', 'Atlantic'));
  await ribbon.sortControl().focus();
  await page.keyboard.press('ArrowDown');
  await expect(ribbon.sortControl()).toBeFocused();
  await press(ribbon.chip('Atlantic'));
  await expect(ribbon.chip('Coho')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(ribbon.chips()).toHaveCount(0);
  await expect(board.heading()).toBeFocused();
  expect(await ribbon.focusIsOnControl()).toBe(true);
  await page.keyboard.press('Tab');
  expect(await ribbon.focusIsOnControl()).toBe(true);
});

test('L2-018.4 at 360px the sheet and its chips work by keyboard', async ({ page }) => {
  const { ribbon, sheet } = await open(page, 360);
  await sheet.opener().focus();
  await page.keyboard.press('Enter');
  await expect(sheet.closeButton()).toBeFocused();
  await ribbon.option('Species', 'Coho').focus();
  await page.keyboard.press('Space');
  await sheet.chip('Coho').focus();
  await page.keyboard.press('Enter');
  await expect(sheet.closeButton()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(sheet.opener()).toBeFocused();
});

test('L2-018.5 at 360px the dock quick filters toggle the same filters and Filters counts them', async ({ page }) => {
  const { board, ribbon, sheet } = await open(page, 360);
  for (const label of ['Fillet or side', 'Within 5 km', 'Fresh', 'Wild', 'Coho', 'Smoked']) await expect(ribbon.quick(label)).toBeVisible();
  await ribbon.quick('Coho').click();
  await expect(ribbon.quick('Coho')).toHaveAttribute('aria-pressed', 'true');
  await expect(sheet.opener()).toHaveText('Filters (1)');
  await expect(board.count()).toContainText('5 offers');
  await expect(ribbon.chip('Coho')).toBeVisible();
  await ribbon.quick('Coho').click();
  await expect(board.count()).toContainText('50 offers');
  await expect(sheet.opener()).toHaveText('Filters');
});

test('L2-018.4 at 360px every quick filter scrolls fully into view when it takes focus', async ({ page }) => {
  const { ribbon, sheet } = await open(page, 360);
  await sheet.opener().focus();
  for (const label of ['Fillet or side', 'Within 5 km', 'Fresh', 'Wild', 'Coho', 'Smoked']) {
    await page.keyboard.press('Tab');
    await expect(ribbon.quick(label)).toBeFocused();
    await expect(ribbon.quick(label)).toBeInViewport({ ratio: 1 });
  }
});

test('L2-018.5 a quick filter with no offers is disabled', async ({ page }) => {
  const home = new HomePage(page);
  const ribbon = new FilterRibbon(page);
  await home.serveCatalog((served) => (served.offers = served.offers.filter((o: { species: string }) => o.species !== 'coho')));
  await home.resize(360);
  await home.open();
  await expect(ribbon.quick('Coho')).toBeDisabled();
});

test('L2-044.1 at 360px Change filters opens the sheet', async ({ page }) => {
  const { ribbon, sheet } = await open(page, 360);
  const nothing = new NoMatches(page);
  await ribbon.quick('Coho').click();
  await ribbon.quick('Wild').click();
  await sheet.open();
  await ribbon.set('Max driving distance', '2');
  await sheet.close();
  expect(await new Leaderboard(page).headingSize()).toBe('24px');
  await nothing.change();
  await expect(sheet.root()).toBeVisible();
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-018.1 the ${theme} dock and sheet are accessible and fit at 360px`, async ({ page }) => {
    const home = new HomePage(page);
    await home.chooseTheme(theme);
    const { ribbon, sheet } = await open(page, 360);
    await ribbon.quick('Coho').click();
    expect(await axeViolations(page)).toEqual([]);
    expect(await home.overflowsSideways()).toBe(false);
    await sheet.open();
    await expect(sheet.root()).toBeVisible();
    expect(await axeViolations(page)).toEqual([]);
    expect(await home.overflowsSideways()).toBe(false);
  });
}
