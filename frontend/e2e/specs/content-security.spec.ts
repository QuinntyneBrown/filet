// Traces to: L2-056
import { Leaderboard } from '../components/leaderboard.component';
import { expect, test } from '../fixtures/test';
import { visitEverything } from '../fixtures/journeys';
import { HomePage } from '../pages/home.page';
import { NotFoundPage } from '../pages/not-found.page';
import { ShellPage } from '../pages/shell.page';

test('L2-056.3 the built pages carry the policy and no journey violates it', async ({ page, guards }) => {
  guards.allowStatus.push(404);
  const violations: string[] = [];
  const shell = new ShellPage(page);
  await shell.watchViolations(violations);
  await shell.open('/');
  const policy = shell.contentSecurityPolicy();
  await expect(policy).toHaveCount(1);
  const directives = (await policy.getAttribute('content'))!.split(';').map((d) => d.trim());
  for (const directive of ["default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'none'"]) {
    expect(directives).toContain(directive);
  }
  await visitEverything(shell, new NotFoundPage(page));
  expect(violations).toEqual([]);
});

const OFFER = 'freshpalace-salmon-steak-798';

test('L2-056.1 markup and script in catalog text are shown as text and never run', async ({ page }) => {
  const home = new HomePage(page);
  const board = new Leaderboard(page);
  const dialogs: string[] = [];
  page.on('dialog', (dialog) => {
    dialogs.push(dialog.message());
    void dialog.dismiss();
  });
  const name = '<img src=x onerror=alert(1)><script>alert(2)</script>';
  await home.serveCatalog((catalog) => {
    catalog.offers.find((o: any) => o.id === OFFER).productName = name;
    catalog.stores.find((s: any) => s.id === 'freshpalace-creditview').name = '<b>Bold</b> Market';
  });
  await home.open();
  const row = board.offer(OFFER);
  await board.more(row).click();
  await expect(board.detail(row)).toContainText(name);
  await expect(row).toContainText('<b>Bold</b> Market');
  expect(dialogs).toEqual([]);
});

for (const url of ['javascript:alert(1)', 'http://example.com/flyer']) {
  test(`L2-056.4 a ${url.split(':')[0]} source address is not rendered as a link`, async ({ page }) => {
    const home = new HomePage(page);
    const board = new Leaderboard(page);
    await home.serveCatalog((catalog) => (catalog.offers.find((o: any) => o.id === OFFER).sourceUrl = url));
    await home.open();
    const row = board.offer(OFFER);
    await expect(row).toContainText('No source link');
    await expect(board.sourceLink(row)).toHaveCount(0);
    expect(await board.links().evaluateAll((all) => all.filter((a) => !(a as HTMLAnchorElement).protocol.startsWith('https')).length)).toBe(0);
  });
}
