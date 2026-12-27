// Clauses of acceptance criteria that no other spec asserted (#059).
// Traces to: L2-005, L2-006, L2-008, L2-009, L2-018, L2-022, L2-023, L2-027, L2-044, L2-047, L2-049, L2-055, L2-056, L2-059
import { Calculator } from '../components/calculator.component';
import { Dossier } from '../components/dossier.component';
import { FilterRibbon } from '../components/filter-ribbon.component';
import { FilterSheet } from '../components/filter-sheet.component';
import { FocusWalk } from '../components/focus-walk.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { Radar } from '../components/radar.component';
import { ScoreDialog } from '../components/score-dialog.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { UnpricedStores } from '../components/unpriced-stores.component';
import { catalog } from '../fixtures/catalog';
import { expect, test } from '../fixtures/test';
import { ChatPage } from '../pages/chat.page';
import { ComparePage } from '../pages/compare.page';
import { DealPage } from '../pages/deal.page';
import { GuidePage } from '../pages/guide.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';
import { ShellPage } from '../pages/shell.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';
const PHONE = { width: 360, height: 740 };
const store = (id: string) => catalog.stores.find((s: { id: string }) => s.id === id);

test('L2-006.6 L2-051.2 on a phone the offers are one column of cards', async ({ page }) => {
  await page.setViewportSize(PHONE);
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  await board.drawn();
  const boxes = await Promise.all([0, 1, 2, 3].map(async (i) => (await board.ranked().nth(i).boundingBox())!));
  expect(new Set(boxes.map((box) => Math.round(box.x))).size).toBe(1);
  boxes.slice(1).forEach((box, i) => expect(box.y).toBeGreaterThanOrEqual(boxes[i].y + boxes[i].height - 1));
});

test('L2-018.1 L2-051.2 on a phone the filters rise from the bottom edge, full width', async ({ page }) => {
  await page.setViewportSize(PHONE);
  const sheet = new FilterSheet(page);
  await new HomePage(page).open();
  await sheet.open();
  await expect.poll(async () => {
    const box = (await sheet.root().boundingBox())!;
    const inner = (await sheet.panel().boundingBox())!;
    return [Math.round(inner.x), Math.round(inner.width), Math.round(inner.y + inner.height), Math.round(box.width)];
  }).toEqual([0, PHONE.width, PHONE.height, PHONE.width]);
});

for (const [quick, chip] of [['Fillet or side', 'Fillet or side'], ['Within 5 km', 'Within 5 km'], ['Fresh', 'Fresh'], ['Wild', 'Wild'], ['Coho', 'Coho'], ['Smoked', 'Smoked']]) {
  test(`L2-018.5 the quick filter ${quick} turns its filter on and off again`, async ({ page }) => {
    await page.setViewportSize(PHONE);
    const ribbon = new FilterRibbon(page);
    const board = new Leaderboard(page);
    await new HomePage(page).open();
    await board.drawn();
    await ribbon.quick(quick).click();
    await expect(ribbon.chip(chip)).toBeVisible();
    await expect(ribbon.quick(quick)).toHaveAttribute('aria-pressed', 'true');
    await expect(board.count()).not.toContainText('50 offers');
    await ribbon.quick(quick).click();
    await expect(ribbon.chips()).toHaveCount(0);
    await expect(board.count()).toContainText('50 offers');
  });
}

test("L2-005.2 an unpriced store shows the audit's own note", async ({ page }) => {
  await new HomePage(page).open();
  await expect(new UnpricedStores(page).entry('FreshCo')).toContainText(catalog.stores.find((s: any) => s.name.startsWith('FreshCo')).auditNote);
});

test('L2-022.1 L2-022.3 the radar links are map directions to the store, opened apart and named', async ({ page }) => {
  const radar = new Radar(page);
  await new HomePage(page).open();
  await radar.show();
  const link = radar.rows().filter({ hasText: 'Loblaws' }).first().getByRole('link', { name: /^Directions to Loblaws in Google Maps$/ });
  const href = new URL((await link.getAttribute('href'))!);
  expect(href.origin + href.pathname).toBe('https://www.google.com/maps/dir/');
  expect(href.searchParams.get('origin')).toBe('L5A 4E6, Mississauga, ON');
  expect(href.searchParams.get('destination')).toBe(store('loblaws-port-credit').address);
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

test('L2-008.2 a dossier prices in the chosen unit and names it', async ({ page }) => {
  const dossier = new Dossier(page);
  const units = new UnitSwitcher(page);
  await new HomePage(page).open();
  await units.choose('$/lb');
  await dossier.open('loblaws-port-credit');
  await expect(dossier.offer(LOBLAWS)).toContainText('$8.88');
  await expect(dossier.offer(LOBLAWS)).toContainText('per lb');
});

test('L2-008.5 the score and the countdown use tabular figures', async ({ page }) => {
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  await board.drawn();
  await expect(board.scoreNumber(board.ranked().first())).toHaveCSS('font-variant-numeric', /tabular-nums/);
  await expect(new Hero(page).countdown()).toHaveCSS('font-variant-numeric', /tabular-nums/);
});

test('L2-023.1 a compared drive time is followed by "(estimate)"', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.seed([LOBLAWS, ADONIS]);
  await compare.open();
  await expect(compare.value('drive', LOBLAWS)).toHaveText('8–11 min (estimate)');
});

test('L2-027.3 with no clipboard at all the text is shown ready to copy by hand', async ({ page }) => {
  const deal = new DealPage(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined });
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
  });
  await deal.open(LOBLAWS);
  await deal.share();
  await expect(deal.manualText()).toBeVisible();
});

