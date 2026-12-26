import { test, expect } from '@playwright/test';
import { GuidePage } from '../pages/guide-page.mjs';
import { NotFoundPage } from '../pages/not-found-page.mjs';
import { NotificationsPage } from '../pages/notifications-page.mjs';
import { LeaderboardPage } from '../pages/leaderboard-page.mjs';
import { HomePage } from '../pages/home-page.mjs';
import { Dialog } from '../components/dialog.mjs';

// Traces to: L2-028
test('the guide reaches every topic from its contents and leads to the calculator', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.goto();
  const names = ['Atlantic', 'Coho', 'Sockeye', 'Chinook (King)', 'Steelhead', 'Sashimi-grade', 'Whole dressed', 'Smoked and lox', 'Frozen packs'];
  await expect(guide.topics).toHaveText(names);
  for (const name of names) await expect(guide.topicHeading(name)).toBeVisible();
  await guide.topics.filter({ hasText: 'Frozen packs' }).click();
  await expect(guide.topicHeading('Frozen packs')).toBeInViewport();
  await expect(guide.main).toContainText('Oncorhynchus mykiss');
  await expect(guide.fishDrawing).toBeVisible();
  for (const figure of ['$17.59', '$19.58', '$39.97', '$48.48', 'No current price']) await expect(guide.cuts).toContainText(figure);
  await guide.tryCalculator.click();
  await expect(guide.heading).toContainText('Truth Calculator');
});

// Traces to: L2-009, L2-030
test('the guide restates its cut prices per pound and warns when the data is stale', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.goto();
  await guide.units.choose('$/lb');
  await expect(guide.cuts).toContainText('$8.88');
  await expect(guide.cuts).toContainText('per lb');
  await guide.goto('stale');
  await expect(guide.staleBanner).toContainText('last verified on Dec 24, 2026');
});

// Traces to: L2-029, L2-047
test('a proof opens from a leaderboard row, keeps focus and gives it back', async ({ page }) => {
  const board = new LeaderboardPage(page);
  const proof = new Dialog(page, 'Where this price came from');
  await board.goto('row-open');
  await board.proofButton.click();
  await expect(proof.root).toContainText('$19.58');
  await expect(proof.close).toBeFocused();
  expect(await proof.tabStaysInside(8)).toBe(true);
  expect(await proof.tabStaysInside(8, 'Shift+Tab')).toBe(true);
  expect(await board.behindIsInert()).toBe(true);
  await page.keyboard.press('Escape');
  await expect(board.proofButton).toBeFocused();
});

// Traces to: L2-029, L2-030
test('each price source state says what is different about that price', async ({ page }) => {
  const proof = new Dialog(page, 'Where this price came from');
  const board = new LeaderboardPage(page);
  const says = {
    default: ['Ends tonight', 'We kept a screenshot.'],
    'no-proof-image': ['No proof image.', '$33.05'],
    'member-price': ['Members only.', '$35.00'],
    anomaly: ['Online anomaly.', 'not ranked or scored'],
    expired: ['Expired Dec 21', 'Do not expect this price.'],
  };
  for (const [state, words] of Object.entries(says)) {
    await board.open(`dialogs/price-source/${state}.html`);
    for (const word of words) await expect(proof.root).toContainText(word);
    const source = proof.root.getByRole('link', { name: 'Open the source' });
    await expect(source).toHaveAttribute('target', '_blank');
    await expect(source).toHaveAttribute('rel', 'noopener noreferrer');
  }
});

// Traces to: L2-020, L2-027, L2-037
test('each missing address names what is missing and leads back', async ({ page }) => {
  const missing = new NotFoundPage(page);
  for (const [state, title, way, lands] of [
    ['default', 'Page not found', 'Go to the prices', /Catch of the Week/],
    ['store', 'Store not found', 'See all stores', /radar/i],
    ['offer', 'Offer not found', 'See current offers', /leaderboard/i],
  ]) {
    await missing.goto(state);
    await expect(missing.title).toHaveText(title);
    await missing.wayOut.filter({ hasText: way }).click();
    await expect(missing.title).toContainText(lands);
  }
});

