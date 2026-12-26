// Traces to: L2-022
import { Directions, type Provider } from '../components/directions.component';
import { Dossier } from '../components/dossier.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { ShellPage } from '../pages/shell.page';

const ORIGIN = 'L5A+4E6,+Mississauga,+ON';
const EXPECTED: [string, Provider, (address: string) => string][] = [
  ['L2-022.1', 'Google Maps', (a) => `https://www.google.com/maps/dir/?api=1&origin=${ORIGIN}&destination=${encodeURIComponent(a)}`],
  ['L2-022.2', 'Apple Maps', (a) => `https://maps.apple.com/?saddr=${ORIGIN}&daddr=${encodeURIComponent(a)}`],
];

for (const [criterion, provider, url] of EXPECTED) {
  test(`${criterion} every store's ${provider} link goes from L5A 4E6 to its address`, async ({ page }) => {
    test.slow();
    const dossier = new Dossier(page);
    const directions = new Directions(page);
    for (const store of catalog.stores) {
      await dossier.open(store.id);
      await expect(directions.link(provider)).toHaveAttribute('href', url(store.address));
    }
  });
}

test('L2-022.3 a map link names the store and provider and opens in a new tab, again and again', async ({ page }) => {
  const dossier = new Dossier(page);
  const directions = new Directions(page);
  await dossier.open('loblaws-port-credit');
  for (const provider of ['Google Maps', 'Apple Maps'] as const) {
    const link = directions.link(provider);
    await expect(link).toHaveAccessibleName(`Directions to Loblaws in ${provider}`);
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAttribute('target', '_blank');
    // Twice: a tab that was closed or blocked leaves a link that works again.
    for (let i = 0; i < 2; i++) {
      const tab = await directions.open(provider);
      expect(tab.url()).toContain('L5A+4E6');
      await tab.close();
      await expect(dossier.named('Loblaws')).toBeVisible();
    }
  }
});

test('L2-022.4 no device location or permission is ever asked for', async ({ page }) => {
  const shell = new ShellPage(page);
  const dossier = new Dossier(page);
  const directions = new Directions(page);
  await shell.watchPermissions();
  await dossier.open('loblaws-port-credit');
  await (await directions.open('Google Maps')).close();
  await (await directions.open('Apple Maps')).close();
  expect(await shell.permissionsAsked()).toEqual([]);
});
