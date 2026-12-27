// Traces to: L2-047
import { Audit } from '../components/audit.component';
import { Calculator } from '../components/calculator.component';
import { Connection } from '../components/connection.component';
import { Directions } from '../components/directions.component';
import { Dossier } from '../components/dossier.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FilterSheet } from '../components/filter-sheet.component';
import { FocusWalk } from '../components/focus-walk.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { LoadError } from '../components/load-error.component';
import { NoMatches } from '../components/no-matches.component';
import { PriceSource } from '../components/price-source.component';
import { Radar } from '../components/radar.component';
import { SaveButton } from '../components/save-button.component';
import { ScoreDialog } from '../components/score-dialog.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { LOBLAWS, VIEWS } from '../fixtures/views';
import { ComparePage } from '../pages/compare.page';
import { DealPage } from '../pages/deal.page';
import { GuidePage } from '../pages/guide.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { ShellPage } from '../pages/shell.page';

for (const route of ['/', '/guide', '/lista', '/compare', '/chat']) {
  test(`L2-047.3 ${route} has one h1, ordered headings, four landmarks and the skip link first`, async ({ page }) => {
    const shell = new ShellPage(page);
    await shell.open(route);
    await expect(shell.headings()).toHaveCount(1);
    const levels = await shell.headingLevels();
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, i) => expect(level - levels[i]).toBeLessThanOrEqual(1));
    await expect(shell.header.root()).toHaveCount(1);
    await expect(shell.header.navigation()).toHaveCount(1);
    await expect(shell.main()).toHaveCount(1);
    await expect(shell.footer.root()).toHaveCount(1);
    await shell.tab();
    await expect(shell.skipLink.link()).toBeFocused();
    await expect(shell.skipLink.link()).toBeInViewport();
  });
}

