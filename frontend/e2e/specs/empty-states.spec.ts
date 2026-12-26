// Traces to: L2-044
import { FilterRibbon } from '../components/filter-ribbon.component';
import { Leaderboard } from '../components/leaderboard.component';
import { NoMatches } from '../components/no-matches.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const matchNothing = async (page: import('@playwright/test').Page) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const ribbon = new FilterRibbon(page);
  const nothing = new NoMatches(page);
  await home.open();
  await expect(board.ranked().first()).toBeVisible();
  await ribbon.choose('Species', 'Coho');
  await ribbon.set('Harvest', 'wild');
  await ribbon.set('Max driving distance', '2');
  return { home, board, ribbon, nothing };
};

test('L2-044.1 filters that match nothing name themselves and offer Clear filters', async ({ page }) => {
  const { board, nothing } = await matchNothing(page);
  await expect(nothing.root()).toContainText('None of the current offers is Coho + Wild + Within 2 km.');
  await expect(nothing.clearControl()).toBeVisible();
  await expect(board.ranked()).toHaveCount(0);
  await expect(board.count()).toContainText('No offers match your filters');
});

test('L2-044.2 Clear filters brings the offers back and moves focus to the results heading', async ({ page }) => {
  const { board, ribbon, nothing } = await matchNothing(page);
  await nothing.clear();
  await expect(nothing.root()).toHaveCount(0);
  await expect(board.count()).toContainText('50 offers');
  await expect(board.heading()).toBeFocused();
  await expect(ribbon.chips()).toHaveCount(0);
});

test('L2-044.1 Change filters moves to the filter controls', async ({ page }) => {
  const { ribbon, nothing } = await matchNothing(page);
  await nothing.change();
  await expect(ribbon.option('Species', 'Atlantic')).toBeFocused();
});

test('L2-044.4 each filter whose removal alone helps is offered with what it would return', async ({ page }) => {
  const { board, ribbon, nothing } = await matchNothing(page);
  await expect(nothing.ways()).toHaveCount(2);
  await expect(nothing.way('Let go of Coho')).toContainText('2 offers, lowest at Food Basics & Pharmacy, 1.8 km');
  await expect(nothing.way('Drive past 2 km')).toContainText('1 offer, at Longo’s, 3.9 km'.replace('’', "'"));
  await nothing.take('Let go of Coho');
  await expect(board.count()).toContainText('2 offers');
  await expect(board.heading()).toBeFocused();
  await expect(ribbon.chips()).toHaveCount(2);
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-044.1 the ${theme} no-match state is accessible and fits`, async ({ page }) => {
    const home = new HomePage(page);
    await home.chooseTheme(theme);
    const { nothing } = await matchNothing(page);
    await expect(nothing.root()).toBeVisible();
    expect(await axeViolations(page)).toEqual([]);
    expect(await home.overflowsSideways()).toBe(false);
  });
}
