// Traces to: L2-043
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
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
