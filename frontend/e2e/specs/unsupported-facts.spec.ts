// Traces to: L2-035
import { Dossier } from '../components/dossier.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { catalog } from '../fixtures/catalog';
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

// Traces to: L2-035
test('L2-035.2 a changed address, hours, price and distance appear and the old ones appear nowhere', async ({ page }) => {
  const home = new HomePage(page);
  const dossier = new Dossier(page);
  const before = catalog.stores.find((store: { id: string }) => store.id === 'angelos-waterfront');
  await home.serveCatalog((served) => {
    const store = served.stores.find((s: any) => s.id === 'angelos-waterfront');
    store.address = '1 Variant Street, Mississauga, ON L5A 0A0';
    store.hours = 'Daily 10:00 AM - 4:00 PM';
    store.drivingKm = 6.42;
    served.offers.find((o: any) => o.id === 'angelos-organic-irish-atlantic-3299').price = 31.49;
  });
  await dossier.open('angelos-waterfront');
  await expect(dossier.section('Address')).toContainText('1 Variant Street');
  await expect(dossier.section('Regular hours')).toContainText('Daily 10:00 AM - 4:00 PM');
  await expect(dossier.root()).toContainText('6.42 km');
  await expect(dossier.root()).toContainText('$69.42');
  // The whole page, the list behind the drawer included.
  for (const old of [before.address, before.hours, `${before.drivingKm.toFixed(2)} km`, '$72.73', '$32.99']) {
    await expect(home.body()).not.toContainText(old);
  }
});

// Traces to: L2-035
test('L2-035.3 removing an offer recalculates the counts, the median and the saving', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await home.open();
  await expect(hero.saving()).toContainText('15.3% below the Mississauga fresh fillet median of $23.13/kg (18 offers)');
  await expect(board.coverage()).toContainText('50 offers current');
  await home.serveCatalog((served) => {
    served.offers = served.offers.filter((o: any) => o.id !== 'angelos-organic-irish-atlantic-3299');
  });
  await home.open();
  await expect(hero.saving()).toContainText('11.1% below the Mississauga fresh fillet median of $22.02/kg (17 offers)');
  await expect(board.coverage()).toContainText('49 offers current');
});
