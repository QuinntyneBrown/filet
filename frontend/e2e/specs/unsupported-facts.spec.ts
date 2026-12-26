// Traces to: L2-035
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-035.1 an unknown origin or harvest method is said to be unknown, never guessed', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.open();
  const row = board.offer('walmart-coho-side-897');
  await expect(row).toContainText('Unspecified harvest');
  await board.more(row).click();
  await expect(board.detail(row)).toContainText('Unspecified harvest');
  await expect(board.detail(row)).toContainText('Origin: Not stated');
  await expect(row).not.toContainText(/farmed|wild|null|undefined/i);
});

test('L2-035.4 a loyalty condition is stated beside the price', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
  await home.open();
  const row = board.offer('sobeys-boxing-skinless-908g-35');
  await expect(board.amount(row)).toHaveText('$38.55');
  await expect(row).toContainText('1,000 Scene+ points ($10 grocery value) on the $35.00 cash price');
});
