// Traces to: L2-005
import { Leaderboard } from '../components/leaderboard.component';
import { UnpricedStores } from '../components/unpriced-stores.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const WITHOUT_A_PRICE = ['FreshCo', 'Whole Foods Market', 'Costco Wholesale', 'BTrust Supermarket', 'Yuan Ming Supermarket', 'Food World Plus', 'Montanha Fish Store'];

const open = async (page: import('@playwright/test').Page) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const unpriced = new UnpricedStores(page);
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
  return { home, board, unpriced };
};

test('L2-005.1 the board holds all 50 current offers, 47 ranked and 3 unranked', async ({ page }) => {
  const { board } = await open(page);
  await expect(board.count()).toHaveText('50 offers: 47 ranked, 3 unranked');
  await expect(board.ranked()).toHaveCount(47);
  await expect(board.unranked()).toHaveCount(3);
});

test('L2-005.2 each audited store without a price says so, with its note and date and no price', async ({ page }) => {
  const { unpriced } = await open(page);
  await expect(unpriced.heading()).toBeVisible();
  for (const store of WITHOUT_A_PRICE) {
    const entry = unpriced.entry(store);
    await expect(entry).toContainText('No verified price · checked Dec 24, 2026');
    await unpriced.openAuditNote(store);
    await expect(unpriced.auditNote(store)).toBeVisible();
    await expect(unpriced.auditNote(store)).not.toBeEmpty();
    await expect(entry.getByText(/^\$\d/)).toHaveCount(0);
  }
  await expect(unpriced.entries()).toHaveCount(9);
});

test('L2-005.3 a store whose only flyer has lapsed says when it expired', async ({ page }) => {
  const { unpriced } = await open(page);
  await expect(unpriced.entry('T&T Supermarket')).toContainText('Last verified flyer expired Dec 21');
  await expect(unpriced.entry('Nations Fresh Foods')).toContainText('Last verified flyer expired Dec 20');
});

test('L2-005.4 every Oakville row and list entry is labelled "Outside Mississauga"', async ({ page }) => {
  const { board } = await open(page);
  for (const store of ['Sobeys', 'Fortinos']) {
    await board.drawn();
    const rows = await board.rows().filter({ hasText: store }).all();
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) await expect(row).toContainText('Outside Mississauga');
  }
  await expect(board.offer('freshpalace-salmon-steak-798')).not.toContainText('Outside Mississauga');
});

test('L2-005.4 an Oakville store without a price is labelled, and a store with a new offer leaves the list', async ({ page }) => {
  const home = new HomePage(page);
  const unpriced = new UnpricedStores(page);
  const board = new Leaderboard(page);
  await home.serveCatalog((catalog) => {
    catalog.offers = catalog.offers.filter((o: any) => o.storeId !== 'fortinos-oakville');
    const offer = catalog.offers.find((o: any) => o.id === 'freshpalace-salmon-steak-798');
    catalog.offers.push({ ...offer, id: 'freshco-test-offer', storeId: 'freshco-hurontario' });
  });
  await home.open();
  await expect(unpriced.entry('Fortinos')).toContainText('Outside Mississauga');
  await expect(unpriced.entry('FreshCo')).toHaveCount(0);
  await expect(board.offer('freshco-test-offer')).toContainText('FreshCo');
});

test('L2-005.5 Highland Farms is not listed as a place to buy', async ({ page }) => {
  const { board, unpriced } = await open(page);
  await expect(unpriced.entries()).toHaveCount(9);
  await expect(board.storeNames().filter({ hasText: 'Highland Farms' })).toHaveCount(0);
  await expect(unpriced.names().filter({ hasText: 'Highland Farms' })).toHaveCount(0);
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-005.2 the ${theme} unpriced list, with a note open, is accessible and fits`, async ({ page }) => {
    const home = new HomePage(page);
    await home.chooseTheme(theme);
    const { unpriced } = await open(page);
    await unpriced.openAuditNote('FreshCo');
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
