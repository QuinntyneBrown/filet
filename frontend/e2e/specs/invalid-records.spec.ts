// Traces to: L2-045
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const CHEAPEST_FILLET = 'loblaws-fresh-atlantic-fillet-888';

test('L2-045.3 an excluded record counts for nothing: the page reads as if the offer were never listed', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const hero = new Hero(page);
  await home.serveCatalog((catalog) => (catalog.offers = catalog.offers.filter((o: any) => o.id !== CHEAPEST_FILLET)));
  await home.open();
  await expect(board.count()).toContainText('49');
  await expect(hero.saving()).toContainText('(17 offers)');
  await board.drawn();
  const without = { hero: await hero.root().innerText(), summary: await home.summary().innerText(), board: await board.root().innerText() };

  await home.restoreCatalog();
  await home.serveCatalog((catalog) => delete catalog.offers.find((o: any) => o.id === CHEAPEST_FILLET).price);
  await home.open();
  await expect(home.notice()).toHaveText('1 offer could not be shown');
  await expect(home.summary()).toHaveText(without.summary);
  await expect(hero.root()).toHaveText(without.hero, { useInnerText: true });
  await expect(board.root()).toHaveText(without.board, { useInnerText: true });
});
