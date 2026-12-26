// Traces to: L2-007
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-007.1 the store counts are 26 audited, 24 in Mississauga and 2 in Oakville', async ({ page }) => {
  const home = new HomePage(page);
  await home.open();
  await expect(home.summary()).toContainText('26 audited stores: 24 in Mississauga and 2 in Oakville.');
});

test('L2-007.1 the counts come from the catalog', async ({ page }) => {
  const home = new HomePage(page);
  await home.serveCatalog((catalog) => {
    catalog.stores = catalog.stores.filter((s: any) => s.id !== 'fortinos-oakville');
    catalog.offers = catalog.offers.filter((o: any) => o.storeId !== 'fortinos-oakville');
  });
  await home.open();
  await expect(home.summary()).toContainText('25 audited stores: 24 in Mississauga and 1 in Oakville.');
});
