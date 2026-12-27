import { test, expect } from '@playwright/test';
import { CalculatorPage } from '../pages/calculator-page.mjs';
import { ComparePage } from '../pages/compare-page.mjs';
import { ListaPage } from '../pages/lista-page.mjs';
import { DealPage } from '../pages/deal-page.mjs';

// Traces to: L2-010
test('each worked example shows the sum the requirement states', async ({ page }) => {
  const calc = new CalculatorPage(page);
  await calc.goto();
  await expect(calc.truePrice).toContainText('Your true price appears here');
  await calc.preset('Metro 113g tray').click();
  for (const figure of ['$44.16', '$20.03', '$4.42', '$7.51']) await expect(calc.truePrice).toContainText(figure);
  await expect(calc.truePrice).toContainText('higher than');
  await expect(calc.truePrice).toContainText('verified on Dec 24, 2026');
  await calc.preset('Whole salmon (expired)').click();
  for (const figure of ['$10.56', '$17.03', 'lower than']) await expect(calc.truePrice).toContainText(figure);
  await calc.reset.click();
  // Reset is a link to the empty state: typing must wait for that page, or it lands on the old one.
  await expect(calc.truePrice).toContainText('Your true price appears here');
  // The text is in the page's own HTML; the script that answers the basis control has run only once it has loaded.
  await page.waitForLoadState('load');
  await calc.basis.selectOption('fillets');
  await calc.price.fill('12.00');
  await calc.count.fill('2');
  await calc.grams.fill('170');
  await calc.grams.press('Enter');
  for (const figure of ['$35.29', '$6.00']) await expect(calc.truePrice).toContainText(figure);
});

// Traces to: L2-011, L2-047
test('a comma and a zero are named, and correcting them brings the result', async ({ page }) => {
  const calc = new CalculatorPage(page);
  await calc.goto('invalid');
  await expect(calc.errors).toHaveCount(2);
  await expect(calc.price).toHaveAttribute('aria-invalid', 'true');
  await expect(calc.price).toHaveAccessibleDescription(/0\.01 to 10000\.00/);
  await expect(calc.truePrice).toContainText('Fix the marked field');
  await calc.price.fill('4.99');
  await calc.grams.fill('113');
  await calc.grams.press('Enter');
  await expect(calc.truePrice).toContainText('$44.16');
  await expect(calc.errors).toHaveCount(0);
});

// Traces to: L2-010
test('with no current hero the result makes no comparison', async ({ page }) => {
  const calc = new CalculatorPage(page);
  await calc.goto('no-current-deal');
  await expect(calc.truePrice).toContainText('No current Catch of the Week to compare with.');
});

// Traces to: L2-024, L2-025
test('offers are added, refused, removed and cleared', async ({ page }) => {
  const compare = new ComparePage(page);
  await compare.goto('empty');
  await expect(compare.empty).toBeVisible();
  await compare.add('Loblaws').click();
  await expect(page.getByText('A comparison needs two offers.')).toBeVisible();
  await compare.add('Walmart').click();
  await expect(compare.columns).toHaveCount(2);
  await compare.add('Adonis').click();
  await expect(compare.columns).toHaveCount(3);
  await expect(compare.lowest.first()).toBeVisible();
  await compare.remove('Adonis').click();
  await expect(compare.columns).toHaveCount(2);
  await expect(compare.add('Adonis')).toBeFocused();
  await compare.clear.click();
  await expect(compare.empty).toBeVisible();
  await compare.goto('full-refused');
  await expect(compare.toast).toBeVisible();
  await expect(compare.columns).toHaveCount(3);
  await compare.dismiss.click();
  await expect(compare.toast).toHaveCount(0);
});

// Traces to: L2-025, L2-051
test('three offers fit 360px and lapsed or dropped ones are labelled', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const compare = new ComparePage(page);
  await compare.goto();
  expect(await compare.overflow()).toBeLessThanOrEqual(0);
  await compare.goto('expired-offer');
  await expect(compare.table).toContainText('Expired');
  await expect(compare.table).toContainText('about 62% (estimate)');
  await compare.goto('dropped-ids');
  await expect(page.getByText('1 saved offer is gone.')).toBeVisible();
});

// Traces to: L2-026
test('the ticket removes with undo, explains itself when blank and refuses a 31st offer', async ({ page }) => {
  const lista = new ListaPage(page);
  await lista.goto();
  await expect(lista.lines).toHaveCount(3);
  await lista.remove("Angelo's").click();
  await expect(lista.lines).toHaveCount(2);
  await lista.undo.click();
  await expect(lista.lines).toHaveCount(3);
  await lista.goto('empty');
  await expect(lista.blank).toBeVisible();
  await lista.browse.click();
  await expect(page.getByRole('heading', { name: 'Salmon price leaderboard' })).toBeVisible();
  await lista.goto('full');
  await expect(lista.lines).toHaveCount(30);
  await expect(lista.full).toBeVisible();
  await lista.goto('expired-and-unlisted');
  await expect(lista.expired.first()).toBeVisible();
  await lista.removeGone.click();
  await expect(lista.gone).toHaveCount(0);
  await lista.dealCard('T&T').click();
  await expect(page.getByRole('alert')).toContainText('This deal has expired.');
});

// Traces to: L2-027
test('Share sends the deal text, and cancelling shows nothing', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.stubSharing({ share: 'ok', clipboard: 'denied' });
  await deal.goto();
  await deal.share.click();
  await expect.poll(() => deal.sharedTexts()).toEqual([expect.stringMatching(/Loblaws.*\$19\.58\/kg.*Verified on Dec 24, 2026\. https:\/\/filet\.to\/deal\//)]);
  await deal.stubSharing({ share: 'cancel', clipboard: 'denied' });
  await deal.goto();
  await deal.share.click();
  await expect(deal.share).toBeFocused();
  await expect(deal.manual.root).toHaveCount(0);
});

// Traces to: L2-027
test('without Web Share the text is copied and announced', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.stubSharing({ share: 'none', clipboard: 'ok' });
  await deal.goto();
  await deal.share.click();
  await expect(deal.copied).toBeVisible();
});

// Traces to: L2-027, L2-047
test('with no share or clipboard the text is selected for copying, and Done returns focus', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.stubSharing({ share: 'none', clipboard: 'denied' });
  await deal.goto();
  await deal.share.click();
  await expect(deal.manualText).toBeFocused();
  expect(await deal.selectedText()).toContain('https://filet.to/deal/');
  expect(await deal.manual.tabStaysInside(6)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(deal.manual.root).toHaveCount(0);
  await expect(deal.share).toBeFocused();
});

// Traces to: L2-027, L2-043
test('an expired card says so and a loading card is announced', async ({ page }) => {
  const deal = new DealPage(page);
  await deal.goto('expired');
  await expect(deal.expired).toContainText('It ended on');
  await deal.goto('loading');
  await expect(page.locator('[aria-busy="true"]')).toContainText('Loading verified prices');
});
