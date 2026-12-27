// Traces to: L2-005, L2-029, L2-035
import { Calculator } from '../components/calculator.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { NoMatches } from '../components/no-matches.component';
import { Radar } from '../components/radar.component';
import { ScoreDialog } from '../components/score-dialog.component';
import { expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';

const CONDITION = 'Members only, with the card';
const conditional = (served: any) => {
  for (const offer of served.offers) offer.memberCondition = CONDITION;
};
const lapsed = (served: any) => {
  for (const offer of served.offers) offer.window = { from: '2026-12-17', to: '2026-12-24' };
};

async function matchNothing(page: import('@playwright/test').Page) {
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  await new HomePage(page).open();
  await expect(board.ranked().first()).toBeVisible();
  await ribbon.choose('Species', 'Coho');
  await ribbon.set('Harvest', 'wild');
  await ribbon.set('Max driving distance', '2');
}

test('L2-035.4 the radar states the condition beside a conditional price', async ({ page }) => {
  const radar = new Radar(page);
  const home = new HomePage(page);
  await home.serveCatalog(conditional);
  await home.open();
  await radar.show();
  await expect(radar.itemFor('Loblaws').first()).toContainText(CONDITION);
  await expect(radar.text().getByRole('list', { name: /lowest fresh fillet price/ })).toContainText(CONDITION);
  await expect(radar.marker('Loblaws').first()).toHaveAccessibleName(new RegExp(CONDITION));
});

test('L2-035.4 a relaxed-filter suggestion states the condition beside its price', async ({ page }) => {
  await new HomePage(page).serveCatalog(conditional);
  await matchNothing(page);
  await expect(new NoMatches(page).way('Let go of Coho')).toContainText(CONDITION);
});

test('L2-035.4 the lapsed catch states the condition beside its price', async ({ page }) => {
  // The day after every flyer has run out.
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  const home = new HomePage(page);
  await home.serveCatalog((served) => {
    conditional(served);
    lapsed(served);
  });
  await home.open();
  await expect(new Hero(page).lapsedPrice()).toContainText(CONDITION);
});

test('L2-029.1 the lapsed catch shows when its price was verified, with its source and proof', async ({ page }) => {
  // The day after every flyer has run out.
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  const home = new HomePage(page);
  const hero = new Hero(page);
  await home.serveCatalog(lapsed);
  await home.open();
  await expect(hero.lapsedPrice()).toContainText('Verified on Dec 24, 2026');
  await expect(hero.lapsedPrice().getByRole('link', { name: /^Source/ })).toBeVisible();
  await expect(hero.lapsedPrice().getByRole('button', { name: /^Proof/ })).toBeVisible();
});

test('L2-005.4 the store filter and its chip say a store is outside Mississauga', async ({ page }) => {
  const ribbon = new FilterRibbon(page);
  await new HomePage(page).open();
  await expect(new Leaderboard(page).ranked().first()).toBeVisible();
  await expect(ribbon.choices('Store').filter({ hasText: 'Fortinos' })).toContainText('Outside Mississauga');
  await expect(ribbon.choices('Store').filter({ hasText: 'Loblaws' }).first()).not.toContainText('Outside Mississauga');
  await ribbon.set('Store', 'fortinos-oakville');
  await expect(ribbon.chip('Fortinos (Outside Mississauga)')).toBeVisible();
});

test('L2-005.4 a relaxed-filter suggestion says its store is outside Mississauga', async ({ page }) => {
  await new HomePage(page).serveCatalog((served) => {
    for (const store of served.stores) store.inMississauga = false;
  });
  await matchNothing(page);
  await expect(new NoMatches(page).way('Let go of Coho')).toContainText('Outside Mississauga');
});

test('L2-005.4 the score explanation says its store is outside Mississauga', async ({ page }) => {
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  await board.score(board.offer('fortinos-wester-ross-scottish-2199')).click();
  await expect(new ScoreDialog(page).root()).toContainText('Outside Mississauga');
});

test('L2-005.4 the comparison verdict says the store it names is outside Mississauga', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed(['sobeys-coho-fillet-899', 'fortinos-wester-ross-scottish-2199']);
  await compare.open();
  await expect(compare.verdict()).toContainText(/Take the Sobeys \(Outside Mississauga\)/);
});

test('L2-035.4 a calculator example taken from a conditional price states the condition', async ({ page }) => {
  const home = new HomePage(page);
  const calculator = new Calculator(page);
  await home.serveCatalog(conditional);
  await home.open();
  await calculator.preset(/tray|pack/i).click();
  await expect(calculator.source()).toContainText(CONDITION);
});

test('L2-035.4 a suggestion to compare states the condition beside its price', async ({ page }) => {
  const compare = new ComparePage(page);
  await new HomePage(page).serveCatalog(conditional);
  await compare.open();
  await expect(compare.suggestion('Loblaws')).toContainText(CONDITION);
});

test('L2-005.4 the ticket stub says an Oakville store it names is outside Mississauga', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.seed(['sobeys-coho-fillet-899', 'fortinos-wester-ross-scottish-2199']);
  await lista.open();
  await expect(lista.stub()).toContainText('at Sobeys (Outside Mississauga) than at Fortinos (Outside Mississauga)');
});

test('L2-035.4 the calculator comparison states the condition of the catch it compares with', async ({ page }) => {
  const home = new HomePage(page);
  const calculator = new Calculator(page);
  await home.serveCatalog(conditional);
  await home.open();
  await calculator.field('Price ($)').fill('10');
  await expect(calculator.versusHero()).toContainText(CONDITION);
});
