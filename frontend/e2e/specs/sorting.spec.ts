// Traces to: L2-017
import { readFileSync } from 'node:fs';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Leaderboard } from '../components/leaderboard.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const catalog: { offers: { id: string; storeId: string; price: number; basis: string }[]; stores: { id: string; drivingKm: number }[] } = JSON.parse(
  readFileSync(`${__dirname}/../../../data/fixtures/catalog-2026-12-24.json`, 'utf8'),
);
const km = (id: string) => catalog.stores.find((s) => s.id === catalog.offers.find((o) => o.id === id)!.storeId)!.drivingKm;

const open = async (page: import('@playwright/test').Page) => {
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  await new HomePage(page).open();
  await expect(board.ranked().first()).toBeVisible();
  return { board, ribbon };
};

/** The price of each ranked row, as shown per kg. */
const prices = async (board: Leaderboard) => Object.fromEntries((await board.ranking()).map((r, i) => [i, r.price]));

test('L2-017.2 Closest drive never goes farther up the list, and equal drives order by price per kg', async ({ page }) => {
  const { board, ribbon } = await open(page);
  await ribbon.sortBy('Closest drive');
  await expect(board.ranked().first()).toContainText('Closest drive');
  const ids = await board.rankedIds();
  const shown = await prices(board);
  const drives = ids.map(km);
  expect(drives).toEqual([...drives].sort((a, b) => a - b));
  ids.forEach((id, i) => {
    if (i && km(id) === km(ids[i - 1])) expect(shown[i], id).toBeGreaterThanOrEqual(shown[i - 1]);
  });
  await expect(board.unranked()).toHaveCount(3);
});

test('L2-017.3 changing the sort leaves the filtered set as it was', async ({ page }) => {
  const { board, ribbon } = await open(page);
  await ribbon.choose('Cut', 'Smoked');
  const before = (await board.currentIds()).sort();
  for (const choice of ['Highest $/kg', 'Highest Il Taglio', 'Closest drive', 'Lowest $/kg'] as const) {
    await ribbon.sortBy(choice);
    await expect(ribbon.sortControl()).toHaveValue(/price|value|drive/);
    expect((await board.currentIds()).sort()).toEqual(before);
    await expect(board.count()).toContainText(`${before.length} offers`);
  }
});

test('L2-017.4 sorted by price, the order is the same per lb and per 100 g as per kg', async ({ page }) => {
  const { board } = await open(page);
  const units = new UnitSwitcher(page);
  const perKg = await board.rankedIds();
  for (const unit of ['$/lb', '$/100g'] as const) {
    await units.choose(unit);
    expect(await board.rankedIds()).toEqual(perKg);
  }
});

test('L2-017.2 at 360px the dock sorts by closest drive', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const { board, ribbon } = await open(page);
  await ribbon.dockSort('Closest').click();
  await expect(ribbon.dockSort('Closest')).toHaveAttribute('aria-pressed', 'true');
  await expect(board.ranked().first()).toContainText('Closest drive');
  const drives = (await board.rankedIds()).map(km);
  expect(drives).toEqual([...drives].sort((a, b) => a - b));
});

test('L2-017.5 Highest $/kg runs from the highest price down and shares a rank on a tie', async ({ page }) => {
  const { board, ribbon } = await open(page);
  await ribbon.sortBy('Highest $/kg');
  await expect(board.ranked().first()).toContainText('Highest per kg');
  await expect(board.ranked().first()).toContainText('$100.00');
  const rows = await board.ranking();
  const shown = rows.map((row) => row.price);
  expect(shown).toEqual([...shown].sort((a, b) => b - a));
  rows.forEach((row, i) => expect(row.rank, `row ${i + 1}`).toBe(shown.indexOf(row.price) + 1));
  await expect(board.unranked()).toHaveCount(3);
  await ribbon.sortBy('Lowest $/kg');
  await expect(board.ranked().first()).toContainText('Cheapest per kg');
});

test('L2-017.5 at 360px the dock sorts by highest price and every sort fits', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const { board, ribbon } = await open(page);
  await ribbon.dockSort('Priciest').click();
  await expect(ribbon.dockSort('Priciest')).toHaveAttribute('aria-pressed', 'true');
  await expect(ribbon.dockSort('Cheapest')).toHaveAttribute('aria-pressed', 'false');
  await expect(board.ranked().first()).toContainText('Highest per kg');
  await expect(board.ranked().first()).toContainText('$100.00');
  expect(await board.priceGap(board.ranked().first())).toBeGreaterThanOrEqual(4);
  for (const choice of ['Cheapest', 'Priciest', 'Il Taglio', 'Closest'] as const) {
    await expect(ribbon.dockSort(choice)).toBeInViewport({ ratio: 1 });
    expect(await ribbon.dockOverflow(choice), choice).toBeLessThanOrEqual(0);
  }
});
