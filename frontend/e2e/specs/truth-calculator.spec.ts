// Traces to: L2-010
import { Calculator } from '../components/calculator.component';
import { axeViolations, expect, test } from '../fixtures/test';
import { HomePage } from '../pages/home.page';

async function open(home: HomePage, calc: Calculator) {
  await home.open();
  await expect(calc.root()).toBeVisible();
}

test('L2-010.1 a price per pack gives the true price in every unit and per serving', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await expect(calc.result()).toHaveCount(0);
  await expect(calc.waiting()).toContainText('Enter a price.');
  await calc.fill('Price ($)', '4.99');
  await calc.chooseBasis('per pack');
  await expect(calc.waiting()).toContainText('Enter the pack weight.');
  await calc.fill('Pack weight (g)', '113');
  await expect(calc.result()).toHaveText('$44.16/kg');
  await expect(calc.line('Per kg')).toHaveText('= $44.16');
  await expect(calc.line('Per lb')).toHaveText('$20.03');
  await expect(calc.line('Per 100g')).toHaveText('$4.42');
  await expect(calc.line('170g serving')).toHaveText('$7.51');
});

test('L2-010.2 a price for a number of fillets is divided over their weight', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '12.00');
  await calc.chooseBasis('for a number of fillets');
  await calc.fill('Number of fillets', '2');
  await calc.fill('Weight of each fillet (g)', '170');
  await expect(calc.result()).toHaveText('$35.29/kg');
  await expect(calc.line('170g serving')).toHaveText('$6.00');
});

test('L2-010.3 a yield adds the cost of the edible fish to the price as bought', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '4.79');
  await calc.fill('Edible yield % (optional)', '62');
  await expect(calc.result()).toHaveText('$10.56/kg');
  await expect(calc.line('Edible')).toHaveText('= $17.03/kg');
});

test('L2-010.5 a catalog example fills the form and names its source and verification date', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.preset('Metro 113g tray').click();
  await expect(calc.field('Price ($)')).toHaveValue('4.99');
  await expect(calc.basis()).toHaveValue('pack');
  await expect(calc.field('Pack weight (g)')).toHaveValue('113');
  await expect(calc.preset('Metro 113g tray')).toHaveAttribute('aria-pressed', 'true');
  await expect(calc.result()).toHaveText('$44.16/kg');
  await expect(calc.source()).toContainText('Example from Metro, verified on Dec 24, 2026.');
  await expect(calc.sourceLink()).toHaveAttribute('href', /^https:\/\/www\.metro\.ca\//);

  await calc.preset('Whole salmon (expired)').click();
  await expect(calc.field('Price ($)')).toHaveValue('4.79');
  await expect(calc.basis()).toHaveValue('lb');
  await expect(calc.field('Edible yield % (optional)')).toHaveValue('');
  await expect(calc.source()).toContainText('Example from Nations Fresh Foods, flyer expired Dec 20, verified on Dec 24, 2026.');

  // Once the figures are the shopper's own, they are no longer put in the store's mouth.
  await calc.fill('Price ($)', '5.00');
  await expect(calc.source()).toHaveCount(0);
  await expect(calc.preset('Whole salmon (expired)')).toHaveAttribute('aria-pressed', 'false');
});

test('L2-010.6 editing a field updates the result within 100 ms with no button pressed', async ({ page }) => {
  const home = new HomePage(page);
  const calc = new Calculator(page);
  await open(home, calc);
  await calc.fill('Price ($)', '4.99');
  await expect(calc.result()).toHaveText('$11.00/kg');
  expect(await calc.timeEdit('Price ($)', '8.88')).toBeLessThan(100);
  await expect(calc.result()).toHaveText('$19.58/kg');
  await calc.reset();
  await expect(calc.result()).toHaveCount(0);
  await expect(calc.field('Price ($)')).toHaveValue('');
});

for (const theme of ['light', 'dark'] as const) {
  test(`L2-010.1 the ${theme} calculator with a result is accessible, tabular and never scrolls sideways`, async ({ page }) => {
    const home = new HomePage(page);
    const calc = new Calculator(page);
    await home.chooseTheme(theme);
    await open(home, calc);
    await calc.preset('Metro 113g tray').click();
    await expect(calc.result()).toBeVisible();
    for (const style of await calc.numericStyles()) expect(style).toContain('tabular-nums');
    for (const width of [360, 768, 1280]) {
      await home.resize(width);
      expect(await axeViolations(page)).toEqual([]);
      expect(await home.overflowsSideways()).toBe(false);
    }
  });
}

for (const [price, basis, verdict] of [
  ['25', 'per kg', '$5.42/kg (27.7%) higher than the Catch of the Week, $19.58/kg at Loblaws.'],
  ['15', 'per kg', '$4.58/kg (23.4%) lower than the Catch of the Week, $19.58/kg at Loblaws.'],
  ['8.88', 'per lb', 'The same as the Catch of the Week, $19.58/kg at Loblaws.'],
] as const) {
  test(`L2-010.4 ${price} ${basis} is compared with the current hero`, async ({ page }) => {
    const calculator = new Calculator(page);
    await new HomePage(page).open();
    await calculator.chooseBasis(basis);
    await calculator.fill('Price ($)', price);
    await expect(calculator.versusHero()).toHaveText(verdict);
  });
}

test('L2-010.4 with no current hero the result makes no comparison', async ({ page }) => {
  const calculator = new Calculator(page);
  await page.clock.setFixedTime(new Date('2027-01-01T12:00:00-05:00'));
  await new HomePage(page).open();
  await calculator.fill('Price ($)', '12');
  await expect(calculator.result()).toBeVisible();
  await expect(calculator.versusHero()).toHaveCount(0);
});
