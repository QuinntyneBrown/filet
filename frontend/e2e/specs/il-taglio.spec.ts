// Traces to: L2-014, L2-015
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Leaderboard } from '../components/leaderboard.component';
import { ScoreDialog } from '../components/score-dialog.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const NOFRILLS = 'nofrills-fresh-atlantic-fillet-888';
const SHEET = 'angelos-smoked-atlantic-slices-13';
const ANOMALY = 'foodbasics-online-skinless-fillet-599-anomaly';
const EXPIRED = 'tnt-atlantic-steak-898-expired-dec21';
const UPCOMING = 'rcss-boxing-portions-113g-450';
const STALE = 'angelos-sushi-grade-atlantic-2799';

test('L2-014.1 the fixture offers show their scores on 2026-12-24', async ({ page }) => {
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  const expected = { [LOBLAWS]: '88', [NOFRILLS]: '88', 'rcss-fresh-atlantic-fillet-888': '87', 'adonis-fresh-atlantic-fillet-999': '69', [STALE]: '47' };
  for (const [id, score] of Object.entries(expected)) await expect(board.scoreNumber(board.offer(id))).toHaveText(score);
});

test('L2-014.2 the Food Basics fillet shows 90 on 2026-12-25', async ({ page }) => {
  const board = new Leaderboard(page);
  await page.clock.setFixedTime(new Date('2026-12-25T12:00:00-05:00'));
  await new HomePage(page).open();
  await expect(board.scoreNumber(board.offer('foodbasics-fresh-atlantic-fillet-898'))).toHaveText('90');
});

test('L2-014.4 expired, stale, upcoming, unweighed and anomaly offers read Not rated with the reason', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.serveCatalog((catalog) => {
    catalog.offers.find((offer: { id: string }) => offer.id === STALE).verifiedAt = '2026-12-10T10:00:00-05:00';
  });
  await home.open();
  // Traces to: L2-033 (criterion 6): a flyer that has not started is listed only under Starting soon.
  await expect(board.ranked().first()).toBeVisible();
  await expect(board.offer(UPCOMING)).toHaveCount(0);
  await board.showLapsed();
  await board.showUpcoming();
  await expect(board.upcoming()).toHaveCount(3);
  await expect(board.upcoming().first()).toContainText('Starts Dec');
  for (const [id, reason] of [
    [EXPIRED, 'the flyer has expired'],
    [STALE, 'the price is stale'],
    [UPCOMING, 'the flyer has not started'],
    [SHEET, 'no package weight is published'],
    [ANOMALY, 'the online price is an unconfirmed anomaly'],
  ]) {
    const row = board.offer(id);
    await expect(board.notRatedReason(row)).toHaveText(`Not rated: ${reason}`);
    await expect(board.notRated(row)).toBeVisible();
    await expect(board.score(row)).toHaveCount(0);
  }
});

test('L2-014.4 Not rated opens its explanation, and Done returns to the row', async ({ page }) => {
  const board = new Leaderboard(page);
  const dialog = new ScoreDialog(page);
  await new HomePage(page).open();
  const row = board.offer(SHEET);
  await board.explainNotRated(row);
  await expect(dialog.root()).toContainText('This offer has no score because no package weight is published.');
  await expect(dialog.components()).toHaveCount(0);
  await dialog.done();
  await expect(dialog.root()).toHaveCount(0);
  await expect(board.notRated(row)).toBeFocused();
});

test('L2-015.1 sorted by value, Loblaws precedes No Frills, and price order returns', async ({ page }) => {
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  const byPrice = await board.rankedIds();
  await board.sortBy('Highest Il Taglio');
  await expect(board.ranked().first()).toContainText('Top Il Taglio score');
  await expect(board.rank(board.ranked().first())).toHaveText('Rank 1');
  await expect(board.rank(board.ranked().nth(1))).toHaveText('Rank 2');
  const byValue = await board.rankedIds();
  expect(byValue.indexOf(LOBLAWS)).toBeLessThan(byValue.indexOf(NOFRILLS));
  expect([...byValue].sort()).toEqual([...byPrice].sort());
  const scores = await board.scores();
  const inOrder = byValue.map((id) => scores[id]);
  expect(inOrder).toEqual([...inOrder].sort((a, b) => b - a));
  await expect(board.unranked()).toHaveCount(3);
  await board.sortBy('Lowest $/kg');
  await expect(board.ranked().first()).toContainText('Cheapest per kg');
  expect(await board.rankedIds()).toEqual(byPrice);
});

