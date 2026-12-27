// Traces to: L2-001, L2-003, L2-014, L2-030, L2-032, L2-033, L2-060
// The published catalog, as refreshed on 2026-12-27, on its own server. Every other journey runs on a frozen
// snapshot; these expected values were worked out by hand from the flyers and the requirements.
import { Hero } from '../components/hero.component';
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';
import { WebMcpPage } from '../pages/webmcp.page';

test.use({
  baseURL: 'http://127.0.0.1:4323',
  launchOptions: { args: ['--enable-experimental-web-platform-features', '--enable-blink-features=WebMCP,WebMCPTesting'] },
});

const FRESH_PALACE = 'freshpalace-fresh-fillet-999';
const FRESH_PALACE_STEAK = 'freshpalace-salmon-steak-888';
const ADONIS = 'adonis-fresh-atlantic-fillet-999';
const SUSHI = 'angelos-sushi-grade-atlantic-2799';
const COUNTER_STEAKS = 'angelos-atlantic-steaks-1799';
const SMOKED_PIECES = 'angelos-smoked-atlantic-pieces-2699';
const LOBLAWS_LAPSED = 'loblaws-fresh-atlantic-fillet-888';

test('the refreshed catalog leads with the catch, its saving and its scores on 2026-12-27', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await home.open();

  // Fresh Palace and Adonis both ask $9.99/lb; Fresh Palace is nearer (7.33 km against 9.20 km).
  await expect(hero.store()).toContainText('Fresh Palace');
  await expect(hero.pricePerKg()).toContainText('$22.02');
  // Its flyer names no species, and the panel says so as the list does.
  await expect(hero.badge('Species not confirmed')).toBeVisible();
  await expect(hero.badge('Harvest not stated')).toBeVisible();
  await expect(hero.alsoAt()).toContainText('Adonis');
  // Six current Mississauga fresh fillets; the middle two are $10.99 and $12.99, so the median is $11.99/lb.
  await expect(hero.saving()).toContainText('16.7%');
  await expect(hero.saving()).toContainText('(6 offers)');
  await expect(hero.sourceLink()).toContainText('Verified on Dec 27, 2026');

  await board.drawn();
  await expect(board.scoreNumber(board.offer(FRESH_PALACE))).toHaveText('84');
  await expect(board.scoreNumber(board.offer(ADONIS))).toHaveText('76');
  await expect(board.scoreNumber(board.offer(SUSHI))).toHaveText('52');
  await expect(board.coverage()).toContainText('27 offers current, 0 starting soon, 29 lapsed.');
});

test('the refreshed catalog labels what is current, unconfirmed and lapsed on 2026-12-27', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await home.open();
  await board.drawn();

  await expect(board.offer(FRESH_PALACE)).toContainText('Ends Dec 31');
  await expect(board.offer(FRESH_PALACE)).toContainText('Species not confirmed');
  await expect(board.offer(FRESH_PALACE_STEAK)).toContainText('Ends Dec 31');
  await expect(board.offer(SUSHI)).toContainText('Counter price, verified Dec 27');
  await expect(board.offer(COUNTER_STEAKS)).toContainText('Counter price, verified Dec 24');
  await expect(hero.root()).not.toContainText('Loblaws');
  await board.showLapsed();
  await expect(board.offer(LOBLAWS_LAPSED)).toContainText('Expired Dec 24');
});

test('once the flyers lapse on 2027-01-01 only the prices checked within seven days stay current', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  const home = new HomePage(page);
  const hero = new Hero(page);
  const board = new Leaderboard(page);
  await home.open();

  await expect(hero.store()).toContainText("Angelo's");
  await expect(hero.pricePerKg()).toContainText('$61.71');
  await expect(hero.saving()).toHaveCount(0);
  await board.drawn();
  await expect(board.offer(SUSHI)).toContainText('Counter price, verified Dec 27');
  await board.showLapsed();
  await expect(board.offer(COUNTER_STEAKS)).toContainText('Stale — verified Dec 24, 2026');
  await expect(board.offer(FRESH_PALACE)).toContainText('Expired Dec 31');
});

// The times are those of the 2026-12-27 check, from docs/research/filet-v1/r04-l5a-refresh-2026-12-27/.
test('each price re-read on 2026-12-27 carries the time it was last read', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-27T12:00:00-05:00'));
  const app = new WebMcpPage(page);
  await app.open();

  const freshPalace = await app.search({ storeId: 'freshpalace-creditview', limit: 10 });
  const angelos = await app.search({ storeId: 'angelos-waterfront', limit: 10 });
  const read = [...freshPalace.offers, ...angelos.offers];
  for (const [offerId, verifiedAt] of [
    [FRESH_PALACE, '2026-12-27T07:14:10-05:00'],
    [FRESH_PALACE_STEAK, '2026-12-27T07:14:10-05:00'],
    [SUSHI, '2026-12-27T07:12:27-05:00'],
    [SMOKED_PIECES, '2026-12-27T07:12:28-05:00'],
    // Shown today without a unit, so this run did not count it: it keeps its Dec 24 check.
    [COUNTER_STEAKS, '2026-12-24T04:10:00-05:00'],
  ]) {
    expect(read).toContainEqual(expect.objectContaining({ offerId, verifiedAt }));
  }
});
