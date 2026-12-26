// Traces to: L2-032
import { Dossier } from '../components/dossier.component';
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

test('L2-032.6 an upcoming offer is listed only as starting soon, with no rank and no part in the hero or median', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  // Priced far below everything: if it counted anywhere, the hero and the median would move.
  await home.serveCatalog((catalog) => {
    catalog.offers.find((o: any) => o.id === 'loblaws-boxing-portions-113g-500').price = 0.5;
  });
  await home.open();
  await expect(hero.mainPrice()).toHaveText('$19.58');
  await expect(hero.saving()).toContainText('below');
  await board.drawn();
  await expect(board.offer('loblaws-boxing-portions-113g-500')).toHaveCount(0);
  await dossier.open('loblaws-port-credit');
  const soon = dossier.offers('Starting soon').filter({ hasText: '113-122g' });
  await expect(soon).toContainText('Starts Dec 26');
  await expect(soon).toContainText('Not rated: the flyer has not started');
  await expect(soon.getByTestId('rank')).toHaveCount(0);
  await expect(dossier.section('Salmon offers here')).not.toContainText('Boxing Week)');
  await expect(dossier.offers('Salmon offers here').filter({ hasText: '113-122g' })).toHaveCount(0);
});
