// Traces to: L2-019
import { Dossier, StoreNotFound } from '../components/dossier.component';
import { Radar } from '../components/radar.component';
import { catalog } from '../fixtures/catalog';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const nameOf = (store: any) => store.name.replace(/\s*\(.*\)$/, '');

async function openRadar(home: HomePage, radar: Radar) {
  await home.open();
  await radar.show();
}

test('L2-019.1 all 26 audited stores are plotted, and unpriced and Oakville stores differ by shape and name', async ({ page }) => {
  const radar = new Radar(page);
  await openRadar(new HomePage(page), radar);
  await expect(radar.markers()).toHaveCount(26);
  await expect(radar.rows()).toHaveCount(26);
  expect(await radar.shape('FreshCo')).toBe('path dashed');
  expect(await radar.shape('Sobeys')).toBe('rect');
  expect(await radar.shape('Farm Boy')).toBe('circle');
  expect(await radar.shape('Loblaws')).toBe('circle double');
  await expect(radar.marker('FreshCo')).toHaveAccessibleName(/no current price/);
  await expect(radar.marker('Sobeys')).toHaveAccessibleName(/outside Mississauga/);
  await expect(radar.rows().filter({ hasText: 'FreshCo' })).toContainText('No current price');
  await expect(radar.rows().filter({ hasText: 'Sobeys' })).toContainText('Outside Mississauga');
});

for (const [how, activate] of [
  ['pointer', (l: any) => l.click()],
  ['Enter', (l: any) => l.press('Enter')],
  ['Space', (l: any) => l.press(' ')],
] as const) {
  test(`L2-019.3 ${how} on a marker or a list item opens that store's dossier and closing returns there`, async ({ page }) => {
    const radar = new Radar(page);
    const dossier = new Dossier(page);
    await openRadar(new HomePage(page), radar);
    for (const control of [radar.marker('Farm Boy'), radar.itemFor('Farm Boy')]) {
      await activate(control);
      await expect(dossier.named('Farm Boy')).toBeVisible();
      await dossier.escape();
      await expect(dossier.root()).toHaveCount(0);
      await expect(control).toBeFocused();
    }
  });
}

test('L2-019.4 at 360px every store opens from the list and every marker is big enough to hit', async ({ page }) => {
  test.slow();
  const radar = new Radar(page);
  const dossier = new Dossier(page);
  const home = new HomePage(page);
  await home.resize(360);
  await openRadar(home, radar);
  for (const marker of await radar.markers().all()) {
    const box = (await marker.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(24);
  }
  const byRoad = [...catalog.stores].sort((a: any, b: any) => a.drivingKm - b.drivingKm || a.id.localeCompare(b.id));
  for (const [index, store] of byRoad.entries()) {
    await radar.item(index).click();
    await expect(dossier.named(nameOf(store))).toBeVisible();
    await dossier.close();
    await expect(dossier.root()).toHaveCount(0);
  }
  expect(await home.overflowsSideways()).toBe(false);
});

test('L2-019.5 using the radar makes no request outside the site', async ({ page, guards }) => {
  const radar = new Radar(page);
  const dossier = new Dossier(page);
  const home = new HomePage(page);
  const requests = home.watchRequests();
  await openRadar(home, radar);
  await radar.marker('Farm Boy').click();
  await expect(dossier.root()).toBeVisible();
  await dossier.close();
  expect(requests.length).toBeGreaterThan(0);
  expect(guards.foreignRequests).toEqual([]);
});

test('L2-007.2 the radar lists the note on a store that was left off, with its catalog text', async ({ page }) => {
  const radar = new Radar(page);
  await openRadar(new HomePage(page), radar);
  await expect(radar.excluded()).toContainText(catalog.notes.find((n: any) => n.id === 'fu-yao-supermarket').text);
});

test('L2-020.5 "See all stores" from an unknown store lands on the store list', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const radar = new Radar(page);
  await new Dossier(page).open('unknown');
  await new StoreNotFound(page).allStores().click();
  await expect(radar.heading()).toBeFocused();
  await expect(radar.heading()).toBeInViewport();
});

for (const scheme of ['light', 'dark'] as const) {
  test(`L2-019.1 the radar has no accessibility violation and no sideways scroll (${scheme})`, async ({ page }) => {
    const home = new HomePage(page);
    const radar = new Radar(page);
    await home.chooseTheme(scheme);
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      await openRadar(home, radar);
      expect(await home.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
    }
  });
}
