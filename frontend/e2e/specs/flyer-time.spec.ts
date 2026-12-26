// Traces to: L2-032
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-032.4 the same instant reads the same in Tokyo, UTC and Vancouver', async ({ browser, baseURL }) => {
  // Three whole pages are loaded one after another.
  test.slow();
  const seen = [];
  for (const timezoneId of ['Asia/Tokyo', 'UTC', 'America/Vancouver']) {
    const context = await browser.newContext({ baseURL, timezoneId });
    const page = await context.newPage();
    // 23:30 on Dec 24 in Toronto; already Dec 25 in two of these zones.
    await page.clock.setFixedTime(new Date('2026-12-25T04:30:00Z'));
    await new HomePage(page).open();
    const hero = new Hero(page);
    const board = new Leaderboard(page);
    await expect(hero.countdown()).toHaveText('Ends tonight · 30 min left');
    await board.drawn();
    seen.push({ store: await hero.store().innerText(), median: await hero.saving().innerText(), rows: await board.rows().allInnerTexts() });
    await context.close();
  }
  expect(seen[0].store).toBe('Loblaws, Port Credit');
  expect(seen[1]).toEqual(seen[0]);
  expect(seen[2]).toEqual(seen[0]);
});
