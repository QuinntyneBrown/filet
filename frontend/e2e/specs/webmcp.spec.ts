// Traces to: L2-060
import { Header } from '../components/header.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { ListaPage } from '../pages/lista.page';
import { WebMcpPage } from '../pages/webmcp.page';

test.use({ launchOptions: { args: ['--enable-experimental-web-platform-features', '--enable-blink-features=WebMCP,WebMCPTesting'] } });

const loblaws = 'loblaws-fresh-atlantic-fillet-888';
const nofrills = 'nofrills-fresh-atlantic-fillet-888';
const walmart = 'walmart-coho-side-897';
const expired = 'tnt-atlantic-steak-898-expired-dec21';

test('L2-060.1 the browser identifies each tool and its write access', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  expect(await app.discover()).toEqual([
    ['compare_salmon_offers', true], ['save_salmon_offer', false], ['search_salmon_offers', true],
  ]);
});

for (const mode of ['missing', 'rejected'] as const) {
  test(`L2-060.1 browsing works with ${mode} registration`, async ({ page }) => {
    const app = new WebMcpPage(page);
    await app.disable(mode);
    await app.open();
    await expect(app.home.summary()).toContainText('50 offers current');
  });
}

test('L2-060.2 ranked search gives prices, evidence and honest empty results', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  const result = await app.search({ cut: 'fillet', maxKm: 4, limit: 2 });
  expect(result.status).toBe('ok');
  expect(result.total).toBe(9);
  expect(result.offers).toHaveLength(2);
  expect(result.offers[0]).toMatchObject({
    offerId: loblaws, drivingKm: 4, currency: 'CAD', condition: null,
    prices: { perKg: '$19.58', perLb: '$8.88', per100g: '$1.96', perServing: '$3.33' },
    verifiedAt: '2026-12-24T04:10:00-05:00', window: { to: '2026-12-24' },
    sourceUrl: 'https://flipp.com/en-ca/mississauga-on/item/1060988550-loblaws-weekly-flyer',
  });
  expect(result.offers[1]).toMatchObject({ offerId: 'foodbasics-fresh-atlantic-fillet-898', prices: { perKg: '$19.80' } });
  const next = await app.search({ cut: 'fillet', maxKm: 4, offset: 2 });
  expect(next.status).toBe('ok');
  expect(next.offers[0].prices.perKg).toBe('$22.02');
  expect(await app.search({ maxKm: 0 })).toMatchObject({ status: 'ok', total: 0, offers: [] });
});

test('L2-060.7 the highest price comes first when asked, under the same filters and paging', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  const all = await app.search({ order: 'price-high', limit: 2 });
  expect(all.total).toBe(47);
  expect(all.offers.map((offer: { prices: { perKg: string } }) => offer.prices.perKg)).toEqual(['$100.00', '$72.73']);
  const next = await app.search({ order: 'price-high', limit: 1, offset: 2 });
  expect(next.offers[0].prices.perKg).toBe('$67.90');
  const coho = await app.search({ order: 'price-high', species: 'coho', limit: 1 });
  expect(coho.total).toBe(5);
  expect(coho.offers[0].prices.perKg).toBe('$64.95');
});

test('L2-060.3 comparison preserves all lowest serving costs and leaves the list untouched', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  expect(await app.compare([walmart, loblaws])).toMatchObject({ cheapestIds: [loblaws] });
  expect(await app.compare([walmart, loblaws, nofrills])).toMatchObject({ cheapestIds: [loblaws, nofrills] });
  await expect(new Header(page).link('La Mia Lista')).toHaveText('La Mia Lista');
});

test('L2-060.4 invalid requests and unavailable offers fail safely before recovery', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  for (const input of [{ offset: -1 }, { limit: 0 }, { maxKm: -1 }, { cut: 'constructor' }, { extra: true }]) {
    expect(await app.search(input)).toMatchObject({ status: 'invalid' });
  }
  expect(await app.compare([loblaws, loblaws])).toMatchObject({ status: 'invalid' });
  expect(await app.compare([loblaws, expired])).toMatchObject({ status: 'unavailable' });
  expect(await app.save(expired)).toMatchObject({ status: 'unavailable' });
  expect(await app.save('foodbasics-online-skinless-fillet-599-anomaly')).toMatchObject({ status: 'unavailable' });
  expect(await app.search()).toMatchObject({ status: 'ok' });
  await expect(new Header(page).link('La Mia Lista')).toHaveText('La Mia Lista');
});

