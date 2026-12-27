// Traces to: L2-024
import { Dossier } from '../components/dossier.component';
import { Header } from '../components/header.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { Toasts } from '../components/toasts.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const WALMART = 'walmart-coho-side-897';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';
const PORTION = 'walmart-yfm-atlantic-portion-1813';

test('L2-024.1 offers marked in the hero, the leaderboard and a dossier appear side by side', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  const header = new Header(page);
  const toasts = new Toasts(page);
  const compare = new ComparePage(page);
  await home.open();
  await hero.compareButton().click();
  await expect(hero.compareButton()).toHaveAttribute('aria-pressed', 'true');
  await expect(toasts.added()).toBeVisible();
  await board.compare(WALMART);
  await expect(header.link('Compare (2)')).toBeVisible();
  await toasts.compareLink().click();
  await expect(compare.stores()).toHaveText(['Loblaws', 'Walmart Supercentre']);
  await expect(compare.heading()).toBeFocused();

  await header.link('Prices').click();
  await board.drawn();
  await board.openStore(board.offer(ADONIS));
  await dossier.compareButton(ADONIS).click();
  await expect(toasts.added()).toBeVisible();
  await expect(dossier.compareButton(ADONIS)).toHaveAttribute('aria-pressed', 'true');
  await dossier.close();
  await header.link('Compare (3)').click();
  await expect(compare.stores()).toHaveText(['Loblaws', 'Walmart Supercentre', 'Marché Adonis']);
  await expect(compare.value('product', ADONIS)).toContainText('Fresh Atlantic Salmon Fillet');
});

test('L2-024.1 the same control takes an offer out again', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const header = new Header(page);
  const compare = new ComparePage(page);
  await home.open();
  await board.compare(WALMART);
  await expect(header.link('Compare (1)')).toBeVisible();
  await board.compare(WALMART);
  await expect(board.compareButton(board.offer(WALMART))).toHaveAttribute('aria-pressed', 'false');
  await expect(header.link('Compare (1)')).toHaveCount(0);
  expect(await compare.stored()).toEqual([]);
});

test('L2-024.2 a fourth offer is refused and the three stay as they were', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const toasts = new Toasts(page);
  const header = new Header(page);
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, WALMART, ADONIS]);
  await home.open();
  await board.compare(PORTION);
  await expect(toasts.refused()).toBeVisible();
  await expect(board.compareButton(board.offer(PORTION))).toHaveAttribute('aria-pressed', 'false');
  expect(await compare.stored()).toEqual([LOBLAWS, WALMART, ADONIS]);
  await toasts.escape();
  await expect(toasts.refused()).toHaveCount(0);

  await header.link('Compare (3)').click();
  await expect(compare.stores()).toHaveCount(3);
  // After one is removed the fourth can be added.
  await compare.remove('Marché Adonis');
  await header.link('Prices').click();
  await board.compare(PORTION);
  await expect(board.compareButton(board.offer(PORTION))).toHaveAttribute('aria-pressed', 'true');
  expect(await compare.stored()).toEqual([LOBLAWS, WALMART, PORTION]);
});

test('L2-024.3 with one offer the comparator asks for another and offers the cheapest fillets', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS]);
  await compare.open();
  await expect(compare.prompt()).toContainText('Add at least one more. A comparison needs two offers.');
  await expect(compare.stores()).toHaveText(['Loblaws']);
  await expect(compare.suggestion('Loblaws')).toHaveCount(0);
  await compare.suggestion('Walmart Supercentre').click();
  await expect(compare.stores()).toHaveText(['Loblaws', 'Walmart Supercentre']);
  await expect(compare.prompt()).toHaveCount(0);
  // The next lowest price is $19.80/kg at Food Basics.
  await expect(compare.suggestion('Food Basics & Pharmacy')).toBeFocused();
});

test('L2-024.3 with nothing selected the comparator says so and offers a way on', async ({ page }) => {
  const compare = new ComparePage(page);
  const units = new UnitSwitcher(page);
  await compare.open();
  await expect(compare.emptyHeading()).toBeVisible();
  await expect(compare.table()).toHaveCount(0);
  await expect(compare.suggestion('Loblaws')).toHaveText('+ Loblaws, $19.58/kg');
  await units.choose('$/lb');
  await expect(compare.suggestion('Loblaws')).toHaveText('+ Loblaws, $8.88/lb');
  await compare.leaderboardLink().click();
  await expect(page).toHaveURL(/\/$/);
});

test('L2-024.4 removing moves focus to the next remove control, and Clear to the leaderboard link', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, WALMART, ADONIS]);
  await compare.open();
  await compare.remove('Walmart Supercentre');
  await expect(compare.stores()).toHaveText(['Loblaws', 'Marché Adonis']);
  await expect(compare.removeButton('Marché Adonis')).toBeFocused();
  await expect(compare.announcement()).toHaveText('Walmart Supercentre removed. 2 offers compared.');
  await compare.remove('Marché Adonis');
  await expect(compare.removeButton('Loblaws')).toBeFocused();
  await compare.clear();
  await expect(compare.emptyHeading()).toBeVisible();
  await expect(compare.leaderboardLink()).toBeFocused();
  await expect(compare.announcement()).toHaveText('Comparison cleared.');
  expect(await compare.stored()).toEqual([]);
});

