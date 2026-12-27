// Traces to: L2-057
import { Calculator } from '../../components/calculator.component';
import { Connection } from '../../components/connection.component';
import { StoreNotFound, Dossier } from '../../components/dossier.component';
import { FilterRibbon } from '../../components/filter-ribbon.component';
import { Hero } from '../../components/hero.component';
import { Leaderboard } from '../../components/leaderboard.component';
import { LoadError } from '../../components/load-error.component';
import { NoMatches } from '../../components/no-matches.component';
import { Radar } from '../../components/radar.component';
import { expect, test } from '../../fixtures/test';
import { VIEWS } from '../../fixtures/views';
import { HomePage } from '../../pages/home.page';

const view = (name: string) => VIEWS.find((v) => v.name === name)!;

test('L2-057.2 shot A: the catch, then no current deal, then the lapsed offers revealed', async ({ page, guards }) => {
  const hero = new Hero(page);
  await view('catch of the week').go(page, guards);
  await expect(hero.mainPrice()).toContainText('$');
  await view('no current deal').go(page, guards);
  await expect(hero.noDealMessage()).toBeVisible();
  await hero.showLapsedControl().click();
  await expect(new Leaderboard(page).lapsed().first()).toContainText(/Expired|Stale/);
});

test('L2-057.2 shot B: the list, then filters that match nothing, then cleared', async ({ page, guards }) => {
  await view('no matches').go(page, guards);
  await new NoMatches(page).clear();
  await expect(new NoMatches(page).root()).toHaveCount(0);
  await expect(new Leaderboard(page).ranked().first()).toBeVisible();
  await expect(new FilterRibbon(page).chips()).toHaveCount(0);
});

test('L2-057.2 shot C: a dossier, then an unknown store, then back to all stores', async ({ page, guards }) => {
  await view('store dossier').go(page, guards);
  await expect(new Dossier(page).named('Loblaws')).toBeVisible();
  await view('unknown store').go(page, guards);
  await new StoreNotFound(page).allStores().click();
  await expect(new Radar(page).list()).toBeVisible();
});

test('L2-057.2 shot D: a sum, then a bad price, then corrected', async ({ page, guards }) => {
  const calculator = new Calculator(page);
  await view('calculator result').go(page, guards);
  await expect(calculator.result()).toContainText('$19.58');
  await calculator.fill('Price ($)', '-1');
  await calculator.leave('Price ($)');
  await expect(calculator.errors().first()).toBeVisible();
  await calculator.fill('Price ($)', '10.00');
  await expect(calculator.errors()).toHaveCount(0);
  await expect(calculator.result()).toContainText('$22.05');
});

test('L2-057.2 shot E: current offers, then the lapsed ones shown and hidden again', async ({ page, guards }) => {
  const board = new Leaderboard(page);
  await view('leaderboard').go(page, guards);
  await expect(board.lapsed()).toHaveCount(0);
  await board.showLapsed();
  await expect(board.lapsed().first()).toContainText(/Expired|Stale/);
  await board.hideLapsed();
  await expect(board.lapsed()).toHaveCount(0);
});

test('L2-057.2 shot F: the list fails to arrive, then Retry brings it', async ({ page, guards }) => {
  await view('load error').go(page, guards);
  await expect(new Hero(page).root()).toHaveCount(0);
  await new Connection(page).restoreCatalog();
  await new LoadError(page).retry();
  await expect(new Hero(page).facts()).toBeVisible();
  await expect(new HomePage(page).skeletons()).toHaveCount(0);
});
