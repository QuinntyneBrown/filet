// Traces to: L2-009
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-009.7 a loyalty offer is ranked at its cash price, the adjusted price only a labelled extra line', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
  await home.open();
  const row = board.offer('sobeys-boxing-skinless-908g-35');
  await expect(board.amount(row)).toHaveText('$38.55');
  await expect(board.rank(row)).toContainText('Rank');
  await expect(row).toContainText('With points: $27.53/kg');
  const prices = (await board.ranking()).map((r) => r.price);
  expect(prices).toContain(38.55);
  expect(prices).not.toContain(27.53);
});
