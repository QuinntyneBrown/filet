// Traces to: L2-055
import { Directions } from '../components/directions.component';
import { Dossier } from '../components/dossier.component';
import { Leaderboard } from '../components/leaderboard.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { visitEverything } from '../fixtures/journeys';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

// The fixture's request guard fails any test that leaves the site or sends more than a GET.
test('L2-055.1 a full session makes no third-party request and sets no cookie', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  await visitEverything(shell, new NotFoundPage(page));
  expect(guards.foreignRequests).toEqual([]);
  expect(await shell.cookies()).toEqual([]);
});

test('L2-055.3 no browser permission is requested', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const shell = new ShellPage(page);
  await shell.watchPermissions();
  await visitEverything(shell, new NotFoundPage(page), async () => {
    expect(await shell.permissionsAsked()).toEqual([]);
  });
});

test('L2-055.2 every external link has rel set and carries no visitor data', async ({ page }) => {
  const dossier = new Dossier(page);
  const directions = new Directions(page);
  const sources = new Set([...catalog.offers.map((o: any) => o.sourceUrl), ...catalog.stores.flatMap((s: any) => s.sourceUrls)].filter(Boolean).map((url: string) => new URL(url).href));
  await dossier.open('loblaws-port-credit');
  await expect(directions.link('Google Maps')).toBeVisible();
  await new Leaderboard(page).drawn();
  const links = await directions.externalLinks();
  expect(links.length).toBeGreaterThan(20);
  for (const { href, rel } of links) {
    expect(rel.split(' '), href).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
    const url = new URL(href);
    const map = url.host === 'www.google.com' ? ['api', 'origin', 'destination'] : url.host === 'maps.apple.com' ? ['saddr', 'daddr'] : null;
    if (map) expect([...url.searchParams.keys()], href).toEqual(map);
    else expect(sources.has(href), `${href} is not a catalog source`).toBe(true);
  }
});
