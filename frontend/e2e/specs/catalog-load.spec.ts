import { axeViolations, expect, NOW, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

// Traces to: L2-043
test.describe('loading state', () => {
  test('L2-043.1 skeletons show, the region is busy and loading is announced', async ({ page }) => {
    const home = new HomePage(page);
    await home.waitForeverForCatalog();
    const release = await home.holdCatalog();
    await home.open();
    await expect(home.status()).toHaveText('Loading verified prices');
    await expect(home.skeletons().first()).toBeVisible();
    await expect(home.skeletons()).toHaveCount(2);
    await expect(home.busyRegions().first()).toBeVisible();
    await expect(home.prices()).toHaveCount(0);
    release();
    await expect(home.summary()).toBeVisible();
    await expect(home.skeletons()).toHaveCount(0);
    await expect(home.busyRegions()).toHaveCount(0);
  });

  // The response is held, so the app's load time limit is switched off (L2-046.1 covers it): scans on a busy machine
  // outlast it.
  for (const theme of ['light', 'dark'] as const) {
    test(`L2-043.1 the ${theme} skeletons are accessible and fit 360px and 1280px`, async ({ page }) => {
      const home = new HomePage(page);
      await home.chooseTheme(theme);
      await home.waitForeverForCatalog();
      await home.holdCatalog();
      await home.open();
      for (const width of [360, 1280]) {
        await home.resize(width);
        await expect(home.skeletons()).toHaveCount(2);
        expect(await axeViolations(page)).toEqual([]);
        expect(await home.overflowsSideways()).toBe(false);
      }
    });
  }

  test('L2-043.3 skeletons do not animate with reduced motion', async ({ page }) => {
    const home = new HomePage(page);
    await home.reduceMotion();
    await home.waitForeverForCatalog();
    const release = await home.holdCatalog();
    await home.open();
    await expect(home.skeletons().first()).toBeVisible();
    expect(await home.runningAnimations()).toBe(0);
    release();
  });
});

// Traces to: L2-045
test.describe('the loaded catalog', () => {
  test('L2-045.1 one invalid offer is left out, counted in a notice, and the others stay', async ({ page }) => {
    const home = new HomePage(page);
    await home.serveCatalog((catalog) => delete catalog.offers.find((o: any) => o.id === 'sobeys-coho-fillet-899').price);
    await home.open();
    await expect(home.notice()).toHaveText('1 offer could not be shown');
    await expect(home.summary()).toContainText('49 offers current');
  });

  test('L2-032.1 the counts follow the clock: offers lapse after their last Toronto day', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.summary()).toContainText('50 offers current, 3 starting soon, 2 lapsed');
    await expect(home.summary()).toContainText('26 audited stores');
    await expect(home.summary()).toContainText('Verified on Dec 24, 2026');
    await expect(home.notice()).toHaveCount(0);
    await page.clock.setFixedTime(new Date('2027-01-02T12:00:00-05:00'));
    await home.open();
    await expect(home.summary()).not.toContainText('50 offers current');
    await expect(home.summary()).toContainText('0 starting soon');
  });
});

// Traces to: L2-046
test.describe('load failure and retry', () => {
  // The one line the app logs for a failed load is expected here (L2-059.3).
  test.beforeEach(({ guards }) => void guards.allowMessages.push('filet: the price catalog did not load'));
  for (const how of [404, 500, 'abort', 'bad json'] as const) {
    test(`L2-046.1 ${how} shows an error with Retry and no price, and L2-046.2 Retry recovers in place`, async ({ page, guards }) => {
      const home = new HomePage(page);
      guards.allowStatus.push(404, 500);
      guards.allowNetworkFailure = how === 'abort';
      await home.failCatalog(how);
      await home.open();
      await expect(home.alert()).toContainText('The price list failed to load');
      await expect(home.retry()).toBeVisible();
      await expect(home.prices()).toHaveCount(0);
      await expect(home.skeletons()).toHaveCount(0);

      await home.markWindow();
      await home.restoreCatalog();
      await home.retryByKeyboard();
      await expect(home.summary()).toBeVisible();
      await expect(home.focusedHeading()).toHaveText('Catch of the Week');
      expect(await home.stillMarked()).toBe(true);
    });
  }

  test('L2-046.1 no answer within 10 seconds is a failure, and a failed Retry can be tried again', async ({ page }) => {
    const home = new HomePage(page);
    await home.controlTime(NOW);
    await home.failCatalog('silence');
    await home.open();
    await expect(home.skeletons().first()).toBeVisible();
    await home.passTime(10_001);
    await expect(home.alert()).toContainText('The price list failed to load');
    await home.retry().click();
    await expect(home.skeletons().first()).toBeVisible();
    await home.passTime(10_001);
    await expect(home.focusedHeading()).toHaveText('The list didn’t arrive');
    await home.restoreCatalog();
    await home.retry().click();
    await expect(home.summary()).toBeVisible();
  });

  test('L2-046.1 the error view is accessible and fits in both themes', async ({ page, guards }) => {
    const home = new HomePage(page);
    guards.allowStatus.push(500);
    await home.failCatalog(500);
    await home.open();
    await expect(home.retry()).toBeVisible();
    for (const theme of ['light', 'dark'] as const) {
      await home.chooseTheme(theme);
      for (const width of [360, 768, 1280]) {
        await home.resize(width);
        expect(await axeViolations(page)).toEqual([]);
        expect(await home.overflowsSideways()).toBe(false);
      }
    }
  });
});

// Traces to: L2-038
test.describe('catalog version', () => {
  test.beforeEach(({ guards }) => void guards.allowMessages.push('filet: the price catalog did not load'));
  test('L2-038.2 a higher minor version with an extra field loads', async ({ page }) => {
    const home = new HomePage(page);
    await home.serveCatalog((catalog) => {
      catalog.metadata.schemaVersion = '1.9';
      catalog.offers[0].shelfTag = 'new in 1.9';
    });
    await home.open();
    await expect(home.summary()).toContainText('50 offers current');
  });

  test('L2-038.3 another major version shows the load error and no offer, then recovers', async ({ page }) => {
    const home = new HomePage(page);
    await home.serveCatalog((catalog) => (catalog.metadata.schemaVersion = '2.0'));
    await home.open();
    await expect(home.alert()).toContainText('The price list has changed');
    await expect(home.summary()).toHaveCount(0);
    await expect(home.prices()).toHaveCount(0);
    await home.restoreCatalog();
    await home.fetchCurrent().click();
    await expect(home.summary()).toBeVisible();
  });
});

// Traces to: L2-036
test('L2-036.3 the session makes only GET requests for its own files, the catalog among them', async ({ page }) => {
  const home = new HomePage(page);
  const requested = page.waitForRequest(/\/data\/catalog\.[0-9a-f]{8}\.json$/);
  await home.open();
  expect((await requested).method()).toBe('GET');
  await expect(home.summary()).toBeVisible();
});
