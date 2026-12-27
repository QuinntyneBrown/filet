// Traces to: L2-016
import { readFileSync } from 'node:fs';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

interface Offer { id: string; storeId: string; species: string; format: string; harvest: string }
const catalog: { offers: Offer[]; stores: { id: string; drivingKm: number }[] } = JSON.parse(
  readFileSync(`${__dirname}/../../../data/fixtures/catalog-2026-12-24.json`, 'utf8'),
);
const offer = (id: string) => catalog.offers.find((o) => o.id === id)!;
const km = (id: string) => catalog.stores.find((s) => s.id === offer(id).storeId)!.drivingKm;

const open = async (page: import('@playwright/test').Page) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
  return { home, board, ribbon, all: await board.currentIds() };
};

const expectRows = async (board: Leaderboard, ids: string[]) => {
  expect(ids.length).toBeGreaterThan(0);
  await expect.poll(async () => (await board.currentIds()).sort()).toEqual([...ids].sort());
  await expect(board.count()).toContainText(new RegExp(`(^|\\s)${ids.length} offers?:`));
};

test('L2-016.1 harvest Wild keeps only offers recorded as wild', async ({ page }) => {
  const { board, ribbon, all } = await open(page);
  await ribbon.set('Harvest', 'wild');
  await expectRows(board, all.filter((id) => offer(id).harvest === 'wild'));
});

test('L2-016.2 a maximum distance of 2 km keeps only stores at 2.00 km or less', async ({ page }) => {
  const { board, ribbon, all } = await open(page);
  await ribbon.set('Max driving distance', '2');
  await expectRows(board, all.filter((id) => km(id) <= 2));
});

test('L2-016.3 two species and one cut match either species and that cut', async ({ page }) => {
  const { board, ribbon, all } = await open(page);
  await ribbon.choose('Species', 'Coho');
  await ribbon.choose('Species', 'Sockeye');
  await ribbon.choose('Cut', 'Smoked');
  await expect(ribbon.option('Species', 'Coho')).toHaveAttribute('aria-pressed', 'true');
  await expectRows(board, all.filter((id) => ['coho', 'sockeye'].includes(offer(id).species) && offer(id).format.startsWith('smoked')));
});

test('L2-016 state and store narrow the list too', async ({ page }) => {
  const { board, ribbon, all } = await open(page);
  await ribbon.set('State', 'sashimi');
  await expectRows(board, all.filter((id) => offer(id).format === 'sashimi_grade_fillet'));
  await ribbon.set('State', 'any');
  await ribbon.set('Store', 'longos-applewood');
  await expectRows(board, all.filter((id) => offer(id).storeId === 'longos-applewood'));
});

test('L2-016.4 a choice with no offers is disabled with a count of 0', async ({ page }) => {
  const home = new HomePage(page);
  const ribbon = new FilterRibbon(page);
  await home.serveCatalog((served) => (served.offers = served.offers.filter((o: Offer) => o.species !== 'sockeye')));
  await home.open();
  await expect(ribbon.option('Species', 'Sockeye')).toBeDisabled();
  await expect(ribbon.option('Species', 'Sockeye')).toHaveText(/Sockeye\s*0/);
  await expect(ribbon.option('Species', 'Coho')).toBeEnabled();
  await expect(ribbon.option('Cut', 'Whole')).toBeDisabled();
  await expect(ribbon.selectOption('State', 'Sashimi-grade')).toHaveText('Sashimi-grade (1)');
});

test('L2-016.5 Clear filters resets every filter and brings every offer back', async ({ page }) => {
  const { board, ribbon, all } = await open(page);
  await ribbon.choose('Species', 'Atlantic');
  await ribbon.set('Harvest', 'farmed');
  await ribbon.set('Max driving distance', '8');
  await expect.poll(async () => (await board.currentIds()).length).toBeLessThan(all.length);
  await ribbon.clear();
  await expectRows(board, all);
  await expect(ribbon.option('Species', 'Atlantic')).toHaveAttribute('aria-pressed', 'false');
  await expect(ribbon.select('Harvest')).toHaveValue('any');
  await expect(ribbon.select('Max driving distance')).toHaveValue('');
  await expect(ribbon.chips()).toHaveCount(0);
});

test('L2-016.6 with 200 offers on a slow processor the announced count matches the rows within 100 ms', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  await home.serveCatalog((served) => {
    const source = served.offers;
    served.offers = Array.from({ length: 200 }, (_, i) => ({ ...source[i % source.length], id: `${source[i % source.length].id}-${i}` }));
  });
  await home.open();
  // Timed on the whole list, not while its rows are still arriving.
  await board.drawn();
  await expect(board.count()).toHaveAttribute('aria-live', 'polite');
  await home.throttleCpu(4);
  // On, off and on again: narrowing and widening both count.
  for (const step of [0, 1, 2]) {
    const elapsed = await ribbon.timeChoice('Species', 'Atlantic');
    expect(elapsed, `change ${step + 1} took ${elapsed} ms`).toBeLessThan(100);
    const shown = (await board.currentIds()).length;
    await expect(board.count()).toContainText(new RegExp(`(^|\\s)${shown} offers:`));
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-016 the ${theme} filtered board is accessible and fits`, async ({ page }) => {
    const home = new HomePage(page);
    await home.chooseTheme(theme);
    const { board, ribbon } = await open(page);
    await ribbon.choose('Species', 'Coho');
    await expect(board.count()).toContainText('5 offers');
    expect(await axeViolations(page)).toEqual([]);
    expect(await home.overflowsSideways()).toBe(false);
  });
}
