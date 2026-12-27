// Traces to: L2-026
import { Dossier } from '../components/dossier.component';
import { Header } from '../components/header.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { SaveButton } from '../components/save-button.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { catalog } from '../fixtures/catalog';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const WALMART = 'walmart-coho-side-897';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';
const EXPIRED = 'tnt-atlantic-steak-898-expired-dec21';

test('L2-026.1 an offer added from the hero appears once, shows saved and is announced', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const save = new SaveButton(page);
  const header = new Header(page);
  const lista = new ListaPage(page);
  await home.open();
  const button = save.in(hero.root());
  await expect(button).toHaveAccessibleName(/^Add to La Mia Lista/);
  await button.click();
  await expect(button).toHaveAccessibleName(/^Saved to La Mia Lista/);
  await expect(save.added()).toBeVisible();
  await button.click();
  await expect(save.already()).toBeVisible();
  await expect(button).toHaveAccessibleName(/^Saved to La Mia Lista/);
  await header.link('La Mia Lista (1)').click();
  await expect(lista.stores()).toHaveText(['Loblaws']);
  await expect(lista.count()).toHaveText('1 of 30');
});

test('L2-026.1 the leaderboard, a dossier and the comparator each add to the same ticket', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  const save = new SaveButton(page);
  const header = new Header(page);
  const compare = new ComparePage(page);
  const lista = new ListaPage(page);
  await compare.seed([LOBLAWS, ADONIS]);
  await home.open();
  await board.drawn();
  const row = board.offer(WALMART);
  await board.more(row).click();
  await save.in(board.detail(row)).click();
  await expect(save.added()).toBeVisible();
  await board.openStore(board.offer(ADONIS));
  await save.in(dossier.offer(ADONIS)).click();
  await expect(save.in(dossier.offer(ADONIS))).toHaveAccessibleName(/^Saved to/);
  await dossier.close();
  await header.link('Compare (2)').click();
  await save.in(compare.actions(LOBLAWS)).click();
  await header.link('La Mia Lista (3)').click();
  await expect(lista.stores()).toHaveText(['Walmart Supercentre', 'Marché Adonis', 'Loblaws']);
});

test('L2-026.2 a removed offer leaves the ticket and Undo puts it back where it was', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed([LOBLAWS, ADONIS, WALMART]);
  await lista.open();
  await lista.remove('Marché Adonis');
  await expect(lista.stores()).toHaveText(['Loblaws', 'Walmart Supercentre']);
  await expect(lista.removed('Marché Adonis')).toBeVisible();
  await expect(lista.undoButton()).toBeFocused();
  await lista.undo();
  await expect(lista.stores()).toHaveText(['Loblaws', 'Marché Adonis', 'Walmart Supercentre']);
  await expect(lista.undoButton()).toHaveCount(0);
  await expect(lista.removeButton('Marché Adonis')).toBeFocused();
  await lista.reload();
  await expect(lista.stores()).toHaveText(['Loblaws', 'Marché Adonis', 'Walmart Supercentre']);
});

test('L2-026.2 Undo restores only until the next change', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed([LOBLAWS, ADONIS, WALMART]);
  await lista.open();
  await lista.remove('Loblaws');
  await lista.remove('Marché Adonis');
  await lista.undo();
  await expect(lista.stores()).toHaveText(['Marché Adonis', 'Walmart Supercentre']);
  await expect(lista.undoButton()).toHaveCount(0);
});

test('L2-026.3 three saved offers return in the order added after a reload', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const save = new SaveButton(page);
  const lista = new ListaPage(page);
  await home.open();
  await board.drawn();
  for (const id of [WALMART, LOBLAWS, ADONIS]) {
    const row = board.offer(id);
    await board.more(row).click();
    await save.in(board.detail(row)).click();
  }
  await lista.open();
  await expect(lista.stores()).toHaveText(['Walmart Supercentre', 'Loblaws', 'Marché Adonis']);
  await lista.reload();
  await expect(lista.stores()).toHaveText(['Walmart Supercentre', 'Loblaws', 'Marché Adonis']);
});

