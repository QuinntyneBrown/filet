import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page.mjs';
import { NotificationsPage } from '../pages/notifications-page.mjs';
import { LeaderboardPage } from '../pages/leaderboard-page.mjs';
import { GalleryPage } from '../pages/gallery-page.mjs';

const priced = ['default', 'unit-lb', 'unit-100g', 'christmas-day', 'boxing-day', 'last-hour', 'counter-price',
  'empty', 'lapsed-shown', 'offline-after-load', 'invalid-record', 'storage-unavailable', 'storage-reset', 'focus-rings'];

// Traces to: L2-007, L2-014, L2-019
test('every priced home state carries the store radar and the Truth Calculator', async ({ page }) => {
  const home = new HomePage(page);
  for (const state of priced) {
    await home.goto(state);
    await expect(home.radarStores, state).toHaveCount(26);
    await expect(home.calculator, state).toBeVisible();
  }
});

// Traces to: L2-029, L2-046
test('a home state with no verified prices draws neither the radar nor the calculator', async ({ page }) => {
  const home = new HomePage(page);
  for (const state of ['loading', 'error']) {
    await home.goto(state);
    await expect(home.main, state).toBeVisible();
    await expect(home.radar, state).toHaveCount(0);
    await expect(home.calculator, state).toHaveCount(0);
  }
});

// Traces to: L2-014
test('the calculator on the home page opens the worked example', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.calculator.getByLabel('The price is').selectOption('pack');
  await home.calculatorPrice.fill('4.99');
  await home.calculator.getByLabel(/weight/i).fill('113');
  await home.calculatorPrice.press('Enter');
  await expect(page).toHaveURL(/pages\/calculator\/result-pack\.html/);
});

// Traces to: L2-023, L2-047
test('a dossier opened from the home page closes back to it', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.storeDossier.click();
  await expect(page).toHaveURL(/dialogs\/dossier\//);
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/pages\/home\/default\.html/);
  await expect(home.storeDossier).toBeFocused();
});

// Traces to: L2-046
test('a notification is shown over the hero alone, as the locked frame draws it', async ({ page }) => {
  const notes = new NotificationsPage(page);
  for (const [kind, state] of [['toast', 'success'], ['banner', 'storage']]) {
    await notes.open(`notifications/${kind}/${state}.html`);
    await expect(notes.hero).toBeVisible();
    await expect(notes.main.getByRole('region')).toHaveCount(1);
  }
});

// Traces to: L2-047
test('no visible button in any mock does nothing', async ({ page }) => {
  test.setTimeout(240_000);
  const gallery = new GalleryPage(page);
  const dead = [];
  for (const file of gallery.files()) {
    await gallery.open(file);
    for (const name of await gallery.deadButtons()) dead.push(`${file}: ${name}`);
  }
  expect(dead).toEqual([]);
});

// Traces to: L2-023, L2-029, L2-047
test('a row store and a proof open by keyboard, and Escape returns to the control', async ({ page }) => {
  const board = new LeaderboardPage(page);
  for (const [control, lands] of [[board.storeButton('Fresh Palace Supermarket'), /dialogs\/dossier\//], [board.proofButton, /dialogs\/price-source\//]]) {
    await board.goto('row-open');
    await control.press('Enter');
    await expect(page).toHaveURL(lands);
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/pages\/leaderboard\/row-open\.html/);
    await expect(control).toBeFocused();
  }
});

// Traces to: L2-026, L2-027, L2-037
test('header links, row actions and removals lead to the screen or state they name', async ({ page }) => {
  const gallery = new GalleryPage(page);
  for (const [file, button, lands] of [
    ['pages/home/default.html', 'Guide', /pages\/guide\//],
    ['pages/home/default.html', 'Compare', /pages\/compare\//],
    ['pages/lista/default.html', 'Remove Loblaws from La Mia Lista', /removed-undo/],
    ['pages/compare/default.html', 'Remove Loblaws from comparison', /compare\/two/],
    ['pages/leaderboard/no-results.html', 'Change filters', /filter-sheet/],
  ]) {
    await gallery.open(file);
    await gallery.button(button).press('Enter');
    await expect(page, `${file} ${button}`).toHaveURL(lands);
  }
});

// Traces to: L2-005.2, L2-007.1, L2-009.6
test('the wording the requirements name is on the screen', async ({ page }) => {
  const board = new LeaderboardPage(page);
  await board.goto();
  await expect(board.unpriced.filter({ hasText: 'No verified price' })).toHaveCount(7);
  for (const row of await board.unpriced.filter({ hasText: 'No verified price' }).all()) {
    await row.getByText('Audit note').click();
    await expect(row.locator('details p')).not.toBeEmpty();
  }
  await board.open('pages/radar/default.html');
  await expect(board.main).toContainText('26 audited stores, 24 in Mississauga and 2 in Oakville');
  await board.open('dialogs/price-source/default.html');
  await expect(page.getByRole('dialog')).toContainText('Printed on flyer: $19.58/kg');
});
