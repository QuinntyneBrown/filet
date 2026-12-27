// Traces to: L2-020, L2-005, L2-050
import { Dossier } from '../components/dossier.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { UnpricedStores } from '../components/unpriced-stores.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-020.1 L2-020.2 the catch opens its store dossier, and closing returns to the catch', async ({ page }) => {
  await new HomePage(page).open();
  const hero = new Hero(page);
  await hero.storeDossier().click();
  const dossier = new Dossier(page);
  await expect(dossier.named('Loblaws')).toBeVisible();
  await dossier.closeButton().click();
  await expect(dossier.root()).toHaveCount(0);
  await expect(hero.storeDossier()).toBeFocused();
});

test('L2-050 the catch controls and its verified line carry their pictures, as on the locked design', async ({ page }) => {
  await new HomePage(page).open();
  const hero = new Hero(page);
  for (const control of hero.compareControls()) await expect(hero.pictures(control)).toHaveCount(1);
  await expect(hero.pictures(hero.verifiedLine())).toHaveCount(1);
  await expect(hero.verifiedLine()).toContainText('Verified on Dec 24, 2026');
  expect(await hero.pictureGap()).toBeGreaterThan(0);
});

test('L2-050 each dossier offer marks its verified line with the same picture', async ({ page }) => {
  const dossier = new Dossier(page);
  await dossier.open('loblaws-port-credit');
  const note = dossier.verifiedNote(dossier.offers('Salmon offers here').first());
  await expect(note).toContainText('Verified on Dec 24, 2026');
  await expect(dossier.pictures(note)).toHaveCount(1);
});

test('L2-050 with no current deal, the counter directions carry the same arrow as every other directions link', async ({ page }) => {
  // Every price ran out last night, so the panel shows the lapsed one and where to ask about it.
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
  await new HomePage(page).serveCatalog((catalog) => {
    for (const offer of catalog.offers) offer.window = { from: '2026-12-01', to: '2026-12-24' };
  });
  await new HomePage(page).open();
  const hero = new Hero(page);
  await expect(hero.noDealMessage()).toBeVisible();
  await expect(hero.askAtCounter()).toBeVisible();
  await expect(hero.pictures(hero.askAtCounter())).toHaveCount(1);
});

test('L2-005 a store with no price is drawn as a control that opens its dossier', async ({ page }) => {
  await new HomePage(page).open();
  const unpriced = new UnpricedStores(page);
  const button = unpriced.dossierButton('FreshCo');
  await expect(button).toBeVisible();
  expect(await unpriced.outlined(button)).toBe(true);
  await button.click();
  await expect(new Dossier(page).named('FreshCo')).toBeVisible();
});

test('L2-005 on a phone the list starts under its heading, with the coverage note after it', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await new HomePage(page).open();
  const board = new Leaderboard(page);
  await board.drawn();
  await expect(board.coverage()).toContainText('50 offers current');
  expect(await board.coverageFollowsList()).toBe(true);
});
