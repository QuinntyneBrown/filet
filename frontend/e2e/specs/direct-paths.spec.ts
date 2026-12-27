// Traces to: L2-037
import { catalog } from '../fixtures/catalog';
import { axeViolations, expect, test } from '../fixtures/test';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

for (const scheme of ['light', 'dark'] as const) {
  test(`L2-037.3 an unknown path shows "Page not found" with a way home (${scheme})`, async ({ page, guards }) => {
    guards.allowStatus.push(404);
    await page.emulateMedia({ colorScheme: scheme });
    await page.setViewportSize({ width: 360, height: 800 });
    const shell = new ShellPage(page);
    const notFound = new NotFoundPage(page);
    const response = await shell.open('/no/such/offer');
    expect(response?.status()).toBe(404);
    await expect(notFound.heading()).toBeVisible();
    expect(await shell.overflowsSideways()).toBe(false);
    expect(await axeViolations(page)).toEqual([]);
    await notFound.goHome();
    await expect(page).toHaveURL(/\/$/);
    await expect(shell.heading()).toHaveText('Catch of the Week');
  });
}

test('L2-037.3 the built route copies answer directly', async ({ page }) => {
  const shell = new ShellPage(page);
  for (const [path, heading] of [['/guide', 'At the fish counter'], ['/lista', 'La Mia Lista'], ['/compare', 'Compare deals'], ['/chat', 'Ask filet.'], ['/deal/loblaws-fresh-atlantic-fillet-888', 'Loblaws']]) {
    const response = await shell.open(path);
    expect(response?.status()).toBe(200);
    await expect(shell.heading()).toHaveText(heading);
  }
});

// Traces to: L2-037
test('L2-037.2 every route, every store and every offer renders its view when requested directly', async ({ page }) => {
  test.setTimeout(300_000);
  const shell = new ShellPage(page);
  const views: [string, string | RegExp][] = [
    ['/', 'Catch of the Week'], ['/guide', 'At the fish counter'], ['/lista', 'La Mia Lista'], ['/compare', 'Compare deals'], ['/chat', 'Ask filet.'],
    ...catalog.offers.map((offer: { id: string }): [string, RegExp] => [`/deal/${offer.id}`, /^(?!Offer not found$).+/]),
  ];
  for (const [path, heading] of views) {
    const response = await shell.open(path);
    expect(response?.status(), path).toBe(200);
    await expect(shell.heading(), path).toHaveText(heading);
  }
  for (const store of catalog.stores as { id: string; name: string }[]) {
    const response = await shell.open(`/store/${store.id}`);
    expect(response?.status(), store.id).toBe(200);
    await expect(shell.storeDrawer(), store.id).toContainText(store.name.split(' (')[0]);
  }
});