test('L2-026.4 an offer that has lapsed since it was saved is labelled Expired and not shown as current', async ({ page }) => {
  const lista = new ListaPage(page);
  await page.clock.setFixedTime(new Date('2026-12-26T12:00:00-05:00'));
  await lista.seed([LOBLAWS, ADONIS, EXPIRED]);
  await lista.open();
  await expect(lista.item('Loblaws')).toContainText('Expired Dec 24');
  await expect(lista.item('T&T Supermarket')).toContainText('Expired Dec 21');
  await expect(lista.item('Loblaws')).not.toContainText('Lowest on your ticket');
  await expect(lista.item('Loblaws')).toContainText('Not a current price');
  await expect(lista.item('Marché Adonis')).not.toContainText('Not a current price');
  // With one current offer there is nothing to set against it.
  await expect(lista.stub()).toHaveCount(0);
});

test('L2-026.4 the cheapest and dearest current servings are set against each other', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed([ADONIS, LOBLAWS, EXPIRED]);
  await lista.open();
  await expect(lista.item('Loblaws')).toContainText('$19.58/kg × 0.170 kg = $3.33 a serving');
  await expect(lista.item('Loblaws')).toContainText('Lowest on your ticket');
  await expect(lista.item('Loblaws')).toContainText('Verified on Dec 24, 2026');
  await expect(lista.stub()).toContainText('$3.74 − $3.33 = $0.41');
  await expect(lista.stub()).toContainText('less for a serving at Loblaws than at Marché Adonis');
});

test('L2-026.5 a saved id no longer in the catalog shows as No longer listed and can be removed', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed([LOBLAWS, 'gone-offer']);
  await lista.open();
  await expect(lista.unlisted()).toHaveCount(1);
  await lista.removeUnlisted();
  await expect(lista.unlisted()).toHaveCount(0);
  await expect(lista.stores()).toHaveText(['Loblaws']);
  expect(await lista.stored()).toEqual([LOBLAWS]);
});

test('L2-026.6 a thirty-first offer is refused and thirty remain', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const save = new SaveButton(page);
  const lista = new ListaPage(page);
  const thirty = catalog.offers.map((o: { id: string }) => o.id).filter((id: string) => id !== LOBLAWS).slice(0, 30);
  await lista.seed(thirty);
  await home.open();
  await save.in(hero.root()).click();
  await expect(save.full()).toBeVisible();
  await expect(save.in(hero.root())).toHaveAccessibleName(/^Add to/);
  expect(await lista.stored()).toEqual(thirty);
  await lista.open();
  await expect(lista.items()).toHaveCount(30);
  await expect(lista.count()).toHaveText('30 of 30');
});

test('L2-026.7 an empty ticket explains how to add and links to the leaderboard', async ({ page }) => {
  const lista = new ListaPage(page);
  const board = new Leaderboard(page);
  await lista.open();
  await expect(lista.emptyHeading()).toBeVisible();
  await expect(lista.emptyText()).toContainText('Use “Add to La Mia Lista” on any offer');
  await lista.leaderboardLink().click();
  await expect(board.heading()).toBeInViewport();
});

test('L2-008.2 ticket prices follow the chosen unit and name it', async ({ page }) => {
  const lista = new ListaPage(page);
  const units = new UnitSwitcher(page);
  await lista.seed([LOBLAWS]);
  await lista.open();
  await expect(lista.item('Loblaws')).toContainText('$19.58');
  await expect(lista.item('Loblaws')).toContainText('per kg');
  await units.choose('$/lb');
  await expect(lista.item('Loblaws')).toContainText('$8.88');
  await expect(lista.item('Loblaws')).toContainText('per lb');
});

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test(`L2-026 the ticket has no axe violations or sideways scroll at ${width}px in ${scheme}`, async ({ page }) => {
      const lista = new ListaPage(page);
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 800 });
      await lista.seed([LOBLAWS, ADONIS, EXPIRED, 'gone-offer']);
      await lista.open();
      await expect(lista.items()).toHaveCount(4);
      expect(await lista.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
      await lista.remove('Marché Adonis');
      await expect(lista.removed('Marché Adonis')).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
    });
  }
}
