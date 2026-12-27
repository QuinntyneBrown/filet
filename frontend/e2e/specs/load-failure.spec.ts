// Traces to: L2-046
import { Connection } from '../components/connection.component';
import { Hero } from '../components/hero.component';
import { LoadError } from '../components/load-error.component';
import { OfflineIndicator } from '../components/offline-indicator.component';
import { PriceSource, STAND_IN_PROOF } from '../components/price-source.component';
import { Radar } from '../components/radar.component';
import { SectionError } from '../components/section-error.component';
import { catalog } from '../fixtures/catalog';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { DealPage } from '../pages/deal.page';
import { GuidePage } from '../pages/guide.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { ShellPage } from '../pages/shell.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';

test('L2-046.3 offline at load says the device is offline and retries once when the connection returns', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('ERR_INTERNET_DISCONNECTED', 'filet: the price catalog did not load');
  const home = new HomePage(page);
  const error = new LoadError(page);
  const connection = new Connection(page);
  await connection.loseSignalWhileLoading();
  await home.open();
  await expect(error.message()).toContainText('You are offline.');
  await expect(error.message()).toContainText('We try again when you are back online.');
  await expect(error.retryButton()).toBeVisible();
  await expect(home.body()).not.toContainText(/\$\d/);
  // The drawing was never asked for before the signal went, so it has to come with the page.
  for (const theme of ['light', 'dark'] as const) {
    await home.chooseTheme(theme);
    expect(await error.artWidth(), theme).toBeGreaterThan(0);
  }
  expect(connection.catalogRequests()).toBe(1);
  await connection.restoreCatalog();
  await connection.goOnline();
  await expect(new Hero(page).facts()).toBeVisible();
  expect(connection.catalogRequests()).toBe(1);
});

test('L2-046.3 a retry that fails on return is not repeated at the next return', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('ERR_INTERNET_DISCONNECTED', 'filet: the price catalog did not load');
  const error = new LoadError(page);
  const connection = new Connection(page);
  await connection.loseSignalWhileLoading();
  await new HomePage(page).open();
  await expect(error.message()).toContainText('You are offline.');
  await connection.restoreCatalog();
  await connection.failCatalog();
  await connection.goOnline();
  await expect(error.message()).toContainText('The price list failed to load.');
  await connection.goOffline();
  await connection.goOnline();
  await expect(error.retryButton()).toBeVisible();
  expect(connection.catalogRequests()).toBe(1);
});

test('L2-046.4 loaded prices stay usable offline, with an indicator, in every view', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('ERR_INTERNET_DISCONNECTED');
  const shell = new ShellPage(page);
  const connection = new Connection(page);
  const offline = new OfflineIndicator(page);
  const proof = new PriceSource(page);
  const lista = new ListaPage(page);
  const compare = new ComparePage(page);
  await lista.seed([LOBLAWS]);
  await compare.seed([LOBLAWS, 'adonis-fresh-atlantic-fillet-999']);
  // A proof image the browser has not fetched yet, for the hero's proof to fail to load offline.
  await new HomePage(page).serveCatalog((served) => {
    served.offers.forEach((offer: any) => (offer.proofImage = STAND_IN_PROOF));
  });
  await shell.open('/');
  await expect(new Hero(page).facts()).toBeVisible();
  await connection.ready();
  await connection.goOffline();
  await expect(offline.banner()).toContainText('The prices already loaded still work.');

  await shell.follow('Compare');
  await expect(compare.table()).toBeVisible();
  await shell.follow('La Mia Lista');
  await expect(lista.items()).toHaveCount(1);
  await lista.dealCardLink('Loblaws').click();
  await expect(new DealPage(page).price()).toContainText('$');
  await shell.follow('Guide');
  await expect(new GuidePage(page).title()).toBeVisible();
  await shell.follow('Prices');
  const radar = new Radar(page);
  await radar.show();
  await expect(radar.markers()).toHaveCount(catalog.stores.length);
  await proof.openFrom(new Hero(page).root());
  await expect(proof.dialog()).toContainText('Proof image unavailable offline');
  await proof.close();
  await expect(offline.banner()).toBeVisible();

  await connection.goOnline();
  await expect(offline.banner()).toHaveCount(0);
  await expect(offline.backOnline()).toBeVisible();
});

test('L2-046.5 a section that fails shows a message there, the rest works and it can be tried again', async ({ page, guards }) => {
  guards.allowMessages.push('seeded section fault');
  const home = new HomePage(page);
  const section = new SectionError(page);
  const radar = new Radar(page);
  await section.breakTheCatch();
  await home.open();
  await expect(section.in('Catch of the Week')).toContainText('The rest of the page works.');
  await expect(new ShellPage(page).prices()).toBeVisible();
  await radar.show();
  await expect(radar.markers()).toHaveCount(catalog.stores.length);
  for (const theme of ['light', 'dark'] as const) {
    await home.chooseTheme(theme);
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await home.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  }
  await section.mend();
  await section.retry('Catch of the Week').click();
  await expect(new Hero(page).facts()).toBeVisible();
});

test('L2-046.6 with no list, a typed sticker price is still turned into a price per kg', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('filet: the price catalog did not load');
  const error = new LoadError(page);
  const connection = new Connection(page);
  await connection.failCatalog();
  await new HomePage(page).open();
  await error.typeSticker('8.88', 'lb');
  await expect(error.sum()).toContainText('$19.58 per kg');
  await error.typeSticker('2.20', '100 g');
  await expect(error.sum()).toContainText('$22.00 per kg');
  await error.typeSticker('-1', 'lb');
  await expect(error.sum()).toContainText('Price: enter 0.01 to 10000.00');
  await error.typeSticker('8.88', 'lb');
  await expect(error.sum()).toContainText('$19.58 per kg');
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await new HomePage(page).overflowsSideways()).toBe(false);
  }
  expect(await axeViolations(page)).toEqual([]);
});

test('L2-046.5 a radar that cannot be drawn says so in its place, and Try again draws it', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  guards.allowMessages.push('dynamically imported module', 'ERR_FAILED');
  const connection = new Connection(page);
  const radar = new Radar(page);
  await connection.failCode('app-radar');
  await new HomePage(page).open();
  await radar.root().scrollIntoViewIfNeeded();
  await expect(radar.failure()).toContainText('The radar could not be drawn. Prices above are unaffected.');
  await expect(new Hero(page).facts()).toBeVisible();
  await connection.restoreCode();
  await radar.tryAgain().click();
  await expect(radar.markers().first()).toBeVisible();
  await expect(radar.failure()).toHaveCount(0);
});
