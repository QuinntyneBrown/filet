// Traces to: L2-021
import { readFileSync } from 'node:fs';
import { Dossier } from '../components/dossier.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const catalog = JSON.parse(readFileSync(`${__dirname}/../../../data/catalog.source.json`, 'utf8'));
const range = ({ min, max }: { min: number; max: number }) => `${min}–${max} min`;

test('L2-021.1 every store shows its address, phone, hours, counter, travel, cycle, check date and source', async ({ page }) => {
  test.slow();
  const dossier = new Dossier(page);
  expect(catalog.stores).toHaveLength(26);
  for (const store of catalog.stores) {
    await dossier.open(store.id);
    await expect(dossier.section('Address')).toContainText(store.address);
    await expect(dossier.phone()).toContainText(store.phone);
    await expect(dossier.section('Regular hours')).toContainText(store.hours ?? 'Not published — call the store');
    await expect(dossier.section('Regular hours')).toContainText(store.holidayNote);
    await expect(dossier.section('At the fish counter')).toContainText(store.counterType);
    await expect(dossier.section('At the fish counter')).toContainText(store.tips);
    await expect(dossier.fact('Drive')).toContainText(range(store.driveMin));
    await expect(dossier.fact('Transit')).toContainText(range(store.transitMin));
    await expect(dossier.fact('Route')).toContainText(store.transitRoute);
    await expect(dossier.section('Flyer cycle')).toContainText(store.flyerCycle);
    await expect(dossier.root()).toContainText('Store details verified on Dec 24, 2026');
    await expect(dossier.storeSources()).toHaveCount(store.sourceUrls.filter(Boolean).length);
  }
});

test('L2-021.2 current, upcoming and lapsed offers are each listed in their group', async ({ page }) => {
  const home = new HomePage(page);
  const dossier = new Dossier(page);
  await home.serveCatalog((served) => {
    const model = served.offers.find((o: any) => o.id === 'loblaws-fresh-atlantic-fillet-888');
    const variant = (id: string, window: object | null, verifiedAt = model.verifiedAt) => ({ ...model, id, productName: `Test ${id}`, window, verifiedAt });
    served.offers = served.offers.filter((o: any) => o.storeId !== 'loblaws-port-credit').concat(
      variant('current', { from: '2026-12-17', to: '2026-12-24' }),
      variant('upcoming', { from: '2026-12-26', to: '2026-12-29' }),
      variant('expired', { from: '2026-12-10', to: '2026-12-17' }),
      variant('stale', null, '2026-12-01T12:00:00-05:00'),
    );
  });
  await dossier.open('loblaws-port-credit');
  await expect(dossier.offers('Salmon offers here')).toHaveCount(1);
  await expect(dossier.offers('Starting soon')).toHaveCount(1);
  await expect(dossier.offers('Expired or stale')).toHaveCount(2);
  const groups = [
    ['Salmon offers here', 'Test current', 'Ends tonight', 'Verified on Dec 24, 2026'],
    ['Starting soon', 'Test upcoming', 'Starts Dec 26', 'Verified on Dec 24, 2026'],
    ['Expired or stale', 'Test expired', 'Expired Dec 17', 'Verified on Dec 24, 2026'],
    ['Expired or stale', 'Test stale', 'Stale — verified Dec 1, 2026', 'Verified on Dec 1, 2026'],
  ] as const;
  for (const [group, product, validity, verified] of groups) {
    const offer = dossier.offers(group).filter({ hasText: product });
    await expect(offer).toContainText('$19.58');
    await expect(offer).toContainText('per kg');
    await expect(offer).toContainText(validity);
    await expect(offer).toContainText(verified);
    await expect(offer.getByRole('link', { name: /^Source for/ })).toBeVisible();
  }
});

test('L2-021.3 a store without a verified price shows the audit note and no price', async ({ page }) => {
  const dossier = new Dossier(page);
  const freshco = catalog.stores.find((s: any) => s.id === 'freshco-hurontario');
  await dossier.open('freshco-hurontario');
  await expect(dossier.section('Salmon offers here')).toContainText('No verified price');
  await expect(dossier.section('Salmon offers here')).toContainText(freshco.auditNote);
  await expect(dossier.offers('Salmon offers here')).toHaveCount(0);
  await expect(dossier.root().locator('.deal__amount')).toHaveCount(0);
});

test('L2-021.4 unpublished hours say so and nothing is guessed', async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('montanha-cawthra');
  await expect(dossier.section('Regular hours')).toContainText('Not published — call the store');
  await expect(dossier.section('Regular hours')).not.toContainText(/\d{1,2}:\d{2}/);
});

test('L2-021.5 a store without a weekly flyer shows its cycle text and no Thursday window', async ({ page }) => {
  const dossier = new Dossier(page);
  const angelos = catalog.stores.find((s: any) => s.id === 'angelos-waterfront');
  await dossier.open('angelos-waterfront');
  await expect(dossier.section('Flyer cycle')).toContainText(angelos.flyerCycle);
  await expect(dossier.section('Flyer cycle')).not.toContainText(/Thursday/);
});

test('L2-021.6 hours are labelled regular with their check date and no open-now claim is made', async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('loblaws-port-credit');
  await expect(dossier.section('Regular hours')).toContainText('As verified on Dec 24, 2026');
  await expect(dossier.root()).not.toContainText(/open now/i);
});

// Traces to: L2-005
test('L2-005.4 an Oakville dossier says it is outside Mississauga', async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('sobeys-maplegrove');
  await expect(dossier.root()).toContainText('Outside Mississauga');
});
