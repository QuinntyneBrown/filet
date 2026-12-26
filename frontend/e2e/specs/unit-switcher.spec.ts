// Traces to: L2-008
import { Leaderboard } from '../components/leaderboard.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const SOBEYS = 'sobeys-boxing-skinless-908g-35';

async function open(home: HomePage, board: Leaderboard) {
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
}

test('L2-008.1 an $8.88/lb offer reads in the chosen unit', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await open(home, board);
  const row = board.offer(LOBLAWS);
  await expect(units.selected()).toHaveAccessibleName('$/kg');
  await expect(board.price(row)).toContainText('$19.58');
  for (const [unit, amount, name] of [['$/lb', '$8.88', 'per lb'], ['$/kg', '$19.58', 'per kg'], ['$/100g', '$1.96', 'per 100g']] as const) {
    await units.choose(unit);
    await expect(board.amount(row)).toHaveText(amount);
    await expect(board.price(row)).toContainText(name);
  }
});

test('L2-008.2 every unit price on the board is named in the chosen unit', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
  await open(home, board);
  await units.choose('$/lb');
  await expect(board.priceHeading()).toHaveText('Price per lb');
  await expect(board.offer(SOBEYS)).toContainText('With points: $12.49/lb');
  // "Cheapest per kg" on the lead card names the ranking, as in the mock; it is not a price.
  await expect(board.price(board.rows()).filter({ hasText: 'per kg' })).toHaveCount(0);
  await expect(board.rows().filter({ hasText: '/kg' })).toHaveCount(0);
  await board.drawn();
  for (const row of await board.ranked().all()) await expect(board.price(row)).toContainText('per lb');
});

test('L2-008.3 with 200 offers on a slowed processor the prices change within 100 ms and nothing is requested', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await home.serveCatalog((catalog) => {
    const current = catalog.offers.filter((offer: { id: string }) => offer.id === LOBLAWS)[0];
    for (let n = catalog.offers.length; n < 200; n++) catalog.offers.push({ ...current, id: `timing-${n}` });
  });
  await open(home, board);
  await expect(board.offer('timing-199')).toBeAttached();
  await home.throttleCpu(4);
  const requests = home.watchRequests();
  expect(await units.timeSwitch('$/lb')).toBeLessThan(100);
  expect(await units.timeSwitch('$/100g')).toBeLessThan(100);
  await expect(board.amount(board.offer('timing-199'))).toHaveText('$1.96');
  expect(requests).toEqual([]);
});

test('L2-008.4 a chosen unit is restored on reload', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  const shell = new ShellPage(page);
  await open(home, board);
  await units.choose('$/100g');
  await shell.reload();
  await expect(units.selected()).toHaveAccessibleName('$/100g');
  await expect(board.amount(board.offer(LOBLAWS))).toHaveText('$1.96');
  expect(await shell.stored('filet.v1.unit')).toBe('{"v":1,"value":"100g"}');
});

test('L2-008.5 prices, weights and distances use tabular numerals', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await open(home, board);
  await units.choose('$/lb');
  await board.more(board.offer(LOBLAWS)).click();
  const styles = await board.numericStyles();
  expect(styles.length).toBeGreaterThan(100);
  for (const style of styles) expect(style).toContain('tabular-nums');
});

test('L2-008.6 arrow keys move the selection, the prices follow and the unit is announced', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await open(home, board);
  const row = board.offer(LOBLAWS);
  await units.option('$/kg').focus();
  await units.press('ArrowRight');
  await expect(units.option('$/100g')).toBeFocused();
  await expect(units.selected()).toHaveAccessibleName('$/100g');
  await expect(board.amount(row)).toHaveText('$1.96');
  await expect(units.announcement()).toHaveText('Prices shown per 100 grams');
  await units.press('ArrowRight');
  await expect(units.option('$/lb')).toBeFocused();
  await expect(board.amount(row)).toHaveText('$8.88');
  await expect(units.announcement()).toHaveText('Prices shown per pound');
  await units.press('ArrowLeft');
  await expect(units.option('$/100g')).toBeFocused();
  await units.press('ArrowUp');
  await expect(units.selected()).toHaveAccessibleName('$/kg');
  await expect(units.announcement()).toHaveText('Prices shown per kilogram');
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-008.6 the ${theme} unit control is accessible and never makes the page scroll sideways`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    const units = new UnitSwitcher(page);
    await home.chooseTheme(theme);
    await open(home, board);
    await units.choose('$/lb');
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      await expect(units.group()).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
