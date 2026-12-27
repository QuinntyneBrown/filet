// Traces to: L2-001, L2-032, L2-033, L2-044
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const SUSHI = 'angelos-sushi-grade-atlantic-2799';

test('L2-032.5 a device clock behind the check counts down from the check, not from the device', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  await page.clock.setFixedTime(new Date('2026-12-20T12:00:00-05:00'));
  await home.open();
  const verified = Date.parse(catalog.offers.find((offer: { id: string }) => offer.id === 'loblaws-fresh-atlantic-fillet-888').verifiedAt);
  const minutes = Math.floor((Date.parse('2026-12-25T00:00:00-05:00') - verified) / 60_000);
  await expect(hero.countdown()).toHaveText(`Ends tonight · ${Math.floor(minutes / 60)} h ${minutes % 60} min left`);
});

test('L2-033.2 the day a shelf price turns stale it leaves the catch and the median', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  // The only windowless fillet of the edit is made the cheapest; flyers are stretched so others stay current.
  await home.serveCatalog((served) => {
    for (const offer of served.offers) if (offer.window) offer.window = { from: '2026-12-17', to: '2027-01-07' };
    served.offers.find((offer: { id: string }) => offer.id === SUSHI).price = 1;
  });
  await page.clock.setFixedTime(new Date('2026-12-31T23:59:59-05:00'));
  await home.open();
  await expect(hero.store()).toContainText("Angelo's");
  const before = Number(/\((\d+) offers\)/.exec((await hero.saving().textContent())!)![1]);
  await page.clock.setFixedTime(new Date('2027-01-01T00:00:00-05:00'));
  await home.open();
  await expect(hero.store()).not.toContainText("Angelo's");
  const windowless = catalog.offers.filter((offer: any) => !offer.window && offer.verification !== 'verified_with_anomaly_caveat' && offer.format.match(/fillet|fresh_side/) && catalog.stores.find((s: any) => s.id === offer.storeId).inMississauga);
  await expect(hero.saving()).toContainText(`(${before - windowless.length} offers)`);
});

test('L2-001.6 L2-044.3 the reveal control of a day with no deal shows stale offers as well as expired ones', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  await home.serveCatalog((served) => {
    for (const offer of served.offers) if (offer.window) offer.window = { from: '2026-12-17', to: '2026-12-24' };
  });
  await home.open();
  await hero.showLapsed();
  await expect(board.offer(SUSHI)).toContainText('Stale — verified Dec 24, 2026');
  await expect(board.lapsed().filter({ hasText: 'Expired Dec 24' }).first()).toBeVisible();
});
