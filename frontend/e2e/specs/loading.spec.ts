// Traces to: L2-043
import { Leaderboard } from '../components/leaderboard.component';
import { LoadError } from '../components/load-error.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-043.2 the leaderboard replaces the skeletons without shifting the layout or showing a placeholder price', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.watchLoading();
  const release = await home.holdCatalog();
  await home.open();
  await expect(home.skeletons().first()).toBeVisible();
  release();
  await expect(board.heading()).toBeVisible();
  await expect(board.count()).toContainText('50');
  await expect(home.skeletons()).toHaveCount(0);
  const seen = await home.loadingRecord();
  expect(seen.layoutShift).toBeLessThanOrEqual(0.1);
  expect(seen.digitsWhileLoading).toEqual([]);
});

test('L2-043.1 the skeletons are labelled and spaced like the content that replaces them', async ({ page }) => {
  const home = new HomePage(page);
  await home.waitForeverForCatalog();
  const release = await home.holdCatalog();
  await home.open();
  await expect(home.skeletons().first()).toBeVisible();
  const labels = await home.factLabels().allTextContents();
  const gaps: number[] = [];
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    gaps.push(await home.gapUnderRule());
  }
  release();
  await expect(new Leaderboard(page).count()).toContainText('50');
  await expect(home.factLabels()).toHaveText(labels);
  for (const [i, width] of [360, 768, 1280].entries()) {
    await page.setViewportSize({ width, height: 800 });
    expect(await home.gapUnderRule(), `${width}px`).toBe(gaps[i]);
  }
});

test('L2-043.4 while the list is on its way a sticker price can be checked, and the list still arrives', async ({ page }) => {
  const home = new HomePage(page);
  const sticker = new LoadError(page);
  await home.waitForeverForCatalog();
  const release = await home.holdCatalog();
  await home.open();
  await home.stickerShortcut().click();
  await expect(home.stickerField()).toBeFocused();
  await sticker.typeSticker('8.88', 'lb');
  await expect(sticker.sum()).toContainText('$19.58 per kg');
  for (const theme of ['light', 'dark'] as const) {
    await home.chooseTheme(theme);
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await home.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  }
  release();
  await expect(new Leaderboard(page).count()).toContainText('50');
  await expect(home.skeletons()).toHaveCount(0);
});
