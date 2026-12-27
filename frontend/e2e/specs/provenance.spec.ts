// Traces to: L2-029
import { Dossier } from '../components/dossier.component';
import { Leaderboard } from '../components/leaderboard.component';
import { PriceSource, STAND_IN_PROOF } from '../components/price-source.component';
import { catalog } from '../fixtures/catalog';
import { axeViolations, expect, test } from '../fixtures/test';
import { DealPage } from '../pages/deal.page';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const NO_PROOF = 'sobeys-fresh-atlantic-family-1499';
const holdProof = (home: HomePage) =>
  home.serveCatalog((served) => {
    served.offers.find((offer: any) => offer.id === LOBLAWS).proofImage = STAND_IN_PROOF;
  });
const source = (id: string) => catalog.offers.find((offer: { id: string }) => offer.id === id).sourceUrl;

// Traces to: L2-029
test('L2-029.1 every view of an offer is one activation from its date in the Toronto calendar and its source', async ({ page }) => {
  test.slow();
  const home = new HomePage(page);
  const shell = new ShellPage(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  const deal = new DealPage(page);
  const proof = new PriceSource(page);
  // Checked at 02:00 UTC on the 24th, which was still the 23rd in Toronto.
  await home.serveCatalog((served) => {
    served.offers.find((offer: any) => offer.id === LOBLAWS).verifiedAt = '2026-12-24T02:00:00Z';
  });
  const check = async (scope: ReturnType<Leaderboard['offer']>) => {
    await proof.openFrom(scope);
    await expect(proof.dialog()).toContainText('Checked on Dec 23, 2026');
    await expect(proof.sourceLink()).toHaveAttribute('href', source(LOBLAWS));
    await proof.close();
    await expect(proof.dialog()).toHaveCount(0);
    await expect(proof.trigger(scope)).toBeFocused();
  };

  await home.open();
  await board.drawn();
  await check(board.offer(LOBLAWS));
  await shell.store('filet.v1.compare', JSON.stringify({ v: 1, value: [LOBLAWS, NO_PROOF] }));
  await shell.store('filet.v1.lista', JSON.stringify({ v: 1, value: [{ id: LOBLAWS, addedAt: '2026-12-24T12:00:00Z' }] }));
  await dossier.open('loblaws-port-credit');
  await check(dossier.offers('Salmon offers here').filter({ hasText: 'Family Size' }).first());
  await shell.open('/compare');
  await check(shell.comparisonProof(LOBLAWS));
  await shell.open('/lista');
  await check(shell.savedOffers().first());
  await deal.open(LOBLAWS);
  await check(deal.card());
});

// Traces to: L2-029
test('L2-029.1 the catch leads to its proof', async ({ page }) => {
  const home = new HomePage(page);
  const proof = new PriceSource(page);
  await home.open();
  await proof.openFrom(home.catch());
  await expect(proof.dialog()).toContainText('Checked on Dec 24, 2026');
  await expect(proof.sourceLink()).toBeVisible();
  await proof.escape();
  await expect(proof.dialog()).toHaveCount(0);
});

// Traces to: L2-050, L2-029
test('L2-050.1 no offer shows a retailer crop, and its source stays one activation away', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const proof = new PriceSource(page);
  await home.open();
  await board.drawn();
  await proof.openFrom(board.offer(LOBLAWS));
  await expect(proof.dialog()).toContainText('No proof image');
  await expect(proof.image()).toHaveCount(0);
  await expect(proof.sourceLink()).toHaveAttribute('href', source(LOBLAWS));
});

// Traces to: L2-029
test('L2-029.2 the proof image is shown where one is held, and its absence is said where not', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const proof = new PriceSource(page);
  await holdProof(home);
  await proof.serveImages();
  await home.open();
  await board.drawn();
  await proof.openFrom(board.offer(LOBLAWS));
  await expect(proof.image()).toBeVisible();
  await expect.poll(() => proof.imageLoaded()).toBe(true);
  await proof.close();
  await proof.openFrom(board.offer(NO_PROOF));
  await expect(proof.dialog()).toContainText('No proof image');
  await expect(proof.image()).toHaveCount(0);
});

// Traces to: L2-029
test('L2-029.2 a proof image that cannot load is said to be unavailable and the source stays', async ({ page, guards }) => {
  guards.allowNetworkFailure = true;
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const proof = new PriceSource(page);
  await holdProof(home);
  await proof.failImages();
  await home.open();
  await board.drawn();
  await proof.openFrom(board.offer(LOBLAWS));
  await expect(proof.dialog()).toContainText('Proof image unavailable offline');
  await expect(proof.sourceLink()).toBeVisible();
});

// Traces to: L2-029
test("L2-029.3 the dialog's source opens in a new tab without a way back to this one", async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const proof = new PriceSource(page);
  await home.open();
  await board.drawn();
  await proof.openFrom(board.offer(LOBLAWS));
  await expect(proof.sourceLink()).toHaveAttribute('target', '_blank');
  await expect(proof.sourceLink()).toHaveAttribute('rel', 'noopener noreferrer');
});

// Traces to: L2-029
test('L2-029.4 a member price and an online price to be confirmed in store carry the catalog note', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const proof = new PriceSource(page);
  await home.open();
  await board.drawn();
  await proof.openFrom(board.offer('longos-truenorth-skinless-side-900g-30'));
  await expect(proof.dialog()).toContainText('Thank You Rewards member price; non-members pay $35.00');
  await proof.close();
  const anomaly = 'foodbasics-online-skinless-fillet-599-anomaly';
  await proof.openFrom(board.offer(anomaly));
  await expect(proof.dialog()).toContainText(`Catalog note: ${catalog.offers.find((o: { id: string }) => o.id === anomaly).caveat}`);
});

for (const theme of ['light', 'dark'] as const) {
  // Traces to: L2-029
  test(`L2-029.2 the ${theme} proof dialog is accessible and fits`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    const proof = new PriceSource(page);
    await holdProof(home);
    await proof.serveImages();
    await home.chooseTheme(theme);
    await home.open();
    await board.drawn();
    await proof.openFrom(board.offer(LOBLAWS));
    await expect.poll(() => proof.imageLoaded()).toBe(true);
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}

// Traces to: L2-029
test('L2-029.3 a source link opens the source in a new tab with no handle back to the page', async ({ page, context }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  // The retailer's page is not loaded: the journey checks how it is opened, not what it says.
  await context.route('https://flipp.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '<title>source</title>' }));
  await home.open();
  const row = board.offer('freshpalace-salmon-steak-798');
  await expect(board.sourceLink(row)).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(board.sourceLink(row)).toHaveAttribute('target', '_blank');
  const tab = await board.openSource(row);
  await expect(tab).toHaveURL(/^https:\/\/flipp\.com\//);
  expect(await tab.evaluate(() => window.opener === null)).toBe(true);
  await expect(board.ranked()).toHaveCount(47);
  await tab.close();
});
