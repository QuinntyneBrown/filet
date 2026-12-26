// Traces to: L2-033
import { Leaderboard } from '../components/leaderboard.component';
import { UnpricedStores } from '../components/unpriced-stores.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-033.2 a shelf price more than 7 days old is stale: badged, unranked and off the board', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const id = 'angelos-sushi-grade-atlantic-2799';
  await page.clock.setFixedTime(new Date('2027-01-01T00:00:00-05:00'));
  await home.open();
  await expect(board.showLapsedControl()).toBeVisible();
  await expect(board.offer(id)).toHaveCount(0);
  await board.showLapsed();
  const row = board.offer(id);
  await expect(row).toContainText('Stale — verified Dec 24, 2026');
  await expect(board.badgeIcon(row, 'Stale')).toBeVisible();
  await expect(board.rank(row)).toHaveText('Unranked');
  await expect(row).not.toContainText('Il Taglio');
  await expect(board.ranked().filter({ hasText: "Angelo's" })).toHaveCount(0);
  await expect(new UnpricedStores(page).entry("Angelo's Waterfront Seafood Market")).toContainText('Last price is stale, verified Dec 24');
});

test('L2-033.3 a flyer offer older than 7 days stays current and shows its age', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  await home.open();
  const row = board.offer('farmboy-cold-smoked-150g-899');
  await expect(board.rank(row)).toContainText('Rank');
  await expect(row).toContainText('Verified 8 days ago');
  await board.more(row).click();
  await expect(board.detail(row)).toContainText('Verified on Dec 24, 2026 · Verified 8 days ago');
});
