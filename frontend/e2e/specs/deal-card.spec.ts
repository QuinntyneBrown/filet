// Traces to: L2-027
import { Dossier } from '../components/dossier.component';
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { UnitSwitcher } from '../components/unit-switcher.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { ComparePage } from '../pages/compare.page';
import { DealPage } from '../pages/deal.page';
import { HomePage } from '../pages/home.page';
import { ListaPage } from '../pages/lista.page';

const LOBLAWS = 'loblaws-fresh-atlantic-fillet-888';
const EXPIRED = 'tnt-atlantic-steak-898-expired-dec21';
const PRODUCT = 'Fresh Atlantic Salmon Fillets (Family Size)';
const TEXT = `${PRODUCT} at Loblaws: $19.58/kg. Valid Dec 17, 2026 to Dec 24, 2026. Verified on Dec 24, 2026.`;

test('L2-027 the card shows the store, address, product, both prices, validity, state and proof', async ({ page }) => {
  const deal = new DealPage(page);
  const units = new UnitSwitcher(page);
  const response = await deal.open(LOBLAWS);
  expect(response?.status()).toBe(200);
  await expect(deal.heading()).toHaveText('Loblaws');
  await expect(deal.heading()).toBeVisible();
  for (const fact of ['250 Lakeshore Rd W', PRODUCT, 'Ends tonight', '$8.88 per lb ÷ 0.4536 kg = $19.58/kg', '$19.58 × 0.170 kg = $3.33', 'Verified on Dec 24, 2026']) {
    await expect(deal.card()).toContainText(fact);
  }
  await expect(deal.price()).toHaveText('$19.58 per kg');
  await expect(deal.sourceLink()).toHaveAttribute('href', /^https:\/\//);
  await units.choose('$/lb');
  await expect(deal.price()).toHaveText('$8.88 per lb');
  await expect(deal.card()).toContainText('= $19.58/kg');
});

test('L2-027.1 the share sheet is given the offer facts and the card address, and nothing about the visitor', async ({ page, baseURL }) => {
  const deal = new DealPage(page);
  await deal.stubShare();
  await deal.open(LOBLAWS);
  await deal.share();
  await expect.poll(() => deal.shared()).toEqual([{ title: `${PRODUCT} at Loblaws`, text: TEXT, url: `${baseURL}/deal/${LOBLAWS}` }]);
  await expect(deal.messages()).toHaveCount(0);
});

test('L2-027.1 L2-008.2 the shared price is in the chosen unit', async ({ page }) => {
  const deal = new DealPage(page);
  const units = new UnitSwitcher(page);
  await deal.stubShare();
  await deal.open(LOBLAWS);
  await units.choose('$/100g');
  await deal.share();
  await expect.poll(async () => (await deal.shared())[0]?.text).toContain('at Loblaws: $1.96/100g.');
});

for (const [name, prepare] of [
  ['is absent', (deal: DealPage) => deal.removeShare()],
  ['fails', (deal: DealPage) => deal.stubShare('NotAllowedError')],
] as const) {
  test(`L2-027.2 when Web Share ${name} the text is copied and "Copied" announced`, async ({ page, baseURL }) => {
    const deal = new DealPage(page);
    await deal.allowClipboard();
    await prepare(deal);
    await deal.open(LOBLAWS);
    await deal.share();
    await expect(deal.copied()).toBeVisible();
    expect(await deal.clipboard()).toBe(`${TEXT} ${baseURL}/deal/${LOBLAWS}`);
  });
}

test('L2-027.3 with no sharing and no clipboard the text is shown selected', async ({ page, baseURL }) => {
  const deal = new DealPage(page);
  await deal.removeShare();
  await deal.denyClipboard();
  await deal.open(LOBLAWS);
  await deal.share();
  const whole = `${TEXT} ${baseURL}/deal/${LOBLAWS}`;
  await expect(deal.manualText()).toHaveValue(whole);
  await expect(deal.manualText()).toBeFocused();
  expect(await deal.selectedText()).toBe(whole);
  await deal.closeManual();
  await expect(deal.manualDialog()).toHaveCount(0);
  await expect(deal.shareButton()).toBeFocused();
});

test('L2-027.4 cancelling the share sheet shows no error or message', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.stubShare('AbortError');
  await deal.open(LOBLAWS);
  await deal.share();
  await expect.poll(() => deal.shared()).toHaveLength(1);
  await deal.share();
  await expect.poll(() => deal.shared()).toHaveLength(2);
  await expect(deal.messages()).toHaveCount(0);
});

test('L2-027.5 the card of an expired offer says that it expired and when', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.stubShare();
  await deal.open(EXPIRED);
  await expect(deal.notice()).toContainText('This deal has expired. It ended on Dec 21, 2026.');
  await expect(deal.card()).toContainText('Expired Dec 21');
  await expect(deal.card()).toContainText('Not rated: the flyer has expired');
  await deal.share();
  await expect.poll(async () => (await deal.shared())[0]?.text).toContain('Expired Dec 21, 2026.');
});

test('L2-027.5 a card left open past its window says it has expired', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.open(LOBLAWS);
  await expect(deal.notice()).toHaveCount(0);
  await page.clock.setFixedTime(new Date('2026-12-25T00:00:30-05:00'));
  await expect(deal.notice()).toContainText('It ended on Dec 24, 2026.');
});

test('L2-027.6 an unknown card says "Offer not found" and links to current offers', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const deal = new DealPage(page);
  const board = new Leaderboard(page);
  await deal.open('unknown');
  await expect(deal.notFound()).toBeVisible();
  await expect(deal.shareButton()).toHaveCount(0);
  await deal.currentOffersLink().click();
  await expect(board.heading()).toBeInViewport();
});

test('L2-027 every offer links to its card: hero, leaderboard, dossier, comparator and ticket', async ({ page }) => {
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  const dossier = new Dossier(page);
  const compare = new ComparePage(page);
  const lista = new ListaPage(page);
  const deal = new DealPage(page);
  await compare.seed([LOBLAWS]);
  await lista.seed([LOBLAWS]);
  await home.open();
  await deal.linkIn(hero.root()).click();
  await expect(page).toHaveURL(new RegExp(`/deal/${LOBLAWS}$`));
  await expect(deal.heading()).toBeFocused();

  await home.open();
  await board.drawn();
  const row = board.offer(LOBLAWS);
  await board.more(row).click();
  await expect(deal.linkIn(board.detail(row))).toHaveAttribute('href', `/deal/${LOBLAWS}`);
  await board.openStore(row);
  await deal.linkIn(dossier.offer(LOBLAWS)).click();
  await expect(deal.heading()).toHaveText('Loblaws');

  await compare.open();
  await expect(deal.linkIn(compare.actions(LOBLAWS))).toHaveAttribute('href', `/deal/${LOBLAWS}`);
  await lista.open();
  await lista.dealCardLink('Loblaws').click();
  await expect(deal.heading()).toHaveText('Loblaws');
});

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [360, 1280]) {
    test(`L2-027 the card has no axe violations or sideways scroll at ${width}px in ${scheme}`, async ({ page }) => {
      const deal = new DealPage(page);
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width, height: 800 });
      await deal.removeShare();
      await deal.denyClipboard();
      await deal.open(EXPIRED);
      await expect(deal.card()).toBeVisible();
      expect(await deal.overflowsSideways()).toBe(false);
      expect(await axeViolations(page)).toEqual([]);
      await deal.share();
      await expect(deal.manualDialog()).toBeVisible();
      expect(await axeViolations(page)).toEqual([]);
    });
  }
}
