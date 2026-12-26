import { test, expect } from '@playwright/test';
import { RadarPage } from '../pages/radar-page.mjs';

// Traces to: L2-019, L2-023
test('the radar and its list show all 26 stores, north up and labelled straight-line', async ({ page }) => {
  const radar = new RadarPage(page);
  await radar.goto();
  await expect(radar.pins).toHaveCount(26);
  await expect(radar.rows).toHaveCount(26);
  await expect(radar.radarNote).toBeVisible();
  await expect(radar.storeInList('Loblaws')).toContainText('4.00 km');
  await expect(radar.storeInList('Loblaws')).toContainText('(estimate)');
  expect((await radar.pinOffset('Sobeys')).x).toBeLessThan(0);
});

// Traces to: L2-019, L2-020
for (const how of ['list by pointer', 'list by Enter', 'pin by Space']) {
  test(`a dossier opens from the ${how} and hands focus back on Escape`, async ({ page }) => {
    const radar = new RadarPage(page);
    await radar.goto();
    const opener = how.startsWith('pin') ? radar.pin('Loblaws') : radar.storeInList('Loblaws');
    if (how.endsWith('pointer')) await opener.click();
    else { await opener.focus(); await page.keyboard.press(how.endsWith('Space') ? ' ' : 'Enter'); }
    const dossier = radar.dossier('Loblaws');
    await expect(dossier.root).toBeVisible();
    await expect(dossier.close).toBeFocused();
    expect(await radar.behindIsInert()).toBe(true);
    expect(await dossier.tabStaysInside(40)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(dossier.root).toHaveCount(0);
    await expect(opener).toBeFocused();
  });
}

// Traces to: L2-020
test('the backdrop closes the dossier, which is a side drawer on wide screens and a bottom sheet on phones', async ({ page }) => {
  const radar = new RadarPage(page);
  await radar.gotoDossier();
  const dossier = radar.dossier('Loblaws');
  const wide = await dossier.root.boundingBox();
  expect(wide.x + wide.width).toBeCloseTo(1280, 0);
  expect(wide.height).toBeCloseTo(800, 0);
  await radar.clickBackdrop();
  await expect(dossier.root).toHaveCount(0);
  await page.setViewportSize({ width: 360, height: 800 });
  await radar.gotoDossier();
  await expect.poll(async () => { const box = await dossier.root.boundingBox(); return [box.width, Math.round(box.y + box.height)]; }).toEqual([360, 800]);
});

// Traces to: L2-021, L2-022, L2-023
test('the dossier states hours, estimates, offers and both map links without guessing', async ({ page }) => {
  const radar = new RadarPage(page);
  await radar.gotoDossier();
  const loblaws = radar.dossier('Loblaws').root;
  await expect(loblaws).toContainText('Regular hours');
  await expect(loblaws).toContainText('Verified on Dec 24');
  await expect(loblaws).toContainText('(estimate)');
  await expect(loblaws).not.toContainText('Open now');
  for (const [name, host] of [['Google Maps', 'https://www.google.com/maps/dir/'], ['Apple Maps', 'https://maps.apple.com/']]) {
    const link = loblaws.getByRole('link', { name: new RegExp(`Loblaws.*${name}`) });
    expect(await link.getAttribute('href')).toContain(host);
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
  await radar.gotoDossier('hours-not-published');
  await expect(page.getByRole('dialog')).toContainText('Not published — call the store');
  await radar.gotoDossier('no-price');
  await expect(page.getByRole('dialog')).toContainText('No verified price');
  await radar.gotoDossier('starting-soon');
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Starting soon' })).toBeVisible();
  await radar.gotoDossier('expired');
  await expect(page.getByRole('dialog').getByRole('heading', { name: 'Expired or stale' })).toBeVisible();
  await radar.gotoDossier('loading');
  await expect(page.getByRole('dialog').getByRole('status')).toContainText('Loading verified prices');
});

// Traces to: L2-043, L2-046, L2-047
test('loading is announced and a failed radar recovers with Try again', async ({ page }) => {
  const radar = new RadarPage(page);
  await radar.goto('loading');
  await expect(radar.busy).toContainText('Loading verified prices');
  await radar.goto('error');
  await expect(radar.alert).toContainText('The radar could not be drawn.');
  await radar.retry.click();
  await expect(radar.pins).toHaveCount(26);
  await radar.goto('focus-rings');
  await expect(radar.pins.nth(1)).toHaveCSS('outline-style', 'solid');
});

// Traces to: L2-009
test('the unit switch carries the radar into dollars per pound', async ({ page }) => {
  const radar = new RadarPage(page);
  await radar.goto();
  await radar.units.choose('$/lb');
  await expect(radar.storeInList('Loblaws')).toContainText('per lb');
});
