// Traces to: L2-053
import { Dossier } from '../components/dossier.component';
import { Leaderboard } from '../components/leaderboard.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { expect, test } from '../fixtures/test';
import { InteractionTiming } from '../pages/interaction-timing';
import { HomePage } from '../pages/home.page';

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
