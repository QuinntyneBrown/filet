// Traces to: L2-006
import { Leaderboard } from '../components/leaderboard.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const RANK_1 = 'freshpalace-salmon-steak-798';
const ANOMALY = 'foodbasics-online-skinless-fillet-599-anomaly';
const SHEET = 'angelos-smoked-atlantic-slices-13';
const UNWEIGHED = 'angelos-wild-smoked-sockeye-1899';

const open = async (home: HomePage, board: Leaderboard) => {
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
};

test('L2-006.2 offers are ranked by price per kg, and equal prices share a rank that the next one skips', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  const first = board.ranked().first();
  await expect(first).toContainText('Fresh Palace Supermarket');
  await expect(first).toContainText('Cheapest per kg');
  await expect(board.rank(first)).toHaveText('Rank 1');
  await expect(board.amount(first)).toHaveText('$17.59');
  await expect(first).toContainText('per kg');
  await expect(first).toContainText('Advertised $7.98 per lb');
  await expect(first).toContainText('$2.99 for a 170g serving');
  await expect(first).toContainText('Ends tonight');
  await expect(first).toContainText('Verified Dec 24');
  await expect(first).toContainText('7.33 km');
  await expect(board.sourceLink(first)).toHaveAttribute('href', /^https:\/\/flipp\.com/);

  const ranking = await board.ranking();
  expect(ranking.length).toBeGreaterThan(40);
  ranking.forEach(({ rank, price }, index) => {
    if (index === 0) return;
    const previous = ranking[index - 1];
    expect(price).toBeGreaterThanOrEqual(previous.price);
    expect(rank).toBe(price === previous.price ? previous.rank : index + 1);
  });
  expect(ranking.filter((r) => r.rank === 3).length).toBeGreaterThan(1);
  await expect(board.offer('a1-frozen-portions-5lb-3998')).toContainText('A1 Cash + Carry Mississauga Kennedy', { useInnerText: true });
});

test('L2-006.3 the online anomaly is listed with its reason and no rank', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  await expect(board.unrankedHeading()).toBeVisible();
  const row = board.offer(ANOMALY);
  await expect(row).toContainText('Online anomaly — confirm in store');
  await expect(board.rank(row)).toHaveText('Unranked');
  await expect(board.unranked()).toHaveCount(3);
  await expect(board.score(row)).toHaveCount(0);
  await expect(board.notRatedReason(row)).toHaveText('Not rated: the online price is an unconfirmed anomaly');
});

// Traces to: L2-006
test('L2-006.1 a ranked row carries every field, saying so when origin and harvest are unknown', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  const row = board.offer('walmart-coho-side-897');
  await expect(board.rank(row)).toHaveText(/^Rank \d+\s*$/);
  for (const field of ['Walmart Supercentre', 'Coho side', 'fresh', 'Unspecified harvest', 'km', 'Advertised $', '170g serving', 'Verified Dec 24', 'Ends tonight']) {
    await expect(row).toContainText(field);
  }
  await expect(board.price(row)).toContainText('per kg');
  await expect(board.scoreNumber(row)).toHaveText(/^\d{1,3}$/);
  await expect(board.sourceLink(row)).toHaveAttribute('href', /^https:/);
  await board.more(row).click();
  for (const field of ['Coho Salmon Side', 'Origin: Not stated', 'Unspecified harvest']) await expect(board.detail(row)).toContainText(field);
});

test('L2-006.4 sheet and unweighed offers show the advertised price, the reason and no unit price or rank', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  for (const [id, price, unit] of [[SHEET, '$13.00', 'sheet'], [UNWEIGHED, '$18.99', 'pkg']]) {
    const row = board.offer(id);
    await expect(row).toContainText('Weight varies — check counter label');
    await expect(row).toContainText(`Advertised ${price} per ${unit}`);
    await expect(board.amount(row)).toHaveText(price);
    await expect(row).toContainText('as sold');
    await expect(row).not.toContainText('per kg');
    await expect(row).not.toContainText('170g');
    await expect(board.rank(row)).toHaveText('Unranked');
  }
});

test('L2-006.5 steelhead is badged as a trout, and an unconfirmed species says so', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  const unconfirmed = board.offer('oceans-dom-smoked-400g-1999');
  await expect(unconfirmed).toContainText('Steelhead (trout family)');
  await expect(unconfirmed).toContainText('Species not confirmed');
  const confirmed = board.offer('metro-dom-smoked-steelhead-250g-999');
  await expect(confirmed).toContainText('Steelhead (trout family)');
  await expect(confirmed).not.toContainText('Species not confirmed');
});

test('L2-006.6 below 768px each offer is one card holding what the wider columns hold', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.resize(360);
  await open(home, board);
  const row = board.offer(RANK_1);
  await expect(board.side(row)).toBeHidden();
  await expect(board.detail(row)).toBeHidden();
  await board.more(row).click();
  await expect(board.more(row)).toHaveAttribute('aria-expanded', 'true');
  for (const fact of ['Fresh Salmon Steak', 'Farmed', 'Fresh', 'Origin: Not stated', 'Advertised $7.98 per lb', '$2.99 / 170g', '7.33 km drive', 'Verified on Dec 24, 2026']) {
    await expect(board.detail(row)).toContainText(fact);
  }
  await board.more(row).click();
  await expect(board.detail(row)).toBeHidden();

  for (const width of [768, 1280]) {
    await home.resize(width);
    await expect(board.side(row)).toBeVisible();
    await expect(board.side(row)).toContainText('Advertised $7.98 per lb');
    await expect(board.side(row)).toContainText('$2.99 for a 170g serving');
  }
});

test('L2-006.6 a row opens and closes from the keyboard and keeps focus', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await open(home, board);
  const row = board.offer(RANK_1);
  await board.more(row).focus();
  await page.keyboard.press('Enter');
  await expect(board.detail(row)).toBeVisible();
  await expect(board.more(row)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(board.detail(row)).toBeHidden();
});

test('L2-006.6 tabbing down the cards never leaves the focused control under the tab bar', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.resize(360);
  await open(home, board);
  await board.sourceLink(board.ranked().first()).focus();
  for (let stop = 0; stop < 24; stop++) {
    await page.keyboard.press('Tab');
    expect(await board.focusIsUncovered()).toBe(true);
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-006.6 the ${theme} leaderboard, with a row open, is accessible and never scrolls sideways`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    await home.chooseTheme(theme);
    await open(home, board);
    await board.more(board.offer(RANK_1)).click();
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
