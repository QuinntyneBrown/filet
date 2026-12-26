// Traces to: L2-030
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const TNT = 'tnt-atlantic-steak-898-expired-dec21';
const NATIONS = 'nations-whole-salmon-479-expired-dec20';

test('L2-030.1 lapsed offers are left out by default and the control says how many there are', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.open();
  await expect(board.showLapsedControl()).toHaveText('Show expired and stale offers (2)');
  await expect(board.offer(TNT)).toHaveCount(0);
  await expect(board.offer(NATIONS)).toHaveCount(0);
});

test('L2-030.2 shown lapsed offers carry an expired badge with an icon and no rank, and hide again', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.open();
  await board.showLapsed();
  await expect(board.lapsed()).toHaveCount(2);
  for (const [id, badge] of [[TNT, 'Expired Dec 21'], [NATIONS, 'Expired Dec 20']]) {
    const row = board.offer(id);
    await expect(row).toContainText(badge);
    await expect(board.badgeIcon(row, badge)).toBeVisible();
    await expect(board.rank(row)).toHaveText('Unranked');
    await expect(row).not.toContainText('Il Taglio');
  }
  await expect(board.ranked()).toHaveCount(47);
  await board.hideLapsed();
  await expect(board.lapsed()).toHaveCount(0);
  await expect(board.showLapsedControl()).toBeVisible();
});

test('L2-030.3 the T&T steak reads expired although its parent flyer still runs', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.open();
  await board.showLapsed();
  await expect(board.offer(TNT)).toContainText('Expired Dec 21');
  await expect(board.offer(TNT)).not.toContainText('Ends');
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-030.2 the ${theme} lapsed list is accessible and fits`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    await home.chooseTheme(theme);
    await home.open();
    await board.showLapsed();
    await board.more(board.offer(TNT)).click();
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
