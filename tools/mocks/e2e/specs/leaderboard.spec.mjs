import { test, expect } from '@playwright/test';
import { LeaderboardPage } from '../pages/leaderboard-page.mjs';

// Traces to: L2-005, L2-006
test('the leaderboard lists 47 ranked and 3 unranked offers', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await expect(board.heading).toHaveText('Salmon price leaderboard');
  await expect(board.main).toContainText('50 offers: 47 ranked, 3 unranked');
  await expect(board.rows).toHaveCount(50);
  await expect(board.rows.first()).toContainText('Fresh Palace');
  await expect(board.rows.first()).toContainText('$17.59');
});

// Traces to: L2-008, L2-009
for (const [state, price] of [['unit-lb', '$7.98'], ['unit-100g', '$1.76']]) {
  test(`the ${state} board shows the first price in that unit`, async ({ page }) => {
    const board = new LeaderboardPage(page);
    await board.goto(state);
    await expect(board.rows.first()).toContainText(price);
  });
}

// Traces to: L2-018, L2-047
test('the filter sheet traps focus and Escape returns to the Filters control', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.filtersButton.press('Enter');
  await expect(board.filterSheet.root).toBeVisible();
  expect(await board.filterSheet.containsFocus()).toBe(true);
  expect(await board.behindIsInert()).toBe(true);
  expect(await board.filterSheet.tabStaysInside(30)).toBe(true);
  expect(await board.filterSheet.tabStaysInside(5, 'Shift+Tab')).toBe(true);
  await page.keyboard.press('Escape');
  await expect(board.filterSheet.root).toHaveCount(0);
  await expect(board.filtersButton).toBeFocused();
});

// Traces to: L2-015
test('a score opens its explanation and Close returns to that score', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.firstScore.click();
  await expect(board.scoring.root).toBeVisible();
  for (const weight of ['45%', '25%', '15%']) await expect(board.scoring.root).toContainText(weight);
  expect(await board.scoring.containsFocus()).toBe(true);
  expect(await board.scoring.tabStaysInside(6)).toBe(true);
  await board.scoring.close.click();
  await expect(board.firstScore).toBeFocused();
});

// Traces to: L2-006, L2-047
test('a row opens its details and closes again, keeping focus', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.firstMore.press('Enter');
  await expect(board.rows.first()).toContainText('Farmed · Fresh · Origin: Not stated');
  await expect(board.firstLess).toBeFocused();
  await board.firstLess.press('Enter');
  await expect(board.firstMore).toBeFocused();
});

// Traces to: L2-016, L2-044
test('a filter with no matches can be cleared', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('no-results');
  await expect(board.main).toContainText('No offers match your filters');
  await board.clearFilters.first().click();
  await expect(board.rows).toHaveCount(50);
  await board.goto('filtered');
  await expect(board.main).toContainText('5 offers');
  await board.removeCoho.first().click();
  await expect(board.rows).toHaveCount(50);
});

// Traces to: L2-030, L2-043, L2-044, L2-046
test('expired, loading, empty and failed boards say what happened', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.showExpired.click();
  await expect(board.main).toContainText('Expired Dec 20');
  await board.goto('loading');
  await expect(board.busy.first()).toBeAttached();
  await board.goto('empty');
  await expect(board.main).toContainText('Dec 24, 2026');
  await expect(board.main).not.toContainText('$17.59');
  await board.goto('error');
  await board.retry.click();
  await expect(board.rows).toHaveCount(50);
});

// Traces to: L2-047
test('the focus-rings mock draws rings on the unit switch, sort and row action', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('focus-rings');
  await expect(board.units.option('$/kg')).toHaveCSS('outline-style', 'solid');
  await expect(board.firstMore).toHaveCSS('outline-style', 'solid');
});

// Traces to: L2-048
test('the score on the salmon row stays readable in the dark theme', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('default', '?theme=dark');
  expect(await board.contrast(board.firstScore)).toBeGreaterThanOrEqual(4.5);
});

// Traces to: L2-016, L2-044
test('the applied harvest and distance filters show in their controls', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('no-results');
  await expect(board.harvest).toHaveValue('Wild');
  await expect(board.distance).toHaveValue('2');
  await board.open('dialogs/filter-sheet/no-matches.html');
  await expect(board.filterSheet.root.getByLabel('Harvest')).toHaveValue('Wild');
  await expect(board.filterSheet.root.getByLabel('Max driving distance')).toHaveValue('2');
});

// Traces to: L2-016
test('a choice with no offers is disabled', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('empty');
  await expect(board.cohoChip).toBeDisabled();
});

// Traces to: L2-015, L2-017
test('sorting by Il Taglio from the keyboard reorders the same offers and keeps focus', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.sortSelect.focus();
  await board.sortSelect.selectOption({ label: 'Highest Il Taglio' });
  await expect(board.sortSelect).toHaveValue('value');
  await expect(board.sortSelect).toBeFocused();
  await expect(board.rows.first()).toContainText('Top Il Taglio score');
  await expect(board.rows.first()).toContainText('Loblaws');
  expect(await board.position('Loblaws')).toBeLessThan(await board.position("Vito's No Frills"));
  await expect(board.rows).toHaveCount(50);
  await expect(board.rows.nth(1)).toContainText("Vito's No Frills");
});

// Traces to: L2-017, L2-018, L2-047
test('the phone dock sorts by closest drive and back to cheapest', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.sortOption('Closest').press('Space');
  await expect(board.sortOption('Closest')).toHaveAttribute('aria-pressed', 'true');
  await expect(board.sortOption('Closest')).toBeFocused();
  await expect(board.rows.first()).toContainText('Closest drive');
  await expect(board.rows.first()).toContainText('Food Basics');
  await expect(board.rows.first()).toContainText('$19.80');
  await expect(board.rows).toHaveCount(50);
  await board.sortOption('Cheapest').press('Enter');
  await expect(board.rows.first()).toContainText('Fresh Palace');
});

// Traces to: L2-017
test('sorting by highest price puts the most expensive offer first, by ribbon and by dock', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await board.sortSelect.focus();
  await board.sortSelect.selectOption({ label: 'Highest $/kg' });
  await expect(board.sortSelect).toHaveValue('price-high');
  await expect(board.rows.first()).toContainText('Highest per kg');
  await expect(board.rows.first()).toContainText('$100.00');
  await expect(board.rows).toHaveCount(50);
  await page.setViewportSize({ width: 360, height: 800 });
  await board.goto();
  await board.sortOption('Priciest').press('Enter');
  await expect(board.sortOption('Priciest')).toHaveAttribute('aria-pressed', 'true');
  await expect(board.rows.first()).toContainText('$100.00');
});

// Traces to: L2-044
test('clearing filters moves focus to the results heading', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto('no-results');
  await board.clearFilters.first().press('Enter');
  await expect(board.rows).toHaveCount(50);
  await expect(board.resultsHeading).toBeFocused();
});