test('L2-015.1 at 360px the dock sorts by value and back', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.resize(360);
  await home.open();
  await expect(board.sortControl()).toBeHidden();
  await expect(board.dockSort('Cheapest')).toHaveAttribute('aria-pressed', 'true');
  await board.dockSort('Il Taglio').click();
  await expect(board.dockSort('Il Taglio')).toHaveAttribute('aria-pressed', 'true');
  await expect(board.dockSort('Il Taglio')).toBeFocused();
  await expect(board.ranked().first()).toContainText('Top Il Taglio score');
  const ids = await board.rankedIds();
  expect(ids.indexOf(LOBLAWS)).toBeLessThan(ids.indexOf(NOFRILLS));
  await board.dockSort('Cheapest').click();
  await expect(board.ranked().first()).toContainText('Cheapest per kg');
});

test('L2-015.3 How this is scored shows the four weights and component values, and Escape restores focus', async ({ page }) => {
  const board = new Leaderboard(page);
  const dialog = new ScoreDialog(page);
  await new HomePage(page).open();
  const row = board.offer(LOBLAWS);
  await board.score(row).focus();
  await page.keyboard.press('Enter');
  await expect(dialog.root()).toContainText('Fresh Atlantic Salmon Fillets (Family Size), Loblaws');
  await expect(dialog.total()).toHaveText('88 / 100');
  await expect(dialog.weights()).toHaveText(['45%', '25%', '15%', '15%']);
  await expect(dialog.components()).toHaveText(['95', '72.5', '80', '100']);
  for (const why of ['Beats 18 of 20 other offers of its kind, 2 tied', 'Atlantic, fillet', '4.00 km drive from L5A 4E6', 'Verified today']) {
    await expect(dialog.root()).toContainText(why);
  }
  await expect(dialog.closeButton()).toBeFocused();
  await dialog.escape();
  await expect(dialog.root()).toHaveCount(0);
  await expect(board.score(row)).toBeFocused();
  await board.explainScore(row);
  await dialog.close();
  await expect(board.score(row)).toBeFocused();
});

// Traces to: L2-012 (criterion 3)
test('L2-012.3 filters change no score', async ({ page }) => {
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  await new HomePage(page).open();
  const before = await board.scores();
  for (const apply of [() => ribbon.choose('Species', 'Atlantic'), () => ribbon.set('Max driving distance', '5')]) {
    await apply();
    await expect(ribbon.chips().first()).toBeVisible();
    const after = await board.scores();
    expect(Object.keys(after).length).toBeLessThan(Object.keys(before).length);
    for (const [id, score] of Object.entries(after)) expect(score, id).toBe(before[id]);
  }
});

test('L2-015.4 the unit changes no score', async ({ page }) => {
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  await new HomePage(page).open();
  const before = await board.scores();
  expect(Object.keys(before)).toHaveLength(47);
  for (const [unit, price] of [['$/lb', '$8.88'], ['$/100g', '$1.96']] as const) {
    await units.choose(unit);
    await expect(board.amount(board.offer(LOBLAWS))).toHaveText(price);
    expect(await board.scores()).toEqual(before);
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-015.1 the ${theme} value sort and unrated rows are accessible and fit`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    await home.chooseTheme(theme);
    await home.open();
    await board.sortBy('Highest Il Taglio');
    await board.showLapsed();
    await board.showUpcoming();
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });

  test(`L2-015.3 the ${theme} score dialogs are accessible and fit`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    const dialog = new ScoreDialog(page);
    await home.chooseTheme(theme);
    await home.open();
    for (const [id, explain] of [[LOBLAWS, 'explainScore'], [SHEET, 'explainNotRated']] as const) {
      await board[explain](board.offer(id));
      await expect(dialog.root()).toBeVisible();
      for (const width of [360, 1280]) {
        await home.resize(width);
        expect(await axeViolations(page)).toEqual([]);
        expect(await home.overflowsSideways()).toBe(false);
      }
      await dialog.escape();
      await expect(dialog.root()).toHaveCount(0);
    }
  });
}
