// Traces to: L2-029
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-029.3 a source link opens the source in a new tab with no handle back to the page', async ({ page, context }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  // The retailer's page is not loaded: the journey checks how it is opened, not what it says.
  await context.route('https://flipp.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>source</title>' }));
  await home.open();
  const row = board.offer('freshpalace-salmon-steak-798');
  await expect(board.sourceLink(row)).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(board.sourceLink(row)).toHaveAttribute('target', '_blank');
  const tab = await board.openSource(row);
  await expect(tab).toHaveURL(/^https:\/\/flipp\.com\//);
  expect(await tab.evaluate(() => window.opener === null)).toBe(true);
  await expect(board.ranked()).toHaveCount(47);
  await tab.close();
});
