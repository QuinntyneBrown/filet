// Traces to: L2-002
import { Hero } from '../components/hero.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

const SOURCE = 'https://flipp.com/en-ca/mississauga-on/item/1060988550-loblaws-weekly-flyer';

const open = async (page: import('@playwright/test').Page) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  await home.open();
  await expect(hero.title()).toBeVisible();
  return { home, hero };
};

test('L2-002.1 the catch shows its price, serving cost, cut and species, drive and proof', async ({ page }) => {
  const { hero } = await open(page);
  await expect(hero.pricePerKg()).toHaveText('$19.58');
  await expect(hero.product()).toContainText('Fresh Atlantic Salmon Fillets (Family Size)');
  await expect(hero.facts()).toContainText('$3.33 / 170g');
  for (const badge of ['Fresh fillet', 'Atlantic', 'Farmed']) await expect(hero.badge(badge)).toBeVisible();
  await expect(hero.drive()).toContainText('8–11 min drive (estimate)');
  await expect(hero.sourceLink()).toContainText('Verified on Dec 24, 2026');
  await expect(hero.sourceLink()).toHaveAttribute('href', SOURCE);
  await expect(hero.sourceLink()).toHaveAttribute('rel', 'noopener noreferrer');
});

test('L2-002.2 in pounds the main price is per lb and the price per kg stays', async ({ page }) => {
  const { hero } = await open(page);
  await new UnitSwitcher(page).choose('$/lb');
  await expect(hero.mainPrice()).toHaveText('$8.88');
  await expect(hero.root()).toContainText('per lb');
  await expect(hero.pricePerKg()).toHaveText('$19.58');
});

for (const size of [{ width: 360, height: 640 }, { width: 1280, height: 720 }]) {
  test(`L2-002.3 at ${size.width}×${size.height} the title, store and price per kg are seen without scrolling`, async ({ page }) => {
    await page.setViewportSize(size);
    const { hero } = await open(page);
    for (const element of [hero.title(), hero.store(), hero.pricePerKg()]) expect(await hero.wholly(element)).toBe(true);
  });
}

for (const [provider, host, from, to] of [
  ['Google Maps', 'www.google.com', 'origin', 'destination'],
  ['Apple Maps', 'maps.apple.com', 'saddr', 'daddr'],
] as const) {
  test(`L2-002.4 ${provider} directions open a new tab from L5A 4E6 to the store's address`, async ({ page }) => {
    const { hero } = await open(page);
    const link = hero.directions(provider);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    const url = await hero.follow(link);
    expect(url.host).toBe(host);
    expect(url.searchParams.get(from)).toBe('L5A 4E6, Mississauga, ON');
    expect(url.searchParams.get(to)).toBe('250 Lakeshore Rd W, Mississauga, ON L5H 1G6');
  });
}

test('L2-002.4 a phone gets directions on the panel itself', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  const { hero } = await open(page);
  const url = await hero.follow(hero.phoneDirections());
  expect(url.searchParams.get('destination')).toBe('250 Lakeshore Rd W, Mississauga, ON L5H 1G6');
});

test('L2-002.5 an offer with no stated origin says so and names none', async ({ page }) => {
  const { hero } = await open(page);
  await expect(hero.product()).toContainText('Origin not stated');
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-002.1 the ${theme} panel with all its facts is accessible and never scrolls sideways`, async ({ page }) => {
    await new HomePage(page).chooseTheme(theme);
    const { home, hero } = await open(page);
    await expect(hero.facts()).toBeVisible();
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}
