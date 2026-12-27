// Traces to: L2-007
import { readFileSync } from 'node:fs';
import { Dossier } from '../components/dossier.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const catalog = JSON.parse(readFileSync(`${__dirname}/../../../data/fixtures/catalog-2026-12-24.json`, 'utf8'));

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

for (const [id, note] of [
  ['foodworldplus-matheson', 'highland-farms'],
  ['sobeys-maplegrove', 'sobeys'],
  ['fortinos-oakville', 'fortinos'],
] as const) {
  test(`L2-007.2 the ${note} note is shown with its catalog text in the relevant dossier`, async ({ page }) => {
    const dossier = new Dossier(page);
    await dossier.open(id);
    await expect(dossier.notes().filter({ hasText: catalog.notes.find((n: any) => n.id === note).text })).toBeVisible();
  });
}