test('L2-047.3 L2-047.6 a deal card, a dossier and a missing page name themselves and keep the structure', async ({ page, guards }) => {
  const shell = new ShellPage(page);
  guards.allowStatus.push(404);
  for (const [route, title] of [[`/deal/${LOBLAWS}`, /^Deal card · filet$/], ['/store/loblaws-port-credit', /Loblaws.* · filet$/], ['/no-such-page', /Page not found · filet$/]] as const) {
    await shell.open(route);
    await expect(page).toHaveTitle(title);
    await expect(shell.main()).toHaveCount(1);
    await expect(shell.header.root()).toHaveCount(1);
    await expect(shell.footer.root()).toHaveCount(1);
    await expect(shell.headings()).toHaveCount(1);
  }
});

test('L2-047.5 every price in the proof dialog names its unit', async ({ page }) => {
  const board = new Leaderboard(page);
  await new HomePage(page).open();
  await board.proof(board.offer(LOBLAWS)).click();
  await expect(board.dialog()).toContainText(/\$8\.88 per lb/);
});

test('L2-049.1 with reduced motion no drawer, dialog or card moves', async ({ page }) => {
  const home = new HomePage(page);
  const dossier = new Dossier(page);
  const board = new Leaderboard(page);
  await home.reduceMotion();
  await dossier.open('loblaws-port-credit');
  await expect(dossier.root()).toBeVisible();
  expect(await home.runningAnimations()).toBe(0);
  await new DealPage(page).open(LOBLAWS);
  expect(await home.runningAnimations()).toBe(0);
  await home.open();
  await board.score(board.ranked().first()).click();
  await expect(new ScoreDialog(page).root()).toBeVisible();
  expect(await home.runningAnimations()).toBe(0);
});

test('L2-055.2 every outside link on the guide, comparator, ticket and deal card is cut loose and carries no visitor data', async ({ page }) => {
  const shell = new ShellPage(page);
  const compare = new ComparePage(page);
  const lista = new ListaPage(page);
  await compare.seed([LOBLAWS, ADONIS]);
  await lista.seed([LOBLAWS]);
  for (const route of ['/guide', '/compare', '/lista', `/deal/${LOBLAWS}`]) {
    await shell.open(route);
    await expect(shell.outsideLinks().first()).toBeAttached();
    expect(await shell.unsafeOutsideLinks(), route).toEqual([]);
  }
});

test('L2-056.2 a hostile store address shows not found and runs nothing', async ({ page, guards }) => {
  const dossier = new Dossier(page);
  const calculator = new Calculator(page);
  const dialogs = calculator.watchDialogs();
  // No page was built for it, so a static host answers 404 with the application.
  guards.allowStatus.push(404);
  await dossier.open('%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E');
  await expect(page.getByRole('heading', { name: 'Store not found' })).toBeVisible();
  expect(dialogs).toEqual([]);
});

test('L2-056.4 a store source that is not https is never a link', async ({ page }) => {
  const dossier = new Dossier(page);
  await new HomePage(page).serveCatalog((served) => {
    served.stores.find((s: any) => s.id === 'loblaws-port-credit').sourceUrls = ['javascript:alert(1)', 'http://example.com/', 'https://example.com/ok'];
  });
  await dossier.open('loblaws-port-credit');
  await expect(dossier.storeSources()).toHaveCount(1);
  await expect(dossier.storeSources()).toHaveAttribute('href', 'https://example.com/ok');
});

for (const how of ['silence', 'bad json'] as const) {
  test(`L2-059.3 a catalog load that fails by ${how} logs one message naming it`, async ({ page, guards }) => {
    const home = new HomePage(page);
    const said: string[] = [];
    page.on('console', (message) => said.push(message.text()));
    guards.allowMessages.push('filet: the price catalog did not load');
    await home.controlTime(new Date('2026-12-24T12:00:00-05:00'));
    await home.failCatalog(how);
    await home.open();
    if (how === 'silence') {
      await expect(home.busyRegions().first()).toBeAttached();
      await home.passTime(10_001);
    }
    await expect(home.retry()).toBeVisible();
    expect(said.filter((text) => text.startsWith('filet:'))).toEqual([expect.stringContaining('the price catalog did not load')]);
  });
}

test('L2-047.4 a removal from the ticket is said by a region that was already there', async ({ page }) => {
  const lista = new ListaPage(page);
  const walk = new FocusWalk(page);
  await lista.seed([LOBLAWS, ADONIS]);
  await lista.open();
  await expect(lista.items()).toHaveCount(2);
  await expect(lista.removalRegion()).toBeAttached();
  await walk.listen();
  await lista.remove('Loblaws');
  await expect.poll(() => walk.said()).toEqual([{ polite: true, text: expect.stringContaining('Removed Loblaws from your list.') }]);
});

for (const route of ['/', '/guide', '/lista', '/compare', '/chat', `/deal/${LOBLAWS}`]) {
  test(`L2-047.1 Tab runs through ${route} in page order and comes round, held nowhere`, async ({ page }) => {
    test.setTimeout(180_000);
    await new ComparePage(page).seed([LOBLAWS, ADONIS]);
    await new ListaPage(page).seed([LOBLAWS]);
    await new ShellPage(page).open(route);
    if (route === '/') await new Leaderboard(page).drawn();
    else if (route === '/chat') await expect(new ChatPage(page).action('Where’s the best coho for four?')).toBeEnabled();
    else await expect(page.getByRole('main').getByRole('link').first()).toBeVisible();
    const lap = await new FocusWalk(page).lap();
    expect(lap.returned, `after ${lap.stops} stops`).toBe(true);
    expect(lap.backwards).toEqual([]);
    expect(lap.stops).toBeGreaterThan(5);
  });
}