// Traces to: L2-004, L2-024, L2-026, L2-027, L2-046, L2-047
test('every toast is announced, can be dismissed and clears with Escape', async ({ page }) => {
  const notes = new NotificationsPage(page);
  const says = {
    success: 'Added to La Mia Lista.', info: 'Removed from La Mia Lista.', 'compare-added': 'Added to compare.',
    warning: 'Compare up to 3 offers.', danger: 'holds 30 offers', copied: 'Copied.',
    'back-online': 'You are back online.', 'deal-lapsed': 'A flyer just ended.',
  };
  for (const [state, words] of Object.entries(says)) {
    await notes.toast(state);
    await expect(notes.toasts.region).toContainText(words);
    await notes.toasts.dismiss.click();
    await expect(notes.toasts.all).toHaveCount(0);
  }
  await notes.toast('stacked');
  await expect(notes.toasts.all).toHaveCount(3);
  await page.keyboard.press('Escape');
  await expect(notes.toasts.all).toHaveCount(0);
});

// Traces to: L2-024, L2-026
test('a toast action goes where it says, and Undo brings the line back', async ({ page }) => {
  const notes = new NotificationsPage(page);
  for (const [state, action, lands] of [['success', 'View', /La Mia Lista/], ['info', 'Undo', /La Mia Lista/], ['compare-added', 'Compare', /Compare/]]) {
    await notes.toast(state);
    await notes.toasts.action(action).click();
    await expect(notes.heading).toContainText(lands);
  }
});

// Traces to: L2-030, L2-040, L2-041, L2-045, L2-046
test('banners state what happened and only the dismissible ones close', async ({ page }) => {
  const notes = new NotificationsPage(page);
  for (const [state, words, closes] of [
    ['warning', 'You are offline.', false],
    ['stale', 'These prices need checking.', false],
    ['storage', 'Your choices will not be saved.', true],
    ['info', 'Some saved choices were reset.', true],
    ['invalid-record', '1 offer could not be shown.', true],
    ['dropped-ids', '1 saved offer is gone.', true],
  ]) {
    await notes.bannerState(state);
    await expect(notes.banner).toContainText(words);
    await expect(notes.hero).toBeVisible();
    await expect(notes.dismissNotice).toHaveCount(closes ? 1 : 0);
    if (closes) {
      await notes.dismissNotice.click();
      await expect(notes.banner).toHaveCount(0);
      await expect(notes.heading).toBeFocused();
    }
  }
});

// Traces to: L2-038, L2-046
test('a load that cannot show prices shows none, checks a sticker and recovers', async ({ page }) => {
  const home = new HomePage(page);
  for (const [state, title, button] of [
    ['offline-at-load', 'No signal at the banco', 'Retry'],
    ['catalog-version-error', 'The prices moved on', 'Fetch the current list'],
  ]) {
    await home.goto(state);
    await expect(home.heading).toHaveText(title);
    await expect(home.offers).toHaveCount(0);
    await home.checkSticker('8.88');
    await expect(home.sum).toContainText('$19.58');
    await home.checkSticker('8,88');
    await expect(home.sum).toContainText('Use digits and a point');
    await home.main.getByRole('link', { name: button }).click();
    await expect(home.heading).toHaveText('Catch of the Week');
  }
});

// Traces to: L2-040, L2-041, L2-045, L2-046
test('a loaded page stays usable under each warning', async ({ page }) => {
  const home = new HomePage(page);
  for (const [state, words] of [
    ['offline-after-load', 'You are offline.'],
    ['invalid-record', '1 offer could not be shown.'],
    ['storage-unavailable', 'Your choices will not be saved.'],
    ['storage-reset', 'Some saved choices were reset.'],
  ]) {
    await home.goto(state);
    await expect(home.page.locator('.banner')).toContainText(words);
    await expect(home.hero).toContainText('$19.58');
  }
});

// Traces to: L2-047
test('the home focus frame shows its rings, then hands focus to the keyboard', async ({ page }) => {
  const home = new HomePage(page);
  await home.goto('focus-rings');
  await expect(home.skipLink).toBeInViewport();
  await expect(home.storeDossier).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(home.skipLink).not.toBeInViewport();
});

// Traces to: L2-048, L2-050
test('a success toast is drawn in the good colours, not as a plain notice', async ({ page }) => {
  const notes = new NotificationsPage(page);
  await notes.toast('info');
  const plain = await notes.toasts.all.evaluate((el) => getComputedStyle(el).backgroundColor);
  await notes.toast('success');
  await expect(notes.toasts.all).not.toHaveCSS('background-color', plain);
});
