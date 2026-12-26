import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page.mjs';

// Traces to: L2-001, L2-002, L2-003, L2-004
test('the hero states the deal, its saving, its countdown and directions', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  for (const text of ['$19.58', 'per kg', 'Loblaws, Port Credit', 'Also at this price: No Frills and Real Canadian Superstore',
    '15.3% below the Mississauga fresh fillet median of $23.13/kg (18 offers)', 'Ends tonight · 12 h 0 min left', '$3.33', 'Origin not stated']) {
    await expect(home.hero).toContainText(text);
  }
  await expect(home.googleMaps()).toHaveAttribute('href', /origin=L5A\+4E6.*destination=250%20Lakeshore/);
  await expect(home.googleMaps()).toHaveAttribute('target', '_blank');
});

// Traces to: L2-001
for (const [state, store, price] of [['christmas-day', 'Food Basics', '$19.80'], ['boxing-day', 'Adonis', '$22.02']]) {
  test(`the ${state} hero names ${store}`, async ({ page }) => {
    const home = new HomePage(page);
    await home.goto(state);
    await expect(home.hero).toContainText(store);
    await expect(home.hero).toContainText(price);
  });
}

// Traces to: L2-001, L2-030
test('with no current deal the hero says so and reveals lapsed offers', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('empty');
  await expect(home.heading).toHaveText('No verified current fresh fillet deal');
  await expect(home.main).toContainText('Dec 24, 2026');
  await expect(home.showLapsed).toBeVisible();
  await home.showLapsed.click();
  await expect(page).toHaveURL(/home\/lapsed-shown\.html/);
  await expect(home.main).toContainText(/Expired Dec \d+/);
});

// Traces to: L2-043, L2-046
test('loading is announced and a failed load recovers with Retry', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('loading');
  await expect(page.getByRole('status').filter({ hasText: 'Loading verified prices' })).toBeAttached();
  await expect(home.main).not.toContainText('$19.58');
  await home.goto('error');
  await expect(home.main).not.toContainText('$19.58');
  await home.retry.click();
  await expect(home.hero).toContainText('$19.58');
});

// Traces to: L2-008, L2-047
test('arrow keys on the unit switch change the unit of every hero price', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto();
  await home.units.focusChecked();
  await page.keyboard.press('ArrowLeft');
  await expect(home.units.option('$/lb')).toBeChecked();
  await expect(home.units.option('$/lb')).toBeFocused();
  await expect(home.hero).toContainText('$8.88');
  await expect(home.hero).toContainText('$19.58');
  await page.keyboard.press('ArrowRight');
  await expect(home.units.option('$/kg')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(home.units.option('$/100g')).toBeChecked();
  await expect(home.hero).toContainText('$1.96');
});

// Traces to: L2-047, L2-042
test('the skip link is first and the theme control names the theme', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('default', '?theme=light');
  await page.keyboard.press('Tab');
  await expect(home.skipLink).toBeFocused();
  await expect(home.themeToggle).toHaveAccessibleName('Theme: light. Switch to dark');
  await home.themeToggle.click();
  await expect(home.themeToggle).toHaveAccessibleName('Theme: dark. Switch to light');
  expect(await home.theme()).toBe('dark');
});

// Traces to: L2-009, L2-010, L2-011, L2-046
test('a failed load checks a sticker price, rejects a comma and recovers', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('error');
  await home.checkSticker('8,88');
  await expect(home.sum).toContainText('Use digits and a point, such as 8.88.');
  await expect(home.stickerPrice).toHaveAttribute('aria-invalid', 'true');
  await expect(home.stickerPrice).toHaveAccessibleDescription(/Use digits and a point/);
  await expect(home.stickerPrice).toBeFocused();
  await home.checkSticker('8.88');
  await expect(home.sum).toContainText('$19.58');
  await expect(home.sum).toContainText('$3.33 for 170 g');
  await expect(home.stickerPrice).toHaveAttribute('aria-invalid', 'false');
  await expect(home.stickerPrice).toBeFocused();
});

// Traces to: L2-004
test('in the last hour the countdown reads in minutes', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('last-hour');
  await expect(home.hero).toContainText('Loblaws, Port Credit');
  await expect(home.hero).toContainText('Ends tonight · 42 min left');
  await expect(home.hero).not.toContainText('12 h 0 min');
});

// Traces to: L2-001, L2-003, L2-004
test('a counter price hero shows its check date, no countdown and no saving claim', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('counter-price');
  for (const text of ["Angelo's Waterfront Seafood Market", '$61.71', 'Counter price · verified Dec 24', 'New Brunswick, Canada', '$10.49']) {
    await expect(home.hero).toContainText(text);
  }
  await expect(home.hero).not.toContainText('left');
  await expect(home.hero).not.toContainText('% less');
  await expect(home.hero).not.toContainText('median');
  await expect(home.googleMaps('Angelo\'s Waterfront Seafood Market')).toHaveAttribute('href', /origin=L5A\+4E6.*destination=3631%20Dixie/);
  await expect(home.main).toContainText('17 offers: 14 ranked, 3 unranked');
  await expect(home.offers.first().getByRole('listitem').first()).toContainText('A1 Cash + Carry');
  await expect(home.offers.filter({ hasText: 'Fresh Palace' })).toHaveCount(0);
});