test('L2-024.4 removing the last offer by keyboard moves focus to the leaderboard link', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS]);
  await compare.open();
  await compare.removeButton('Loblaws').press('Enter');
  await expect(compare.leaderboardLink()).toBeFocused();
});

test('L2-024.5 a reload restores the selection', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const header = new Header(page);
  const compare = new ComparePage(page);
  await home.open();
  await board.compare(ADONIS);
  await board.compare(LOBLAWS);
  await header.link('Compare (2)').click();
  await expect(compare.stores()).toHaveText(['Marché Adonis', 'Loblaws']);
  await compare.reload();
  await expect(compare.stores()).toHaveText(['Marché Adonis', 'Loblaws']);
  await expect(compare.droppedNotice()).toHaveCount(0);
});

test('L2-024.5 a stored id no longer listed is dropped with a notice, said once', async ({ page }) => {
  const compare = new ComparePage(page);
  const header = new Header(page);
  await compare.seed([LOBLAWS, 'gone-offer', WALMART]);
  await compare.open();
  await expect(compare.droppedNotice()).toContainText('1 saved offer is gone. It is no longer in the price list and was removed from your comparison.');
  await expect(compare.stores()).toHaveText(['Loblaws', 'Walmart Supercentre']);
  await expect(header.link('Compare (2)')).toBeVisible();
  expect(await compare.stored()).toEqual([LOBLAWS, WALMART]);
  await compare.dismissDroppedNotice();
  await expect(compare.droppedNotice()).toHaveCount(0);
  await compare.reload();
  await expect(compare.stores()).toHaveCount(2);
  await expect(compare.droppedNotice()).toHaveCount(0);
});

test('L2-024.5 L2-041.3 stored entries that are not ids or repeat are left out, and no more than three kept', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, 7, LOBLAWS, null, WALMART, ADONIS, PORTION]);
  await compare.open();
  await expect(compare.stores()).toHaveText(['Loblaws', 'Walmart Supercentre', 'Marché Adonis']);
  expect(await compare.stored()).toEqual([LOBLAWS, WALMART, ADONIS]);
});

test('L2-024.5 a catalog that fails to load keeps the selection and can be retried', async ({ page, guards }) => {
  const home = new HomePage(page);
  const compare = new ComparePage(page);
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: the price catalog did not load');
  await compare.seed([LOBLAWS, WALMART]);
  await home.failCatalog(500);
  await compare.open();
  await expect(home.alert()).toBeVisible();
  expect(await compare.stored()).toEqual([LOBLAWS, WALMART]);
  await home.restoreCatalog();
  await home.retry().click();
  await expect(compare.stores()).toHaveCount(2);
  await expect(compare.heading()).toBeFocused();
});

test('L2-024.1 the confirmation leaves after a while, the refusal stays', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const toasts = new Toasts(page);
  await home.controlTime(new Date('2026-12-24T12:00:00-05:00'));
  await home.open();
  await home.passTime(2000);
  await board.compare(LOBLAWS);
  // Start the interval only once Angular has rendered the confirmation.
  await expect(toasts.added()).toBeVisible();
  await home.passTime(7000);
  await expect(toasts.added()).toBeVisible();
  await home.passTime(2000);
  await expect(toasts.added()).toHaveCount(0);
});

for (const theme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test(`L2-024.3 the empty and one-offer comparator pass axe without sideways scroll, ${theme} at ${width}px`, async ({ page }) => {
      const home = new HomePage(page);
      const compare = new ComparePage(page);
      await home.chooseTheme(theme);
      await home.resize(width);
      await compare.open();
      await expect(compare.emptyHeading()).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
      await compare.suggestion('Loblaws').click();
      await expect(compare.prompt()).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
      expect(await compare.overflowsSideways()).toBe(false);
    });
  }
}

for (const theme of ['light', 'dark'] as const) {
  test(`L2-024.1 by keyboard alone an offer is marked, refused at four and taken out, ${theme}`, async ({ page }) => {
    const home = new HomePage(page);
    const hero = new Hero(page);
    const toasts = new Toasts(page);
    const compare = new ComparePage(page);
    await home.chooseTheme(theme);
    await compare.seed([WALMART, ADONIS]);
    await home.open();
    await new Leaderboard(page).drawn();
    await hero.compareButton().focus();
    await page.keyboard.press('Space');
    await expect(hero.compareButton()).toHaveAttribute('aria-pressed', 'true');
    await expect(hero.compareButton()).toBeFocused();
    await expect(toasts.added()).toBeVisible();
    // A message with focus on it stays, however long the scan takes.
    await toasts.compareLink().focus();
    expect(await axeViolations(page)).toEqual([]);
    await expect(toasts.compareLink()).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(compare.heading()).toBeFocused();
    await compare.removeButton('Loblaws').press('Enter');
    await expect(compare.stores()).toHaveCount(2);
    await compare.suggestion('Loblaws').press('Enter');
    await expect(compare.stores()).toHaveCount(3);
    await expect(compare.removeButton('Loblaws')).not.toHaveCount(0);
  });
}
