// Traces to: L2-023
import { Dossier } from '../components/dossier.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { Radar } from '../components/radar.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

test('L2-023.1 every drive and transit time is the catalog range followed by "(estimate)"', async ({ page }) => {
  const hero = new Hero(page);
  const dossier = new Dossier(page);
  await new HomePage(page).open();
  await expect(hero.drive()).toHaveText('8–11 min drive (estimate)');
  const store = catalog.stores.find((s: any) => s.id === 'freshco-hurontario');
  await dossier.open(store.id);
  await expect(dossier.fact('Drive')).toContainText(`${store.driveMin.min}–${store.driveMin.max} min (estimate)`);
  await expect(dossier.fact('Transit')).toContainText(`${store.transitMin.min}–${store.transitMin.max} min (or ${store.walkNote}) (estimate)`);
});

test('L2-023.2 distances in rows and dossiers are driving kilometres to two decimals, never called straight-line', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  await home.open();
  await board.drawn();
  const distances = await board.distances();
  expect(distances.length).toBeGreaterThan(40);
  for (const text of distances) expect(text).toMatch(/· \d+\.\d\d km$/);
  const loblaws = board.offer('loblaws-fresh-atlantic-fillet-888');
  await expect(loblaws).toContainText('4.00 km');
  await board.more(loblaws).click();
  await expect(board.detail(loblaws)).toContainText('4.00 km drive');
  await expect(board.root()).not.toContainText(/straight.line/i);
});

test('L2-023.3 the radar says its own distances are straight-line, and its list gives road distance and estimates', async ({ page }) => {
  const radar = new Radar(page);
  await new HomePage(page).open();
  await radar.show();
  await expect(radar.root()).toContainText('Rings are straight-line distance; list distances are by road.');
  const freshco = radar.rows().filter({ hasText: 'FreshCo' });
  await expect(freshco).toContainText('1.50 km');
  await expect(freshco).toContainText('3–5 min drive (estimate)');
  await expect(freshco).not.toContainText(/straight-line/);
  await expect(radar.marker('FreshCo')).toHaveAccessibleName(/km straight-line/);
});
