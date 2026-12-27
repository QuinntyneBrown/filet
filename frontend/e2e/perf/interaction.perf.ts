// Traces to: L2-053
import { Connection } from '../components/connection.component';
import { Dossier } from '../components/dossier.component';
import { Leaderboard } from '../components/leaderboard.component';
import { Hero } from '../components/hero.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { InteractionTiming } from '../pages/interaction-timing';
import { ChatPage } from '../pages/chat.page';
import { HomePage } from '../pages/home.page';
import { ShellPage } from '../pages/shell.page';

test('L2-053.1 with 200 offers on a slowed processor, unit, filter, sort and drawer each answer within 200 ms', async ({ page }) => {
  test.slow();
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const units = new UnitSwitcher(page);
  const dossier = new Dossier(page);
  const timing = new InteractionTiming(page);
  await home.serveCatalog((catalog) => {
    const real = [...catalog.offers];
    for (let i = 0; catalog.offers.length < 200; i++) catalog.offers.push({ ...real[i % real.length], id: `${real[i % real.length].id}-copy-${i}` });
  });
  await timing.observe();
  await home.open();
  await board.drawn();
  await home.throttleCpu(4);

  const measured: Record<string, number> = {};
  measured['unit'] = await timing.of(() => units.choose('$/lb'));
  measured['sort'] = await timing.of(() => board.sortBy('Highest Il Taglio'));
  measured['filter'] = await timing.of(() => timing.filterByFirstSpecies());
  measured['drawer'] = await timing.of(async () => {
    await board.openStore(board.ranked().filter({ visible: true }).first());
    await expect(dossier.root()).toBeVisible();
  });
  console.log('interaction to next paint, ms', measured);
  for (const [name, milliseconds] of Object.entries(measured)) expect(milliseconds, name).toBeLessThanOrEqual(200);
});

// Traces to: L2-053
test('L2-053.2 the catch renders while the radar, comparator and guide code and every image are held back', async ({ page }) => {
  const shell = new ShellPage(page);
  const hero = new Hero(page);
  const held = await shell.holdBelowTheFold();
  await shell.openWithoutWaiting('/');
  await expect(hero.title()).toHaveText('Catch of the Week');
  await expect(hero.mainPrice()).toHaveText('$19.58');
  expect(held()).toBeGreaterThan(0);
});

// Traces to: L2-053.2, L2-046.4, L2-061.1
for (const [link, heading, marker] of [
  ['Guide', 'At the fish counter', 'At the fish counter'],
  ['Chat', 'Ask filet.', 'Ask about salmon'],
]) {
  test(`L2-053.2 the ${link.toLowerCase()} is fetched only when it is asked for before idle`, async ({ page }) => {
    const shell = new ShellPage(page);
    const connection = new Connection(page);
    await connection.holdIdleWork();
    const scripts = shell.watchScripts();
    await shell.open('/');
    await expect(shell.heading()).toBeVisible();
    await expect.poll(async () => (await Promise.all(scripts)).some((script) => script.includes(marker))).toBe(false);
    const before = scripts.length;
    await shell.follow(link);
    await expect(shell.heading()).toHaveText(heading);
    await expect.poll(async () => (await Promise.all(scripts.slice(before))).some((script) => script.includes(marker))).toBe(true);
    await expect(connection.preloaded()).toHaveCount(0);
    await connection.releaseIdleWork();
    await connection.ready();
  });
}

test('L2-053.2 after idle both Chat and Guide are ready without another script request', async ({ page, guards }) => {
  const shell = new ShellPage(page);
  const chat = new ChatPage(page);
  const connection = new Connection(page);
  const scripts = shell.watchScripts();
  await shell.open('/');
  await connection.ready();
  const cached = await Promise.all(scripts);
  expect(cached.some(script => script.includes('At the fish counter'))).toBe(true);
  expect(cached.some(script => script.includes('Ask about salmon'))).toBe(true);
  const unexpected = connection.watchOfflineRequests();
  guards.allowMessages.push('ERR_INTERNET_DISCONNECTED');
  await connection.goOffline();
  await shell.follow('Chat');
  await expect(chat.question()).toBeEditable();
  await shell.follow('Guide');
  await expect(shell.heading()).toHaveText('At the fish counter');
  expect(scripts).toHaveLength(cached.length);
  expect(unexpected).toEqual([]);
});
