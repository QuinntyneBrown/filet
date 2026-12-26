// Traces to: L2-051
import { Dossier } from '../components/dossier.component';
import { FilterSheet } from '../components/filter-sheet.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { MobileTabBar } from '../components/mobile-tab-bar.component';
import { expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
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

test('L2-051.2 below 768px the page is one column, the dossier is a bottom sheet and navigation stays reachable', async ({ page }) => {
  const home = new HomePage(page);
  const dossier = new Dossier(page);
  const tabs = new MobileTabBar(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await dossier.open('loblaws-port-credit');
  await expect(dossier.named('Loblaws')).toBeVisible();
  await expect.poll(async () => {
    const box = (await dossier.box())!;
    return [Math.round(box.x), Math.round(box.width), Math.round(box.y + box.height)];
  }).toEqual([0, 360, 740]);
  expect(await home.overflowsSideways()).toBe(false);
  await dossier.close();
  await expect(tabs.root()).toBeInViewport();
});

test('L2-051.5 resizing across 768px keeps the dossier open with its content and focus', async ({ page }) => {
  const dossier = new Dossier(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await dossier.open('loblaws-port-credit');
  await expect(dossier.heading()).toBeFocused();
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(dossier.named('Loblaws')).toBeVisible();
    await expect(dossier.offers('Salmon offers here').first()).toBeAttached();
    await expect(dossier.heading()).toBeFocused();
  }
});

test('L2-051.5 widening with the filter sheet open keeps it open with its focus', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const sheet = new FilterSheet(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await home.open();
  await board.drawn();
  await sheet.open();
  await page.setViewportSize({ width: 1024, height: 800 });
  await expect(sheet.root()).toBeVisible();
  expect(await sheet.root().evaluate((d) => d.contains(document.activeElement))).toBe(true);
});

for (const width of [768, 1199]) {
  test(`L2-051.3 at ${width}px the list has a second column and the comparator is a table`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    const compare = new ComparePage(page);
    await page.setViewportSize({ width, height: 800 });
    await home.open();
    await board.drawn();
    await expect(board.side(board.ranked().first())).toBeVisible();
    await compare.seed(['loblaws-fresh-atlantic-fillet-888', 'walmart-coho-side-897', 'adonis-fresh-atlantic-fillet-999']);
    await compare.open();
    await expect(compare.value('serving', 'walmart-coho-side-897')).toContainText('$3.36');
    expect(new Set(await compare.lefts('serving')).size).toBe(3);
    expect(await compare.overflowsSideways()).toBe(false);
  });
}
