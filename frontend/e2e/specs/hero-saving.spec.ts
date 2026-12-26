// Traces to: L2-003
import { Hero } from '../components/hero.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const FILLETS = ['fresh_fillet_skin_on', 'fresh_fillet_skinless', 'fresh_fillet_unspecified', 'fresh_side', 'sashimi_grade_fillet'];

/** Leaves the first `keep` fresh fillets in the catalog and no others, optionally all at one price. */
const only = (keep: string[], price?: number) => (catalog: any) => {
  catalog.offers = catalog.offers.filter((o: any) => !FILLETS.includes(o.format) || keep.includes(o.id));
  if (price) for (const offer of catalog.offers) if (keep.includes(offer.id)) Object.assign(offer, { price, basis: 'lb' });
};
const THREE = ['loblaws-fresh-atlantic-fillet-888', 'foodbasics-fresh-atlantic-fillet-898', 'adonis-fresh-atlantic-fillet-999'];

for (const [title, instant, sentence] of [
  ['L2-003.1 on Dec 24 the saving is stated against the median of 18 offers', '2026-12-24T12:00:00-05:00',
    '15.3% below the Mississauga fresh fillet median of $23.13/kg (18 offers)'],
  ['L2-003.2 on Dec 25 it is recalculated over the 7 offers left', '2026-12-25T12:00:00-05:00',
    '18.3% below the Mississauga fresh fillet median of $24.23/kg (7 offers)'],
]) {
  test(title, async ({ page }) => {
    const home = new HomePage(page);
    const hero = new Hero(page);
    await page.clock.setFixedTime(new Date(instant));
    await home.open();
    await expect(hero.saving()).toHaveText(sentence);
  });
}

test('L2-003.3 with two qualifying offers no saving or median is shown, and with three it returns', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  await home.serveCatalog(only(THREE.slice(0, 2)));
  await home.open();
  await expect(hero.store()).toContainText('Loblaws');
  await expect(hero.saving()).toHaveCount(0);
  await expect(hero.root()).not.toContainText(/median|below/);

  await home.restoreCatalog();
  await home.serveCatalog(only(THREE));
  await home.open();
  await expect(hero.saving()).toContainText('(3 offers)');
});

test('L2-003.4 when every qualifying offer has one price no saving is claimed', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  await home.serveCatalog(only(THREE, 8.88));
  await home.open();
  await expect(hero.store()).toContainText('Food Basics');
  await expect(hero.saving()).toHaveCount(0);
  await expect(hero.root()).not.toContainText(/median|below|0\.0%/);
});