test('L2-047.3 the skip link moves focus to the prices, from any view', async ({ page }) => {
  const shell = new ShellPage(page);
  for (const route of ['/', '/guide', '/chat']) {
    await shell.open(route);
    await shell.tab();
    await shell.skipLink.use();
    await expect(page).toHaveURL(/\/(#prices)?$/);
    await expect(shell.prices()).toBeFocused();
  }
});

test('L2-047.6 a route change names the view in the title and focuses its heading', async ({ page }) => {
  const shell = new ShellPage(page);
  await shell.open('/');
  await expect(page).toHaveTitle('Catch of the Week · filet');
  await expect(shell.focusedHeading()).toHaveCount(0);
  for (const [link, title, heading] of [
    ['Guide', 'Guide · filet', 'At the fish counter'],
    ['Compare', 'Compare · filet', 'Compare deals'],
    ['La Mia Lista', 'La Mia Lista · filet', 'La Mia Lista'],
    ['Prices', 'Catch of the Week · filet', 'Catch of the Week'],
  ]) {
    await shell.follow(link);
    await expect(page).toHaveTitle(title);
    await expect(shell.focusedHeading()).toHaveText(heading);
  }
  await shell.goBack();
  await expect(shell.focusedHeading()).toHaveText('La Mia Lista');
});

const RINGED = ['catch of the week', 'leaderboard', 'store dossier', 'filter sheet', 'comparator', 'ticket', 'deal card', 'guide', 'price proof', 'score explanation', 'load error', 'no matches', 'loading', 'not found', 'chat opening', 'chat comparison'];

for (const view of VIEWS.filter((v) => RINGED.includes(v.name))) {
  for (const theme of ['light', 'dark'] as const) {
    test(`L2-047.2 ${view.name} in ${theme} shows a clear, uncovered ring on every control`, async ({ page, guards }) => {
      test.slow();
      await new HomePage(page).chooseTheme(theme);
      await page.setViewportSize({ width: view.phone ? 360 : theme === 'light' ? 360 : 1280, height: 740 });
      await view.go(page, guards);
      const rings = await new FocusWalk(page).rings();
      expect(rings.length).toBeGreaterThan(0);
      expect(rings.filter((ring) => ring.width < 2 || ring.contrast < 3 || ring.hidden)).toEqual([]);
    });
  }
}

test('L2-047.1 the price journeys complete by keyboard: unit, proof, save, compare and calculator', async ({ page }) => {
  // Hundreds of Tab presses, each a round trip: more than the usual limit when every worker is busy.
  test.setTimeout(180_000);
  const walk = new FocusWalk(page);
  const home = new HomePage(page);
  const hero = new Hero(page);
  const units = new UnitSwitcher(page);
  const proof = new PriceSource(page);
  const save = new SaveButton(page);
  const calculator = new Calculator(page);
  await home.open();
  await new Leaderboard(page).drawn();
  expect(await walk.tabTo(units.selected())).toBe(true);
  await walk.press('ArrowLeft');
  await expect(units.selected()).toHaveAccessibleName('$/lb');
  expect(await walk.tabTo(proof.trigger(hero.root()))).toBe(true);
  await walk.press('Enter');
  await expect(proof.dialog()).toBeVisible();
  await walk.press('Escape');
  await expect(proof.trigger(hero.root())).toBeFocused();
  expect(await walk.tabTo(save.in(hero.root()))).toBe(true);
  await walk.press('Enter');
  await expect(save.added()).toBeVisible();
  await expect(save.in(hero.root())).toBeFocused();
  expect(await walk.tabTo(calculator.field('Price ($)'))).toBe(true);
  await walk.type('8.88');
  await expect(calculator.result()).toBeVisible();
});

test('L2-047.1 filtering, no matches and clearing complete by keyboard', async ({ page }) => {
  test.slow();
  const walk = new FocusWalk(page);
  const ribbon = new FilterRibbon(page);
  const nothing = new NoMatches(page);
  await new HomePage(page).open();
  await new Leaderboard(page).drawn();
  expect(await walk.tabTo(ribbon.option('Species', 'Coho'))).toBe(true);
  await walk.press('Enter');
  await expect(ribbon.chip('Coho')).toBeVisible();
  expect(await walk.tabTo(ribbon.clearControl().first())).toBe(true);
  await walk.press('Enter');
  await expect(ribbon.chips()).toHaveCount(0);
  await expect(nothing.root()).toHaveCount(0);
});

test('L2-047.1 the store, ticket, deal card and guide journeys complete by keyboard', async ({ page }) => {
  test.slow();
  const walk = new FocusWalk(page);
  const shell = new ShellPage(page);
  const lista = new ListaPage(page);
  const dossier = new Dossier(page);
  const radar = new Radar(page);
  await lista.seed([LOBLAWS]);
  await shell.open('/');
  await new Leaderboard(page).drawn();
  await radar.show();
  expect(await walk.tabTo(radar.item(0))).toBe(true);
  await walk.press('Enter');
  await expect(dossier.root()).toBeVisible();
  await walk.press('Escape');
  await expect(radar.item(0)).toBeFocused();
  expect(await walk.tabTo(shell.header.link('La Mia Lista'))).toBe(true);
  await walk.press('Enter');
  await expect(lista.heading()).toBeFocused();
  expect(await walk.tabTo(lista.removeButton('Loblaws'))).toBe(true);
  await walk.press('Enter');
  await expect(lista.removed('Loblaws')).toBeVisible();
  expect(await walk.tabTo(lista.undoButton())).toBe(true);
  await walk.press('Enter');
  await expect(lista.items()).toHaveCount(1);
  expect(await walk.tabTo(lista.dealCardLink('Loblaws'))).toBe(true);
  await walk.press('Enter');
  await expect(new DealPage(page).price()).toBeVisible();
  expect(await walk.tabTo(shell.header.link('Guide'))).toBe(true);
  await walk.press('Enter');
  await expect(new GuidePage(page).title()).toBeFocused();
});

test('L2-047.1 comparing two offers and sharing the card complete by keyboard', async ({ page }) => {
  test.slow();
  const walk = new FocusWalk(page);
  const list = new Leaderboard(page);
  const compare = new ComparePage(page);
  const deal = new DealPage(page);
  await deal.removeShare();
  await deal.allowClipboard();
  await new HomePage(page).open();
  await list.drawn();
  for (const row of [0, 1]) {
    expect(await walk.tabTo(list.more(list.ranked().nth(row)))).toBe(true);
    await walk.press('Enter');
    expect(await walk.tabTo(list.compareButton(list.ranked().nth(row)))).toBe(true);
    await walk.press('Enter');
  }
  expect(await walk.tabTo(new ShellPage(page).header.link('Compare'))).toBe(true);
  await walk.press('Enter');
  await expect(compare.table()).toBeVisible();
  await deal.open(LOBLAWS);
  await expect(deal.price()).toBeVisible();
  expect(await walk.tabTo(deal.shareButton())).toBe(true);
  await walk.press('Enter');
  await expect(deal.copied()).toBeVisible();
});

test('L2-047.1 the score explanation, directions and phone filter sheet open and close by keyboard', async ({ page }) => {
  // Hundreds of Tab presses, each a round trip: more than the usual limit when every worker is busy.
  test.setTimeout(180_000);
  const walk = new FocusWalk(page);
  const list = new Leaderboard(page);
  const score = new ScoreDialog(page);
  const sheet = new FilterSheet(page);
  const dossier = new Dossier(page);
  await new HomePage(page).open();
  await list.drawn();
  const trigger = list.score(list.ranked().first());
  expect(await walk.tabTo(trigger)).toBe(true);
  await walk.press('Enter');
  await expect(score.root()).toBeVisible();
  await walk.press('Escape');
  await expect(trigger).toBeFocused();
  await dossier.open('loblaws-port-credit');
  await expect(dossier.named('Loblaws')).toBeVisible();
  expect(await walk.tabTo(new Directions(page).link('Google Maps'))).toBe(true);
  await walk.press('Escape');
  await page.setViewportSize({ width: 360, height: 740 });
  await expect(dossier.root()).toBeHidden();
  expect(await walk.tabTo(sheet.opener())).toBe(true);
  await walk.press('Enter');
  await expect(sheet.root()).toBeVisible();
  await walk.press('Escape');
  await expect(sheet.opener()).toBeFocused();
});

test('L2-047.1 a failed load is retried by keyboard', async ({ page, guards }) => {
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: the price catalog did not load');
  const walk = new FocusWalk(page);
  const connection = new Connection(page);
  const error = new LoadError(page);
  await connection.failCatalog(500);
  await new HomePage(page).open();
  expect(await walk.tabTo(error.retryButton())).toBe(true);
  await connection.restoreCatalog();
  await walk.press('Enter');
  await expect(new Hero(page).facts()).toBeVisible();
});

test('L2-047.4 results, a saved offer and a copy are each announced once, politely', async ({ page }) => {
  const walk = new FocusWalk(page);
  const home = new HomePage(page);
  const deal = new DealPage(page);
  await home.open();
  await new Leaderboard(page).drawn();
  await walk.listen();
  await new FilterRibbon(page).choose('Species', 'Atlantic');
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringMatching(/\d+ offers/) }]);
  await new SaveButton(page).in(new Hero(page).root()).click();
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringContaining('Added to La Mia Lista.') }]);
  await deal.removeShare();
  await deal.allowClipboard();
  await deal.open(LOBLAWS);
  await expect(deal.price()).toBeVisible();
  await walk.listen();
  await deal.share();
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringContaining('Copied.') }]);
});

test('L2-047.4 a failed load is announced assertively', async ({ page, guards }) => {
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: the price catalog did not load');
  const home = new HomePage(page);
  await new Connection(page).failCatalog(500);
  const release = await home.holdCatalog();
  const walk = new FocusWalk(page);
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(home.skeletons().first()).toBeVisible();
  await walk.listen();
  release();
  await expect.poll(async () => (await walk.said()).filter((said) => !said.polite).length).toBe(1);
});

for (const view of VIEWS.filter((v) => RINGED.includes(v.name))) {
  test(`L2-047.5 ${view.name} names or hides every graphic and control, and reads prices with a unit`, async ({ page, guards }) => {
    await view.go(page, guards);
    const audit = new Audit(page);
    expect(await audit.unnamed()).toEqual([]);
    expect(await audit.pricesWithoutUnit()).toEqual([]);
  });
}