test('L2-060.5 queries report loading and recover when ready', async ({ page }) => {
  const app = new WebMcpPage(page);
  const release = await app.home.holdCatalog();
  await app.home.open();
  await expect(app.home.skeletons().first()).toBeVisible();
  expect(await app.search()).toMatchObject({ status: 'loading' });
  release();
  await expect(app.home.summary()).toBeVisible();
  expect(await app.search()).toMatchObject({ status: 'ok' });
});

test('L2-060.5 catalog retry restores queries in the same tab', async ({ page, guards }) => {
  const app = new WebMcpPage(page);
  guards.allowStatus.push(404);
  guards.allowMessages.push('filet: the price catalog did not load');
  await app.home.failCatalog(404);
  await app.home.open();
  await expect(app.home.retry()).toBeVisible();
  expect(await app.search()).toMatchObject({ status: 'error' });
  await app.home.restoreCatalog();
  await app.home.retry().click();
  await expect(app.home.summary()).toBeVisible();
  expect(await app.search()).toMatchObject({ status: 'ok' });
});

test('L2-060.6 approval saves once and persists while dismissal leaves the ticket empty', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  expect(await app.decide(loblaws, false)).toMatchObject({ status: 'cancelled', message: expect.stringMatching(/Loblaws.*8\.88/s) });
  await expect(new Header(page).link('La Mia Lista')).toHaveText('La Mia Lista');
  expect(await app.decide(loblaws, true)).toMatchObject({ status: 'added' });
  await expect(new Header(page).link('La Mia Lista (1)')).toBeVisible();
  expect(await app.decide(loblaws, true)).toMatchObject({ status: 'present' });
  const lista = new ListaPage(page);
  await lista.open();
  await expect(lista.stores()).toHaveText(['Loblaws']);
  await expect(lista.count()).toHaveText('1 of 30');
});

test('L2-060.6 an offer expiring during approval stays off the ticket', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  await app.expireDuringApproval();
  expect(await app.save(loblaws)).toMatchObject({ status: 'unavailable' });
  await expect(new Header(page).link('La Mia Lista')).toHaveText('La Mia Lista');
});

test('L2-060.6 approval respects a full ticket', async ({ page }) => {
  const app = new WebMcpPage(page);
  const lista = new ListaPage(page);
  const ids = catalog.offers.map((o: { id: string }) => o.id).filter((id: string) => id !== loblaws).slice(0, 30);
  await lista.seed(ids);
  await app.open();
  expect(await app.decide(loblaws, true)).toMatchObject({ status: 'full' });
  await expect(new Header(page).link('La Mia Lista (30)')).toBeVisible();
});

// Traces to: L2-060.2, L2-061.3
test('L2-061.3 WebMCP filters confirmed species and freshness before taking a page', async ({ page }) => {
  const app = new WebMcpPage(page);
  await app.open();
  const result = await app.search({ species: 'coho', state: 'fresh', limit: 1 });
  expect(result).toMatchObject({ status: 'ok', total: 2, offers: [{ offerId: 'walmart-coho-side-897' }] });
  expect(await app.search({ species: 'coho', harvest: 'wild' })).toMatchObject({
    status: 'ok', total: 1, offers: [{ offerId: 'longos-smoked-coho-200g-1299' }],
  });
  expect(await app.search({ species: 'coho', harvest: 'wild', state: 'fresh' })).toMatchObject({ status: 'ok', total: 0 });
  for (const input of [{ species: 'constructor' }, { state: 'raw' }, { harvest: 'anything' }, { order: 'score' }, { storeId: ' ' }]) {
    expect(await app.search(input)).toMatchObject({ status: 'invalid' });
  }
});
