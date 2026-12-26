// Traces to: L2-020
import { Dossier, StoreNotFound } from '../components/dossier.component';
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

async function openLoblaws(home: HomePage, board: Leaderboard) {
  await home.open();
  await board.drawn();
  const opener = board.storeLink(board.offer('loblaws-fresh-atlantic-fillet-888'));
  await opener.click();
  return opener;
}

test('L2-020.1 the dossier is a modal named for the store that keeps focus and holds the page still', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  await openLoblaws(home, board);
  await expect(dossier.named('Loblaws')).toBeVisible();
  await expect(dossier.heading()).toBeFocused();
  await expect(page).toHaveURL(/\/store\/loblaws-port-credit$/);
  const before = await dossier.scrollY();
  expect(before).toBeGreaterThan(0);
  expect(await dossier.tabsStayInside(30)).toBe(true);
  expect(await dossier.tabsStayInside(30, true)).toBe(true);
  await dossier.wheel();
  await expect.poll(() => dossier.scrollY()).toBe(before);
});

for (const [how, act] of [
  ['Escape', (d: Dossier) => d.escape()],
  ['the close button', (d: Dossier) => d.close()],
  ['the backdrop', (d: Dossier) => d.clickBackdrop()],
] as const) {
  test(`L2-020.2 ${how} closes the dossier and returns focus to its opener`, async ({ page }) => {
    const dossier = new Dossier(page);
    const opener = await openLoblaws(new HomePage(page), new Leaderboard(page));
    await expect(dossier.root()).toBeVisible();
    await act(dossier);
    await expect(dossier.root()).toHaveCount(0);
    await expect(opener).toBeFocused();
    await expect(page).toHaveURL(/\/$/);
    // Recovery: it opens again from the same control.
    await opener.click();
    await expect(dossier.named('Loblaws')).toBeVisible();
  });
}

test('L2-020.3 a store address opened directly shows that dossier, and closing leaves the prices', async ({ page }) => {
  const dossier = new Dossier(page);
  const response = await page.goto('/store/angelos-waterfront');
  expect(response?.status()).toBe(200);
  await expect(dossier.named("Angelo's Waterfront Seafood Market")).toBeVisible();
  await dossier.close();
  await expect(dossier.root()).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
  await expect(new HomePage(page).heading('Catch of the Week')).toBeVisible();
});

test('L2-020.4 browser Back closes the dossier and leaves the view as it was', async ({ page }) => {
  const dossier = new Dossier(page);
  const board = new Leaderboard(page);
  const home = new HomePage(page);
  await home.open();
  await board.sortBy('Highest Il Taglio');
  await board.drawn();
  const opener = board.storeLink(board.offer('loblaws-fresh-atlantic-fillet-888'));
  await opener.click();
  await expect(dossier.root()).toBeVisible();
  await dossier.back();
  await expect(dossier.root()).toHaveCount(0);
  await expect(board.sortControl()).toHaveValue('value');
  await expect(opener).toBeFocused();
});

for (const id of ['unknown', '%3Cimg%20src%3Dx%3E']) {
  test(`L2-020.5 /store/${id} says the store is not found and links to all stores`, async ({ page, guards }) => {
    guards.allowStatus.push(404);
    const dossier = new Dossier(page);
    const missing = new StoreNotFound(page);
    await dossier.open(id);
    await expect(missing.heading()).toBeVisible();
    await expect(dossier.root()).toHaveCount(0);
    await missing.allStores().click();
    await expect(page).toHaveURL(/\/(#radar)?$/);
    await expect(missing.heading()).toHaveCount(0);
    await expect(new HomePage(page).heading('Catch of the Week')).toBeVisible();
  });
}

for (const scheme of ['light', 'dark'] as const) {
  test(`L2-020.1 the open dossier has no accessibility violation and no sideways scroll (${scheme})`, async ({ page }) => {
    const home = new HomePage(page);
    const dossier = new Dossier(page);
    await home.chooseTheme(scheme);
    for (const width of [360, 1280]) {
      await home.resize(width);
      await dossier.open('loblaws-port-credit');
      await expect(dossier.named('Loblaws')).toBeVisible();
      expect(await home.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  });
}
