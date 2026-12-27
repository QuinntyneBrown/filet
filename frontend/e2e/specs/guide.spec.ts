// Traces to: L2-028
import { axeViolations, expect, test } from '../fixtures/test';
import { GuidePage } from '../pages/guide.page';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

const TOPICS = ['Atlantic', 'Coho', 'Sockeye', 'Chinook (King)', 'Steelhead', 'Sashimi-grade', 'Whole dressed', 'Smoked and lox', 'Frozen packs'];

// Traces to: L2-028
test('L2-028.1 every topic has its own heading, reached from the contents', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.title()).toHaveText('At the fish counter');
  await expect(guide.contents()).toHaveText(TOPICS);
  for (const topic of TOPICS) {
    await guide.follow(topic);
    await expect(guide.topicHeading(topic)).toBeFocused();
    await expect(guide.topicHeading(topic)).toBeInViewport();
    await expect(page).toHaveURL(/\/guide\/?#/);
  }
});

// Traces to: L2-028
test('L2-028.1 a link to one topic opens at it', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open('#frozen');
  await expect(guide.topicHeading('Frozen packs')).toBeInViewport();
});

// Traces to: L2-028
test('L2-028.2 steelhead is named as rainbow trout sold as "Steelhead Salmon"', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.section('Steelhead')).toContainText('rainbow trout (Oncorhynchus mykiss), sold as “Steelhead Salmon”');
});

// Traces to: L2-028
test('L2-028.3 every safety or raw-fish statement links to its named source', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.title()).toHaveText('At the fish counter');
  const statements = await guide.safetyStatements();
  expect(statements.length).toBeGreaterThanOrEqual(5);
  for (const { text, sources } of statements) {
    expect(sources, text).not.toEqual([]);
    expect(sources.join(' '), text).toMatch(/Health Canada|Angelo.s Waterfront/);
  }
});

// Traces to: L2-028
test('L2-028.3 a retailer’s raw-use claim is attributed to the retailer and is not filet’s advice', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  const sashimi = guide.section('Sashimi-grade');
  await expect(sashimi).toContainText('Angelo’s Waterfront states');
  await expect(sashimi).toContainText('within 48 hours of purchase');
  await expect(sashimi).toContainText('That is the retailer’s claim, not filet’s advice.');
});

// Traces to: L2-028
test('L2-028.4 every availability statement carries the date it was verified', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.availability().first()).toBeVisible();
  const statements = await guide.availability().allTextContents();
  expect(statements.length).toBeGreaterThanOrEqual(6);
  for (const statement of statements) expect(statement).toContain('erified Dec 24, 2026');
});

// Traces to: L2-028
test('L2-028.4 the cut chart shows the lowest current fresh price of each cut, and none once lapsed', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.cut('Steak')).toContainText('$17.59');
  await expect(guide.cut('Fillet or side')).toContainText('$19.58');
  await expect(guide.cut('Fillet or side')).toContainText('Loblaws');
  await expect(guide.cut('Whole dressed')).toContainText('No current price');
  await page.clock.setFixedTime(new Date('2027-02-01T12:00:00-05:00'));
  await guide.open();
  await expect(guide.cut('Steak')).toContainText('No current price');
});

// Traces to: L2-030
test('L2-030.1 the guide explains how a price is verified and when a flyer expires', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  const verify = guide.section('How we verify');
  await expect(verify).toContainText('the date we checked it and a link to where we saw it');
  await expect(verify).toContainText('midnight Toronto time');
  await expect(verify).toContainText('after 7 days');
});

for (const theme of ['light', 'dark'] as const) {
  // Traces to: L2-028
  test(`L2-028.5 the ${theme} guide keeps lines within 75 characters, fits and passes axe`, async ({ page }) => {
    const home = new HomePage(page);
    const guide = new GuidePage(page);
    const shell = new ShellPage(page);
    await home.chooseTheme(theme);
    await guide.open();
    await expect(guide.title()).toHaveText('At the fish counter');
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await guide.longestLine(), `${width}px`).toBeLessThanOrEqual(75);
      expect(await shell.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  });
}

// Traces to: L2-028
test('L2-028.1 the whole-fish yield leads on to the Truth Calculator', async ({ page }) => {
  const guide = new GuidePage(page);
  await guide.open();
  await expect(guide.section('Whole dressed')).toContainText('$17.03 per kg of fillet');
  await guide.tryCalculator();
  await expect(guide.calculatorPrice()).toBeFocused();
});

// Traces to: L2-028
test('L2-028.1 the guide still reads when the prices cannot be loaded, and Retry brings them', async ({ page, guards }) => {
  guards.allowStatus.push(500);
  guards.allowMessages.push('filet: the price catalog did not load');
  const home = new HomePage(page);
  const guide = new GuidePage(page);
  await home.failCatalog(500);
  await guide.open();
  await expect(guide.title()).toHaveText('At the fish counter');
  await expect(guide.topicHeading('Steelhead')).toBeVisible();
  await expect(home.alert()).toContainText('could not be loaded');
  await expect(guide.availability()).toHaveCount(0);
  await home.restoreCatalog();
  await home.retry().click();
  await expect(guide.cut('Steak')).toContainText('$17.59');
  await expect(home.alert()).toHaveCount(0);
});
